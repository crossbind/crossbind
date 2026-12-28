import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join } from 'node:path';
import test from 'node:test';
import { buildNative, checkNative, nativeInputs } from '../src/native.js';

const mac = { skip: process.platform !== 'darwin' };
const project = () => fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-native test-'));
const addon = 'math.uxpaddon';

test('only the selected headers, SDK and compilers contribute to the build key', mac, () => {
    using folder = project();
    const root = folder.path;
    const work = join(root, 'work');
    const machine = { version: '12.0' };
    const options = { root, cpp: ['bridge.cpp'], headers: ['shared.h'], node: true, sdk: join(root, 'missing') };
    checkNative(options, { work, machine });
    assert.deepEqual(fs.readdirSync(root), []);
    const inputs = nativeInputs(options, { work, machine });
    assert.deepEqual(inputs.map(file => basename(file)), [
        'bridge.cpp', 'shared.h', 'node_api.h', 'node_api_types.h', 'js_native_api.h', 'js_native_api_types.h', 'compilers.json',
    ]);
    const tools = () => JSON.parse(fs.readFileSync(inputs.at(-1)));
    assert.equal(tools().node, process.version);
    assert.equal(tools().rust, undefined);
    assert.ok(tools().cpp && tools().sdk);
    assert.deepEqual(tools().machine, machine);
    assert.ok(nativeInputs({ ...options, rust: 'math.rs' }, { work, machine }).includes(join(root, 'math.rs')));
    assert.match(tools().rust, /rustc/);
    assert.throws(() => checkNative({ ...options, node: false }), /UXP_HYBRID_SDK/);
    assert.throws(() => checkNative({ ...options, include: root }), /NODE_INCLUDE_DIR/);
});

test('changing the compiler include search path invalidates the UXP cache', mac, () => {
    using folder = project();
    const root = folder.path;
    const options = { root, cpp: ['bridge.cpp'], headers: [], node: true };
    const stamp = () => fs.readFileSync(nativeInputs(options, { work: root }).at(-1), 'utf8');
    const before = stamp();
    const previous = process.env.CPATH;
    try {
        process.env.CPATH = root;
        assert.notEqual(stamp(), before);
    } finally {
        if (previous === undefined) delete process.env.CPATH;
        else process.env.CPATH = previous;
    }
    assert.equal(stamp(), before);
});

test('named files without the Hybrid registration API are not a working SDK', mac, () => {
    using folder = project();
    const sdk = folder.path;
    const api = join(sdk, 'src/api');
    const utilities = join(sdk, 'src/utilities');
    fs.mkdirSync(api, { recursive: true });
    fs.mkdirSync(utilities);
    fs.writeFileSync(join(utilities, 'UxpAddon.h'), '#pragma once\n');
    fs.writeFileSync(join(api, 'UxpAddonShared.h'), '#pragma once\n');
    fs.writeFileSync(join(api, 'UxpAddonTypes.h'), '#pragma once\n');
    assert.throws(() => checkNative({ sdk, node: false }), /UXP_ADDON_INIT.*UXP_ADDON_TERMINATE.*UXP_HYBRID_SDK/);
});

test('the Node build links Rust with a C++ bridge and never falls back from Adobe headers', mac, () => {
    using folder = project();
    const root = folder.path;
    const output = join(root, 'out', 'math.node');
    const options = { root, addon, cpp: ['bridge.cpp'], rust: 'multiply.rs', headers: [], output, node: true };
    // Pull in std's debug records, which can leak the randomly named staging directory into Mach-O.
    fs.writeFileSync(join(root, 'multiply.rs'), `
#[unsafe(no_mangle)] pub extern "C" fn twice(x: i32) -> i32 {
    if x < 0 { println!("negative input: {x}"); }
    x * 2
}`);
    fs.writeFileSync(join(root, 'bridge.cpp'), `
#ifndef CROSSBIND_NODE_CHECK
#error missing host marker
#endif
#include <node_api.h>
extern "C" int twice(int);
NAPI_MODULE_INIT() {
    napi_value value;
    napi_create_int32(env, twice(21), &value);
    return value;
}
`);
    buildNative(options);
    assert.equal(createRequire(import.meta.url)(output), 42);
    const bytes = fs.readFileSync(output);
    assert.ok(!bytes.includes(root));
    const rebuilt = join(root, 'another', 'math.node');
    buildNative({ ...options, output: rebuilt });
    assert.ok(fs.readFileSync(rebuilt).equals(bytes));
    assert.throws(() => buildNative({ ...options, node: false, sdk: root }), /UXP_HYBRID_SDK/);
    assert.throws(() => buildNative({ ...options, prebuilt: 'out/math.node' }), /needs C\+\+ source/);
    assert.throws(() => buildNative({ ...options, node: false, prebuilt: 'out/math.node' }), /DYLIB/);
    assert.deepEqual(fs.readFileSync(output), bytes);
    assert.deepEqual(fs.readdirSync(join(root, 'out')), ['math.node']);
});

// This tests Mach-O packaging only. The Adobe SDK and a Photoshop process are separate checks.
test('prebuilt input keeps its signature and bytes, rejecting invalid images before replacement', mac, () => {
    using folder = project();
    const root = folder.path;
    const output = join(root, 'out', addon);
    const input = join(root, addon);
    const options = { root, addon, prebuilt: addon, output, node: false };
    const source = join(root, 'math.cpp');
    const library = (...args) => execFileSync('c++', ['-dynamiclib', ...args, source, '-o', input]);
    fs.writeFileSync(source, 'extern "C" int twice(int x) { return x * 2; }');
    library();
    execFileSync('codesign', ['--force', '--sign', '-', input], { stdio: 'pipe' });
    const original = fs.readFileSync(input);
    assert.deepEqual(nativeInputs(options, { work: root }), [input]);
    buildNative(options);
    assert.deepEqual(fs.readFileSync(output), original);
    execFileSync('codesign', ['--verify', output]);
    fs.truncateSync(input, original.length / 2);
    assert.throws(() => buildNative(options), /DYLIB/);
    fs.writeFileSync(input, 'text');
    assert.throws(() => checkNative(options), /DYLIB/);
    library('-arch', process.arch === 'arm64' ? 'x86_64' : 'arm64');
    assert.throws(() => buildNative(options), /DYLIB/);
    fs.writeFileSync(source, 'extern "C" int napi_register_module_v1() { return 0; }');
    library();
    assert.throws(() => buildNative(options), /Node-API module/);
    assert.deepEqual(fs.readFileSync(output), original);
});
