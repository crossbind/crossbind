import fs from 'node:fs';
import path from 'node:path';

const CONFIG_EXTENSIONS = ['js', 'mjs', 'cjs'];

export const configFileOf = (project) => CONFIG_EXTENSIONS.map((extension) => path.join(project, `crossbind.config.${extension}`))
    .find((candidate) => fs.existsSync(candidate));
