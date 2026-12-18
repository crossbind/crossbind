import { entryFrom, pathFs, runtimeFile, wasmModule } from '@crossbind/extension-wasm/link';

const node = wasmModule({
    output: 'node', hasThreads: true, inNode: true, settings: ['WASMFS', 'NODE_HOST_ENV=1', 'ENVIRONMENT=node'],
    start: { paths: pathFs('`${__dirname}/`', '`${__dirname}/data`') },
    entry: entryFrom((file) => ({
        file: 'node/wasm.mjs', imports: ["import { createRequire } from 'node:module';", `const boot = createRequire(import.meta.url)(${JSON.stringify(file + '.js')});`], config: 'config',
    }), 'node', { hooks: true }),
});

node.binding.nodeDev = { platform: 'wasm', format: 'wasm' };

export default (options = {}) => ({
    name: 'node',
    contract: 13, root: import.meta.dirname,
    options,
    outputs: { node },
    adapters: [{
        output: 'node', module: runtimeFile('adapters/fs-node.js'), sources: ['node.cpp'],
        linkFlags: ['-Wl,--wrap=__wasi_fd_sync', '-Wl,--wrap=__syscall_fdatasync'],
    }],
});
