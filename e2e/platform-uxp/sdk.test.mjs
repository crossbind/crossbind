import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { nodeIncludes, sdkIncludes } from '../../extensions/uxp/src/sdk.js';

test('the Hybrid SDK check identifies the root and every incomplete header without starting a compiler', () => {
    for (const root of [undefined, '', ' ']) {
        assert.throws(() => sdkIncludes(root), /Set UXP_HYBRID_SDK.*Adobe UXP Hybrid Plugin SDK/);
    }
    using work = fs.mkdtempDisposableSync(path.join(import.meta.dirname, 'sdk-'));
    const api = path.join(work.path, 'src/api');
    const utilities = path.join(work.path, 'src/utilities');
    fs.mkdirSync(api, { recursive: true });
    fs.mkdirSync(utilities);
    fs.writeFileSync(path.join(api, 'UxpAddon.h'), '#pragma once\n');
    fs.writeFileSync(path.join(api, 'UxpAddonTypes.h'), '');
    fs.mkdirSync(path.join(api, 'UxpAddonShared.h'));
    assert.throws(() => sdkIncludes(work.path), /Missing or empty UxpAddonTypes\.h, UxpAddonShared\.h.*UXP_HYBRID_SDK/);
    fs.writeFileSync(path.join(api, 'UxpAddonTypes.h'), '#pragma once\n');
    fs.writeFileSync(path.join(utilities, 'UxpAddonShared.h'), '#pragma once\n');
    assert.deepEqual(sdkIncludes(work.path), ['-I', api, '-I', utilities]);
});

test('the Node probe requests the matching Node headers independently of the Adobe SDK', () => {
    using work = fs.mkdtempDisposableSync(path.join(import.meta.dirname, 'node-'));
    fs.writeFileSync(path.join(work.path, 'node_api.h'), '#pragma once\n');
    assert.throws(() => nodeIncludes(work.path), /node_api_types\.h.*js_native_api\.h.*NODE_INCLUDE_DIR/);
    for (const name of ['node_api_types.h', 'js_native_api.h', 'js_native_api_types.h']) {
        fs.writeFileSync(path.join(work.path, name), '#pragma once\n');
    }
    assert.deepEqual(nodeIncludes(work.path), ['-DCROSSBIND_NODE_CHECK', '-I', work.path]);
});
