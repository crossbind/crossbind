import fs from 'node:fs';
import path from 'node:path';

const CONFIGS = ['js', 'mjs', 'ts', 'mts', 'cjs', 'cts'].map((ext) => `next.config.${ext}`);

export default {
    owns: ({ project }) => CONFIGS.some((name) => fs.existsSync(path.join(project.root, name))),
    build: () => ['next', 'build'],
    serve: ({ port, host }) => ['next', 'dev', '--port', port, '--hostname', host],
};
