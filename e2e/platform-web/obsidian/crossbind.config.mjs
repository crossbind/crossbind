import path from 'node:path';
import { localPage } from '../page.mjs';
import { embedAdd } from '../wasm.mjs';

const obsidian = localPage({
    name: 'obsidian', folder: 'crossbind-file-count',
    source: path.join(import.meta.dirname, 'page'), files: ['manifest.json', 'main.js'],
    prepare: (directory, context) => embedAdd(path.join(directory, 'main.js'), context),
});

export default { extensions: [obsidian], platforms: ['wasm'], output: obsidian.name, outDir: 'dist' };
