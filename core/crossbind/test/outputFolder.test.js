import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import upath from 'upath';
import { beforeEach, afterEach, expect, test } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';

const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
let root;
beforeEach(() => {
    root = makeRoot();
    writeFiles(root, { 'package.json': { name: 'demo', type: 'module', version: '1.0.0' }, 'game.txt': 'one', 'machines.txt': 'small big' });
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

function run(args = [], env = {}) {
    return spawnSync(process.execPath, [cli, 'build', ...args], {
        cwd: root, encoding: 'utf8', timeout: 45000,
        env: { ...process.env, CROSSBIND_PLATFORM: '', CROSSBIND_BUILD_NUMBER: '', HOME: root, USERPROFILE: root, ...env },
    });
}
const build = (...args) => {
    const result = run(...args);
    expect(result.status, result.stderr + result.stdout).toBe(0);
};
const events = () => fs.readFileSync(root + '/.crossbind/events', 'utf8').trim().split('\n');
const read = (file) => fs.readFileSync(upath.join(root, file), 'utf8');

// A shell whose build makes one file per machine and build type, and whose folder step lists every target of the
// config with what its latest build made, which assemble then reads from the project's folder. The machines are in
// machines.txt, which is not the extension's code, and the folder in FOLDER.
const config = ({ compiles = false, native } = {}) => `import fs from 'node:fs';
const ext = (name, fields) => ({ name, root: import.meta.dirname, contract: 13, ...fields });
const note = text => fs.appendFileSync('.crossbind/events', text + '\\n');
const machines = Object.fromEntries(fs.readFileSync('machines.txt', 'utf8').trim().split(' ').map(arch => [arch, { os: 'desk', cpu: arch }]));
const platform = ext('desk', { platform: {
    machines, image: 'example.invalid/tools@sha256:' + '0'.repeat(64),
    toolchain() { throw new Error('unneeded compiler'); },
} });
const shell = ext('shell', { outputs: { shell: {
    runsOn: ({ platform }) => platform === 'desk',
    forms: { any: ['bundle'] }, product: { facts: () => ({}) }, compiles: ${compiles}, native: ${native},
    inputs: ({ project }) => [project.root + '/game.txt'],
    build({ arch, buildType, work, project, toolchain, args }) {
        note('built ' + arch + '.' + buildType + (toolchain || args ? ' natively' : ''));
        fs.writeFileSync(work + '/lib', arch + '.' + buildType + ':' + fs.readFileSync(project.root + '/game.txt', 'utf8'));
        return { lib: {} };
    },
    into: {
        folder: process.env.FOLDER || 'plugins/shell',
        files({ targets, run }) {
            note('placed');
            const lines = targets.map(target => target.arch + '.' + target.buildType + ' ' + (target.files.lib ? fs.readFileSync(target.work + '/lib', 'utf8') : '-'));
            run([process.execPath, '-e', 'require("fs").writeFileSync("list.txt", process.argv[1])', lines.sort().join(',')]);
            const built = targets.filter(target => target.files.lib);
            return { 'list.txt': 'list.txt', ...Object.fromEntries(built.map(target => [target.work + '/lib', 'lib/' + target.arch + '.' + target.buildType])) };
        },
    },
    assemble({ project, work, buildType }) {
        note('assembled with ' + fs.readFileSync(project.root + '/plugins/shell/list.txt', 'utf8'));
        fs.writeFileSync(work + '/app', 'app');
        return { app: { name: 'demo-' + buildType + '.txt', form: 'bundle' } };
    },
} } });
export default { platforms: ['desk'], output: 'shell', extensions: [platform, shell], outDir: 'release' };`;

test('an output writes its folder of the project once, after all its builds and before its assembly, from every target of the config', () => {
    writeFiles(root, { 'crossbind.config.mjs': config() });
    build();
    expect(events().slice(0, 2).sort()).toEqual(['built big.release', 'built small.release']);
    expect(events().slice(2)).toEqual(['placed', 'assembled with big.debug -,big.release big.release:one,small.debug -,small.release small.release:one']);
    expect(read('plugins/shell/lib/small.release')).toBe('small.release:one');

    build();
    expect(events().slice(4)).toEqual(['assembled with big.debug -,big.release big.release:one,small.debug -,small.release small.release:one']);

    // Targets this run does not build come from their last build.
    build(['-b', 'debug']);
    expect(events().slice(7)).toEqual(['placed',
        'assembled with big.debug big.debug:one,big.release big.release:one,small.debug small.debug:one,small.release small.release:one']);
    expect(read('plugins/shell/lib/small.release')).toBe('small.release:one');

    writeFiles(root, { 'game.txt': 'two' });
    build(['-b', 'release,debug']);
    expect(events().slice(9).filter(event => event.startsWith('built'))).toHaveLength(4);
    expect(events().slice(9).filter(event => !event.startsWith('built'))).toEqual(['placed',
        'assembled with big.debug big.debug:two,big.release big.release:two,small.debug small.debug:two,small.release small.release:two',
        'assembled with big.debug big.debug:two,big.release big.release:two,small.debug small.debug:two,small.release small.release:two']);
}, 90000);

test('a target added to the config writes the folder again, though no build changed', () => {
    writeFiles(root, { 'crossbind.config.mjs': config(), 'machines.txt': 'small' });
    build();
    expect(read('plugins/shell/list.txt')).toBe('small.debug -,small.release small.release:one');
    writeFiles(root, { 'machines.txt': 'small big' });
    build(['-a', 'small']);
    expect(events().filter(event => event.startsWith('built'))).toEqual(['built small.release']);
    expect(events().filter(event => event === 'placed')).toHaveLength(2);
    expect(read('plugins/shell/list.txt')).toBe('big.debug -,big.release -,small.debug -,small.release small.release:one');
}, 60000);

test.each(['/plugins', '../plugins', '.', 'plugins/../release', 'node_modules/shell', '.git/shell', '.crossbind/shell', 'release', 'release/shell'])(
    'stops at %s, a folder the step may not write', (folder) => {
        writeFiles(root, { 'crossbind.config.mjs': config() });
        const result = run([], { FOLDER: folder });
        expect(result.status).not.toBe(0);
        expect(result.stderr).toContain('crossbind: shell.into.folder must be a folder of the project');
        expect(fs.existsSync(upath.join(root, 'plugins'))).toBe(false);
    }, 30000);

test.skipIf(process.platform === 'win32')('stops at a folder reached through a link', () => {
    writeFiles(root, { 'crossbind.config.mjs': config(), 'elsewhere/keep.txt': 'keep' });
    fs.symlinkSync(upath.join(root, 'elsewhere'), upath.join(root, 'plugins'));
    const result = run();
    expect(result.status).not.toBe(0);
    expect(result.stderr).toContain('crossbind: shell.into.folder must be a folder of the project');
    expect(fs.readdirSync(upath.join(root, 'elsewhere'))).toEqual(['keep.txt']);
}, 30000);

test('an output that compiles its tree with the project\'s builds nothing natively in a project without native code', () => {
    writeFiles(root, { 'crossbind.config.mjs': config({ compiles: true }), 'machines.txt': 'small' });
    build();
    expect(events().filter(event => event.startsWith('built'))).toEqual(['built small.release']);
}, 30000);

test('a product that owns its inputs builds and caches only those files even beside native code', () => {
    // A separate extension package keeps project sources out of the extension's own code stamp.
    writeFiles(root, {
        'crossbind.config.mjs': config({ native: false }).replace('root: import.meta.dirname', "root: import.meta.dirname + '/tool'"),
        'tool/package.json': { name: 'tool', version: '1.0.0', keywords: ['crossbind-extension'] },
        'machines.txt': 'small',
        'src/native/other.cpp': '#error unrelated',
    });
    build();
    writeFiles(root, { 'src/native/other.cpp': '#error changed' });
    build();
    expect(events().filter(event => event.startsWith('built'))).toEqual(['built small.release']);
    writeFiles(root, { 'game.txt': 'changed' });
    build();
    expect(read('plugins/shell/lib/small.release')).toBe('small.release:changed');
}, 30000);
