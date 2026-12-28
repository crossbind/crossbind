import fs from 'node:fs';
import upath from 'upath';
import { compilerKey, platformFor, platformSpec } from '../config/platforms.js';
import { readSettings } from '../run/runner.js';
import { codeOf } from '../config/packages.js';
import { ask, archiveOf } from '../config/library.js';
import { outputFor, outputsOf } from '../config/outputs.js';
import loadConfig, { projectOf } from '../config/loadConfig.js';
import { targetOf } from '../config/targets.js';
import { computeInputStamp } from '../utils/inputStamp.js';
import { languageInputs } from '../utils/languageInputs.js';
import buildDependencies, { getDependenciesStamp } from '../actions/buildDependencies.js';
import buildLib from '../actions/buildLib.js';
import { bindingFor } from '../actions/libraryFlags.js';
import createLib from '../actions/createLib.js';
import { getBuildTargets } from '../actions/target.js';
import getAllBridges from '../actions/getAllBridges.js';
import getCmakeParameters from '../actions/getCmakeParameters.js';
import getLinkInputs from '../actions/getLinkInputs.js';
import { EMBIND_ABI_DIR } from '../utils/embindAbi.js';
import getData from '../actions/getData.js';
import { createBridges, createNativeBridges } from '../actions/nativeBridges.js';
import { createImportedBridges, findAppNativeImports } from '../actions/createImportedBridges.js';
import writeRuntimeEntry, { removeImportHooks, writeImportHooks, writeImportManifest } from '../actions/writeRuntimeEntry.js';
import copyNativeNotices from '../actions/nativeNotices.js';
import copyImageNotices from '../actions/imageNotices.js';
import { getLanguageNames } from '../integration/getCrossbindScript.js';
import { nativeExtensions } from '../utils/nativeImports.js';
import { targetPathOf } from '../utils/targets.js';
import { nativeFiles } from '../utils/nativeSourceStamp.js';
import { declaredSources, importSchemesOf } from '../utils/packageSources.js';
import { languageOfFile, languages } from '../utils/languages.js';
import logger from '../utils/logger.js';
import hostPlatform from '../utils/hostPlatform.js';
import { productWork } from '../publish/distribution.js';
import { services } from '../publish/services.js';
import { linkInputs, tools } from './link.js';
import { destination, fingerprint, hash, publish, recordOf } from './files.js';

function contextOf(config, { extension, given }) {
    const { paths, general, package: manifest, system } = config;
    return {
        project: { root: paths.project, workspace: paths.base, name: general.name, packageName: manifest?.name, version: manifest?.version },
        given, root: extension.root ?? paths.project, settings: readSettings(extension, system, process.env),
        log: message => logger.info(message), warn: message => console.warn(message), forms: [], needs: [],
    };
}

async function bridges(config, targets, bind, outputs, jobs) {
    if (!platformSpec(config, targets[0]).spec.binding) return createNativeBridges(config, targets);
    const own = createBridges();
    // Language archives are shared. Discover their inputs before the first link,
    // even if only a later output exposes the corresponding JavaScript hooks.
    if (bind) {
        const imports = findAppNativeImports(config, targets);
        return { headers: [...own, ...createImportedBridges(config, own, imports)], imports };
    }
    const requested = jobs.filter(job => job.config === config);
    const sources = [];
    for (const name of new Set(requested.map(job => job.output))) {
        const peers = requested.filter(job => job.output === name);
        const peer = outputFor(outputs, peers[0]);
        if (!peer?.entry) continue;
        const entry = await peer.entry({ ...contextOf(config, peer), targets: peers.map(job => targetOf(job.target, job.config)) });
        if (entry?.hooks) sources.push(...peers.map(job => job.target));
    }
    if (sources.length) {
        for (const { file } of findAppNativeImports(config, sources).values()) {
            if (!languageOfFile(file).bind) getLanguageNames(config, file);
        }
    }
    return { headers: own, imports: new Map() };
}

