import { expect, test } from 'vitest';
import { platforms, toolchainFor } from '../src/config/platforms.js';

const { platform } = platforms.get('android');

test('the Android phone still builds only ARM64 and x64 at API 33', () => {
    expect(Object.keys(platform.machines)).toEqual(['arm64', 'x64']);
    for (const [arch, triple] of [['arm64-v8a', 'aarch64-linux-android'], ['x86_64', 'x86_64-linux-android']]) {
        const tools = toolchainFor({}, { platform: 'android', arch, runtime: 'mt' });
        expect(tools.buildEnv.CC.endsWith('/' + triple + '33-clang')).toBe(true);
        expect(tools.cmake).toMatchObject({ ANDROID_ABI: arch, ANDROID_PLATFORM: 'android-33' });
        expect(tools.packages.apiLevel).toBe(33);
    }
});

test.each([
    ['armeabi-v7a', 'arm', 'arm-linux-androideabi', 'armv7a-linux-androideabi31'],
    ['arm64-v8a', 'aarch64', 'aarch64-linux-android', 'aarch64-linux-android31'],
])('the NDK compiler, package source and CMake agree on %s at API 31', (abi, cpu, triple, compiler) => {
    const machine = { os: 'android', cpu, archInFiles: abi, version: '31' };
    const tools = platform.toolchain({ machine, threading: 'mt' });
    expect(tools.triple).toBe(triple);
    expect(tools.buildEnv.CC.endsWith('/' + compiler + '-clang')).toBe(true);
    expect(tools.buildEnv.CXX.endsWith('/' + compiler + '-clang++')).toBe(true);
    expect(tools.cmake).toMatchObject({ ANDROID_ABI: abi, ANDROID_PLATFORM: 'android-31' });
    expect(tools.packages.apiLevel).toBe(31);
});

test('an unsupported ABI, a conflicting CPU or an invalid API fails before the compiler runs', () => {
    const tools = change => platform.toolchain({ machine: { ...platform.machines.arm64, ...change } });
    expect(() => tools({ archInFiles: 'armeabi' })).toThrow(/ABI.*armeabi/);
    expect(() => tools({ cpu: 'x86_64' })).toThrow(/ABI.*arm64-v8a/);
    for (const version of ['20', '38', '31.5', '0x1f', 'android-31']) {
        expect(() => tools({ version })).toThrow(/API/);
    }
});
