import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';

const cli = upath.resolve(import.meta.dirname, '../src/cli.js');
// An output whose library goes into a folder of the project, and a command that opens the project on it.
const config = `import fs from 'node:fs';
const ext = (name, fields) => ({ name, root: import.meta.dirname, contract: 13, ...fields });
const desk = ext('desk', { platform: {
    machines: { small: { os: 'desk', cpu: 'small' } }, image: 'example.invalid/tools@sha256:' + '0'.repeat(64),
    toolchain() { throw new Error('unneeded compiler'); },
} });
const shell = ext('shell', {
    opens: ['shell:options'],
    outputs: { shell: {
        runsOn: ({ platform }) => platform === 'desk', forms: { any: ['bundle'] },
        product: { facts() { throw new Error('no file is made, so no fact is asked'); } },
        inputs: ({ project }) => [project.root + '/src/native/lib.txt'],
        build({ work, project }) {
            fs.copyFileSync(project.root + '/src/native/lib.txt', work + '/lib');
            return { lib: {} };
        },
        ...(process.env.NO_FOLDER ? {} : { into: { folder: 'plugin', files: ({ targets }) => ({ [targets.find(one => one.files.lib).work + '/lib']: 'lib' }) } }),
        assemble() { throw new Error('assembled'); },
    } },
    commands: { dev: { help: 'opens the project', run: ({ dev }) => dev({
        output: 'shell', platform: 'desk', arch: 'small',
        async open({ file, given }) {
            console.log('OPEN ' + file + ' ' + fs.readFileSync('plugin/lib', 'utf8') + ' ' + given['shell:options'].map(one => one.name));
            let finish;
            const ended = new Promise(resolve => { finish = resolve; });
            return { ended, close() { console.log('CLOSED'); finish(0); }, update() {
                const text = fs.readFileSync('scene.txt', 'utf8');
                console.log('UPDATE ' + text);
                return text !== 'other';
            } };
        },
    }) } },
});
export default { platforms: ['desk'], output: 'shell', outDir: 'release', extensions: [desk, shell, ext('giver', { gives: { 'shell:options': 1 } })] };`;

let root, child, ended, log;
beforeEach(() => {
    root = makeRoot();
    writeFiles(root, {
        'package.json': { type: 'module', name: 'demo', version: '1.0.0' }, 'crossbind.config.mjs': config, 'scene.txt': 'one', 'src/native/lib.txt': 'first',
    });
});
afterEach(async () => {
    if (child.exitCode === null && !child.signalCode) child.kill();
    await ended;
    fs.rmSync(root, { recursive: true, force: true });
});
function launch(env = {}) {
    log = '';
    child = spawn(process.execPath, [cli, 'shell', 'dev'], { cwd: root, env: { ...process.env, HOME: root, USERPROFILE: root, ...env }, timeout: 25000 });
    ended = once(child, 'close').then(([code]) => code);
    for (const stream of [child.stdout, child.stderr]) stream.on('data', chunk => { log += chunk; });
}
const said = (text) => vi.waitFor(() => expect(log).toContain(text), { timeout: 8000, interval: 30 });
const events = () => log.split(/\r?\n/).filter(line => /^(?:OPEN|UPDATE|CLOSED)/.test(line));

test('dev without a form opens the project on its folder, hands it the edits it takes, and opens it anew for native code', async () => {
    launch();
    await said('OPEN undefined first giver');

    writeFiles(root, { 'scene.txt': 'two' });
    await said('UPDATE two');

    writeFiles(root, { 'src/native/lib.txt': 'second' });
    await said('OPEN undefined second giver');

    writeFiles(root, { 'scene.txt': 'other' });
    await vi.waitFor(() => expect(events()).toHaveLength(7), { timeout: 8000, interval: 30 });
    expect(events()).toEqual([
        'OPEN undefined first giver', 'UPDATE two', 'CLOSED', 'OPEN undefined second giver', 'UPDATE other', 'CLOSED', 'OPEN undefined second giver',
    ]);
}, 40000);

test('dev without a form needs an output that writes a folder of the project', async () => {
    launch({ NO_FOLDER: '1' });
    expect(await ended).not.toBe(0);
    expect(log).toContain('dev is told no form');
}, 30000);
