// node e2e/platform-uxp/run.mjs
// UXP_HYBRID_SDK=/path/to/unpacked/sdk node e2e/platform-uxp/run.mjs --build
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import check from './plugin/check.js';
import manifest from './plugin/manifest.json' with { type: 'json' };

const cwd = import.meta.dirname;
const name = 'crossbind.uxpaddon';
const build = process.argv[2] === '--build';
if (process.argv.length !== (build ? 3 : 2)) throw new Error('Expected --build or no arguments.');
if (process.platform !== 'darwin' || !['arm64', 'x64'].includes(process.arch)) throw new Error('This probe requires macOS arm64 or x64.');

// Limit the local plugin folder to the checked-in command and this host's real SDK binary.
assert.equal(manifest.manifestVersion, 6);
assert.equal(manifest.host.app, 'PS');
assert.equal(manifest.addon.name, name);
assert.deepEqual(manifest.requiredPermissions, { enableAddon: true });
assert.equal(manifest.main, 'main.js');
assert.equal(manifest.entrypoints[0].id, 'checkNative');

const pkg = new URL(import.meta.resolve('crossbind/package.json'));
const cli = fileURLToPath(new URL(JSON.parse(readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
execFileSync(process.execPath, [cli, 'build', ...(build ? ['-o', 'uxp'] : [])], {
    cwd, stdio: 'inherit', timeout: 120000,
});

if (build) {
    const plugin = join(cwd, 'dist', manifest.id);
    const files = ['manifest.json', 'main.js', 'check.js'];
    assert.deepEqual(readdirSync(plugin, { recursive: true }).sort(), [
        ...files, 'mac', 'mac/' + process.arch, 'mac/' + process.arch + '/' + name,
    ].sort());
    for (const file of files) assert.deepEqual(readFileSync(join(plugin, file)), readFileSync(join(cwd, 'plugin', file)));
    console.log('Local Photoshop UXP plugin', plugin);
} else {
    const output = join(cwd, 'dist/crossbind.node');
    const addon = createRequire(import.meta.url)(output);
    assert.deepEqual(check(addon), { cpp: '42 İzmir\0🌊', rust: '42 İzmir\0🌊' });
    assert.throws(() => check({ cpp: addon.cpp }), /Missing export rust/);
    for (const call of [addon.cpp, addon.rust]) {
        for (const args of [[], [null], [1], [{}], [new Uint8Array(1)], ['a', 'b']]) {
            assert.throws(() => call(...args), /Expected one string/);
        }
        const limit = '🌊'.repeat(1024);
        assert.equal(call(limit), '42 ' + limit);
        assert.throws(() => call(limit + 'a'), /4096 UTF-8 bytes/);
        for (let i = 0; i < 256; ++i) assert.equal(call(String(i)), '42 ' + i);
    }
    console.log('PASS Node-API boundary for C++ and Rust', output);
}
