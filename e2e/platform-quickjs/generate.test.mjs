import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempDisposableSync, readFileSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { cppFunctions, generate, rustFunctions } from './provider/generate.mjs';
import quickjs from './provider/index.mjs';

test('QuickJS tracks just the configured source files and omits the Rust compiler for a C++ project', () => {
    const project = { root: import.meta.dirname };
    const cpp = quickjs('macos', { header: 'native/api.hpp' });
    assert.equal(cpp.options.rustc, undefined);
    const inputs = cpp.outputs.quickjs.inputs({ project });
    assert.ok(inputs.includes(join(project.root, 'native/api.hpp')));
    assert.ok(!inputs.includes(join(project.root, 'functions.rs')));
    const rust = quickjs('linux', { rust: './functions.rs' }).outputs.quickjs;
    assert.equal(rust.compiles, true);
    const rustInputs = rust.inputs({ project });
    assert.ok(rustInputs.includes(join(project.root, 'functions.rs')));
    assert.ok(!rustInputs.includes(join(project.root, 'native/api.hpp')));
});

test('QuickJS rejects missing sources, traversal, non-source files and links before compilation', () => {
    using dir = mkdtempDisposableSync(join(import.meta.dirname, '.inputs-'));
    const inputs = options => quickjs('linux', options).outputs.quickjs.inputs({ project: { root: dir.path } });
    assert.throws(() => inputs({}), /header or Rust source/);
    for (const header of ['/absolute.hpp', '../native/api.hpp', 'main.cpp', '', 'bad\\path.h']) {
        assert.throws(() => inputs({ header }), /source path/);
    }
    assert.throws(() => inputs({ rust: 'missing.rs' }), /regular project file/);
    symlinkSync(join(import.meta.dirname, 'functions.rs'), join(dir.path, 'linked.rs'));
    symlinkSync(join(import.meta.dirname, 'native'), join(dir.path, 'linked'));
    assert.throws(() => inputs({ rust: 'linked.rs' }), /regular project file/);
    assert.throws(() => inputs({ header: 'linked/api.hpp' }), /regular project file/);
});

test('QuickJS Linux output is limited to the verified arm64 release target', () => {
    const { options, outputs } = quickjs('linux');
    const { runsOn } = outputs.quickjs;
    assert.match(options.image, /@sha256:[0-9a-f]{64}$/);
    assert.match(options.rustc.platforms['linux/arm64'], /^sha256:[0-9a-f]{64}$/);
    const arm64 = { platform: 'linux', arch: 'arm64', buildType: 'release' };
    assert.equal(runsOn(arm64), true);
    assert.equal(runsOn({ ...arm64, arch: 'x64' }), false);
    assert.equal(runsOn({ ...arm64, buildType: 'debug' }), false);
    assert.equal(runsOn({ ...arm64, platform: 'linuxmusl' }), false);
});

test('QuickJS uses the Rust bridge naming and error conventions', () => {
    const code = generate(rustFunctions('pub fn greet_user(s: &str) -> Result<String, String> { Ok(s.to_owned()) }'));
    assert.match(code.cpp, /"greetUser", call0, 1/);
    assert.match(code.rust, /source::greet_user\(a0\.read\(\)\?\)\.map_err/);
});

test('QuickJS maps borrowed and owned bytes separately from UTF-8 strings', () => {
    const code = generate(rustFunctions('pub fn merge(prefix: &[u8], suffix: Vec<u8>) -> Vec<u8> { suffix }'));
    assert.match(code.cpp, /std::vector<uint8_t> a0/);
    assert.match(code.cpp, /std::vector<uint8_t> a1/);
    assert.match(code.rust, /source::merge\(a0\.bytes\(\), a1\.bytes\(\)\.to_vec\(\)\)/);
});

test('QuickJS rejects unsupported signatures instead of losing or coercing exports', () => {
    assert.throws(() => generate(rustFunctions('pub fn nested(a: Vec<Vec<i32>>) -> i32 { 0 }')), /unsupported type Vec<Vec<i32>>/);
    assert.throws(() => generate(rustFunctions('pub fn floats(a: Vec<f64>) -> i32 { 0 }')), /unsupported type Vec<f64>/);
    assert.throws(() => rustFunctions('pub fn maybe() -> Option<String> { None }'), /Option/);
    assert.throws(() => rustFunctions('pub fn bad(a: Missing) -> i32 { 0 }'), /unsupported parameter/);
    assert.throws(() => generate([]), /No QuickJS exports/);
});

