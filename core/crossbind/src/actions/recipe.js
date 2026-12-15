import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { archiveOf, ask, named } from '../config/library.js';
import download, { extractArchive } from '../kit/download.js';
import { configure } from '../kit/recipe.js';
import withLock from '../kit/lock.js';
import { configFileOf } from '../utils/configFile.js';
import loadJson from '../utils/loadJson.js';
import makeTreeWritable from '../utils/makeTreeWritable.js';
import { applyRecipePatches } from '../utils/recipePatches.js';
import { getContentHash, getFileHash } from '../utils/hash.js';
import { targetPathOf } from '../utils/targets.js';
import { targetArchiveFlags } from '../utils/archiveFlags.js';
import { WASI_EMULATION_LIBS, WASI_LINK_LIBS, wasiCFlags, wasiCxxFlags } from '../utils/wasiToolchain.js';
import { linuxBuildEnv } from '../utils/linuxToolchain.js';
import { windowsBuildEnv } from '../utils/windowsToolchain.js';

const digest = value => getContentHash(JSON.stringify(value, (_, v) => v instanceof RegExp ? v.toString() : v));

function isChild(relative) {
    return relative !== '' && relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative);
}

// Inventory the source before creating a staging directory, which can itself be below root.
// The same entries determine the cache key and the copy, including in a nested example.
function localFiles(root, { paths, library }) {
    // A consumer redirects output to its cache. The library's own archives can still be on disk.
    const ownOutput = path.resolve(paths.project ?? library.root, library.outDir ?? 'dist');
    const excluded = [paths.build, paths.cache, paths.output, ownOutput].filter(Boolean).map(dir => path.resolve(dir));
    const entries = [];
    function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            if (entry.name === '.git') continue;
            if (entry.isDirectory() && (entry.name === 'node_modules' || entry.name === '.crossbind')) continue;
            if (entry.name === 'dist' && fs.existsSync(path.join(dir, 'package.json'))) continue;
            const file = path.join(dir, entry.name);
            if (excluded.some(item => path.relative(item, file) === '')) continue;
            const name = path.relative(root, file);
            if (entry.isDirectory()) {
                // The bindings may live below the C source. Skip only projects inside the bindings package.
                if (fs.existsSync(path.join(file, 'package.json')) && isChild(path.relative(library.root, file)) && configFileOf(file)) continue;
                entries.push([name, 'dir']);
                walk(file);
            } else if (entry.isSymbolicLink()) entries.push([name, 'link', fs.readlinkSync(file)]);
            else if (entry.isFile()) entries.push([name, 'file', getFileHash(file)]);
        }
    }
    walk(root);
    return entries;
}

function stageLocal(root, staging, entries) {
    fs.mkdirSync(staging);
    for (const [name, type] of entries) {
        const to = path.join(staging, name);
        if (type === 'dir') fs.mkdirSync(to);
        else fs.cpSync(path.join(root, name), to, { preserveTimestamps: true, verbatimSymlinks: true });
    }
}

function inside(root, file) {
    const dest = path.resolve(root, file);
    const relative = path.relative(root, dest);
    if (!isChild(relative)) {
        throw new Error(`crossbind: ${file} is outside ${root}.`);
    }
    let next = root;
    for (const part of relative.split(path.sep)) {
        next = path.join(next, part);
        if (fs.lstatSync(next, { throwIfNoEntry: false })?.isSymbolicLink()) throw new Error(`crossbind: ${next} is a symbolic link.`);
    }
    return dest;
}

function copyFiles(files, root) {
    for (const [file, paths] of Object.entries(files)) {
        for (const item of [paths].flat()) {
            const to = inside(root, item);
            fs.mkdirSync(path.dirname(to), { recursive: true });
            fs.copyFileSync(file, to);
        }
    }
}

function edit(root, { files, find, replace }) {
    const pattern = find instanceof RegExp && !find.global ? new RegExp(find, find.flags + 'g') : find;
    for (const name of files) {
        const file = inside(root, name);
        const before = fs.readFileSync(file, 'utf8');
        const after = before.replaceAll(pattern, typeof find === 'string' ? () => replace : replace);
        if (before === after) throw new Error(`crossbind: edit of ${name} matched nothing. Check ${String(find).slice(0, 80)}.`);
        fs.writeFileSync(file, after);
    }
}

