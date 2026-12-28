import { describe, test, expect } from 'vitest';
import { cargoTripleFor, rustStdLibsFor } from '../../../extensions/rust/src/cargoTarget.js';

describe('cargoTripleFor', () => {
    test('maps wasm to the emscripten triple', () => {
        expect(cargoTripleFor({ platform: 'wasm', arch: 'wasm32' })).toBe('wasm32-unknown-emscripten');
    });

    test('separates the ios device and simulator triples', () => {
        expect(cargoTripleFor({ platform: 'ios', arch: 'iphoneos' })).toBe('aarch64-apple-ios');
        expect(cargoTripleFor({ platform: 'ios', arch: 'iphonesimulator' })).toBe('aarch64-apple-ios-sim');
    });

    test('maps Android ABIs explicitly and never substitutes arm64 for an unknown ABI', () => {
        expect(cargoTripleFor({ platform: 'android', arch: 'arm64-v8a' })).toBe('aarch64-linux-android');
        expect(cargoTripleFor({ platform: 'android', arch: 'x86_64' })).toBe('x86_64-linux-android');
        expect(cargoTripleFor({ platform: 'android', arch: 'armeabi-v7a' })).toBe('armv7-linux-androideabi');
        expect(cargoTripleFor({ platform: 'android', arch: 'armeabi' })).toBeNull();
        expect(cargoTripleFor({ platform: 'android', arch: 'constructor' })).toBeNull();
    });

    test('maps both macOS architectures of the Node-API addons', () => {
        expect(cargoTripleFor({ platform: 'darwin', arch: 'arm64' })).toBe('aarch64-apple-darwin');
        expect(cargoTripleFor({ platform: 'darwin', arch: 'x64' })).toBe('x86_64-apple-darwin');
    });

    test('maps both architectures of the glibc, musl and Windows Node-API addons', () => {
        expect(cargoTripleFor({ platform: 'linux', arch: 'x64' })).toBe('x86_64-unknown-linux-gnu');
        expect(cargoTripleFor({ platform: 'linux', arch: 'arm64' })).toBe('aarch64-unknown-linux-gnu');
        expect(cargoTripleFor({ platform: 'linuxmusl', arch: 'x64' })).toBe('x86_64-unknown-linux-musl');
        expect(cargoTripleFor({ platform: 'linuxmusl', arch: 'arm64' })).toBe('aarch64-unknown-linux-musl');
        expect(cargoTripleFor({ platform: 'win32', arch: 'x64' })).toBe('x86_64-pc-windows-gnullvm');
        expect(cargoTripleFor({ platform: 'win32', arch: 'arm64' })).toBe('aarch64-pc-windows-gnullvm');
    });

    test('an external FreeBSD x64 machine gets the FreeBSD Rust target and system libraries', () => {
        const target = { platform: 'freebsd', arch: 'x64' };
        expect(cargoTripleFor(target)).toBe('x86_64-unknown-freebsd');
        expect(cargoTripleFor({ ...target, arch: 'arm64' })).toBeNull();
        expect(rustStdLibsFor(target)).toEqual([
            '-lexecinfo', '-lpthread', '-lgcc_s', '-lc', '-lm', '-lrt', '-lpthread', '-lrt', '-lutil',
            '-lexecinfo', '-lkvm', '-lmemstat', '-lkvm', '-lutil', '-lprocstat', '-lrt', '-ldevstat',
        ]);
    });

    test.each(['ios', 'darwin', 'linux', 'linuxmusl', 'win32', 'wasm', 'freebsd'])('%s never borrows another machine’s Rust archive', platform => {
        expect(cargoTripleFor({ platform, arch: 'unknown' })).toBeNull();
    });

    test('returns null for platforms rust cannot target yet', () => {
        expect(cargoTripleFor({ platform: 'wasi', arch: 'wasm32' })).toBeNull();
        expect(cargoTripleFor({ platform: 'unknown', arch: 'x86_64' })).toBeNull();
    });
});

describe('rustStdLibsFor', () => {
    test('names the system libraries Rust std links against in a Linux or Windows addon', () => {
        expect(rustStdLibsFor({ platform: 'linux', arch: 'x64' })).toEqual(['-lgcc_s', '-lutil', '-lrt', '-lpthread', '-lm', '-ldl']);
        expect(rustStdLibsFor({ platform: 'linuxmusl', arch: 'arm64' })).toEqual(['-lgcc_s']);
        expect(rustStdLibsFor({ platform: 'win32', arch: 'arm64' })).toEqual(['-lkernel32', '-lntdll', '-luserenv', '-lws2_32', '-ldbghelp', '-lsynchronization', '-lunwind']);
    });

    test('adds nothing where the platform toolchain links them already', () => {
        expect(rustStdLibsFor({ platform: 'darwin', arch: 'arm64' })).toEqual([]);
        expect(rustStdLibsFor({ platform: 'android', arch: 'x86_64' })).toEqual([]);
    });
});
