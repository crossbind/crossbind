import fs from 'node:fs';
import upath from 'upath';
import getLinkInputs from '../actions/getLinkInputs.js';
import getData from '../actions/getData.js';
import execute from '../actions/run.js';
import { EMBIND_ABI_DIR } from '../utils/embindAbi.js';
import { buildLinkLibArgs } from '../utils/linkLayout.js';
import resetCMakeCacheForSource from '../utils/resetCMakeCacheForSource.js';
import { compilerKey, platformFor, toolchainFor } from '../config/platforms.js';
import { configureKey, configureOnce } from './configure.js';
import { fingerprint, hash } from './files.js';

const LINKERS = {
    wasm: {
        keep: (symbol) => `-Wl,--export=${symbol}`, stack: (size, isRelease) => [`-sSTACK_SIZE=${size}`, ...(isRelease ? [] : ['-sSTACK_OVERFLOW_CHECK=1'])],
        // The libraries that stay still refer to one left out: such a call aborts at run time.
        withoutLibrary: ['-sERROR_ON_UNDEFINED_SYMBOLS=0'],
    },
    apple: { keep: (symbol) => `-Wl,-u,_${symbol}`, isEachWhole: true, languageFirst: true },
    other: { keep: (symbol) => `-Wl,-u,${symbol}`, languageFirst: true },
};
const isWasm = ({ cpu }) => cpu.startsWith('wasm');
const SKIPPED = ['node_modules', '.git', '.crossbind'];
const C_FAMILY = /\.(?:c|cc|cpp|cxx|m|mm|h|hh|hpp|hxx|inc|inl|ipp)$/i;
const DIRECTIVE = /^[ \t]*#[ \t]*(?:include|include_next|import|embed)\b(.*)$/gm;
const SEARCH_FLAG = /^(?:-I|-F|-i[a-z]|--sysroot|-include|-imacros)/;

// Angle brackets, which a compile without include folders resolves in the toolchain alone, or a quoted name that never
// leaves the folder of the file naming it.
const isNear = rest => /^\s*<[^>]*>/.test(rest)
    || /^\s*"([^"]*)"/.test(rest) && !/^(?:[/\\]|[A-Za-z]:)|(?:^|[/\\])\.\.(?:[/\\]|$)/.test(rest.match(/"([^"]*)"/)[1]);

function staysInside(dir) {
    return fs.readdirSync(dir, { withFileTypes: true }).filter(entry => !SKIPPED.includes(entry.name)).every(entry => {
        const file = upath.join(dir, entry.name);
        if (entry.isDirectory()) return staysInside(file);
        return !entry.isFile() || !C_FAMILY.test(entry.name) || [...fs.readFileSync(file, 'utf8').matchAll(DIRECTIVE)].every(([, rest]) => isNear(rest));
    });
}

// An adapter's or a platform's own source can keep its object across builds while its folder and the compiler are as they
// were, when nothing it compiles can come from elsewhere: no include folders in its arguments, no include that leaves its
// folder.
export function keptStamp(file, args, compiler) {
    const dir = upath.dirname(file);
    return !args.some(arg => SEARCH_FLAG.test(arg)) && staysInside(dir) ? hash(['kept', compiler, fingerprint(dir)]) : null;
}

// Share successful compilations within an invocation. A previous invocation may have used other headers even when the
// source itself has not changed, so only an object with a stamp outlives it.
export function compileObjects(sources, compiled, directory, run) {
    for (const { object, args, digest, stamp } of sources) {
        const previous = compiled.get(object);
        if (previous && previous.digest === digest && previous.stamp === stamp && fs.existsSync(object)) continue;
        const stampFile = object + '.stamp';
        if (stamp && fs.existsSync(object) && fs.existsSync(stampFile) && fs.readFileSync(stampFile, 'utf8') === stamp) {
            compiled.set(object, { digest, stamp });
            continue;
        }
        fs.mkdirSync(directory, { recursive: true });
        fs.rmSync(stampFile, { force: true });
        run([...args, '-o', object], { in: directory });
        compiled.set(object, { digest, stamp });
        if (stamp) fs.writeFileSync(stampFile, stamp);
    }
}

