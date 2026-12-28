import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { writeSteamPreview } from './preview.mjs';
import steamPreview, { checkSteamCmd } from './publisher.mjs';

const options = { appId: 1000, depots: { 'linux-x64': 1001, 'windows-arm64': 1002 } };

function fixture(t) {
    const root = fs.mkdtempSync(path.join(import.meta.dirname, 'test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const work = path.join(root, 'work');
    fs.mkdirSync(work);
    const files = Object.keys(options.depots).map(target => {
        const [platform, arch] = target.split('-');
        const file = path.join(root, target);
        fs.mkdirSync(path.join(file, 'data'), { recursive: true });
        fs.writeFileSync(path.join(file, 'game'), target, { mode: 0o755 });
        fs.writeFileSync(path.join(file, 'data', 'level'), platform);
        return { platform, file, arch, name: target, form: 'app' };
    });
    return { project: { root }, files, work, settings: { STEAM_PASSWORD: 'never-write-me' } };
}

test('one portable preview maps each app to its own depot and excludes settings', t => {
    const context = fixture(t);
    const script = writeSteamPreview(context, options);
    const content = path.join(path.dirname(script), 'content');
    const vdf = fs.readFileSync(script, 'utf8');
    assert.match(vdf, /"AppID" "1000"/);
    assert.match(vdf, /"Preview" "1"/);
    assert.doesNotMatch(vdf, /SetLive|never-write-me/);
    assert.ok(!vdf.includes(context.project.root));
    for (const [machine, depot] of Object.entries(options.depots)) {
        assert.ok(vdf.replace(/\s+/g, ' ').includes(`"${depot}" { "FileMapping" { "LocalPath" "${machine}/*"`));
        assert.equal(fs.readFileSync(path.join(content, machine, 'game'), 'utf8'), machine);
        assert.equal(fs.readFileSync(path.join(content, machine, 'data', 'level'), 'utf8'), machine.split('-')[0]);
    }
    fs.writeFileSync(path.join(content, 'linux-x64', 'user-file'), 'keep');
    const next = writeSteamPreview(context, options);
    assert.equal(fs.readFileSync(next, 'utf8'), vdf);
    assert.equal(fs.existsSync(path.join(path.dirname(next), 'content', 'linux-x64', 'user-file')), false);
    assert.equal(fs.readFileSync(path.join(content, 'linux-x64', 'user-file'), 'utf8'), 'keep');
});

test('the offline publisher inventories both staged depots without issuing a BuildID', async t => {
    const context = fixture(t);
    const { publisher } = steamPreview(options);
    const output = [];
    const result = await publisher.upload({ ...context, log: line => output.push(line) });
    const report = fs.readFileSync(result.report, 'utf8');
    const expected = context.files.map(({ name: target, platform, file }) => ({
        target, depotId: options.depots[target],
        files: [['data/level', platform], ['game', target]].map(([name, bytes]) => ({
            name, bytes: Buffer.byteLength(bytes), sha256: createHash('sha256').update(bytes).digest('hex'),
            ...(platform === 'linux' ? { executeBits: fs.statSync(path.join(file, name)).mode & 0o111 } : {}),
        })),
    }));
    assert.deepEqual(JSON.parse(report), { appId: options.appId, depots: expected });
    assert.doesNotMatch(report + JSON.stringify({ output, result }), /BuildID|never-write-me|STEAM_PASSWORD/i);
    await assert.rejects(publisher.check({ command: 'release', product: {} }), /cannot release/);
    assert.throws(() => checkSteamCmd(result.script, options), /Invalid offline SteamCMD/);
    assert.equal(fs.readFileSync(result.report, 'utf8'), report);
});

test('the fake CLI accepts no login, extra command, external script or inherited Steam setting', t => {
    const script = writeSteamPreview(fixture(t), options);
    const cwd = path.dirname(script);
    const command = ['+run_app_build', path.basename(script), '+quit'];
    const reject = (args, env = {}) => {
        const result = spawnSync(process.execPath, [path.join(import.meta.dirname, 'fake-steamcmd.mjs'), ...args],
            { cwd, env, encoding: 'utf8', timeout: 10000 });
        assert.equal(result.status, 1);
        assert.equal(result.stdout, '');
        assert.equal(result.stderr.trim(), 'Invalid offline SteamCMD preview.');
        assert.deepEqual(fs.readdirSync(path.join(cwd, 'output')), []);
    };
    reject(['+login', 'forbidden', ...command]);
    reject([...command, '+quit']);
    reject(['+run_app_build', '../app_build_1000.vdf', '+quit']);
    reject(command, { STEAM_TEST: 'forbidden' });
});

test('changed preview instructions and depot contents fail before the simulator writes a report', t => {
    const script = writeSteamPreview(fixture(t), options);
    const original = fs.readFileSync(script, 'utf8');
    const reject = () => {
        assert.throws(() => checkSteamCmd(script, options), /Invalid offline SteamCMD/);
        assert.deepEqual(fs.readdirSync(path.join(path.dirname(script), 'output')), []);
    };
    for (const [before, after] of [
        ['"Preview" "1"', '"Preview" "0"'],
        ['"Depots"', '"SetLive" "public" "Depots"'],
        ['"content"', '"../other"'],
        ['"1002"', '"1001"'],
        ['"linux-x64/*"', '"../linux-x64/*"'],
    ]) {
        fs.writeFileSync(script, original.replace(before, after));
        reject();
    }
    fs.writeFileSync(script, original);
    const content = path.join(path.dirname(script), 'content/linux-x64');
    fs.writeFileSync(path.join(content, 'config.vdf'), 'blocked');
    reject();
    fs.unlinkSync(path.join(content, 'config.vdf'));
    fs.symlinkSync(path.dirname(script), path.join(content, 'link'), 'junction');
    reject();
});

test('rejects branch options, invalid IDs, conflicting and incomplete depot selections', t => {
    const context = fixture(t);
    const preview = changes => writeSteamPreview(context, { ...options, ...changes });
    assert.throws(() => preview({ branch: 'default' }), /only appId and depots/);
    assert.throws(() => preview({ appId: '1"\n"SetLive" "public' }), /AppID/);
    assert.throws(() => preview({ depots: { ...options.depots, 'linux-x64': 0 } }), /DepotID/);
    assert.throws(() => preview({ depots: { ...options.depots, 'linux-x64': 1002 } }), /Duplicate/);
    assert.throws(() => preview({ depots: { 'linux-x64': 1001 } }), /Missing Steam depot/);
    assert.throws(() => preview({ depots: { ...options.depots, 'windows-x64': 1003 } }), /Missing app/);
    context.files.push(context.files[0]);
    assert.throws(() => preview({}), /Duplicate/);
    assert.deepEqual(fs.readdirSync(context.work), []);
});

test('refuses unsafe input paths, links and credentials without leaving partial depots', t => {
    const context = fixture(t);
    const app = context.files[1];
    const preview = changes => writeSteamPreview({ ...context, files: [context.files[0], { ...app, ...changes }] }, options);
    assert.throws(() => preview({ arch: '../../escape' }), /architecture/);
    assert.throws(() => preview({ file: path.dirname(context.project.root) }), /app directory/);
    assert.throws(() => preview({ file: context.files[0].file }), /Duplicate Steam app/);
    assert.throws(() => writeSteamPreview({ ...context, work: path.dirname(context.project.root) }, options), /work folder/);
    for (const name of ['config.vdf', '.env.local', 'signing.key', 'ssfn1234']) {
        const file = path.join(app.file, 'data', name);
        fs.writeFileSync(file, 'never-write-me');
        assert.throws(() => preview({}), /credentials/);
        fs.unlinkSync(file);
    }
    fs.symlinkSync(context.work, path.join(app.file, 'alias'), 'junction');
    assert.throws(() => preview({}), /regular files/);
    assert.deepEqual(fs.readdirSync(context.work), []);
});
