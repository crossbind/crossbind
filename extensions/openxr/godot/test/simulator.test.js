import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import openxr from '../../index.js';
import simulator from '../simulator.js';

const MAC = { platform: 'darwin', arch: 'arm64' };
const RUNTIME = path.join('Contents', 'Resources', 'MetaXRSimulator', 'meta_openxr_simulator.json');

function context(t, settings) {
    const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-simulator-'));
    t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
    const [app, root, godot] = ['MetaXRSimulator.app', 'game', 'godot.exe'].map((name) => path.join(folder, name));
    fs.mkdirSync(path.dirname(path.join(app, RUNTIME)), { recursive: true });
    fs.writeFileSync(path.join(app, RUNTIME), '{}');
    fs.mkdirSync(path.join(root, 'node_modules'), { recursive: true });
    fs.writeFileSync(path.join(root, 'project.godot'), '[application]\nconfig/name="Game"\n');
    fs.writeFileSync(path.join(root, 'game.gdextension'), '');
    fs.writeFileSync(godot, '', { mode: 0o755 });
    const ran = [];
    return {
        app, root, godot, ran, project: { root }, outDir: 'dist', words: [],
        settings: { GODOT: godot, XR_SIMULATOR: app, ...settings },
        run(argv) {
            if (argv.includes('--version')) return '4.6.1.stable.official.14d19694e\n';
            ran.push([argv]);
        },
        start(...args) {
            ran.push(args);
            return 'session';
        },
    };
}

test('imports the project and opens it in the simulator, for this run alone and with the renderer that reaches it', async t => {
    const { app, root, godot, ran, ...rest } = context(t);

    assert.equal(await simulator({ ...rest, words: ['--level', '2'] }, MAC), 'session');

    assert.deepEqual(ran, [
        [[godot, '--headless', '--recovery-mode', '--path', root, '--import']],
        [[godot, '--headless', '--path', root, '--import']],
        [
            [godot, '--xr-mode', 'on', '--rendering-method', 'mobile', '--rendering-driver', 'metal', '--path', root, '--', '--level', '2'],
            { env: { XR_RUNTIME_JSON: path.join(app, RUNTIME) } },
        ],
    ]);
    assert.ok(fs.existsSync(path.join(root, 'node_modules', '.gdignore')));
});

test('says where the simulator comes from and how to name it, and downloads none', async t => {
    const missing = context(t, { XR_SIMULATOR: undefined });
    await assert.rejects(simulator(missing, MAC), /download it from https:\/\/developers\.meta\.com\/\S+, or name it with crossbind config set XR_SIMULATOR <path>/);

    const other = context(t, { XR_SIMULATOR: '/Applications/Other.app' });
    await assert.rejects(simulator(other, MAC), /XR_SIMULATOR is \/Applications\/Other\.app, which is no Meta XR Simulator/);

    assert.deepEqual([...missing.ran, ...other.ran], []);
});

test('needs a Mac with Apple silicon', async t => {
    for (const machine of [{ platform: 'win32', arch: 'x64' }, { platform: 'darwin', arch: 'x64' }]) {
        await assert.rejects(simulator(context(t), machine), /needs a Mac with Apple silicon/);
    }
});

test('is a command of a Godot project alone', async () => {
    assert.equal(typeof openxr().commands.simulator.run, 'function');
    const { default: app } = await import('../../app.js');
    assert.equal(app().commands, undefined);
});
