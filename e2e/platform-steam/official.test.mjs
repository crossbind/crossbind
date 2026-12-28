import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { runSteamPreview, verifyPreview } from './official.mjs';
import steamPreview from './publisher.mjs';

function folder(t) {
    const dir = fs.mkdtempSync(join(import.meta.dirname, 'test-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    return dir;
}

test('the opt-in client receives a newly generated preview and must return a manifest for each depot', t => {
    const root = folder(t);
    const work = join(root, 'work');
    fs.mkdirSync(work);
    const files = ['linux', 'windows'].map(platform => {
        const file = join(root, platform);
        fs.mkdirSync(file);
        fs.writeFileSync(join(file, 'level.dat'), 'demo');
        return { platform, arch: 'x64', form: 'app', file };
    });
    const context = { project: { root }, files, work };
    const ids = { appId: 1000, depots: { 'linux-x64': 1001, 'windows-x64': 1002 } };
    const client = { executable: fs.realpathSync(process.execPath), account: 'builder_1' };
    const invoke = (manifests, config = client) => runSteamPreview(context, ids, config, (command, args, options) => {
        assert.equal(command, client.executable);
        const script = join(options.cwd, 'app_build_1000.vdf');
        assert.deepEqual(args, ['+login', 'builder_1', '+run_app_build', script, '+quit']);
        assert.equal(options.stdio[0], 'ignore');
        assert.equal(options.env.STEAM_PASSWORD, undefined);
        const content = fs.readFileSync(script, 'utf8');
        assert.match(content, /"Preview" "1"/);
        assert.doesNotMatch(content, /SetLive|builder_1/);
        for (const id of manifests) {
            fs.writeFileSync(join(options.cwd, 'output', 'depot_' + id + '.txt'), 'level.dat\n');
        }
        return { status: 0, stdout: '', stderr: '' };
    });
    assert.throws(() => invoke([1001]), /manifest/);
    // Both depots carry the same path. A single file with two IDs cannot attest to both.
    assert.throws(() => invoke(['1001_1002']), /manifest/);
    assert.equal(invoke([1001, 1002]).reports.length, 2);
    for (const invalid of [{ account: 'name +quit' }, { password: 'no' }, { executable: 'steamcmd' }]) {
        assert.throws(() => invoke([1001, 1002], { ...client, ...invalid }), /authorized account/);
    }
    assert.throws(() => steamPreview({ ...ids, steamcmd: client, release: {} }), /cannot release/);
    assert.throws(() => steamPreview({ ...ids, steamcmd: client }, {}), /cannot release/);
});

test('official preview fails closed on login errors, helper failures or absent and incomplete manifests', t => {
    const dir = folder(t);
    const files = ['launch.sh', 'level one/data.pck'];
    const check = result => verifyPreview({ status: 0, stdout: '', stderr: '', ...result }, dir, files);
    assert.throws(() => check({ status: 6, stdout: 'ERROR! Not logged on' }), /without a login .*6/);
    assert.throws(() => check({ stderr: 'ERROR! Not logged on' }), /without a login/);
    assert.throws(() => check({ status: 1, stderr: 'sandbox_apply: Operation not permitted' }), /preview failed/);
    assert.throws(() => check({ error: new Error('timeout') }), /timeout/);
    const listing = 'launch.sh\n"level one\\data.pck"\n';
    fs.writeFileSync(join(dir, 'console_log.txt'), listing);
    fs.writeFileSync(join(dir, 'preview.json'), JSON.stringify(files));
    assert.throws(() => check({}), /manifest/);
    const manifest = join(dir, 'depot_1001.txt');
    fs.writeFileSync(manifest, 'old-' + listing);
    assert.throws(() => check({}), /manifest/);
    fs.writeFileSync(manifest, 'old/' + listing);
    assert.throws(() => check({}), /manifest/);
    fs.writeFileSync(manifest, listing.replace('level one', 'archive/level one'));
    assert.throws(() => check({}), /manifest/);
    const target = platform => verifyPreview({ status: 0, stdout: '', stderr: '' }, dir, files, 1001, platform);
    fs.writeFileSync(manifest, 'content/linux-x64/launch.sh\n"linux-x64/level one/data.pck"\n');
    assert.throws(() => target('windows-x64'), /manifest/);
    assert.equal(target('linux-x64'), manifest);
    fs.writeFileSync(manifest, listing);
    assert.equal(check({}), manifest);
    assert.throws(() => check({ stdout: 'Fatal Error' }), /preview failed/);
});

test('the official CLI rejects extra commands and unverified tools before staging a game', { skip: process.platform !== 'darwin' }, t => {
    const dir = folder(t);
    const run = (...extra) => {
        const result = spawnSync(process.execPath, [join(import.meta.dirname, 'official.mjs'), dir, 'game', ...extra], {
            env: {}, encoding: 'utf8', timeout: 10000,
        });
        assert.equal(result.status, 1);
        assert.equal(result.stdout, '');
        return result.stderr;
    };
    assert.match(run('+login'), /Pass the official ZIP/);
    assert.deepEqual(fs.readdirSync(dir), []);
    const missing = run();
    assert.match(missing, /Expected the official SteamCMD package/);
    const name = missing.match(/steamcmd_osx\.zip\.[a-f0-9]{40}/)[0];
    fs.writeFileSync(join(dir, name), 'modified');
    assert.match(run(), /SteamCMD checksum mismatch/);
});
