import { openSyncHandles, runtimeFile, spawnPthreadsFromMainScript, wasmModule } from '@crossbind/extension-wasm/link';

const browser = wasmModule({
    output: 'browser', hasThreads: true, settings: ['WASMFS', 'ENVIRONMENT=web,webview,worker', 'EXPORT_NAME=Module2'],
    steps: [spawnPthreadsFromMainScript, openSyncHandles],
    start: { paths: { as: 'urlPath', file: runtimeFile('adapters/path-url.js') }, worker: { as: 'workerComlink', file: runtimeFile('adapters/worker-comlink.js') } },
});

export default (options = {}) => ({
    name: 'browser',
    contract: 13, root: import.meta.dirname,
    options,
    outputs: { browser: { ...browser, binding: { ...browser.binding, forPage: true } } },
    adapters: [{ output: 'browser', module: runtimeFile('adapters/fs-browser.js'), sources: ['browser.cpp'] }],
});
