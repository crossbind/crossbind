import fs from 'node:fs';
import upath from 'upath';
import getLinkInputs from '../actions/getLinkInputs.js';
import getData from '../actions/getData.js';
import execute from '../actions/run.js';
import { EMBIND_ABI_DIR } from '../utils/embindAbi.js';
import { buildLinkLibArgs } from '../utils/linkLayout.js';
import { platformFor, toolchainFor } from '../config/platforms.js';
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

export function tools(config, target, work, image) {
    const toolchain = toolchainFor(config, target);
    function run(argv, options = {}) {
        if (!Array.isArray(argv) || !argv[0] || !argv.every(arg => typeof arg === 'string')) throw new Error('crossbind: run needs a program and its arguments.');
        const env = { ...toolchain.buildEnv, ...options.env };
        const params = Object.entries(env).flatMap(([key, value]) => ['-e', key + '=' + value]);
        return execute(config, argv[0], argv.slice(1), null, target, {
            fromRecipe: true, console: !options.isRead, exclusive: options.isHeavy, workdir: options.in ?? work, params,
            mounts: options.mounts, secrets: options.secrets, hasNetwork: options.hasNetwork, image: options.image === undefined ? image : options.image,
        });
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
    const objects = (files, flags = []) => files.map(file => {
        const c = file.endsWith('.c');
        const args = [c ? toolchain.buildEnv.CC : toolchain.buildEnv.CXX,
            ...toolchain.compileFlags.filter(flag => !c || flag !== '-fwasm-exceptions'),
            ...(release ? ['-O3', '-DNDEBUG'] : ['-g']), ...(c ? [] : ['-std=gnu++20']), ...flags, '-c', file];
        const object = upath.join(directory, hash([args, toolchain.buildEnv, image]).slice(0, 24) + '.o');
        sources.push({ object, args, digest: fingerprint(file) });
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
        ...objects(spec.adapters.flatMap(adapter => adapter.sources)),
        ...(binding ? objects(language.sources(isWasm(machine) ? 'web' : 'native'), [...binding.compileFlags ?? [], '-I' + EMBIND_ABI_DIR + '/include']) : []),
        ...buildLinkLibArgs(ordered, { ...inputs, forceLoad: linker.isEachWhole }),
        ...(binding ? keepFlags : []),
        ...stack,
        ...(binding && config.excludedDependencies?.length ? linker.withoutLibrary ?? [] : []),
        ...(binding ? isWasm(machine) ? language.wasmFlags : language.systemLibs : []),
        ...own,
        ...spec.adapters.flatMap(adapter => adapter.linkFlags),
    ];
    const extras = objects(native);
    return {
        link, toolchain: { ...toolchain, linkFlags: [...extras, ...toolchain.linkFlags] },
        inputs: [sources, ordered.map(file => fingerprint(file))],
        // Share only successful compilations from this invocation. A previous invocation
        // may have used different headers even when the source itself has not changed.
        compile(compiled) {
            for (const { object, args, digest } of sources) {
                if (compiled.get(object) === digest && fs.existsSync(object)) continue;
                fs.mkdirSync(directory, { recursive: true });
                run([...args, '-o', object], { in: directory });
                compiled.set(object, digest);
            }
        },
    };
}
