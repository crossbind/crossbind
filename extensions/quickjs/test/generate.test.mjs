import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { cppFunctions, generate, rustFunctions } from '../src/generate.mjs';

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
    const source = `#[derive(Clone)]
pub struct RustCounter { value: i32 }
impl RustCounter {
    pub fn new(value: i32) -> Result<Self, String> { Ok(Self { value }) }
    pub fn add(&mut self, delta: i32) -> i32 { self.value + delta }
    pub fn current_value(&self) -> i32 { self.value }
    pub fn finish(self, changes: Vec<i32>) -> i32 { self.value }
}`;
    const counter = rustFunctions(source).find(item => item.name === 'RustCounter');
    assert.deepEqual(counter.methods.map(method => method.jsName), ['add', 'currentValue', 'finish']);
    assert.equal(counter.throws, true);
    const { cpp, rust } = generate([counter]);
    assert.match(cpp, /std::vector<int32_t> a0; if \(!readArg[^\n]+\n\s+auto \*object = Bound0::get[^\n]+\n\s+JS_SetOpaque\(self, nullptr\);/);
    assert.match(rust, /Box::from_raw\(object\) }.finish\(a0.integers\(\).to_vec\(\)\)/);
    assert.doesNotMatch(rust, /\.clone\(/);
    assert.throws(() => rustFunctions(source.replace('pub fn new', 'pub fn create')), /Unsupported QuickJS class/);
    assert.throws(() => rustFunctions(source.replace('pub fn add(&mut self,', 'pub fn add(')), /Unsupported QuickJS class/);
    assert.throws(() => rustFunctions(source.replace('#[derive(Clone)]', '')), /consuming self/);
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

test('QuickJS reads reopened C++ namespaces in order and validates every declaration', () => {
    const block = name => JSON.stringify({
        kind: 'NamespaceDecl', name: 'quickjs_api',
        inner: [{ kind: 'FunctionDecl', name, type: { qualType: 'int ()' } }],
    }, null, 2);
    const parse = second => cppFunctions('api.hpp', 'clang++', [], () => block('first') + '\r\n' + second);
    assert.deepEqual(parse(block('second')).map(fn => fn.name), ['first', 'second']);
    assert.throws(() => generate(parse(block('first'))), /Duplicate QuickJS export first/);
    assert.throws(() => parse(block('second').replace('quickjs_api', 'quickjs_api_other')), /Expected namespace quickjs_api/);
});

test('QuickJS detects collisions across real C++ and Rust declarations', { skip: process.platform !== 'darwin' }, () => {
    const cpp = cppFunctions('-', '/usr/bin/clang++', [], ([compiler, ...args]) => execFileSync(compiler, args, {
        input: 'namespace quickjs_api { int cppText(); class A { public: A(); int value(); }; class B : public A { public: B(); }; }',
        encoding: 'utf8',
    }));
    assert.deepEqual(cpp.map(fn => fn.name), ['cppText', 'A', 'B']);
    assert.deepEqual(cpp[1].methods.map(method => method.name), ['value']);
    assert.equal(cpp.at(-1).base, 'A');
    assert.throws(() => generate([{ ...cpp[0], ret: 'std::vector<float>' }]), /unsupported type std::vector<float>/);
    const rust = rustFunctions('pub fn cpp_text() -> String { String::new() }');
    assert.throws(() => generate([...cpp, ...rust]), /Duplicate QuickJS export cppText/);
});
