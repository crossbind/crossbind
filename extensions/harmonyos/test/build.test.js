import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import test from 'node:test';
import { checkTools, compile, compilerInputs } from '../src/build.js';
import { cmake } from '../src/cmake.js';
import { stage } from '../src/project.js';
import { targetHeaders } from '../src/sdk.js';

const host = 'harmonyos-node';
const target = 'harmonyos-native';
const api = { bridge: 'bridge.cpp', types: 'index.d.ts' };

function project(t) {
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-native build-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.writeFileSync(join(root, 'bridge.cpp'), `#include <node_api.h>
#if !defined(CROSSBIND_HARMONY_NODE) || NAPI_VERSION != 7
#error Expected Node-API 7
#endif
extern "C" int answer();
static napi_value Init(napi_env env, napi_value exports) {
    napi_value value;
    napi_create_int32(env, answer(), &value);
    napi_set_named_property(env, exports, CROSSBIND_HARMONY_NAME, value);
    return exports;
}
NAPI_MODULE(test, Init)
`);
    fs.writeFileSync(join(root, 'answer.cpp'), 'extern "C" int answer() { return 42; }');
    fs.writeFileSync(join(root, 'answer.rs'), '#[unsafe(no_mangle)] pub extern "C" fn answer() -> i32 { 43 }');
    fs.writeFileSync(join(root, 'index.d.ts'), 'export const answer: number;');
    const modules = { first: { ...api, cpp: ['answer.cpp'] }, second: { ...api, rust: 'answer.rs', cpp: [] } };
    return { root, modules, headers: [], ets: [] };
}

function run([program, ...args], { image, env }) {
    assert.equal(image, null);
    return execFileSync(program, args, { env: { ...process.env, ...env }, stdio: 'pipe', timeout: 60000, encoding: 'utf8' });
}

test('native files are literal CMake paths and target identifiers cannot inject commands', () => {
    for (const path of ['../a.cpp', 'a;b.cpp', 'a\n.cpp', '$<CONFIG>.cpp', 'a")\nmessage("b.cpp']) {
        assert.throws(() => cmake({ modules: { counter: { bridge: path } } }), /source path/);
    }
    assert.throws(() => cmake({ modules: { 'a)\nmessage(b': api } }), /module name/);
});

test('a missing SDK and incompatible Rust std fail independently without selecting host tools', t => {
    const options = project(t);
    const settings = { OHOS_NDK_HOME: options.root, OHOS_RUST_SYSROOT: options.root };
    const checks = checkTools(options, target, settings);
    assert.equal(checks.length, 2);
    assert.match(checks[0].fail, /OHOS_NDK_HOME.*ohos\.toolchain\.cmake/);
    assert.match(checks[1].fail, /aarch64-unknown-linux-ohos.*OHOS_RUST_SYSROOT/);
    delete options.modules.second;
    assert.deepEqual(checkTools(options, target, settings), [checks[0]]);
    assert.throws(() => compilerInputs({ settings, work: options.root }, options, target), /OHOS_NDK_HOME/);
    assert.ok(!fs.existsSync(join(options.root, 'compilers.json')));
});

test('SDK inputs include the indirect Node-API headers when present', t => {
    const { root } = project(t);
    fs.mkdirSync(join(root, 'napi'));
    const entry = join(root, 'napi/native_api.h');
    const common = join(root, 'napi/common.h');
    const node = join(root, 'node_api.h');
    fs.writeFileSync(entry, '#include "common.h"\n#include "node_api.h"\n');
    fs.writeFileSync(common, '#define API_LEVEL 12\n');
    fs.writeFileSync(node, '#define NAPI_VERSION 8\n');
    assert.deepEqual(targetHeaders(root), [entry, common, node]);
});

test('only selected toolchains and Node headers enter the host compiler inputs', t => {
    const options = project(t);
    const work = options.root;
    const settings = { OHOS_NDK_HOME: work, OHOS_RUST_SYSROOT: work };
    const [stamp, ...headers] = compilerInputs({ settings, work }, options, host);
    const tools = () => JSON.parse(fs.readFileSync(stamp, 'utf8')).tools;
    assert.ok(headers.some(file => file.endsWith('node_api.h')));
    assert.ok(!tools().toolchain);
    assert.match(tools().rust, /^rustc /);
    delete options.modules.second;
    compilerInputs({ settings, work }, options, host);
    assert.equal(tools().rust, undefined);
    assert.match(checkTools(options, host, { NODE_INCLUDE_DIR: work })[0].fail, /NODE_INCLUDE_DIR.*node_api\.h/);
});

test('changing CMake compiler flags invalidates the host cache without storing their values', t => {
    const options = project(t);
    delete options.modules.second;
    const stamp = () => fs.readFileSync(compilerInputs({ work: options.root }, options, host)[0], 'utf8');
    const before = stamp();
    const previous = process.env.CXXFLAGS;
    try {
        process.env.CXXFLAGS = '-DPRIVATE_BUILD_VALUE=42';
        const after = stamp();
        assert.notEqual(after, before);
        assert.ok(!after.includes('PRIVATE_BUILD_VALUE'));
    } finally {
        if (previous === undefined) delete process.env.CXXFLAGS;
        else process.env.CXXFLAGS = previous;
    }
    assert.equal(stamp(), before);
});

test('relocated C++ and Rust modules load separately and a missing binary preserves both', t => {
    const options = project(t);
    const work = options.root;
    const projectDir = join(work, 'moved entry');
    stage(projectDir, options);
    const result = compile({ work, run }, options, host, projectDir);
    assert.deepEqual(Object.keys(result).sort(), ['host', 'host/first.node', 'host/second.node']);
    const require = createRequire(import.meta.url);
    const first = join(work, 'host/first.node');
    const second = join(work, 'host/second.node');
    assert.equal(require(first).first, 42);
    assert.equal(require(second).second, 43);
    const before = [first, second].map(path => fs.readFileSync(path));
    for (const bytes of before) assert.equal(bytes.includes(work), false);
    assert.throws(() => compile({ work, run() {} }, options, host, projectDir), /Missing HarmonyOS module/);
    assert.deepEqual([first, second].map(path => fs.readFileSync(path)), before);
    assert.deepEqual(fs.readdirSync(join(work, 'host')).sort(), ['first.node', 'second.node']);
    assert.ok(!fs.readdirSync(work).some(name => name.startsWith('cmake-')));
});
