import vscode from '@crossbind/extension-vscode';
import { hostFiles } from '../package.mjs';

export default {
    name: 'crossbind-double',
    platforms: ['host', 'wasm'],
    output: 'vscode',
    outDir: '../dist',
    extensions: [vscode({ root: process.env.CROSSBIND_VSIX_SOURCE, files: ['LICENSE'], host: hostFiles, web: ['add.wasm'] })],
};
