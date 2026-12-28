import path from 'node:path';
import { localPage } from '../page.mjs';
import { embedPlugin } from '../plugin-tools.mjs';

const figma = localPage({
    name: 'figma', source: path.join(import.meta.dirname, 'page'), files: ['manifest.json', 'code.js', 'ui.html'],
    prepare: (directory, context) => embedPlugin(path.join(directory, 'ui.html'), context),
});

export default { extensions: [figma], platforms: ['wasm'], output: 'figma', outDir: 'dist' };
