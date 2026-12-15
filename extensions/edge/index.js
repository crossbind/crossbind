import { entryFrom, pathFs, wasmModule } from '@crossbind/extension-wasm/link';

const edge = wasmModule({
    output: 'edge', settings: ['ENVIRONMENT=web', 'EXPORT_NAME=Module2'],
    start: { paths: pathFs("''", "'/crossbind'") },
    entry: entryFrom((file) => ({ file: 'edge/wasm.mjs', imports: [`import boot from ${JSON.stringify(file + '.js')};`, `import wasm from ${JSON.stringify(file + '.wasm')};`], config: '{ getWasmFunction: () => wasm, ...config }' }), 'edge'),
});

export default (options = {}) => ({ name: 'edge', contract: 13, root: import.meta.dirname, options, outputs: { edge } });