export function tools(config, target, work, image) {
    const toolchain = toolchainFor(config, target);
    function run(argv, options = {}) {
        if (!Array.isArray(argv) || !argv[0] || !argv.every(arg => typeof arg === 'string')) throw new Error('crossbind: run needs a program and its arguments.');
        const workdir = options.in ?? work;
        const place = { image: options.image === undefined ? image : options.image, mounts: options.mounts };
        const source = argv[0] === 'cmake' && argv[1] && upath.resolve(workdir, argv[1]);
        const isProject = source && fs.existsSync(source + '/CMakeLists.txt');
        if (isProject) resetCMakeCacheForSource(config, workdir, source, target, place);
        const env = { ...toolchain.buildEnv, ...options.env };
        const params = Object.entries(env).flatMap(([key, value]) => ['-e', key + '=' + value]);
        const step = () => execute(config, argv[0], argv.slice(1), null, target, {
            fromRecipe: true, console: !options.isRead, exclusive: options.isHeavy, workdir, params,
            ...place, secrets: options.secrets, hasNetwork: options.hasNetwork,
        });
        if (!isProject || !options.reads) return step();
        configureOnce(workdir, configureKey(config, target, argv, { inputs: env, reads: [source, ...options.reads], image: place.image }), step);
    }
    return { toolchain, run };
}

// These are link inputs, not members of the project's archive. Compile each with the same
// optimization, language standard and assertions as the corresponding CMake build.
export function linkInputs(config, target, context, spec, binding, bridge) {
    const { machine, buildType, toolchain, image, run } = context;
    const directory = upath.join(config.paths.build, 'objects', target.path);
    const linker = isWasm(machine) ? LINKERS.wasm : machine.vendor === 'apple' ? LINKERS.apple : LINKERS.other;
    const inputs = getLinkInputs(config, target, { keepFlag: linker.keep, withBridge: Boolean(binding), bridge });
    const { libs, keepFlags, languageLink: language } = inputs;
    const ordered = linker.languageFirst && binding ? [...language.archives, ...libs.filter(lib => !language.archives.includes(lib))] : libs;
    const release = buildType === 'release';
    const sources = [];
    let compiler;
    const objects = (files, flags = [], isOwn = false) => files.map(file => {
        const c = file.endsWith('.c');
        const args = [c ? toolchain.buildEnv.CC : toolchain.buildEnv.CXX,
            ...toolchain.compileFlags.filter(flag => !c || flag !== '-fwasm-exceptions'),
            ...(release ? ['-O3', '-DNDEBUG'] : ['-g']), ...(c ? [] : ['-std=gnu++20']), ...flags, '-c', file];
        const object = upath.join(directory, hash([args, toolchain.buildEnv, image]).slice(0, 24) + '.o');
        sources.push({ object, args, digest: fingerprint(file), stamp: isOwn ? keptStamp(file, args, compiler ??= compilerKey(config, target)) : null });
        return object;
    });
    const { spec: platform, extension } = platformFor(config, target);
    const native = [platform.nativeDir ?? []].flat().flatMap(dir => {
        const root = upath.resolve(extension.root, dir);
        return fs.readdirSync(root).filter(file => /\.(c|cc|cpp|m|mm)$/.test(file)).map(file => upath.join(root, file));
    });
    const own = getData(config, 'linkFlags', target);
    const stack = binding && language.stack && linker.stack
        ? linker.stack(language.stack, release).filter(flag => !own.some(arg => arg.startsWith(flag.split('=')[0] + '='))) : [];
    const link = [
        ...objects(spec.adapters.flatMap(adapter => adapter.sources), platform.binding?.(own)?.flags ?? [], true),
        ...(binding ? objects(language.sources(isWasm(machine) ? 'web' : 'native'), [...binding.compileFlags ?? [], '-I' + EMBIND_ABI_DIR + '/include']) : []),
        ...buildLinkLibArgs(ordered, { ...inputs, forceLoad: linker.isEachWhole }),
        ...(binding ? keepFlags : []),
        ...stack,
        ...(binding && config.excludedDependencies?.length ? linker.withoutLibrary ?? [] : []),
        ...(binding ? isWasm(machine) ? language.wasmFlags : language.systemLibs : []),
        ...own,
        ...spec.adapters.flatMap(adapter => adapter.linkFlags),
    ];
    const extras = objects(native, [], true);
    return {
        link, toolchain: { ...toolchain, linkFlags: [...extras, ...toolchain.linkFlags] },
        inputs: [sources, ordered.map(file => fingerprint(file))],
        compile: compiled => compileObjects(sources, compiled, directory, run),
    };
}
