import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { pathToFileURL } from 'node:url';
import { checkBindings } from '../bindings/run.mjs';
import { archive, cli, exercise } from '../chrome/exercise.mjs';
import { addFlags, wasmCompiler } from '../wasm.mjs';

const cwd = import.meta.dirname;

test('the Firefox event page restarts offline and the review archive rebuilds its Wasm', async t => {
    const bundle = await exercise(cwd, 'firefox');
    const scripts = bundle.bindings ? ['worker.js', 'bindings/crossbind.js', 'bindings.js'] : ['worker.js'];
    assert.deepEqual(bundle.manifest.background, { scripts });
    assert.deepEqual(bundle.manifest.browser_specific_settings.gecko.data_collection_permissions.required, ['none']);

    const source = archive(cwd, bundle.dist + '/firefox-source.zip');
    const plain = bundle.names.filter(name => name !== 'add.wasm' && !name.startsWith('bindings/'));
    const inputs = bundle.bindings ? [
        'bindings/build.mjs', 'bindings/crossbind.cargo.lock', 'bindings/crossbind.config.mjs', 'bindings/package.json',
        'bindings/src/native/echo.cpp', 'bindings/src/native/echo.h', 'bindings/src/native/echo.rs',
    ] : [];
    assert.deepEqual(source.names, ['BUILD.txt', 'add.cpp', ...plain, ...inputs].sort());
    for (const file of plain) assert.deepEqual(source.read(file), bundle.read(file));
    for (const file of inputs) assert.deepEqual(source.read(file), fs.readFileSync(path.join(cwd, '..', file)));
    if (bundle.bindings) assert.match(source.read('BUILD.txt').toString(), /crossbind build/);
    if (process.env.REBUILD_BINDINGS === '1') {
        assert.ok(bundle.bindings, 'Set EXTENSION_BINDINGS=1 to package the C++ and Rust sources first.');
        // Only unpack the known inputs checked against the checkout above. A sibling keeps the
        // config's relative imports valid and starts without a build cache or previous outputs.
        const project = fs.mkdtempSync(path.join(cwd, '..', 'review-bindings-'));
        t.after(() => fs.rmSync(project, { recursive: true, force: true }));
        for (const file of inputs) {
            const target = path.join(project, file.slice('bindings/'.length));
            fs.mkdirSync(path.dirname(target), { recursive: true });
            fs.writeFileSync(target, source.read(file));
        }
        execFileSync(process.execPath, [cli, 'build'], { cwd: project, stdio: 'inherit', timeout: 15 * 60_000 });
        const rebuilt = pathToFileURL(path.join(project, 'dist/offline') + path.sep);
        // The original and review builds use distinct project roots. Compare before executing
        // either loader so a path-dependent symbol cannot hide behind identical runtime results.
        for (const file of ['crossbind.js', 'crossbind.wasm']) {
            assert.deepEqual(fs.readFileSync(new URL(file, rebuilt)), bundle.read('bindings/' + file), file);
        }
        await checkBindings(new URL('./' + bundle.dist + '/firefox/bindings/', import.meta.url));
        await checkBindings(rebuilt);
    }
    const review = fs.mkdtempSync(path.join(cwd, 'review-'));
    t.after(() => fs.rmSync(review, { recursive: true, force: true }));
    fs.writeFileSync(path.join(review, 'add.cpp'), source.read('add.cpp'));
    const args = [...addFlags, 'add.cpp', '-o', 'add.wasm'];
    assert.ok(source.read('BUILD.txt').toString().includes(['clang++', ...args].join(' ')));
    execFileSync(wasmCompiler(), args, { cwd: review });
    assert.deepEqual(fs.readFileSync(path.join(review, 'add.wasm')), bundle.read('add.wasm'));

    // Optionally compare every member with Mozilla's own package. Never install or sign the add-on.
    if (process.env.WEB_EXT_BIN) {
        const run = (...args) => execFileSync(process.env.WEB_EXT_BIN, [
            ...args, '--no-config-discovery', '--no-input', '--source-dir', bundle.dist + '/firefox', '--artifacts-dir', review,
        ], { cwd, env: { ...process.env, NO_UPDATE_NOTIFIER: '1' }, timeout: 30000 });
        run('lint', '--warnings-as-errors');
        run('build', '--filename', 'official.zip');
        const official = archive(review, 'official.zip');
        // web-ext adds a directory entry for the generated bindings.
        const names = bundle.bindings ? [...bundle.names, 'bindings/'].sort() : bundle.names;
        assert.deepEqual(official.names, names);
        for (const file of bundle.names) assert.deepEqual(official.read(file), bundle.read(file));
    }
});
