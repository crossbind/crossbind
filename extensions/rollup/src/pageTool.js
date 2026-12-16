import fs from 'node:fs';
import path from 'node:path';

// The tool of the config the project has, Rollup's or Rolldown's. Neither has a dev server.
const toolsOf = ({ root }) => ['rolldown', 'rollup'].filter((name) => ['js', 'mjs', 'cjs', 'ts', 'mts', 'cts'].some((ext) => fs.existsSync(path.join(root, `${name}.config.${ext}`))));

export default {
    owns: ({ project }) => toolsOf(project),
    build: ({ name }) => [name, '-c'],
};
