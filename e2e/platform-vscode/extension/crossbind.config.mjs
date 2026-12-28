import { vscode } from '../package.mjs';

export default {
    name: 'crossbind-double',
    platforms: ['host', 'wasm'],
    output: 'vscode',
    outDir: '../dist',
    extensions: [{ name: 'vscode', root: import.meta.dirname, contract: 13, outputs: { vscode } }],
};
