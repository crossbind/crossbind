// The link of a module with Emscripten, which `browser`, `edge` and `node` share: each says what is its own.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import commonjs from '@rollup/plugin-commonjs';
import { nodeResolve } from '@rollup/plugin-node-resolve';
import virtual from '@rollup/plugin-virtual';
import { rollup } from 'rollup';
import { minify } from 'terser';
import { guardBigIntArguments, guardEmbindArguments } from './glue/embindArgumentGuards.js';
import { separateCallArguments } from './glue/embindCallArguments.js';
import { cleanUpFailedCalls } from './glue/embindFailedCalls.js';
import { releaseOwnedHandles } from './glue/embindObjectLifetime.js';
import { emptyOptionalAsNull } from './glue/embindOptional.js';
import { keepPointerOwners } from './glue/embindPointerOwners.js';
import { letCallsWait } from './glue/jspiLoader.js';
import { isJspi } from './index.js';

export { openSyncHandles } from './glue/opfsSyncHandles.js';
export { spawnPthreadsFromMainScript } from './glue/pthreadMainScript.js';

export const runtimeFile = (file) => fileURLToPath(import.meta.resolve(`crossbind/runtime/${file}`)).replaceAll('\\', '/');
const glueSteps = [guardBigIntArguments, guardEmbindArguments, separateCallArguments, cleanUpFailedCalls, releaseOwnedHandles, keepPointerOwners, emptyOptionalAsNull];
const NODE_MODULES = ['fs', 'path', 'crypto', 'buffer', 'stream', 'string_decoder', 'util', 'os'];
const emptyModules = Object.fromEntries([...NODE_MODULES.flatMap((name) => [name, `node:${name}`]), 'node:module', 'node:worker_threads', 'ws']
    .map((name) => [name, 'export default {};']));
const SETTINGS = ['WASM=1', 'MODULARIZE=1', 'DYNAMIC_EXECUTION=0', 'RESERVED_FUNCTION_POINTERS=200', 'ALLOW_MEMORY_GROWTH=1', 'GROWABLE_ARRAYBUFFERS=0', 'FORCE_FILESYSTEM=1',
    'EXPORTED_RUNTIME_METHODS=["FS", "ENV", "getExceptionMessage"]', 'EXPORT_EXCEPTION_HANDLING_HELPERS'];
// What calls that wait need: calls.cpp, and the linker told what of libc it replaces. Without threads that is the locks,
// which are empty there, and with threads the places where a thread blocks.
const CALLS = fileURLToPath(new URL('./calls.cpp', import.meta.url)).replaceAll('\\', '/');
const REPLACED = {
    st: ['pthread_cond_wait', 'pthread_cond_signal', 'pthread_cond_broadcast', 'pthread_rwlock_rdlock', 'pthread_rwlock_wrlock', 'pthread_rwlock_tryrdlock',
        'pthread_rwlock_trywrlock', 'pthread_rwlock_unlock', 'emscripten_thread_sleep'],
    mt: ['emscripten_futex_wait', 'emscripten_proxy_sync_with_ctx', 'pthread_spin_lock', '__cxa_thread_atexit'],
};
const callsFor = (threading) => [CALLS, ...['pthread_getspecific', 'pthread_setspecific', ...REPLACED[threading]].map((name) => `-Wl,--wrap=${name}`)];
const WITH_THREADS = ['PTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)', 'PTHREAD_POOL_SIZE_STRICT=2'];

// A page downloads its loader, so a release one is minified as Emscripten minifies its own part: names and spaces only, no
// rewriting of the code itself, and licence comments stay.
export async function minifyLoader(code) {
    return (await minify(code, { compress: false, mangle: true, format: { comments: 'some' } })).code;
}

// A loader that a step does not recognise would run with the fault that the step mends.
export const mendLoader = (glue, steps) => steps.reduce((loader, step) => {
    const { text, missed } = step(loader);
    if (missed === true || missed.length) {
        throw new Error(`crossbind: Emscripten wrote a loader that crossbind does not recognise (${[step.name, missed].flat().filter((part) => part !== true).join(' ')}). `
            + 'Build with the Emscripten of crossbind\'s own image.');
    }
    return text;
}, glue);

async function bundle(input, file, plugins, output) {
    const made = await rollup({ input, plugins, onwarn: () => {} });
    try {
        await made.write({ file, ...output });
    } finally {
        await made.close();
    }
}

