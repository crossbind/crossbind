import fs from 'node:fs';
import path from 'node:path';

// The tool of the config the project has, Rollup's or Rolldown's. Neither has a dev server.
const toolOf = ({ root }) => ['rolldown', 'rollup'].find((name) => ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts'].some((ext) => fs.existsSync(path.join(root, `${name}.config.${ext}`))));

export default {
    owns: ({ project }) => Boolean(toolOf(project)),
    build: ({ project }) => [toolOf(project) ?? 'rollup', '-c'],
};