function entryOf(config, entry, { headers, imports }, name, manifest) {
    const { paths } = config;
    if (!entry) {
        const file = destination(paths.output, name + '/imports.json');
        if (manifest) writeImportManifest(file, headers, imports, paths.project);
        else fs.rmSync(file, { force: true });
    } else if (entry.file && headers.length) {
        const file = destination(paths.output, entry.file);
        const promises = config.targets.some(target => target.output === name && bindingFor(config, target)?.promises);
        writeRuntimeEntry(file, headers, entry, promises ? 'promise' : 'sync');
        if (entry.hooks && imports.size) writeImportHooks(file, headers, imports, nativeExtensions(), importSchemesOf(config));
        else removeImportHooks(file);
    }
}

function bindingInputs(config, binding, headers) {
    const { paths } = config;
    const headerDirs = (binding.compileFlags ?? []).filter(flag => flag.startsWith('-I')).map(flag => flag.slice(2));
    return {
        buildSource: false, headerDirs, compileFlags: binding.compileFlags?.filter(flag => !flag.startsWith('-I')),
        nativeGlob: [paths.cli + '/assets/cpp-runtime/commonBridges.cpp', ...headers.flatMap(header => header.bridge ?? []), ...binding.sources ?? []],
        inputs: headerDirs.flatMap(dir => fs.readdirSync(dir, { recursive: true }).filter(file => /\.h(pp)?$/.test(file)).map(file => upath.join(dir, file))),
    };
}

// A host build system can take the CMake project and compile it together with its own sources.
function projectInputs(config, target, context, spec, binding) {
    const { languageLink } = getLinkInputs(config, target, { keepFlag: () => '' });
    const nativeGlob = [...binding?.nativeGlob ?? [], ...spec.adapters.flatMap(adapter => adapter.sources),
        ...languageLink.sources(context.machine.cpu.startsWith('wasm') ? 'web' : 'native')];
    const headerDirs = [...binding?.headerDirs ?? [], EMBIND_ABI_DIR + '/include'];
    const source = config.paths.cli + '/assets/cmake';
    const args = getCmakeParameters(config, target, { ...binding, name: spec.name, buildSource: true, nativeGlob, headerDirs });
    if (languageLink.archives.length) args.push('-DCROSSBIND_LANGUAGE_LIBS=' + languageLink.archives.join(';'));
    return { source, args, inputs: stamps([source, ...nativeGlob, ...languageLink.archives, ...config.paths.native ?? []]) };
}

const stamps = (files, outDir) => files.map(file => [file, fingerprint(file, outDir)]);
// The command line and a page link the same output into folders of their own, each the other's twin.
const outputRoots = paths => [paths.build + '/outputs/', paths.build + '/page/outputs/'];
function twinOf(config, work) {
    const [line, page] = outputRoots(config.paths);
    if (work.startsWith(page)) return line + work.slice(page.length);
    return work.startsWith(line) ? page + work.slice(line.length) : null;
}

async function buildOne(config, spec, target, context, bound, code, objects, outDir, assembly) {
    const { work, data, env, package: packaged } = context;
    if (packaged || !spec.build) return [];
    const binding = context.binding;
    const perImage = target && platformSpec(config, target).spec.noticesPerImage;
    const options = binding && bindingInputs(config, binding, bound.headers);
    // createLib checks the contents of these sources and headers inside each target's cache.
    const bridge = binding && 'Bridge-' + hash([options, target.outputFlags]).slice(0, 16);
    if (binding && !context.compiles) createLib(config, target, bridge, options);
    const { compile, inputs, ...linked } = !target ? { link: [] } : context.compiles
        ? projectInputs(config, target, context, spec, options)
        : linkInputs(config, target, context, spec, binding, bridge);
    const adapters = spec.adapters.flatMap(adapter => adapter.module ?? []);
    const extra = context.inputs;
    const settings = assembly ? assembly.machine.signature(spec.extension) : context.settings;
    const compiler = context.compiles ? context.toolchain : target && compilerKey(config, target);
    const key = [code, context.project, settings, context.given, context.image, compiler, linked, inputs,
        context.forms, env, data, stamps([...adapters, ...extra, ...Object.keys(data)], config.paths.output)];
    if (assembly) key.push(context.product, context.needs, context.number, context.page && fingerprint(context.page));
    const made = await publish({ work, outDir, inputs: key, stageOnly: Boolean(assembly), twin: assembly ? null : twinOf(config, work) }, async () => {
        compile?.(objects);
        const files = await spec.build({ ...context, ...linked, adapters });
        if (target && !context.compiles && !perImage) copyNativeNotices(target, config);
        return files;
    });
    // Notices live outside the output cache. Restore missing ones on a cache hit too.
    if (perImage && binding) copyImageNotices(config, target);
    return made;
}