// The JavaScript around a module: how the output finds its files and runs it in a worker, its own business, then the
// adapters for where it runs, ours and an outsider's alike.
const runtimeOf = ({ paths, worker }, adapters) => {
    const parts = adapters.map((file, i) => ({ as: `part${i}`, file }));
    return [
        "import Module from 'crossbind/module';", "import systemConfig from 'crossbind/systemConfig';",
        `import { createInitCrossbind, composeAdapters } from ${JSON.stringify(runtimeFile('core.js'))};`,
        ...[{ as: paths.as, file: paths.file }, ...parts, ...(worker ? [worker] : [])].map(({ as, file }) => `import ${as} from ${JSON.stringify(file)};`),
        `const adapter = composeAdapters([${[paths.made ?? paths.as, ...parts.map(({ as }) => as)].join(', ')}]);`,
        '', `export default createInitCrossbind({\n    Module,\n    systemConfig,\n    adapter,\n${worker ? `    worker: ${worker.as},\n` : ''}});`,
    ].join('\n');
};
export const pathFs = (prefix, data) => ({ as: 'pathFs', file: runtimeFile('adapters/path-fs.js'), made: `pathFs({ defaultPathPrefix: ${prefix}, dataPath: ${data} })` });
const configOf = ({ project, threading, env }, name) => `export default {
        env: ${JSON.stringify(env)},
        useWorker: !!globalThis.Worker,
        general: {
            name: ${JSON.stringify(project.name)},
        },
        fs: {
            opfs: ${threading === 'mt'},
        },
        paths: {
            wasm: ${JSON.stringify(name + '.wasm')},
            data: ${JSON.stringify(name + '.data.txt')},
            worker: ${JSON.stringify(name + '.js')},
            js: ${JSON.stringify(name + '.js')},
        }
    }`;
const moduleOf = ({ project, machine, threading, buildType }, output) => `${project.name}-${machine.name}-${threading}-${buildType}.${output}`;

export const wasmModule = ({
    output, hasThreads = false, settings, start, steps = [], inNode = false, entry,
}) => ({
    runsOn: ({ machine, threading }) => machine.os === 'emscripten' && (hasThreads || threading === 'st'),
    binding: {},
    async build(context) {
        const {
            threading, buildType, toolchain, link, data, adapters, work, run,
        } = context;
        const name = moduleOf(context, output);
        const isRelease = buildType === 'release';
        const canWait = link.some(isJspi);
        run([toolchain.buildEnv.CXX, '-lembind', ...toolchain.compileFlags, ...(isRelease ? ['-O3'] : []), ...(canWait ? callsFor(threading) : []), ...link,
            ...toolchain.linkFlags.filter(flag => !toolchain.compileFlags.includes(flag)),
            ...[...SETTINGS, ...(threading === 'mt' ? WITH_THREADS : []), ...settings].map((setting) => `-s${setting}`), '-o', `${name}.js`,
            ...(inNode ? [] : Object.entries(data).flatMap(([from, to]) => ['--preload-file', `${from.replaceAll('@', '@@')}@/crossbind/${to}`])),
        ]);
        const glue = `${work}/${name}.js`;
        const loader = mendLoader(fs.readFileSync(glue, 'utf8'), [...steps, ...glueSteps]);
        fs.writeFileSync(glue, canWait ? letCallsWait(loader, { hasThreads: threading === 'mt' }) : loader);
        await bundle('runtime', glue, [
            virtual({ runtime: runtimeOf(start, adapters), 'crossbind/systemConfig': configOf(context, name), 'crossbind/module': `export { default } from ${JSON.stringify(glue)};` }),
            ...(inNode ? [nodeResolve(), commonjs()] : [virtual(emptyModules), nodeResolve(), commonjs({ transformMixedEsModules: true, ignoreTryCatch: 'remove' })]),
        ], { format: 'umd', name: 'initNative' });
        if (isRelease && !inNode) fs.writeFileSync(glue, await minifyLoader(fs.readFileSync(glue, 'utf8')));
        // Emscripten fetch expects the browser's XMLHttpRequest. Resolve the polyfill from the Node consumer.
        if (inNode && link.some(flag => /^(?:-s)?FETCH(?:=1)?$/.test(flag))) {
            fs.appendFileSync(glue, "\nvar XMLHttpRequest = require('xhr2');\n");
        }
        if (inNode || !Object.keys(data).length) return [`${name}.js`, `${name}.wasm`];
        fs.renameSync(`${work}/${name}.data`, `${work}/${name}.data.txt`);
        return [`${name}.js`, `${name}.wasm`, `${name}.data.txt`];
    },
    // The .js files are CommonJS, which a "type": "module" package would load as ESM.
    assemble({ data, work, outDir }) {
        const isScoped = output === 'browser' || (fs.existsSync(`${outDir}/package.json`) && !fs.existsSync(`${work}/package.json`));
        if (!isScoped) fs.writeFileSync(`${work}/package.json`, '{\n    "type": "commonjs"\n}\n');
        return { ...(isScoped ? {} : { 'package.json': 'package.json' }), ...(inNode ? Object.fromEntries(Object.entries(data).map(([from, to]) => [from, `data/${to}`])) : {}) };
    },
    entry,
});
// A runtime's entry loads its single-thread wasm32 release build.
export const entryFrom = (form, output, { hooks = false } = {}) => (context) => {
    const target = context.targets.find(({ arch, threading, buildType }) => arch === 'wasm32' && threading === 'st' && buildType === 'release');
    // The binary can still bind imports without replacing a published entry.
    return target ? { hooks, ...form(`../${moduleOf({ ...context, ...target }, output)}`) } : { hooks };
};
