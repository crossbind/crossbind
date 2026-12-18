import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';

// What closing the app ran, by platform, device and app.
const ended = [];
vi.mock('../../../extensions/app/src/actions/iosSimulator.js', async (original) => ({
    ...await original(),
    endInSimulator: vi.fn((device, id) => ended.push(['ios', device, id])),
}));
vi.mock('../../../extensions/app/src/actions/androidDevice.js', async (original) => ({
    ...await original(),
    endOnDevice: vi.fn((serial, id) => ended.push(['android', serial, id])),
}));

const { default: openOnPhone } = await import('../../../extensions/app/src/actions/openOnPhone.js');

// The project's own crossbind, stood in for: it notes its arguments, folder and simctl variables, says what `said` gives, writes the
// opened app's facts where --json asks unless it is to fail first, says what the page logs, and ends with `code`.
const STAND_IN = `const fs = require('node:fs');
const args = process.argv.slice(2);
const at = (flag) => args[args.indexOf(flag) + 1];
const simctl = Object.fromEntries(Object.entries(process.env).filter(([key]) => key.startsWith('SIMCTL_CHILD_')));
fs.writeFileSync(__dirname + '/called.json', JSON.stringify({ args, cwd: process.cwd(), simctl }));
const run = JSON.parse(fs.readFileSync(__dirname + '/run.json', 'utf8'));
process.stdout.write(run.said);
if (run.fails) { process.stderr.write(run.fails); process.exit(1); }
fs.writeFileSync(at('--json'), JSON.stringify({ id: 'dev.demo', device: 'emulator-5554', file: '/release/app-debug.apk' }));
process.stdout.write('the page logged this\\n');
setTimeout(() => process.exit(run.code), run.waitMs ?? 300);
`;

let root;
function project(run) {
    const cli = upath.join(root, 'node_modules', 'crossbind');
    fs.mkdirSync(upath.join(cli, 'src'), { recursive: true });
    fs.writeFileSync(upath.join(root, 'package.json'), JSON.stringify({ name: 'demo', private: true }));
    fs.writeFileSync(upath.join(cli, 'package.json'), JSON.stringify({ name: 'crossbind', bin: { crossbind: './src/cli.js' } }));
    fs.writeFileSync(upath.join(cli, 'src', 'cli.js'), STAND_IN);
    fs.writeFileSync(upath.join(cli, 'src', 'run.json'), JSON.stringify(run));
}
const called = () => JSON.parse(fs.readFileSync(upath.join(root, 'node_modules', 'crossbind', 'src', 'called.json'), 'utf8'));
const read = (stream) => {
    let text = '';
    stream.on('data', (chunk) => { text += chunk; });
    return () => text;
};

beforeEach(() => {
    root = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-open-on-phone-'))));
    ended.length = 0;
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

describe('an app a script opens on a phone', () => {
    test('opens through the project\'s own crossbind app open, with the facts of the app it opened, and relays all it said from its first line', async () => {
        project({ said: 'building demo\n', code: 3 });

        const opened = await openOnPhone(root, 'android', { id: 'dev.demo', clean: true, file: '/release/app-debug.apk' });
        const out = read(opened.child.stdout);
        const code = await new Promise((done) => { opened.child.once('exit', done); });

        expect({ id: opened.id, device: opened.device, file: opened.file }).toEqual({ id: 'dev.demo', device: 'emulator-5554', file: '/release/app-debug.apk' });
        const { args, cwd } = called();
        expect(args.slice(0, -1)).toEqual(['app', 'open', '-p', 'android', '--id', 'dev.demo', '--clean', '--file', '/release/app-debug.apk', '--json']);
        expect(upath.normalize(fs.realpathSync(cwd))).toBe(root);
        expect(out()).toBe('building demo\nthe page logged this\n');
        expect(code).toBe(3);
        expect(opened.child.exitCode).toBe(3);
        expect(fs.existsSync(upath.dirname(args.at(-1)))).toBe(false);
    });

    test('ends the app on the device it opened on', async () => {
        project({ said: '', code: 0 });

        const opened = await openOnPhone(root, 'ios');
        opened.close();

        expect(ended).toEqual([['ios', 'emulator-5554', 'dev.demo']]);
        expect(called().args.slice(0, 4)).toEqual(['app', 'open', '-p', 'ios']);
        await new Promise((done) => { opened.child.once('exit', done); });
    });

    test('ends the command where the script exits before it has the app, and leaves its end to the script once it has', async () => {
        project({ said: '', code: 0 });
        const before = process.listenerCount('exit');

        const opening = openOnPhone(root, 'android');
        expect(process.listenerCount('exit')).toBe(before + 1);
        const opened = await opening;

        expect(process.listenerCount('exit')).toBe(before);
        await new Promise((done) => { opened.child.once('exit', done); });
    });

    test('hands an iOS app its environment as simctl takes it, from the command\'s SIMCTL_CHILD_ variables', async () => {
        project({ said: '', code: 0 });

        const opened = await openOnPhone(root, 'ios', { env: { CROSSBIND_E2E_NETWORK_ADDRESS: '192.168.1.5' } });
        opened.child.kill();
        await new Promise((done) => { opened.child.once('exit', done); });

        expect(called().simctl).toEqual({ SIMCTL_CHILD_CROSSBIND_E2E_NETWORK_ADDRESS: '192.168.1.5' });
    });

    test('ends the command where the script kills it', async () => {
        project({ said: '', code: 3, waitMs: 60000 });

        const opened = await openOnPhone(root, 'android');
        const exit = new Promise((done) => { opened.child.once('exit', (code, signal) => done({ code, signal })); });
        opened.child.kill();

        expect(await exit).not.toEqual({ code: 3, signal: null });
    });

    test('fails, as its promise does, where the project\'s crossbind cannot be read', async () => {
        project({ said: '', code: 0 });
        fs.writeFileSync(upath.join(root, 'node_modules', 'crossbind', 'package.json'), '{');

        const opening = openOnPhone(root, 'ios');

        await expect(opening).rejects.toThrow('Invalid package config');
    });

    test('fails with what the command said where it ends before it opens the app', async () => {
        project({ said: 'building demo\n', fails: 'crossbind: /release/app.apk is dev.crossbind.app, not dev.crossbind.app.e2e: nothing was installed or removed.\n' });

        await expect(openOnPhone(root, 'android', { id: 'dev.crossbind.app.e2e' }))
            .rejects.toThrow('crossbind app open -p android ended with 1 before it opened the app:\nbuilding demo\ncrossbind: /release/app.apk is dev.crossbind.app, not dev.crossbind.app.e2e: nothing was installed or removed.');
        expect(ended).toEqual([]);
    });
});
