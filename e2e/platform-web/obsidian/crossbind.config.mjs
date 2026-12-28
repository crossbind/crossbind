import obsidian from '@crossbind/extension-obsidian';
import { pluginWasm } from '../plugin-tools.mjs';

export default {
    extensions: [obsidian({ root: import.meta.dirname, source: 'page', wasm: pluginWasm })],
    platforms: ['wasm'], output: 'obsidian', outDir: 'dist',
};
