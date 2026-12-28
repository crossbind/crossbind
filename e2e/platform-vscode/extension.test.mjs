import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';
import { once } from 'node:events';
import { Worker } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import { exercise } from './exercise.mjs';
import { name } from '../backend-nodejs-native/addon.mjs';
import { archive, entry, host } from './package.mjs';
import config from './extension/crossbind.config.mjs';

test('a missing VSIX packager reports the package and executable before building', () => {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg)).bin.crossbind, pkg));
    const result = spawnSync(process.execPath, [cli, 'build', '-p', 'host', '-o', 'vscode'], {
        cwd: path.join(import.meta.dirname, 'extension'), env: { ...process.env, PATH: '' }, encoding: 'utf8', timeout: 20000,
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /vsce.*@vscode\/vsce 4\.1\.1.*PATH/);
});

test('the provider isolates the local desktop and single-threaded wasm32 builds', () => {
    const { vscode } = config.extensions[0].outputs;
    const job = { platform: 'wasm', arch: 'wasm32', threading: 'st', buildType: 'release' };
    assert.equal(vscode.runsOn(job), true);
    for (const change of [{ arch: 'wasm64' }, { threading: 'mt' }, { buildType: 'debug' }]) {
        assert.equal(vscode.runsOn({ ...job, ...change }), false);
    }
    const desktop = { platform: 'host', arch: process.arch, machine: { name: host }, threading: 'mt', buildType: 'release' };
    assert.equal(vscode.runsOn(desktop), true);
    assert.equal(vscode.runsOn({ ...desktop, machine: { name: 'other' } }), false);
    assert.equal(vscode.runsOn({ ...desktop, arch: 'other' }), false);
});

test('the command reads a provider URI on every run and disposes its registration', async () => {
    const loader = async () => ({ doubleIt: n => n * 2 });
    assert.deepEqual(await exercise(entry(false), { loader }), [42, -2147483648, 2147483646]);
    await assert.rejects(exercise(entry(true)), /File unavailable: .*add\.wasm/);
});

function inspect(target, assets) {
    const zip = (...args) => execFileSync('unzip', args, { maxBuffer: 32 * 1024 * 1024 });
    const file = archive(target);
    const read = name => zip('-p', file, 'extension/' + name);
    const script = target === 'web' ? 'browser.js' : 'extension.js';
    const expected = [script, 'package.json', 'LICENSE.txt', ...assets].map(item => 'extension/' + item);
    assert.deepEqual(zip('-Z1', file).toString().trim().split(/\r?\n/).sort(),
        ['[Content_Types].xml', 'extension.vsixmanifest', ...expected].sort());
    const xml = zip('-p', file, 'extension.vsixmanifest').toString();
    assert.ok(xml.includes(`TargetPlatform="${target}"`));
    const manifest = JSON.parse(read('package.json'));
    assert.equal(manifest.publisher + '.' + manifest.name, 'crossbind.crossbind-double');
    assert.equal(manifest.version, '0.0.1');
    assert.deepEqual(manifest.contributes.commands.map(item => item.command), ['crossbind.double']);
    assert.equal(manifest[target === 'web' ? 'browser' : 'main'], './' + script);
    assert.equal(manifest[target === 'web' ? 'main' : 'browser'], undefined);
    assert.equal(read(script).toString(), entry(target === 'web'));
    return read;
}

test('the desktop VSIX runs the Rust addon from the archive', async t => {
    if (!fs.existsSync(archive(host))) return t.skip('Run node e2e/platform-vscode/package.mjs -p host first.');
    const addon = `${name}.${host}.node`;
    const loader = `${name}.native.cjs`;
    const desktop = inspect(host, [addon, loader]);
    const dir = fs.mkdtempSync(path.join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    for (const file of [addon, loader]) {
        const bytes = desktop(file);
        assert.ok(bytes.equals(fs.readFileSync(path.resolve(import.meta.dirname, '../backend-nodejs-native/dist', file))), 'Rebuild the VSIX for ' + file);
        fs.writeFileSync(path.join(dir, file), bytes);
    }
    const load = createRequire(path.join(dir, 'extension.js'))('./' + loader);
    const results = await exercise(desktop('extension.js').toString(), { loader: load });
    assert.deepEqual(results, [42, -2147483648, 2147483646]);
});

test('the web VSIX runs the embedded C++ module in a separate worker', async t => {
    if (!fs.existsSync(archive('web'))) return t.skip('Run node e2e/platform-vscode/package.mjs -p wasm first.');
    const web = inspect('web', ['add.wasm']);
    const worker = new Worker(new URL('./exercise.mjs', import.meta.url), {
        workerData: { web: web('browser.js').toString(), wasm: web('add.wasm') },
    });
    let answers;
    worker.once('message', value => { answers = value; });
    assert.deepEqual(await once(worker, 'exit'), [0]);
    assert.deepEqual(answers, [42, -2147483648, 2147483646]);
});
