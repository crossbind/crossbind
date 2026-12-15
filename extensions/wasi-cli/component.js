// A WASI component of the project's code, which `wasi-cli` and `wasi-http` share.
import fs from 'node:fs';

export const component = ({ ending = '', extra = () => [] } = {}) => ({
    runsOn: ({ machine }) => machine.os === 'wasi',
    build({
        project, machine, threading, buildType, toolchain, link, work, run,
    }) {
        const file = `${project.name}-${machine.name}-${threading}-${buildType}${ending}.wasm`;
        run([toolchain.buildEnv.CXX, ...toolchain.compileFlags, buildType === 'release' ? '-O3' : '-O0', ...extra(work), ...link, ...toolchain.linkFlags, '-o', file]);
        return [file];
    },
    programs: ({ programs }) => Object.fromEntries(programs.map(({ name, file }) => [file, `${name}.wasm`])),
    // What the program reads is in folders of the project's: the host has to say which of them it sees.
    assemble({ data, programs, targets, work }) {
        const files = Object.fromEntries(Object.entries(data).map(([from, to]) => [from, `data/${to}`]));
        if (!programs.length) return files;
        const { env, passEnv } = targets.find(target => target.files);
        files[import.meta.dirname + '/start.mjs'] = 'bin/crossbind-start.mjs';
        for (const { name, commands } of programs) for (const command of commands) {
            const options = { name, command, env, passEnv, data: Object.values(data) };
            const file = command + '.mjs';
            fs.writeFileSync(work + '/' + file, [
                '#!/usr/bin/env node', "import { start } from './crossbind-start.mjs';",
                'start(' + JSON.stringify(options) + ');', '',
            ].join('\n'), { mode: 0o755 });
            files[file] = 'bin/' + file;
        }
        return files;
    },
});