function programFiles(config, target) {
    const archive = archiveOf(config, target);
    const programs = ask(config.library.programs, archive) ?? [];
    const groups = Array.isArray(programs) ? programs.map(name => [name, [name]]) : Object.entries(programs);
    return groups.map(([name, commands]) => ({
        name, commands, file: archive.dir + '/bin/' + name + (archive.machine.executableSuffix ?? ''),
    }));
}

const extensionsOf = spec => [spec.extension, ...spec.providers, ...spec.adapters.map(adapter => adapter.extension)];
const codeOfAll = (config, extensions) => extensions.map(extension => [extension.name, extension.options, codeOf(extension, config.paths.output),
    extension.root ? undefined : extension]);

// A loader also serves optional addons built on other runners. Read each platform's library
// settings from its own dependency graph, without requiring its archives on this machine.
async function loaderTargets(config, outputs, spec, base, jobs) {
    const configs = new Map(jobs.map(job => [job.platform, job.config]));
    const available = [];
    for (const target of config.targets) {
        const item = targetOf(target, config);
        if (outputFor(outputs, item) !== spec) continue;
        item.package = spec.packaged({ ...base, ...item });
        if (item.package && !configs.has(item.platform)) {
            configs.set(item.platform, await loadConfig(config.paths.project, undefined, {
                platform: item.platform, source: projectOf(config).config,
            }));
        }
        item.env = getData(configs.get(item.platform) ?? config, 'env', target);
        available.push(item);
    }
    return available;
}

// A shell may supply a build step that only handles its own files. It can run without a compiler or platform image until
// the project adds native inputs, and so can an output that would compile them in its own tree.
function hasNativeBuild(config, spec) {
    // Some products compile their own declared inputs independently of the project's native tree.
    if (spec.native === false) return false;
    return spec.binding || config.library || config.allDependencies.length > 0
        || spec.adapters.some(adapter => adapter.sources.length || adapter.linkFlags.length)
        || declaredSources(config).length || config.paths.cmake !== config.paths.cliCMakeListsTxt || nativeFiles(config).length > 0;
}

