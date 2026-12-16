import fs from 'node:fs';
import path from 'node:path';

const CONFIGS = ['mjs', 'ts', 'js', 'cjs', 'mts', 'cts'].map((ext) => `rsbuild.config.${ext}`);

export default {
    owns: ({ project }) => CONFIGS.some((name) => fs.existsSync(path.join(project.root, name))),
    build: () => ['rsbuild', 'build'],
    serve: ({ port, host }) => ['rsbuild', 'dev', '--port', port, '--strict-port', '--host', host],
};
