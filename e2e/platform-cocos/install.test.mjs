import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { install } from './install.mjs';

function fixture(t) {
    const root = fs.mkdtempSync(path.join(import.meta.dirname, 'fixture-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const mac = path.join(root, 'native/engine/mac');
    fs.mkdirSync(mac, { recursive: true });
    fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify({ creator: { version: '3.8.7' } }));
    fs.writeFileSync(path.join(mac, 'CMakeLists.txt'), '# User build');
    return { root, mac };
}

test('repeat integration is a no-op and a conflicting source stops the whole install', t => {
    const { root, mac } = fixture(t);
    assert.equal(install(root), 7);
    assert.equal(install(root), 0);
    assert.equal(fs.readFileSync(path.join(mac, 'CMakeLists.txt'), 'utf8'), '# User build');
    const hook = path.join(mac, 'PreCrossbindProbe.cmake');
    assert.equal(fs.readFileSync(hook, 'utf8').match(/list\(APPEND CC_REGISTERED_PLUGINS/g).length, 1);
    const edited = path.join(mac, 'crossbind/producer.rs');
    fs.writeFileSync(edited, '// User changes');
    fs.unlinkSync(hook);
    assert.throws(() => install(root), /Preserving existing/);
    assert.equal(fs.readFileSync(edited, 'utf8'), '// User changes');
    assert.equal(fs.existsSync(hook), false);
});

test('requires the right Creator release and native export', t => {
    const { root, mac } = fixture(t);
    fs.unlinkSync(path.join(mac, 'CMakeLists.txt'));
    assert.throws(() => install(root), /macOS native/);
    fs.writeFileSync(path.join(root, 'package.json'), '{"creator":{"version":"3.8.6"}}');
    assert.throws(() => install(root), /3\.8\.7/);
});

test('a project symlink cannot redirect generated sources', { skip: process.platform === 'win32' }, t => {
    const { root, mac } = fixture(t);
    fs.symlinkSync(root, path.join(mac, 'crossbind'));
    assert.throws(() => install(root), /Unsafe project directory/);
    assert.equal(fs.existsSync(path.join(root, 'assets')), false);
});

test('a mismatched or incomplete engine stops before building the package', { skip: process.platform !== 'darwin' }, t => {
    const { root } = fixture(t);
    const check = () => execFileSync(process.execPath, ['--expose-gc', path.join(import.meta.dirname, 'run.mjs'), root], { stdio: 'pipe' });
    const engine = path.join(root, 'package.json');
    fs.writeFileSync(engine, '{"version":"3.8.6"}');
    assert.throws(check, /Expected Cocos Engine 3\.8\.7, found 3\.8\.6/);
    fs.writeFileSync(engine, '{"version":"3.8.7"}');
    assert.throws(check, /Missing SDK file .*templates\/mac\/CMakeLists.txt/);
});

test('crossbind stages the seven Creator sources and rejects a modified archive before installation', {
    skip: process.platform !== 'darwin',
}, t => {
    const { root } = fixture(t);
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    execFileSync(process.execPath, [cli, 'build', '-o', 'cocos'], { cwd: import.meta.dirname, timeout: 20000 });
    const archive = path.join(import.meta.dirname, 'dist/CrossbindProbe-Creator-3.8.7.zip');
    const installer = path.join(root, 'install.mjs');
    const moved = path.join(root, 'transported package.zip');
    fs.copyFileSync(path.join(import.meta.dirname, 'install.mjs'), installer);
    fs.copyFileSync(archive, moved);
    for (let i = 0; i < 2; ++i) execFileSync(process.execPath, [installer, root, moved], { cwd: root });
    assert.equal(install(root, archive), 0);
    assert.equal(install(root), 0);
    const another = fixture(t);
    const entry = 'native/engine/mac/crossbind/producer.rs';
    fs.writeFileSync(path.join(root, entry), 'modified');
    const bad = path.join(root, 'bad.zip');
    fs.copyFileSync(archive, bad);
    execFileSync('zip', ['-qX', bad, entry], { cwd: root, env: { ...process.env, ZIPOPT: '' } });
    assert.throws(() => install(another.root, bad), /Incorrect Creator package entry/);
    execFileSync('zip', ['-qX', moved, 'install.mjs'], { cwd: root, env: { ...process.env, ZIPOPT: '' } });
    assert.throws(() => install(another.root, moved), /Incorrect Creator package contents/);
    assert.ok(!fs.existsSync(path.join(another.root, 'assets')));
});