function contextOf(config, target) {
    const context = archiveOf(config, target);
    const deps = Object.create(null);
    const release = targetPathOf({ ...target, buildType: 'release' });
    for (const d of config.allDependencies) {
        const source = d.general.packageSource;
        if (source) {
            const pkg = (config.recipeTargets ? config.recipeTargets.get(d) : source.targets)?.[release];
            if (!pkg) continue;
            const dir = d.paths.output + '/prebuilt/' + release;
            const libs = Object.fromEntries(pkg.libs.map(key => [key, `${dir}/lib/lib${key}.a`]));
            deps[pkg.name] = { dir, libs: named(libs, pkg.name + ' archives') };
            continue;
        }
        if (d.library && d.library.platform !== context.platform) continue;
        const dep = d.library ? archiveOf(d, target) : {
            dir: d.paths.output + '/prebuilt/' + target.path,
            libs: Object.fromEntries(d.export.libName.map(key => [key, config.allDependencyPaths[target.path][key]?.lib])),
        };
        const name = d.general.extension ?? d.general.name;
        deps[name] = { dir: dep.dir, libs: named(dep.libs, name + ' archives') };
    }
    const { recipe, root } = config.library;
    const base = { ...context, deps, root };
    const args = ask(recipe.args, base) ?? [];
    const buildEnv = ask(recipe.buildEnv, base) ?? {};
    if (!Array.isArray(args) || !args.every(arg => typeof arg === 'string')) throw new Error('crossbind: recipe.args needs a list of strings.');
    return { base, args, buildEnv };
}

// One command can build the same package in several groups. Remember one digest per
// target across groups and invocations. The index only selects trees to retain.
function recordSources(file, previous, plans) {
    const saved = loadJson(file) ?? {};
    const current = new Map(Object.entries(saved).filter(([, tree]) => previous.has(tree)));
    for (const [target, plan] of plans) current.set(target, path.basename(plan.source));
    const content = JSON.stringify(Object.fromEntries(current));
    if (content !== JSON.stringify(saved)) {
        const temp = file + '.' + randomUUID();
        try {
            fs.writeFileSync(temp, content, { flag: 'wx' });
            fs.renameSync(temp, file);
        } finally {
            fs.rmSync(temp, { force: true });
        }
    }
    return new Set(current.values());
}

// A build can prepare different edits for different targets. Keep the whole set until
// the compiler and the license copier finish, even when another CLI shares this cache.
export function withRecipeSources(config, targets, use) {
    const dir = path.join(config.paths.build, 'sources');
    return withLock(dir + '.lock', async () => {
        fs.mkdirSync(dir, { recursive: true });
        if (!fs.lstatSync(dir).isDirectory()) throw new Error(`crossbind: expected a source cache directory at ${dir}.`);
        let keep = new Set(fs.readdirSync(dir));
        const plans = new Map();
        try {
            for (const target of targets) plans.set(target.path, await prepareRecipe(config, target));
            // Only a complete batch can replace the previous one.
            if (plans.size) keep = recordSources(dir + '.json', keep, plans);
        } finally {
            for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
                if (!entry.isDirectory() || !/^[a-f0-9]{64}$/.test(entry.name) || keep.has(entry.name)) continue;
                const stale = path.join(dir, entry.name);
                makeTreeWritable(stale);
                fs.rmSync(stale, { recursive: true, force: true });
            }
        }
        return use(plans);
    }, { heldBy: 'another build is using these sources' });
}

// An unchanged source can serve multiple targets. Stage the edits before publishing a tree for reuse.
export async function prepareRecipe(config, target) {
    const { recipe, root } = config.library;
    const { base, args, buildEnv } = contextOf(config, target);
    const get = key => ask(recipe[key], base);
    const from = file => path.resolve(root, file);
    const files = key => Object.fromEntries(Object.entries(get(key) ?? {}).map(([file, to]) => [from(file), to]));
    const copies = files('copyToSource');
    const assets = files('copyToPackage');
    const patches = (get('patches') ?? []).map(patch => ({ ...patch, file: from(patch.file) }));
    const edits = get('edits') ?? [];
    for (const { find, replace } of edits) {
        if (typeof find !== 'string' && !(find instanceof RegExp)) throw new Error('crossbind: recipe.edits needs a string or regular expression for find.');
        if (typeof replace !== 'string') throw new Error('crossbind: recipe.edits replace must be a string.');
    }
    const location = get('source');
    if (!location?.length) throw new Error(`crossbind: ${config.general.name} needs a recipe source.`);
    const local = typeof location === 'string' && !/^https?:\/\//.test(location) ? from(location) : null;
    const pin = local ? localFiles(local, config) : get('sha256');
    if (!local && !/^[a-f\d]{64}$/i.test(pin)) throw new Error(`crossbind: ${[location].flat()[0]} needs a sha256.`);
    const copied = entries => Object.entries(entries).map(([file, to]) => [getFileHash(file), to]);
    const tree = digest([pin, patches.map(({ file, ...options }) => [getFileHash(file), options]), copied(copies), edits]);
    const build = config.paths.build;
    const source = path.join(build, 'sources', tree);
    if (!fs.existsSync(source)) {
        fs.mkdirSync(path.dirname(source), { recursive: true });
        const temp = fs.mkdtempSync(path.join(build, 'source-'));
        const staging = temp + '/source';
        try {
            if (local) stageLocal(local, staging, pin);
            else {
                const { path: archive } = await download(location, { to: build, sha256: pin });
                extractArchive(archive, [location].flat()[0], temp);
            }
            applyRecipePatches(staging, patches);
            for (const change of edits) edit(staging, change);
            copyFiles(copies, staging);
            try {
                fs.renameSync(staging, source);
            } catch (error) {
                // Another target may have published the identical, fully edited source while we unpacked.
                if (!['EEXIST', 'ENOTEMPTY'].includes(error.code) || !fs.existsSync(source)) throw error;
            }
        } finally {
            fs.rmSync(temp, { recursive: true, force: true });
        }
    }
    const deps = Object.values(base.deps).flatMap(dep => Object.values(dep.libs))
        .map(file => [file, file && fs.existsSync(file) ? getFileHash(file) : null]);
    const key = digest([tree, args, buildEnv, base.libType, Object.keys(base.libs), ask(config.library.compileFlags, base), base.version, { ...base.features }, deps, copied(assets), String(recipe.build)]);
    return { source, key, assets, base, args, buildEnv };
}

