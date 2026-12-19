import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import config from '../crossbind.config.mjs';

// Two local publishers request the packager's notes for the same build.
const project = resolve(import.meta.dirname, '..');
const platform = { darwin: 'macos', linux: 'linux', win32: 'windows' }[process.platform];
const manifest = fileURLToPath(import.meta.resolve('crossbind/package.json'));
const cli = resolve(dirname(manifest), JSON.parse(readFileSync(manifest, 'utf8')).bin.crossbind);
const note = 'from e2e';
execFileSync(process.execPath, [cli, 'upload', 'probe,probe-mirror', '--note', note, '-a', process.arch], { cwd: project, stdio: 'inherit' });
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const receipt = store => read(join(project, '.crossbind', 'build', 'distribution', 'stores', store, platform, 'received.json'));
const store = receipt('probe');
assert.deepEqual(receipt('probe-mirror'), store);
assert.deepEqual(store.session, { name: config.name, note, platform });
assert.equal(store.name, config.name);
assert.ok(store.files.length);
for (const { file, form, arch } of store.files) {
    assert.equal(form, 'probe');
    const packed = read(file);
    assert.equal(packed.platform, platform);
    assert.deepEqual(packed.arch, arch);
    assert.equal(packed.name, config.name);
    assert.equal(packed.version, read(join(project, 'package.json')).version);
}
console.log(`PUBLISH OK: both stores received the same ${store.files.length} file(s)`);
