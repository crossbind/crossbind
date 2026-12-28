import assert from 'node:assert/strict';
import { mkdirSync, mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import quickjs from '@crossbind/extension-quickjs';
import { license, licenseText, sha256, sourceUrl, version } from '../src/source.mjs';

test('discovery and license reporting work before any compiler is selected', () => {
    const extension = quickjs();
    assert.equal(extension.name, 'quickjs');
    assert.equal(extension.contract, 13);
    const output = extension.outputs.quickjs;
    assert.deepEqual(output.bundled, [{
        name: 'quickjs', npmName: null, version: null, nativeVersion: version,
        license, licenseText, sha256, sourceUrl, isRuntime: true,
        licenseNotes: 'QuickJS engine embedded in the executable',
    }]);
    assert.throws(() => output.inputs({}), /header or Rust source/);
});

test('public options accept only the explicit C++ and Rust source paths', () => {
    assert.throws(() => quickjs('macos'), /options object/);
    assert.throws(() => quickjs({ cpp: 'file.cpp' }), /Unknown QuickJS option: cpp/);
    for (const rust of [false, null, 'file.cpp', '/absolute.rs', 'C:\\source.rs', 'a/../lib.rs', 'data\n.rs']) {
        assert.throws(() => quickjs({ rust }), /Invalid QuickJS source path/);
    }
    assert.deepEqual(quickjs({ header: './include/lib.hpp', rust: './lib.rs' }).options, { header: 'include/lib.hpp', rust: 'lib.rs' });
});

test('a root QuickJS header tracks local includes without fingerprinting the entire project', () => {
    using tmp = mkdtempDisposableSync(join(import.meta.dirname, '.inputs-'));
    const root = tmp.path;
    mkdirSync(join(root, 'detail'));
    writeFileSync(join(root, 'api.hpp'), '#include "delta.h"\n#include <vector>\n');
    writeFileSync(join(root, 'delta.h'), '#pragma once\n# include "detail/value.inc"\n');
    writeFileSync(join(root, 'detail/value.inc'), '#include "../delta.h"\nconstexpr int value = 7;\n');
    const output = quickjs({ header: 'api.hpp' }).outputs.quickjs;
    const files = output.inputs({ project: { root } });
    assert.deepEqual(files.filter(file => file.startsWith(root)), [
        join(root, 'api.hpp'), join(root, 'delta.h'), join(root, 'detail/value.inc'),
    ]);
});

test('the Linux Rust target tracks the installed parser and arm64 tool digest without running host rustc', () => {
    using tmp = mkdtempDisposableSync(join(import.meta.dirname, '.inputs-'));
    writeFileSync(join(tmp.path, 'entry.rs'), 'pub fn value() -> i32 { 42 }');
    const output = quickjs({ rust: 'entry.rs' }).outputs.quickjs;
    const files = output.inputs({ project: { root: tmp.path }, platform: 'linux' });
    assert.ok(files.some(file => file.endsWith('rustBridgeGen.js')));
    const tools = JSON.parse(readFileSync(files.find(file => file.endsWith('toolchain-digests.json')), 'utf8'));
    assert.match(tools.images['rust-linux'].platforms['linux/arm64'], /^sha256:[a-f0-9]{64}$/);
});
