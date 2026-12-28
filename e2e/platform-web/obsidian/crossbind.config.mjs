import path from 'node:path';
import { localPage } from '../page.mjs';
import { embedPlugin } from '../plugin-tools.mjs';

const obsidian = localPage({
    name: 'obsidian', folder: 'crossbind-file-count',
    source: path.join(import.meta.dirname, 'page'), files: ['manifest.json', 'main.js'],
    prepare: (directory, context) => embedPlugin(path.join(directory, 'main.js'), context),
});

export default { extensions: [obsidian], platforms: ['wasm'], output: obsidian.name, outDir: 'dist' };
