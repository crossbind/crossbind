import vm from 'node:vm';
import { expect, test } from 'vitest';
import { minifyLoader } from '../../../extensions/wasm/link.js';

// The shape Rollup gives a release loader: a UMD wrapper, a bundled library's licence inside the factory.
const LOADER = `(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
    typeof define === 'function' && define.amd ? define(factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.initNative = factory());
})(this, (function () { 'use strict';

    /**
     * @license
     * Copyright 2019 Google LLC
     * SPDX-License-Identifier: Apache-2.0
     */
    function isMessagePort(endpoint) {
        return endpoint.constructor.name === "MessagePort";
    }

    // An ordinary comment.
    function createInitCrossbind(settingsOfTheModule) {
        const namedFunction = Object.defineProperty(function () { return settingsOfTheModule.name; }, 'name', { value: 'StickerMaker' });
        return () => ({ name: namedFunction.name, value: namedFunction(), isPort: isMessagePort({ constructor: { name: 'MessagePort' } }) });
    }

    return createInitCrossbind({ name: 'sticker' });
}));
`;

const run = (code) => {
    const sandbox = {};
    vm.runInNewContext(code, sandbox);
    return sandbox.initNative();
};

test('a release loader is minified and keeps its licence comments and its behaviour', async () => {
    const minified = await minifyLoader(LOADER);

    expect(minified.length).toBeLessThan(LOADER.length * 0.75);
    expect(minified).toContain('SPDX-License-Identifier: Apache-2.0');
    expect(minified).not.toContain('An ordinary comment');
    expect(minified).not.toContain('settingsOfTheModule');
    expect(run(minified)).toEqual(run(LOADER));
    expect(run(minified)).toEqual({ name: 'StickerMaker', value: 'sticker', isPort: true });
});
