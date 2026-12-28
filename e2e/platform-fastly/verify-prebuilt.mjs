// Run after build.mjs. Repackage both real handlers from an independent project without their source trees.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import { cli } from './build.mjs';
import { normalizePackage } from '../../extensions/fastly/archive.js';

const root = import.meta.dirname;
using project = fs.mkdtempDisposableSync(join(root, '.prebuilt-'));
const cwd = project.path;
const wasm = join(cwd, 'handlers/service.wasm');
const archive = join(cwd, 'dist/handler.tar.gz');
const name = 'imported-service';
const manifest = Buffer.from(`manifest_version = 3\nname = "${name}"\nlanguage = "other"\n`);
fs.mkdirSync(join(cwd, 'handlers'));
fs.writeFileSync(join(cwd, 'fastly.toml'), manifest);
fs.writeFileSync(join(cwd, 'crossbind.config.mjs'), `import fastly from '@crossbind/extension-fastly';
export default {
    name: '${name}', platforms: ['fastly'], arch: 'wasm32', output: 'fastly-wasm',
    extensions: [fastly({ wasm: 'handlers/service.wasm' })],
};`);
const build = () => execFileSync(process.execPath, [cli, 'build', '-o', 'fastly-wasm'], {
    cwd, timeout: 60000, stdio: 'pipe', env: { ...process.env, CARGO_NET_OFFLINE: 'true' },
});

fs.writeFileSync(wasm, Buffer.of(0, 97, 115, 109, 1, 0, 0, 0));
assert.throws(build, /send_downstream/);
assert.equal(fs.existsSync(archive), false);
for (const language of ['cpp', 'rust']) {
    const bytes = fs.readFileSync(join(root, 'dist', language + '.wasm'));
    fs.writeFileSync(wasm, bytes);
    build();
    assert.deepEqual(fs.readFileSync(join(cwd, 'dist/handler.wasm')), bytes);
    for (const file of [archive, join(cwd, 'dist/handler.wasm')]) assert.equal(fs.statSync(file).mode & 0o111, 0, file);
    const packed = fs.readFileSync(archive);
    assert.deepEqual(normalizePackage(packed, name, bytes, manifest), packed);
    assert.deepEqual(execFileSync('tar', ['-xzOf', archive, name + '/bin/main.wasm']), bytes);
    const built = fs.statSync(archive).mtimeMs;
    build();
    assert.equal(fs.statSync(archive).mtimeMs, built);
    console.log('PASS Fastly prebuilt', language, 'packed with the consumer manifest and cached');
}
const edited = Buffer.concat([manifest, Buffer.from('description = "updated manifest"\n')]);
fs.writeFileSync(join(cwd, 'fastly.toml'), edited);
build();
const repacked = fs.readFileSync(archive);
assert.deepEqual(normalizePackage(repacked, name, fs.readFileSync(wasm), edited), repacked);
console.log('PASS Fastly prebuilt manifest-only change invalidates the package cache');