export async function buildOutput(config, pending, params, { rebuildOption, bindImports, jobs = [], plans = [], assembly, pageBridges, objects = new Map(), programsOnly = false } = {}) {
    const { paths } = config;
    const selected = getBuildTargets(config, params).filter(target => target.output && params.output.includes(target.output));
    if (!selected.length) return false;
    const outputs = outputsOf(config.extensions);
    const groups = new Map();
    for (const target of selected) {
        const spec = outputFor(outputs, targetOf(target, config));
        if (!spec || (programsOnly && !spec.programs)) return false;
        if (!groups.has(spec)) groups.set(spec, []);
        groups.get(spec).push(target);
    }
    for (const [spec, targets] of groups) {
        const base = contextOf(config, spec);
        const extensions = extensionsOf(spec);
        const code = codeOfAll(config, extensions);
        const root = outputRoots(paths)[pageBridges ? 1 : 0] + spec.name;
        const contexts = await Promise.all(targets.map(async target => {
            const item = assembly
                ? assembly.targets.find(one => targetPathOf(one.target) === target.path)
                : { ...base, ...targetOf(target, config), work: root + '/' + target.path };
            const plan = plans.find(one => one.output.name === spec.name && one.platform === item.platform && one.buildType === item.buildType);
            if (plan) Object.assign(item, { forms: plan.forms, needs: plan.asked, number: plan.number });
            item.package = spec.packaged?.(item);
            item.compiles = ask(spec.compiles, item);
            item.image = ask(spec.image, item);
            target.outputFlags = ask(spec.compileFlags, item);
            item.inputs = await ask(spec.inputs, item) ?? [];
            target.compileInputs = target.outputFlags?.length ? item.inputs : [];
            return item;
        }));
        const available = spec.packaged && await loaderTargets(config, outputs, spec, base, jobs);
        const packaged = available && available.some(item => item.package);
        config.outputRoots = [...new Set([...(config.outputRoots ?? []), ...extensions.map(item => item.root), platformFor(config, targets[0]).extension.root,
            ...contexts.flatMap(item => item.inputs)].filter(Boolean))];
        const native = !assembly || hasNativeBuild(config, spec);
        if (native && !programsOnly && spec.build && !packaged) {
            await buildDependencies(config, { targetParams: params, rebuildOption });
            if (contexts.some(item => !item.compiles)) buildLib(config, params);
        }
        const entry = await spec.entry?.({ ...base, targets: contexts });
        const manifest = Boolean(bindImports && !spec.entry);
        for (const item of contexts) item.binding = await ask(spec.binding, item);
        const imports = contexts[0].binding?.imports;
        if (imports) {
            const work = root + '/imports-' + contexts[0].platform;
            fs.mkdirSync(work, { recursive: true });
            const { platform } = contexts[0];
            const roots = [paths.project, ...config.allDependencies.map(d => d.paths.project), ...paths.native];
            const stamp = () => computeInputStamp(roots, ['js', 'jsx', 'ts', 'tsx', 'mjs', 'cjs'], [
                paths.cli + '/../package.json', base.root + '/package.json',
                ...languageInputs({ roots, cache: paths.cache, runtime: true }),
            ], platform + getDependenciesStamp(config));
            await imports({
                ...base, platform, work, outDir: paths.output, stamp, bridges: getAllBridges.bind(null, config),
                source: contexts[0].compiles ? paths.cli + '/assets/cmake' : undefined,
                targets: targets.map((target, i) => ({
                    arch: contexts[i].arch, buildType: target.buildType, data: getData(config, 'data', target),
                })),
            });
        }
        const bound = pageBridges ? { headers: pageBridges.map(bridge => ({ bridge })), imports: new Map() } : imports ? { headers: getAllBridges(config).map(bridge => ({ bridge })), imports: new Map() }
            : spec.binding && await bridges(config, targets, entry?.hooks || manifest, outputs, jobs);
        const programs = [];
        const made = [];
        const data = {};
        for (const [index, target] of targets.entries()) {
            const item = contexts[index];
            Object.assign(item, { data: getData(config, 'data', target), env: getData(config, 'env', target), passEnv: getData(config, 'passEnv', target) });
            Object.assign(data, item.data);
            const work = item.work;
            if (native && !packaged && !programsOnly) {
                fs.mkdirSync(work, { recursive: true });
                Object.assign(item, tools(config, target, work, item.image));
            }
            if (programsOnly) {
                const own = programFiles(config, target);
                programs.push(...own);
                made.push(await publish({ work, outDir: paths.output, inputs: [code, own, stamps(own.map(p => p.file))] },
                    () => spec.programs({ ...item, programs: own })));
            } else {
                // A shell without native inputs still caches its declared inputs and staged files.
                const outDir = pageBridges ? paths.build : paths.output;
                made.push(packaged ? [] : await buildOne(config, spec, native ? target : null, item, bound, code, objects, outDir, assembly));
            }
            item.files = assembly ? made.at(-1) : made.at(-1).map(file => file.to);
        }
        if (pageBridges) continue;
        if (assembly) {
            if (bound) entryOf(config, entry, bound, spec.name, manifest);
            if (native) languages().forEach(language => language.packageTypes());
            continue;
        }
        const id = [spec.name, spec.extension.name, spec.extension.root, String(spec.assemble)].join('/');
        if (!pending.has(id)) pending.set(id, { base, root, spec, config, code, manifest, bound, available,
            programs: [], made: [], contexts: [], data: {} });
        const group = pending.get(id);
        group.programs.push(...programs);
        group.made.push(...made);
        group.contexts.push(...contexts);
        Object.assign(group.data, data);
        if (!programsOnly) languages().forEach(language => language.packageTypes());
    }
    return true;
}

