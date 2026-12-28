// node e2e/platform-uxp/run.mjs
// UXP_HYBRID_SDK=/path/to/unpacked/sdk node e2e/platform-uxp/run.mjs --build
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import check from './plugin/check.js';
import manifest from './plugin/manifest.json' with { type: 'json' };

const cwd = import.meta.dirname;
const name = 'crossbind.uxpaddon';
const build = process.argv[2] === '--build';
if (process.argv.length !== (build ? 3 : 2)) throw new Error('Expected --build or no arguments.');
if (process.platform !== 'darwin' || !['arm64', 'x64'].includes(process.arch)) throw new Error('This probe requires macOS arm64 or x64.');
const arch = process.arch === 'arm64' ? 'arm64' : 'x86_64';
const run = (tool, args) => execFileSync(tool, args, { cwd, timeout: 90000, stdio: 'inherit' });

function includes(root) {
    if (!root) throw new Error('Set UXP_HYBRID_SDK to the extracted Adobe UXP Hybrid Plugin SDK root.');
    const dirs = ['api', 'utilities'].map(dir => resolve(root, 'src', dir));
    for (const header of ['UxpAddon.h', 'UxpAddonTypes.h', 'UxpAddonShared.h']) {
        if (!dirs.some(dir => statSync(join(dir, header), { throwIfNoEntry: false })?.isFile())) {
            throw new Error('Missing ' + header + ' in UXP_HYBRID_SDK/src/api or src/utilities.');
        }
    }
    return dirs.flatMap(dir => ['-I', dir]);
}

// Limit the local plugin folder to the checked-in command and this host's real SDK binary.
assert.equal(manifest.manifestVersion, 6);
assert.equal(manifest.host.app, 'PS');
assert.equal(manifest.addon.name, name);
assert.deepEqual(manifest.requiredPermissions, { enableAddon: true });
assert.equal(manifest.main, 'main.js');
assert.equal(manifest.entrypoints[0].id, 'checkNative');
const flags = build ? includes(process.env.UXP_HYBRID_SDK) : [
    '-DCROSSBIND_NODE_CHECK', '-I', resolve(dirname(process.execPath), '../include/node'),
];
const validation = resolve(cwd, '../../.chatgpt/validation/uxp');
mkdirSync(validation, { recursive: true });
const work = mkdtempSync(join(validation, build ? 'sdk-' : 'node-'));
const cpp = join(work, 'cpp.o');
const rust = join(work, 'librust.a');
const output = join(work, build ? name : 'probe.node');
run('c++', [
    '-std=c++20', '-fPIC', '-Dprobe_add=cpp_add', '-Dprobe_copy=cpp_copy', '-Dprobe_free=cpp_free',
    '-c', '../platform-abi/producer.cpp', '-o', cpp,
]);
run('rustc', ['--edition=2024', '--crate-type=staticlib', '-C', 'panic=abort', '../platform-abi/producer.rs', '-o', rust]);
run('c++', [
    '-std=c++20', ...flags, 'addon.cpp', cpp, rust, '-Wl,-dead_strip',
    ...(build ? ['-dynamiclib', '-Wl,-install_name,@rpath/' + name] : ['-bundle', '-undefined', 'dynamic_lookup']),
    '-o', output,
]);
run('lipo', ['-verify_arch', arch, output]);

if (build) {
    const plugin = join(work, 'plugin');
    const native = join(plugin, 'mac', process.arch);
    mkdirSync(native, { recursive: true });
    for (const file of ['manifest.json', 'main.js', 'check.js']) copyFileSync(join(cwd, 'plugin', file), join(plugin, file));
    copyFileSync(output, join(native, name));
    console.log('Local Photoshop UXP plugin', plugin);
} else {
    const cleanup = join(work, 'cleanup');
    run('c++', ['-std=c++20', '-Wall', '-Wextra', '-Werror', 'cleanup.cpp', cpp, rust, '-o', cleanup]);
    run(cleanup, []);
    assert.throws(() => includes(undefined), /UXP_HYBRID_SDK/);
    assert.throws(() => includes(work), /Missing UxpAddon.h/);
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
