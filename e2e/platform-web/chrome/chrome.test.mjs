import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { checkBindings } from '../bindings/run.mjs';
import { cli, exercise } from './exercise.mjs';
import config from './crossbind.config.mjs';

const cwd = import.meta.dirname;

test('the MV3 ZIP calls C++ offline from the popup before and after a worker restart', async () => {
    const { manifest, bindings, dist } = await exercise(cwd, 'chrome');
    assert.deepEqual(manifest.background, { service_worker: bindings ? 'bindings.js' : 'worker.js' });
    assert.equal(manifest.browser_specific_settings, undefined);
    if (bindings) await checkBindings(new URL('./' + dist + '/chrome/bindings/', import.meta.url));
});

test('a missing Wasm toolchain reports how to supply it', () => {
    const result = spawnSync(process.execPath, [cli, 'build'], {
        cwd, encoding: 'utf8', env: { ...process.env, PATH: '', WASM_CXX: '' }, timeout: 20000,
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /clang\+\+ with wasm-ld.*WASM_CXX/);
});

test('the package rejects a missing Wasm CSP before compiling or writing a ZIP', async t => {
    const work = fs.mkdtempSync(path.join(cwd, 'fixture-'));
    t.after(() => fs.rmSync(work, { recursive: true, force: true }));
    const page = path.join(work, 'page');
    fs.cpSync(path.join(cwd, 'page'), page, { recursive: true });
    const file = path.join(page, 'manifest.json');
    const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
    delete manifest.content_security_policy;
    fs.writeFileSync(file, JSON.stringify(manifest));
    await assert.rejects(config.extensions[0].outputs.chrome.assemble({ page, work }), /wasm-unsafe-eval/);
    for (const policy of [
        "script-src 'self' 'wasm-unsafe-eval'; connect-src *;",
        "script-src 'self' 'wasm-unsafe-eval' https:; connect-src 'self';",
        "script-src 'self' 'wasm-unsafe-eval';",
    ]) {
        manifest.content_security_policy = { extension_pages: policy };
        fs.writeFileSync(file, JSON.stringify(manifest));
        await assert.rejects(config.extensions[0].outputs.chrome.assemble({ page, work }), /package-only/);
    }
    assert.equal(fs.existsSync(path.join(work, 'chrome.zip')), false);
});
