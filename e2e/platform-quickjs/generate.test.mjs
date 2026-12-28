import assert from 'node:assert/strict';
import { mkdtempDisposableSync, symlinkSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import quickjs from '@crossbind/extension-quickjs';

test('QuickJS tracks just the configured source files and omits the Rust compiler for a C++ project', () => {
    const project = { root: import.meta.dirname };
    const cpp = quickjs({ header: 'native/api.hpp' });
    assert.equal(cpp.options.rustc, undefined);
    const inputs = cpp.outputs.quickjs.inputs({ project });
    assert.ok(inputs.includes(join(project.root, 'native/api.hpp')));
    assert.ok(!inputs.includes(join(project.root, 'functions.rs')));
    const rust = quickjs({ rust: './functions.rs' }).outputs.quickjs;
    assert.equal(rust.compiles, true);
    const rustInputs = rust.inputs({ project });
    assert.ok(rustInputs.includes(join(project.root, 'functions.rs')));
    assert.ok(!rustInputs.includes(join(project.root, 'native/api.hpp')));
});

test('QuickJS rejects missing sources, traversal, non-source files and links before compilation', () => {
    using dir = mkdtempDisposableSync(join(import.meta.dirname, '.inputs-'));
    const inputs = options => quickjs(options).outputs.quickjs.inputs({ project: { root: dir.path } });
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
    const { outputs } = quickjs();
    const { runsOn } = outputs.quickjs;
    const arm64 = { platform: 'linux', arch: 'arm64', buildType: 'release' };
    assert.equal(runsOn(arm64), true);
    assert.equal(runsOn({ ...arm64, arch: 'x64' }), false);
    assert.equal(runsOn({ ...arm64, buildType: 'debug' }), false);
    assert.equal(runsOn({ ...arm64, platform: 'linuxmusl' }), false);
});
