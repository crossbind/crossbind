import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import steamPreview from './publisher.mjs';

const release = { buildId: 42, branch: 'public' };
const options = { appId: 1000, depots: { 'linux-x64': 1001 }, release };
const context = { command: 'release', product: { version: '1.0.0' } };
const build = { appId: 1000, buildId: 42, version: '1.0.0' };

test('the two offline CLI commands stage one preview, then request approval without rebuilding', t => {
    const cwd = fs.mkdtempSync(path.join(import.meta.dirname, 'test-'));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    const manifest = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
    fs.mkdirSync(path.join(cwd, 'game'));
    fs.writeFileSync(path.join(cwd, 'game', 'level'), 'one');
    fs.writeFileSync(path.join(cwd, 'package.json'), JSON.stringify({ name: 'demo', version: '1.0.0', private: true }));
    fs.writeFileSync(path.join(cwd, 'crossbind.config.mjs'), `
import fs from 'node:fs';
import steamPreview from '../publisher.mjs';
const simulator = {
    recordPreview({ appId, version, script }) {
        fs.writeFileSync('preview.json', JSON.stringify({ appId, version, script, buildId: 42 }), { flag: 'wx' });
        return 42;
    },
    build: () => JSON.parse(fs.readFileSync('preview.json', 'utf8')),
    branch: (appId, branch) => ({ appId, branch, buildId: 41 }),
    requestRelease(request) {
        fs.writeFileSync('request.json', JSON.stringify(request), { flag: 'wx' });
        return 201;
    },
};
const game = {
    forms: { linux: ['app'] }, runsOn: ({ platform }) => platform === 'linux',
    product: { facts: () => ({}) },
    assemble({ project }) {
        fs.writeFileSync('assembled', 'once', { flag: 'wx' });
        return { [project.root + '/game']: { form: 'app', name: 'game', arch: 'x64' } };
    },
};
export default {
    name: 'demo', output: 'game', platforms: ['linux'], arch: 'x64',
    extensions: [
        { name: 'game', root: import.meta.dirname, contract: 13, outputs: { game } },
        steamPreview({ ...${JSON.stringify(options)}, root: import.meta.dirname }, simulator),
    ],
};
`);
    const run = command => execFileSync(process.execPath, [cli, command, 'steam-preview'], {
        cwd, encoding: 'utf8', timeout: 20000, env: { PATH: process.env.PATH, HOME: cwd, USERPROFILE: cwd },
    });
    const preview = run('upload');
    assert.match(preview, /Offline SteamCMD simulation report/);
    assert.match(preview, /recorded simulated BuildID 42/);
    const { script } = JSON.parse(fs.readFileSync(path.join(cwd, 'preview.json')));
    assert.match(fs.readFileSync(script, 'utf8'), /"Preview" "1"/);
    const report = JSON.parse(fs.readFileSync(path.join(path.dirname(script), 'output/preview.json')));
    assert.equal(report.depots[0].files[0].name, 'level');
    assert.equal(report.depots[0].files[0].bytes, 3);
    assert.equal(fs.readFileSync(path.join(path.dirname(script), 'content/linux-x64/level'), 'utf8'), 'one');
    assert.ok(!fs.existsSync(path.join(cwd, 'request.json')));
    const result = run('release');
    assert.match(result, /awaiting approval for BuildID 42 on public/);
    assert.doesNotMatch(result, /confirmed BuildID/);
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(cwd, 'request.json'))), { appId: 1000, ...release });
});

test('invalid IDs, wrong app, version and branch stop before a release request', async () => {
    const simulator = { build: () => build, branch: () => ({ appId: 1000, branch: 'beta' }) };
    const check = (target, service = simulator) => steamPreview({ ...options, release: target }, service).publisher.check(context);
    for (const buildId of [0, -1, 1.5, 2 ** 32, '42', undefined, 43]) {
        await assert.rejects(check({ ...release, buildId }), /BuildID/);
    }
    for (const fields of [{ appId: 1001 }, { version: '2.0.0' }]) {
        await assert.rejects(check(release, { build: () => ({ ...build, ...fields }) }), /app and version/);
    }
    await assert.rejects(check({ ...release, branch: 'default' }), /explicit Steam branch/);
    await assert.rejects(check(release), /branch mismatch/);
});

test('a successful response still requires the right build on the branch, and a repeat is a no-op', async () => {
    let active = 41;
    let requests = 0;
    const { publisher } = steamPreview(options, {
        build: () => build,
        branch: (appId, branch) => ({ appId, branch, buildId: active }),
        requestRelease({ buildId }) {
            if (++requests === 2) active = buildId;
            return 200;
        },
    });
    const run = async () => publisher.release({ ...await publisher.check(context), log() {} });
    await assert.rejects(run(), /did not confirm/);
    assert.deepEqual(await run(), { pending: false });
    assert.deepEqual(await run(), { pending: false });
    assert.equal(requests, 2);
});
