// A program of the project's main(). A packager gets a folder for each machine: the program under the project's name, its data
// beside it.
import fs from 'node:fs';
import { cmake } from 'crossbind/kit';
import { fileOf, startersOf } from './starters.js';

// Command starters run on Node hosts, including those supplied by other platform extensions.
const desktop = new Set(['macos', 'windows', 'linux', 'aix', 'cygwin', 'darwin', 'freebsd', 'haiku', 'netbsd', 'openbsd', 'sunos', 'win32']);
const endingOf = ({ os }) => (os === 'windows' ? '.exe' : '');
const foldersOf = ({ project, targets, data, work }) => Object.fromEntries(targets.filter(({ files, forms, buildType }) => files?.length && forms.includes('executable') && buildType === 'release').map((target) => {
    const folder = `${work}/${project.name}-${target.machine.name}`;
    fs.rmSync(folder, { recursive: true, force: true });
    fs.cpSync(`${target.work}/${target.files[0]}`, `${folder}/${project.name}${endingOf(target.machine)}`);
    Object.entries(data).forEach(([from, to]) => fs.cpSync(from, `${folder}/data/${to}`, { recursive: true }));
    return [folder, { form: 'executable', platform: target.platform, arch: target.arch }];
}));

const executable = {
    runsOn: ({ machine: { os, vendor } }) => vendor === 'apple' ? os === 'macos' : desktop.has(os),
    forms: { any: ['executable'] },
    build(context) {
        const { project, machine, buildType, link, work } = context;
        const file = `${project.name}.${machine.name}${buildType === 'debug' ? '.debug' : ''}${endingOf(machine)}`;
        fs.rmSync(`${work}/${file}`, { force: true });
        cmake({ ...context, source: `${import.meta.dirname}/command`, args: [`-DCROSSBIND_COMMAND_FILE=${file}`, `-DCROSSBIND_LINK_ARGS=${link.join(';')}`, `-DCROSSBIND_STATIC=${machine.variant === 'musl' ? 'ON' : 'OFF'}`] });
        return [file];
    },
    programs: ({ programs, machine }) => Object.fromEntries(programs.map(({ name, file }) => [file, `${name}.${machine.name}${endingOf(machine)}`])),
    assemble: (context) => ({
        ...Object.fromEntries(Object.entries(context.data).map(([from, to]) => [from, `data/${to}`])),
        ...foldersOf(context),
        ...startersOf(context, (name, command) => [
            "const ending = process.platform === 'win32' ? '.exe' : '';",
            `const file = ${fileOf(`${name}.\${process.platform}-\${process.arch}\${ending}`)};`,
            `const { status, error } = spawnSync(file, process.argv.slice(2), { argv0: '${command}', stdio: 'inherit' });`,
        ]),
    }),
};

export default (options = {}) => ({ name: 'executable', contract: 13, root: import.meta.dirname, options, outputs: { executable } });
