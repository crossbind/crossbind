// Real crossbind CLI and pinned Compute tools. Run after priming the cache for offline checks.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import { cli } from './build.mjs';
import { normalizePackage } from '../../extensions/fastly/archive.js';

using project = fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-sources-'));
const cwd = project.path;
const write = (file, bytes) => fs.writeFileSync(join(cwd, file), bytes);
const read = file => fs.readFileSync(join(cwd, file));
const sample = file => fs.readFileSync(join(import.meta.dirname, file), 'utf8');
fs.mkdirSync(join(cwd, 'src'));
write('fastly.toml', sample('fastly.toml'));
write('Cargo.lock', sample('Cargo.lock'));
// Let Cargo infer the executable name and entry from the package and src/main.rs.
write('Cargo.toml', sample('Cargo.toml').replace(/\[\[bin\]\][^[]+/, ''));
write('src/main.rs', sample('main.rs'));
write('src/reply.hpp', '#define ERROR_RESPONSE "Expected POST"\n');
write('src/server.cc', '#include "reply.hpp"\n' + sample('main.cpp').replace('"Expected POST"', 'ERROR_RESPONSE'));
write('crossbind.config.mjs', [
    "import fastly from '@crossbind/extension-fastly';",
    'export default {',
    "    name: 'crossbind-fastly', platforms: ['fastly'], arch: 'wasm32', output: ['fastly-cpp', 'fastly-rust'],",
    "    extensions: [fastly({ cpp: 'src/server.cc', rust: 'src/main.rs', inputs: ['src/reply.hpp'] })],",
    '};',
].join('\n'));
const build = (...args) => execFileSync(process.execPath, [cli, 'build', ...args], { cwd, stdio: 'inherit' });
const artifacts = ['cpp', 'rust'].flatMap(name => ['dist/' + name + '.wasm', 'dist/' + name + '.tar.gz']);
const stamps = () => artifacts.map(file => fs.statSync(join(cwd, file)).mtimeMs);
build();
for (const file of artifacts) assert.equal(fs.statSync(join(cwd, file)).mode & 0o111, 0, file);
for (const name of ['cpp', 'rust']) {
    const bytes = read('dist/' + name + '.wasm');
    const packed = read('dist/' + name + '.tar.gz');
    assert.deepEqual(normalizePackage(packed, 'crossbind-fastly', bytes, read('fastly.toml')), packed);
}
const times = stamps();
build();
assert.deepEqual(stamps(), times);
const previous = read('dist/cpp.wasm');
write('src/reply.hpp', '#define ERROR_RESPONSE "Expected post"\n');
build('-o', 'fastly-cpp');
assert.ok(!read('dist/cpp.wasm').equals(previous));
assert.deepEqual(stamps().slice(2), times.slice(2));
console.log('PASS Fastly project-relative C++ and Rust, implicit Cargo binary, cache hit and header invalidation');
