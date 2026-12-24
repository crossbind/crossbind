import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// The config names Vite looks for, one of which a project whose page Vite builds with crossbind() has.
const CONFIGS = ['js', 'mjs', 'ts', 'cjs', 'mts', 'cts'].map((ext) => `vite.config.${ext}`);

// Vite's command is cli.js beside the entry of the package vite resolves to, also where a workspace maps vite to a package
// of Vite's API alone, which brings no command.
function viteOf(project) {
    try {
        const entry = createRequire(path.join(project, 'package.json')).resolve('vite');
        const cli = path.join(path.dirname(entry), 'cli.js');
        return fs.existsSync(cli) ? [process.execPath, cli] : ['vite'];
    } catch {
        return ['vite'];
    }
}

export default {
    owns: ({ project }) => CONFIGS.some((name) => fs.existsSync(path.join(project.root, name))),
    build: ({ project }) => [...viteOf(project.root), 'build'],
    // Vite would clear the terminal of what crossbind printed before it, as a preview's QR code.
    serve: ({ project, port, host }) => [...viteOf(project.root), '--port', port, '--strictPort', '--host', host, '--clearScreen', 'false'],
};
