import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { copyPage, localPage } from './page.mjs';

function fixture(t) {
    const scratch = path.join(import.meta.dirname, 'tmp');
    fs.mkdirSync(scratch, { recursive: true });
    const root = fs.mkdtempSync(path.join(scratch, 'fixture-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const source = path.join(root, 'public');
    fs.writeFileSync(path.join(root, 'package.json'), '{"name":"offline-example","private":true,"version":"1.0.0"}');
    fs.mkdirSync(path.join(source, 'assets'), { recursive: true });
    fs.writeFileSync(path.join(source, 'index.html'), '<script src="./assets/main.js"></script>');
    fs.writeFileSync(path.join(source, 'assets/main.js'), 'document.title = "Offline";');
    fs.writeFileSync(path.join(source, 'private.txt'), 'unlisted');
    return { root, source, output: path.join(root, 'dist/kiosk') };
}

test('crossbind builds a static page, refreshes changed assets and keeps the last good page on a missing file', t => {
    const { root, source, output } = fixture(t);
    fs.writeFileSync(path.join(root, 'crossbind.config.mjs'), `
        import { localPage } from ${JSON.stringify(new URL('./page.mjs', import.meta.url).href)};
        export default {
            name: 'offline-example', platforms: ['wasm'], output: 'kiosk', outDir: 'dist',
            extensions: [localPage({
                name: 'kiosk', source: import.meta.dirname + '/public', files: ['index.html', 'assets/main.js'],
            })],
        };`);
    const manifest = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
    const build = () => spawnSync(process.execPath, [cli, 'build'], { cwd: root, encoding: 'utf8', timeout: 15000 });
    const first = build();
    assert.equal(first.status, 0, first.stderr);
    assert.deepEqual(fs.readdirSync(output).sort(), ['assets', 'index.html']);
    const script = path.join(output, 'assets/main.js');
    assert.equal(fs.readFileSync(path.join(output, 'index.html'), 'utf8'), '<script src="./assets/main.js"></script>');
    assert.equal(fs.readFileSync(script, 'utf8'), 'document.title = "Offline";');
    fs.writeFileSync(path.join(source, 'assets/main.js'), 'document.title = "Updated";');
    const next = build();
    assert.equal(next.status, 0, next.stderr);
    fs.unlinkSync(path.join(source, 'assets/main.js'));
    const failed = build();
    assert.equal(failed.status, 1);
    assert.match(failed.stderr, /assets\/main\.js/);
    assert.equal(fs.readFileSync(script, 'utf8'), 'document.title = "Updated";');
});

test('the offline page is wasm32 single-thread only', () => {
    const { runsOn } = localPage({ name: 'kiosk', root: import.meta.dirname, files: ['index.html'] }).outputs.kiosk;
    const target = { platform: 'wasm', arch: 'wasm32', threading: 'st' };
    assert.equal(runsOn(target), true);
    for (const mismatch of [{ platform: 'wasi' }, { arch: 'wasm64' }, { threading: 'mt' }]) {
        assert.equal(runsOn({ ...target, ...mismatch }), false);
    }
});

test('bad page lists fail before any files are copied', t => {
    const { root, source } = fixture(t);
    const directory = path.join(root, 'copy');
    for (const file of ['../outside', '/index.html', 'C:/index.html', 'a\\b', 'a//b', 'a/./b', 'a/%2e%2e/b',
        'https://example.org/a', 'INDEX.html', 'assets', 'missing.js', 'NUL.js', '--escape']) {
        assert.throws(() => copyPage(source, directory, ['index.html', file]), /page (path|file)/);
        assert.equal(fs.existsSync(directory), false);
    }
    assert.throws(() => copyPage(source, source, ['index.html']), /empty page folder/);
    assert.throws(() => localPage({ name: '../escape' }), /Invalid page name/);
    for (const folder of ['../escape', '', '/tmp', 'con', 'plugin/code']) {
        assert.throws(() => localPage({ name: 'kiosk', folder }), /Invalid page name/);
    }
});

test('a link cannot supply a file or directory or redirect the copy', { skip: process.platform === 'win32' }, t => {
    const { root, source } = fixture(t);
    const directory = path.join(root, 'copy');
    fs.symlinkSync('assets/main.js', path.join(source, 'link.js'));
    fs.symlinkSync('assets', path.join(source, 'linked'));
    for (const file of ['link.js', 'linked/main.js']) {
        assert.throws(() => copyPage(source, directory, [file]), /unsafe page file/);
    }
    fs.symlinkSync(source, directory);
    assert.throws(() => copyPage(source, directory, ['index.html']), /empty page folder/);
});
