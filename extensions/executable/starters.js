// For package.json's `bin` a small file for each command, which starts the program under that command's name on any system,
// Windows too. `start` gives its lines, which set `status` and `error`.
import fs from 'node:fs';

export const startersOf = ({ programs, work }, start) => Object.fromEntries(programs.flatMap(({ name, commands }) => commands.map((command) => {
    fs.writeFileSync(`${work}/${command}.mjs`, [
        '#!/usr/bin/env node', "import { spawnSync } from 'node:child_process';", "import { fileURLToPath } from 'node:url';", '',
        ...start(name, command), 'if (error) throw error;', 'process.exitCode = status ?? 1;', '',
    ].join('\n'), { mode: 0o755 });
    return [`${command}.mjs`, `bin/${command}.mjs`];
})));
export const fileOf = (name) => `fileURLToPath(new URL(\`../${name}\`, import.meta.url))`;