test('QuickJS moves a consuming receiver once after argument conversion', () => {
    const source = readFileSync(join(import.meta.dirname, 'functions.rs'), 'utf8');
    const counter = rustFunctions(source).find(item => item.name === 'RustCounter');
    assert.deepEqual(counter.methods.map(method => method.jsName), ['add', 'currentValue', 'finish']);
    assert.equal(counter.throws, true);
    const { cpp, rust } = generate([counter]);
    assert.match(cpp, /std::vector<int32_t> a0; if \(!readArg[^\n]+\n\s+auto \*object = Bound0::get[^\n]+\n\s+JS_SetOpaque\(self, nullptr\);/);
    assert.match(rust, /Box::from_raw\(object\) }.finish\(a0.integers\(\).to_vec\(\)\)/);
    assert.doesNotMatch(rust, /\.clone\(/);
    assert.throws(() => rustFunctions(source.replace('pub fn new', 'pub fn create')), /Unsupported QuickJS class/);
    assert.throws(() => rustFunctions(source.replace('pub fn add(&mut self,', 'pub fn add(')), /Unsupported QuickJS class/);
    assert.throws(() => rustFunctions(source.replace('impl Clone for', 'impl Other for')), /consuming self/);
    assert.throws(() => generate(rustFunctions(source.replace('pub fn add', 'pub fn dispose'))), /Duplicate QuickJS export dispose/);
});

test('QuickJS rejects ambiguous and unsupported C++ classes', { skip: process.platform !== 'darwin' }, () => {
    function bind(declaration) {
        const surface = cppFunctions('-', '/usr/bin/clang++', [], ([compiler, ...args]) =>
            execFileSync(compiler, args, { input: 'namespace quickjs_api { ' + declaration + ' }', encoding: 'utf8' }));
        return generate(surface);
    }
    assert.throws(() => bind('class A { A(int); };'), /one public constructor/);
    assert.throws(() => bind('class A { public: A(int); A(); };'), /Unsupported QuickJS class member/);
    assert.throws(() => bind('class A { public: A(); static int create(); };'), /Unsupported QuickJS signature/);
    assert.throws(() => bind('class A { public: A(); int add(); int add(int); };'), /Duplicate QuickJS export add/);
    const classes = 'class A { public: A(); int add(); }; class B { public: B(); }; ';
    assert.throws(() => bind(classes + 'class C : private A { public: C(); };'), /single public/);
    assert.throws(() => bind(classes + 'class C : public virtual A { public: C(); };'), /non-virtual/);
    assert.throws(() => bind(classes + 'class C : public A, public B { public: C(); };'), /single public/);
    assert.throws(() => bind(classes + 'class C : public A { public: C(); int add(int); };'), /Duplicate QuickJS export add/);
    assert.throws(() => bind(classes + 'class C : public A { public: C(); }; class D : public C { public: D(); };'), /directly bound/);
    assert.throws(() => bind('class A { public: A(); int dispose(); };'), /Duplicate QuickJS export dispose/);
});

test('QuickJS detects collisions across real C++ and Rust declarations', { skip: process.platform !== 'darwin' }, () => {
    const header = join(import.meta.dirname, 'native/api.hpp');
    const cpp = cppFunctions(header, '/usr/bin/clang++');
    assert.deepEqual(cpp.map(fn => fn.name), ['cppTotal', 'cppText', 'cppXor', 'cppReverse', 'cppScan', 'cppReverseLabels',
        'cppLiveCounters', 'CppCounter', 'cppLiveSteps', 'CppStepCounter']);
    assert.deepEqual(cpp.find(fn => fn.name === 'CppCounter').methods.map(method => method.name), ['add', 'apply', 'currentValue']);
    assert.equal(cpp.at(-1).base, 'CppCounter');
    assert.throws(() => generate([{ ...cpp[2], ret: 'std::vector<float>' }]), /unsupported type std::vector<float>/);
    const rust = rustFunctions('pub fn cpp_text() -> String { String::new() }');
    assert.throws(() => generate([...cpp, ...rust]), /Duplicate QuickJS export cppText/);
});
