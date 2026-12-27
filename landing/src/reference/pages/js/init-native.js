export default {
    slug: 'js/init-native',
    title: 'initNative()',
    description: 'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.',
    lede: '`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build\'s `env`.',
    blocks: [
        { type: 'h2', id: 'model', text: 'The 30-second model' },
        {
            type: 'p',
            text: 'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { initNative, Native } from './native/native.h';

await initNative();
console.log(await Native.sample());`,
        },
        {
            type: 'p',
            text: 'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.',
        },

        { type: 'h2', id: 'where', text: 'Where it comes from' },
        {
            type: 'p',
            text: 'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { initNative, Matrix } from './native/Matrix.h';
import { Uuid } from 'cargo:uuid';
import { zlibVersion } from 'conan:zlib/zlib.h';

await initNative();`,
        },
        {
            type: 'p',
            text: 'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.',
        },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `import initNative from '../dist/my-app-wasm-wasm32-st-release.node.js';

const { Native } = await initNative();
console.log(Native.sample());`,
        },
        {
            type: 'p',
            text: 'A package publishes them under paths of its own, and a standalone package as its root:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { initNative, Matrix } from '@crossbind/example-lib-prebuilt-matrix/node/napi';
import { initNative as initZlib, crc32 } from '@crossbind/extension-zlib-standalone-napi';

await Promise.all([initNative(), initZlib()]);`,
        },

        { type: 'h2', id: 'options', text: 'Options' },
        {
            type: 'code',
            file: 'TypeScript',
            code: `initNative(opts?: InitOptions): Promise<Module>
initNative.terminate(): void`,
        },
        {
            type: 'p',
            text: 'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`useWorker`',
                    type: 'boolean',
                    text: 'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.',
                    default: '`true` where `Worker` exists, as in every browser',
                },
                {
                    name: '`workerUrl`',
                    type: 'string',
                    text: 'Browser, worker mode: the script the worker starts from.',
                    default: 'the loader script',
                },
                {
                    name: '`fs.opfs`',
                    type: 'boolean',
                    text: 'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.',
                    default: '`true` in an `mt` browser build, `false` in an `st` one',
                },
                {
                    name: '`env`',
                    type: 'object of strings',
                    text: 'Environment variables of the native process, merged over the build\'s. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.',
                    default: 'the build\'s `env`',
                },
                {
                    name: '`logHandler`',
                    type: '(text, \'stdout\') => void',
                    text: 'Receives each line the C++ writes to stdout.',
                    default: '`console.debug` with a `wasm stdout:` prefix',
                },
                {
                    name: '`errorHandler`',
                    type: '(text, \'stderr\') => void',
                    text: 'Receives each line written to stderr.',
                    default: '`console.error` with a `wasm stderr:` prefix',
                },
                {
                    name: '`onRuntimeInitialized`',
                    type: '(m) => void',
                    text: 'Runs once the runtime is ready, before the promise resolves.',
                },
                {
                    name: '`getWasmFunction`',
                    type: '() => WebAssembly.Module',
                    text: 'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.',
                },
                {
                    name: '`path`',
                    type: 'string',
                    text: 'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.',
                    default: 'the bundler\'s base; `/` on a plain page; the loader\'s folder in Node.js',
                },
                {
                    name: '`paths`',
                    type: '{ wasm, data, js, worker }',
                    text: 'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.',
                    default: 'the build\'s file names',
                },
            ],
        },
        {
            type: 'callout',
            tone: 'warn',
            title: 'Function options do not cross into a worker',
            text: 'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.',
        },
        { type: 'p', text: 'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`env`',
                    text: 'Environment variables. A value passed here replaces the process\'s own; a value from the build never does.',
                },
                {
                    name: '`addonPath`',
                    text: 'Where the addon is.',
                    default: 'next to the loader, or in its platform package',
                },
                {
                    name: '`dataPath`',
                    text: 'The data folder. It cannot change once the addon has started.',
                    default: '`data/` next to the loader',
                },
            ],
        },
        {
            type: 'p',
            text: 'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.',
        },
        { type: 'p', text: 'On React Native, `initNative()` takes no options; the build\'s `env` applies.' },

        { type: 'h2', id: 'module', text: 'The module' },
        {
            type: 'p',
            text: 'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).',
        },

        { type: 'h2', id: 'worker', text: 'Worker mode' },
        {
            type: 'p',
            text: 'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { initNative, Matrix } from './native/Matrix.h';

await initNative();

const a = await new Matrix(1210000, 1);
const result = await a.multiple(await new Matrix(1210000, 2));
console.log(await result.get(0));`,
        },
        {
            type: 'table',
            head: ['', 'useWorker: false', 'useWorker: true'],
            rows: [
                ['A call returns', 'the value', 'a promise of it'],
                ['`new X(...)` returns', 'the instance', 'a promise: write `await new X(...)`'],
                ['A returned `std::vector`', 'a vector object', 'a plain array'],
                ['A JavaScript function passed to C++', 'works', 'cannot cross into the worker'],
                ['Function options of `initNative`', 'apply', 'ignored'],
                [
                    'A path under `/opfs`',
                    'throws',
                    'works while `fs.opfs` is on and the browser supports OPFS',
                ],
            ],
        },
        {
            type: 'p',
            text: 'Set `dts: \'promise\'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.',
        },

        { type: 'h2', id: 'terminate', text: 'Stopping the module' },
        {
            type: 'p',
            text: 'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.',
        },
        {
            type: 'p',
            text: 'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.',
        },
        {
            type: 'p',
            text: 'The browser decides when the worker\'s code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `const job = m.convert(source, target);
stopButton.onclick = () => initNative.terminate();

try {
    await job;
} catch (error) {
    if (error.name !== 'AbortError') throw error;
    // Stopped. The next initNative() starts a new worker.
}`,
        },
        {
            type: 'p',
            text: 'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.',
        },

        { type: 'h2', id: 'logging', text: 'Logging and environment' },
        {
            type: 'p',
            text: 'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `const m = await initNative({
    useWorker: false,
    logHandler: (text) => myLogger.info(\`[wasm] \${text}\`),
    errorHandler: (text) => myLogger.error(\`[wasm] \${text}\`),
});`,
        },
        {
            type: 'p',
            text: 'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.',
        },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `const m = await initNative({
    env: { TMPDIR: '_CROSSBIND_DATA_PATH_/scratch' },
});`,
        },

        { type: 'h2', id: 'lifecycle', text: 'Object lifetime' },
        {
            type: 'p',
            text: 'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).',
        },

        { type: 'h2', id: 'types', text: 'TypeScript' },
        {
            type: 'p',
            text: 'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).',
        },

        { type: 'h2', id: 'pitfalls', text: 'Common pitfalls' },
        {
            type: 'ul',
            items: [
                '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.',
                '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.',
                '`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency\'s header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).',
                'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.',
                '`threading: \'mt\'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).',
                'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.',
            ],
        },
    ],
};
