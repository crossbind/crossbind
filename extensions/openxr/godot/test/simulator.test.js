import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PassThrough } from 'node:stream';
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
        app, root, godot, ran, project: { root }, outDir: 'dist', words: [], options: {}, work: folder,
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

const said = (level, text) => `[Meta XR Simulator][00000.5][${level}][arvr/src/session_capture/sim_session_capturer.cpp:34] ${text}`;
// Godot writes this as each OpenXR game ends itself.
const LEAKED = "ERROR: 2 RID allocations of type 'N9OpenXRAPI18InteractionProfileE' were leaked at exit.";
const OPENED = said('I', "Opened 'taps.vrs'");
const EXITING = said('I', 'switch session state from XR_SESSION_STATE_IDLE to XR_SESSION_STATE_EXITING');

// A replay in which the game and the simulator write these lines. It ends by itself with the code, or else once closed.
async function replayed(t, lines, code) {
    const { root, work, ...rest } = context(t);
    fs.writeFileSync(path.join(root, 'taps.vrs'), 'VRS');
    const [stdout, stderr] = [new PassThrough(), new PassThrough()];
    const [logs, calls] = [[], []];
    let end;
    const ended = new Promise((resolve) => { end = resolve; });
    const finish = (result) => {
        stdout.end();
        stderr.end();
        end(result);
    };
    const session = await simulator({
        ...rest, root, work, options: { replay: 'taps.vrs' }, log: (line) => logs.push(line),
        start(argv, options) {
            calls.push(options);
            for (const line of lines) (line.startsWith('ERROR') ? stderr : stdout).write(`${line}\n`);
            if (code !== undefined) finish(code);
            return { child: { stdout, stderr }, ended, close: async () => { calls.push('closed'); finish(143); } };
        },
    }, MAC);
    const result = await session.ended.catch((error) => error.message);
    return { root, logs, calls, result };
}

test('replays a recording with settings of its own, shows what the game wrote and closes the game at the end', async t => {
    const { root, logs, calls, result } = await replayed(t, [OPENED, 'score 1', EXITING]);

    assert.equal(result, 0);
    assert.deepEqual(logs, ['openxr: replaying taps.vrs.', 'score 1', 'openxr: taps.vrs replayed to its end, and the game logged no error.']);
    const [{ env, stdio }, closed] = calls;
    assert.deepEqual([stdio, closed], [['ignore', 'pipe', 'pipe'], 'closed']);
    assert.deepEqual(JSON.parse(fs.readFileSync(env.META_XRSIM_CONFIG_JSON, 'utf8')), {
        session_capture: { exec_state: 'replay', record_path: path.join(root, 'taps.vrs') },
    });
});

test('fails a replay that the simulator, the recording or the game did not carry through', async t => {
    const failing = [
        [[said('E', "failed to open 'taps.vrs': error=Not a VRS file"), EXITING], /could not replay it: failed to open 'taps\.vrs': error=Not a VRS file/],
        [[OPENED, said('W', 'Recorded Actions (2) that are unbound! These will NOT be replayed:'), said('W', 'godot/fire'), said('W', 'godot/grab'), said('W', '65572'), EXITING],
            /game no longer has godot\/fire, godot\/grab\. Record it again\.$/],
        [[OPENED, 'ERROR: 2 vases broke at the exit', '   at: push_error (core/variant.cpp:1)', EXITING], /the game logged an error/],
        [[OPENED, 'score 1'], /the game ended with code 134/, 134],
        [['score 1'], /the game ended before the replay began/, 0],
    ];
    for (const [lines, expected, code] of failing) {
        const { result } = await replayed(t, lines, code);
        assert.match(result, /^crossbind: the replay of taps\.vrs failed: /);
        assert.match(result, expected);
    }
});

test('passes a game that ends itself during the replay, as from its own menu', async t => {
    const { logs, calls, result } = await replayed(t, [OPENED, 'score 1', LEAKED], 0);
    assert.deepEqual([result, calls.length], [0, 1]);
    assert.equal(logs.at(-1), 'openxr: the game ended itself during taps.vrs, with no error of its own.');
});

test('names the recording that is not there and how to make one', async t => {
    const missing = context(t);
    await assert.rejects(simulator({ ...missing, options: { replay: 'none.vrs' } }, MAC), /there is no recording .*none\.vrs: open the game with crossbind openxr simulator and press Record session/);
    assert.deepEqual(missing.ran, []);
});
