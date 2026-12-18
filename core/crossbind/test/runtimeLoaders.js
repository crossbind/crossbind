// Each runtime's loader, imported as `boot`, and the config it boots with; the binaries sit in dist, one
// directory above the entry.
export const ENTRY_RUNTIMES = {
    // The Node-API loader and the Node wasm build are both CommonJS.
    node: (loader) => ({
        imports: ["import { createRequire } from 'node:module';", `const boot = createRequire(import.meta.url)('../${loader}');`],
        config: 'config',
    }),
    // Edge runtimes cannot compile WebAssembly from bytes, so the binary is a module import their bundler resolves.
    edge: (loader, wasm) => ({
        imports: [`import boot from '../${loader}';`, `import wasm from '../${wasm}';`],
        config: '{ getWasmFunction: () => wasm, ...config }',
    }),
};
