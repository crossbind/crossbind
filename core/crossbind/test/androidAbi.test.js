import { expect, test } from 'vitest';
import zlib from '../../../extensions/zlib/base/index.js';
import { platforms, toolchainFor } from '../src/config/platforms.js';

const { platform } = platforms.get('android');

test('the Android phone builds only ARM64 and x64, at Android 12', () => {
    const phones = Object.entries(platform.machines).filter(([, machine]) => !machine.optIn);
    expect(phones.map(([arch]) => arch)).toEqual(['arm64', 'x64']);
    for (const [arch, triple] of [['arm64-v8a', 'aarch64-linux-android'], ['x86_64', 'x86_64-linux-android']]) {
        const tools = toolchainFor({}, { platform: 'android', arch, runtime: 'mt' });
        expect(tools.buildEnv.CC.endsWith('/' + triple + '31-clang')).toBe(true);
        expect(tools.cmake).toMatchObject({ ANDROID_ABI: arch, ANDROID_PLATFORM: 'android-31' });
        expect(tools.packages.apiLevel).toBe(31);
    }
});

test('32-bit Android builds at Android 12, for who asks for it', () => {
    expect(platform.machines.arm).toEqual({ cpu: 'arm', archInFiles: 'armeabi-v7a', os: 'android', version: '31', optIn: expect.any(Function) });
    const tools = toolchainFor({}, { platform: 'android', arch: 'armeabi-v7a', runtime: 'mt' });
    expect(tools.buildEnv.CC.endsWith('/armv7a-linux-androideabi31-clang')).toBe(true);
    expect(tools.cmake).toMatchObject({ ANDROID_ABI: 'armeabi-v7a', ANDROID_PLATFORM: 'android-31' });
});

test('32-bit Android reads past 2 GB of a file, in the libraries and in the code that uses them', () => {
    const toolsOf = (arch) => toolchainFor({}, { platform: 'android', arch, runtime: 'mt' });
    const { compileFlags, cmake } = toolsOf('armeabi-v7a');
    expect(compileFlags).toContain('-D_FILE_OFFSET_BITS=64');
    // The NDK's toolchain file sets CMake's flags before CMake reads CFLAGS and CXXFLAGS.
    expect([cmake.CMAKE_C_FLAGS, cmake.CMAKE_CXX_FLAGS]).toEqual(['-D_FILE_OFFSET_BITS=64', '-D_FILE_OFFSET_BITS=64']);
    expect(toolsOf('arm64-v8a').compileFlags).not.toContain('-D_FILE_OFFSET_BITS=64');
    expect(toolsOf('arm64-v8a').cmake).not.toHaveProperty('CMAKE_C_FLAGS');
});

test.each(['arm64-v8a', 'x86_64', 'armeabi-v7a'])("a library that configure builds for %s keeps its lines for a crash report, as the NDK's CMake file has it", (arch) => {
    expect(toolchainFor({}, { platform: 'android', arch, runtime: 'mt' }).compileFlags).toContain('-g');
});

test("zlib keeps the size of a file's position that code using it sees on Android", () => {
    const argsOn = (platform) => zlib().library.recipe.args({ platform });
    expect(argsOn('android')).toContain('-DHAVE_OFF64_T=OFF');
    expect(argsOn('linux')).not.toContain('-DHAVE_OFF64_T=OFF');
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
