import assert from 'node:assert/strict';
import test from 'node:test';
import { configCode } from '../src/ports/platforms.js';

const port = { family: 'zlib', npm: '@crossbind/extension-zlib' };

test('port snippets select the platform for each output and import the package entry point', () => {
    for (const [output, platform] of [['browser', 'wasm'], ['node-addon', 'host'], ['wasi-cli', 'wasi']]) {
        const code = configCode(port, { output });
        assert.ok(code.includes("import zlib from '@crossbind/extension-zlib'"));
        assert.ok(code.includes(`output: '${output}'`));
        assert.ok(code.includes(`platforms: ['${platform}']`));
    }
    const mobile = configCode(port, { output: 'react-native' });
    assert.ok(mobile.includes("platforms: ['ios', 'android']"));
    assert.ok(mobile.includes('extensions: [reactNative(), zlib()]'));
});