// Build groups keep different compilers and different sets of architectures separate.
// One loader and one entry serve all the requested machines and threading modes.
export async function assembleOutputs(pending, useConfig, plans = []) {
    for (const { spec, config, base, root, contexts, available, data, programs, made, code, bound, manifest } of pending.values()) {
        useConfig(config);
        const outDir = config.paths.output;
        let assembled = [];
        if (spec.assemble) {
            // A debug-only run must not remove a release loader from a previous build.
            const types = [...new Set(contexts.map(item => item.buildType))].sort();
            const work = root + '/all-' + types.join('-');
            const targets = available ? available.map(other => contexts.find(item => item.machine.name === other.machine.name
                && item.threading === other.threading && item.buildType === other.buildType) ?? other) : contexts;
            const context = { ...base, work, outDir, targets, programs, data };
            // Each machine's libraries bring data of their own build, whose bytes can differ (PROJ's proj.db). Two that differ
            // on one machine are a mistake.
            const sources = contexts.map(item => Object.keys(item.data));
            const isFrom = (dirs, file) => dirs.some(dir => within(dir, file));
            const isAlike = (...files) => files.every(file => sources.some(dirs => isFrom(dirs, file)))
                && !sources.some(dirs => files.every(file => isFrom(dirs, file)));
            assembled = await publish({ work, outDir, isAlike, inputs: [code, context, made, stamps(Object.keys(data))] }, () => spec.assemble(context));
        }
        for (const plan of plans.filter(one => one.output.name === spec.name)) {
            const own = contexts.flatMap((item, i) => item.platform === plan.platform && item.buildType === plan.buildType
                ? made[i].map(file => ({ ...file, arch: item.arch })) : []);
            plan.files = [...own, ...assembled].filter(file => !file.meta?.platform || file.meta.platform === plan.platform)
                .map(({ file, arch, to, meta }) => ({ file, arch, name: to, ...meta }));
        }
        if (bound) entryOf(config, await spec.entry?.({ ...base, targets: contexts }), bound, spec.name, manifest);
    }
}

const within = (parent, child) => child === parent || child.startsWith(parent + '/');
const OWNED = new Set(['node_modules', '.git', '.crossbind']);

// A folder of the project, reached through no link, that neither a package manager, git nor crossbind keeps.
function folderOf(config, spec) {
    const { folder } = spec.into;
    const { project, output, build } = config.paths;
    const wrong = cause => new Error(`crossbind: ${spec.name}.into.folder must be a folder of the project, reached through no link and outside `
        + `node_modules, .git, .crossbind and the output folder, not ${folder}.`, { cause });
    let dir;
    try {
        dir = destination(project, folder);
    } catch (error) {
        throw wrong(error);
    }
    if (OWNED.has(upath.toUnix(folder).split('/')[0]) || within(dir, output) || within(output, dir) || within(build, dir)) throw wrong();
    return dir;
}

// After all of a run's builds, a product's step writes its folder of the project once. It sees every target of the
// config as its assembly would, with what the target's latest build made: in this run, in an earlier one, or nothing.
export async function writeInto(config, name, machine) {
    const { paths } = config;
    const outputs = outputsOf(config.extensions);
    const groups = new Map();
    for (const target of config.targets.filter(one => one.output === name)) {
        const spec = outputFor(outputs, targetOf(target, config));
        if (spec?.into) groups.set(spec, [...groups.get(spec) ?? [], target]);
    }
    for (const [spec, targets] of groups) {
        const base = contextOf(config, spec);
        const items = await Promise.all(targets.map(async target => {
            const item = { ...base, ...targetOf(target, config) };
            const work = productWork(config, spec, item);
            const record = recordOf(work);
            const isBuilt = Array.isArray(record?.files) && record.files.every(({ file, digest }) => fingerprint(file) === digest);
            return {
                ...item, work, data: getData(config, 'data', target), inputs: await ask(spec.inputs, item) ?? [],
                files: isBuilt ? record.made ?? [] : [], digests: isBuilt ? record.files.map(file => file.digest) : [],
            };
        }));
        const data = Object.assign({}, ...items.map(item => item.data));
        const work = upath.join(paths.build, 'into', spec.name);
        // The targets' names count: one added to the config has nothing built, and the folder lists it all the same.
        const key = [codeOfAll(config, extensionsOf(spec)), targets.map((target, i) => [target.path, items[i].files, items[i].digests]),
            stamps([...new Set(items.flatMap(item => item.inputs)), ...Object.keys(data)], paths.output), hostPlatform()];
        const { run } = services(config, machine, work);
        const given = items.map(({ inputs, digests, ...item }) => item);
        await publish({ work, outDir: folderOf(config, spec), inputs: key }, () => spec.into.files({ ...base, work, targets: given, data, run }));
    }
}
