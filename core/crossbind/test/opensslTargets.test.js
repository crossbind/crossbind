import { expect, test } from 'vitest';
import openssl from '../../../extensions/openssl/base/index.js';

const targetOn = (platform, arch) => openssl().library.recipe.args({ platform, arch, features: {} })[0];

test.each([
    ['android', 'arm64', 'linux-aarch64'], ['android', 'x64', 'linux-x86_64-clang'], ['android', 'arm', 'linux-armv4'],
    ['ios', 'device', 'ios64-xcrun'], ['ios', 'simulator', 'iossimulator-arm64-xcrun'],
    ['macos', 'arm64', 'darwin64-arm64-cc'], ['linux', 'arm64', 'linux-aarch64'], ['windows', 'x64', 'mingw64'],
])('openssl keeps its assembly on %s %s', (platform, arch, expected) => {
    expect(targetOn(platform, arch)).toBe(expected);
});

// The NDK's clang 21 compiles bn_mul_comba8 wrong in the arithmetic of openssl's cc target: no RSA key could be made.
test('a platform without a target of its own never takes cc', () => {
    for (const platform of ['wasm', 'freebsd']) expect(targetOn(platform, 'any')).toBe('gcc');
});
