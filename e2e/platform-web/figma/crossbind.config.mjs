import figma from '@crossbind/extension-figma';
import { pluginWasm } from '../plugin-tools.mjs';

export default {
    extensions: [figma({ root: import.meta.dirname, source: 'page', wasm: pluginWasm })],
    platforms: ['wasm'], output: 'figma', outDir: 'dist',
};