// Until platforms supply toolchains, use the same host names as the existing configure recipes.
function toolchainOf(target, { machine }) {
    const { cpu, os } = machine;
    const triple = {
        wasm: 'wasm32-unknown-emscripten', wasi: 'x86_64-pc-linux-gnu', android: cpu + '-linux-android',
        ios: target.arch === 'iphoneos' ? 'arm-apple-darwin' : 'x86_64-apple-darwin', darwin: cpu + '-apple-darwin',
        linux: cpu + '-linux-gnu', linuxmusl: cpu + '-linux-musl', win32: cpu + '-w64-mingw32',
    }[target.platform];
    const buildEnv = os === 'windows' ? windowsBuildEnv(target) : os === 'linux' ? linuxBuildEnv(target)
        : { CXX: os === 'wasi' ? 'wasi-clang++' : 'c++', CC: os === 'wasi' ? 'wasi-clang' : 'cc' };
    return { triple, buildEnv, cmake: {} };
}

export function runRecipe(config, target, run, prepared) {
    const { base, args, buildEnv, source = config.paths.build + '/source', assets = {} } = prepared ?? contextOf(config, target);
    const stage = 'Source-' + (target.buildType === 'release' ? 'Release' : 'Debug');
    const work = `${config.paths.build}/${stage}/${target.path}`;
    const prefix = `${config.paths.build}/${stage}/prebuilt/${target.path}`;
    fs.mkdirSync(work, { recursive: true });
    const wasi = target.platform === 'wasi';
    const stub = work + '/crossbind-wasi-stubs.o';
    const deps = Object.values(base.deps);
    const flags = targetArchiveFlags(target);
    const extras = ask(config.library.compileFlags, base) ?? [];
    if (!Array.isArray(extras) || extras.some(arg => typeof arg !== 'string')) throw new Error('crossbind: compileFlags needs a list of strings.');
    const include = [...deps.flatMap(d => Object.keys(d.libs).map(() => '-I' + d.dir + '/include')), ...flags, ...extras];
    const libPaths = deps.flatMap(d => Object.keys(d.libs).map(() => '-L' + d.dir + '/lib'));
    const libs = deps.flatMap(d => Object.entries(d.libs)).filter(([, file]) => !wasi || fs.existsSync(file)).map(([key]) => '-l' + key);
    const toolchain = toolchainOf(target, base);
    const builder = config.library.recipe.build;
    let staged = false;
    function execute(argv, options = {}) {
        if (!Array.isArray(argv) || !argv.length || !argv.every(arg => typeof arg === 'string')) throw new Error('crossbind: run needs a program and its arguments.');
        const cmake = argv[0] === 'cmake' && !argv[1]?.startsWith('-');
        const configured = builder === configure || argv[0].toLowerCase().endsWith('configure');
        if (wasi && !staged) {
            const file = work + '/crossbind-wasi-stubs.c';
            fs.copyFileSync(config.paths.cli + '/assets/wasi-runtime/stubs.c', file);
            run(null, ['wasi-clang', ...wasiCFlags(), '-c', file, '-o', stub], stage, target, { console: true });
            staged = true;
        }
        if (wasi && cmake) argv = [...argv, '-DCMAKE_EXE_LINKER_FLAGS=' + [...wasiCxxFlags(), stub, ...WASI_LINK_LIBS].join(' ')];
        const env = options.buildOnly ? {} : {
            CFLAGS: include.join(' '), CXXFLAGS: include.join(' '), LDFLAGS: [...libPaths, ...flags].join(' '),
            LIBS: [...(configured ? libs : []), buildEnv.LIBS, ...(wasi ? [configured && stub, ...WASI_EMULATION_LIBS, '-Wl,--wrap=lseek'] : [])].filter(Boolean).join(' '),
        };
        if (!options.buildOnly) for (const [key, value] of Object.entries(buildEnv)) {
            if (key !== 'LIBS') env[key] = [env[key], value].filter(Boolean).join(' ');
        }
        const params = Object.entries({ ...env, ...options.env }).flatMap(([key, value]) => ['-e', key + '=' + value]);
        run(null, argv, stage, target, { console: true, exclusive: options.isHeavy, workdir: options.in, params });
    }
    builder({ ...base, source, work, prefix, args, toolchain, run: execute });
    copyFiles(assets, prefix);
}
