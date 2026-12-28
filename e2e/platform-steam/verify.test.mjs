import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { basename, dirname, join } from 'node:path';
import test from 'node:test';
import { readInventory } from './inventory.mjs';
import { writeSteamPreview } from './preview.mjs';
import { verifyDepots } from './verify.mjs';

function fixture(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'verify-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const work = join(root, 'work');
    fs.mkdirSync(work);
    const files = ['linux', 'windows'].map(platform => {
        const file = join(root, platform);
        fs.mkdirSync(join(file, 'data'), { recursive: true });
        fs.writeFileSync(join(file, 'data', 'level'), platform);
        return { platform, file, arch: 'x64', form: 'app' };
    });
    const script = writeSteamPreview({ project: { root }, work, files }, {
        appId: 1000, depots: { 'linux-x64': 1001, 'windows-x64': 1002 },
    });
    const dir = dirname(script);
    const run = (...args) => spawnSync(process.execPath, [join(import.meta.dirname, 'verify.mjs'), ...args], {
        cwd: root, env: { PATH: '' }, encoding: 'utf8', timeout: 10000,
    });
    return { root, dir, script, run, report: join(dir, 'output/preview.json'), data: join(dir, 'content/linux-x64/data') };
}

test('a moved preview verifies offline against a detached inventory without writing to the package', t => {
    const { root, dir, script, run } = fixture(t);
    const generated = run(script, '--inventory');
    assert.equal(generated.status, 0, generated.stderr);
    assert.ok(!generated.stdout.includes(root));
    const report = join(root, 'reference.json');
    fs.writeFileSync(report, generated.stdout);
    const sha256 = createHash('sha256').update(generated.stdout).digest('hex');
    const moved = join(root, 'moved package');
    fs.renameSync(dir, moved);
    const relocated = join(moved, basename(script));
    const check = run(relocated, '--report', report, '--sha256', sha256);
    assert.equal(check.status, 0, check.stderr);
    assert.deepEqual(JSON.parse(check.stdout), { appId: 1000, depots: 2, files: 2, bytes: 12, sha256 });
    assert.equal(run(relocated, '--report', report, '--sha256', '0'.repeat(64)).status, 1);
    assert.equal(run(relocated, '--inventory', '--report', report).status, 1);
    assert.equal(run(relocated).status, 1);
    assert.deepEqual(fs.readdirSync(join(moved, 'output')), []);
});

test('same-size edits, removed files and added files fail without refreshing the stored inventory', async t => {
    const { script, data, report } = fixture(t);
    const original = JSON.stringify(await readInventory(script));
    fs.writeFileSync(report, original);
    const { sha256 } = await verifyDepots(script);
    const level = join(data, 'level');
    fs.writeFileSync(level, 'LINUX');
    await assert.rejects(verifyDepots(script), /file mismatch at linux-x64\/data\/level/);
    fs.writeFileSync(join(data, 'extra'), 'extra');
    await assert.rejects(verifyDepots(script), /file count/);
    fs.unlinkSync(level);
    await assert.rejects(verifyDepots(script), /file mismatch/);
    assert.equal(fs.readFileSync(report, 'utf8'), original);
    fs.writeFileSync(report, JSON.stringify(await readInventory(script)));
    await assert.rejects(verifyDepots(script, { sha256 }), /SHA-256 mismatch/);
});

test('a Linux launcher that loses its execute bits fails verification even when the bytes match', async t => {
    const { dir, script, report } = fixture(t);
    const launcher = join(dir, 'content/linux-x64/launch.sh');
    fs.writeFileSync(launcher, '#!/bin/sh\nexit 0\n', { mode: 0o755 });
    fs.writeFileSync(report, JSON.stringify(await readInventory(script)));
    const { sha256 } = await verifyDepots(script);
    fs.chmodSync(launcher, 0o644);
    await assert.rejects(verifyDepots(script, { sha256 }), /file mismatch at linux-x64\/launch.sh/);
});

test('changed VDF mappings, live directives, extra depots and linked content are rejected', async t => {
    const { dir, script, report, data } = fixture(t);
    fs.writeFileSync(report, JSON.stringify(await readInventory(script)));
    const vdf = fs.readFileSync(script, 'utf8');
    fs.writeFileSync(script, vdf.replace('"1001"', '"1010"'));
    await assert.rejects(verifyDepots(script), /depot mapping/);
    fs.writeFileSync(script, vdf.replace('"Preview" "1"', '"SetLive" "public"'));
    await assert.rejects(verifyDepots(script), /Invalid offline/);
    fs.writeFileSync(script, vdf);
    fs.symlinkSync(dir, join(data, 'linked'), 'junction');
    await assert.rejects(verifyDepots(script), /regular files/);
    fs.mkdirSync(join(dir, 'content/windows-arm64'));
    await assert.rejects(verifyDepots(script), /content directories/);
});
