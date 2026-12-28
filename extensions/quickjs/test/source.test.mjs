import assert from 'node:assert/strict';
import childProcess from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import test from 'node:test';
import { license, licenseText, quickjsSource, sha256, sources, sourceUrl, version } from '../src/source.mjs';

const archive = 'quickjs-' + version + '.tar.xz';
const existing = process.env.CROSSBIND_QUICKJS_CACHE && join(process.env.CROSSBIND_QUICKJS_CACHE, archive);

// Keep the installed package and HOME separate. No test calls the real downloader.
function sandbox(t, download = () => Buffer.from('incomplete download')) {
    const root = fs.mkdtempSync(join(import.meta.dirname, 'cache-'));
    const saved = process.env.CROSSBIND_QUICKJS_CACHE;
    t.after(() => {
        if (saved === undefined) delete process.env.CROSSBIND_QUICKJS_CACHE;
        else process.env.CROSSBIND_QUICKJS_CACHE = saved;
        fs.rmSync(root, { recursive: true, force: true });
    });
    delete process.env.CROSSBIND_QUICKJS_CACHE;
    t.mock.method(os, 'homedir', () => root);
    const run = childProcess.execFileSync;
    t.mock.method(childProcess, 'execFileSync', (command, args, options) => {
        if (command !== 'curl') return run(command, args, options);
        assert.equal(args.at(-1), sourceUrl);
        return download();
    });
    return { root, cache: join(root, '.crossbind/cache/quickjs') };
}

test('the QuickJS pin and MIT notice are available without downloading source', () => {
    assert.equal(sourceUrl, 'https://bellard.org/quickjs/quickjs-2026-06-04.tar.xz');
    assert.equal(sha256, 'b376e839b322978313d929fd20663b11ba58b75df5a46c126dd19ea2fa70ad2a');
    assert.equal(license, 'MIT');
    assert.match(licenseText, /Fabrice Bellard[\s\S]*Charlie Gordon/);
});

test('a relocated package uses the user cache and never publishes a rejected download', async t => {
    const { root, cache } = sandbox(t);
    const folder = join(root, 'node_modules/@crossbind/extension-quickjs/src');
    fs.mkdirSync(folder, { recursive: true });
    const entry = join(folder, 'source.mjs');
    fs.copyFileSync(join(import.meta.dirname, '../src/source.mjs'), entry);
    const installed = await import(pathToFileURL(entry));
    assert.throws(() => installed.quickjsSource(), /Unexpected SHA-256 for https:/);
    assert.deepEqual(fs.readdirSync(cache), []);
    assert.deepEqual(fs.readdirSync(join(folder, '..'), { recursive: true }).sort(), ['src', join('src', 'source.mjs')]);
});

test('the cache override rejects relative paths, package directories, links and corrupted archives', t => {
    const { root, cache } = sandbox(t);
    process.env.CROSSBIND_QUICKJS_CACHE = 'relative';
    assert.throws(() => quickjsSource(), /absolute directory/);
    process.env.CROSSBIND_QUICKJS_CACHE = join(root, 'node_modules/quickjs');
    assert.throws(() => quickjsSource(), /outside node_modules/);
    fs.mkdirSync(join(root, 'node_modules'));
    fs.symlinkSync(join(root, 'node_modules'), join(root, 'link'), 'dir');
    process.env.CROSSBIND_QUICKJS_CACHE = join(root, 'link/cache');
    assert.throws(() => quickjsSource(), /outside node_modules/);
    assert.deepEqual(fs.readdirSync(join(root, 'node_modules')), []);
    process.env.CROSSBIND_QUICKJS_CACHE = root;
    const file = join(root, archive);
    fs.symlinkSync(join(root, 'missing'), file);
    assert.throws(() => quickjsSource(), /regular QuickJS archive/);
    fs.unlinkSync(file);
    fs.writeFileSync(file, 'damaged');
    assert.throws(() => quickjsSource(), /Unexpected SHA-256 for .*quickjs-.*\.tar\.xz/);
    assert.equal(fs.readFileSync(file, 'utf8'), 'damaged');
    assert.equal(fs.existsSync(cache), false);
});

// Point CROSSBIND_QUICKJS_CACHE at a previously verified archive for the offline integration case.
if (existing && fs.existsSync(existing)) {
    test('a verified download can be reused offline and each consumer gets an independent tree', t => {
        const download = t.mock.fn(() => fs.readFileSync(existing));
        const { root, cache } = sandbox(t, download);
        const first = quickjsSource(root);
        assert.deepEqual(fs.readdirSync(cache), [archive]);
        assert.equal(fs.readFileSync(join(first, 'LICENSE'), 'utf8'), licenseText);
        fs.writeFileSync(join(first, 'quickjs.c'), 'local edit');
        const second = quickjsSource();
        for (const file of sources) assert.ok(fs.statSync(join(second, file)).size > 1000);
        assert.throws(() => quickjsSource(root), /EEXIST/);
        assert.equal(download.mock.callCount(), 1);
        assert.equal(fs.readFileSync(join(first, 'quickjs.c'), 'utf8'), 'local edit');
    });
}
