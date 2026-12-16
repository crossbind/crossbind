import { describe, test, expect } from 'vitest';
import { resolveWasiSdkPath, exportWasiSdkPath } from '../src/utils/wasiToolchain.js';
import { toolchainFor } from '../src/config/platforms.js';

const { cFlags, compileFlags, linkFlags } = toolchainFor({}, { platform: 'wasi', arch: 'wasm32' });

describe('wasi flag composition', () => {
    test('C flags carry the emulation defines and the sjlj/new-EH toggles', () => {
        const flags = cFlags;
        expect(flags).toContain('-D_WASI_EMULATED_SIGNAL');
        expect(flags).toContain('-mexception-handling');
        expect(flags.join(' ')).toContain('-mllvm -wasm-enable-sjlj');
        expect(flags.join(' ')).toContain('-mllvm -wasm-use-legacy-eh=false');
        expect(flags).not.toContain('-fwasm-exceptions');
    });

    test('C++ flags additionally enable wasm exceptions', () => {
        expect(compileFlags).toContain('-fwasm-exceptions');
    });

    test('both flag sets lead with the wasip3 target triple', () => {
        expect(cFlags[0]).toBe('--target=wasm32-wasip3');
        expect(compileFlags[0]).toBe('--target=wasm32-wasip3');
    });

    test('link libs end with the emulation archives and start with unwind', () => {
        expect(linkFlags[0]).toBe('-lunwind');
        expect(linkFlags).toContain('-lsetjmp');
    });
});

describe('resolveWasiSdkPath', () => {
    test('env override wins over system config under RUNNER=local', () => {
        expect(resolveWasiSdkPath({ RUNNER: 'local', WASI_SDK_PATH: '/sys' }, { CROSSBIND_WASI_SDK_PATH: '/env' })).toBe('/env');
        expect(resolveWasiSdkPath({ WASI_SDK_PATH: '/sys' }, { CROSSBIND_RUNNER: 'local', CROSSBIND_WASI_SDK_PATH: '/env' })).toBe('/env');
    });

    test('falls back to system config, then null', () => {
        expect(resolveWasiSdkPath({ RUNNER: 'local', WASI_SDK_PATH: '/sys' }, {})).toBe('/sys');
        expect(resolveWasiSdkPath({ RUNNER: 'local', WASI_SDK_PATH: '' }, {})).toBeNull();
        expect(resolveWasiSdkPath(undefined, {})).toBeNull();
    });

    test('is null under every other runner: their builds use the sdk in the image', () => {
        ['DOCKER_RUN', 'DOCKER_EXEC', 'REMOTE'].forEach((RUNNER) => {
            expect(resolveWasiSdkPath({ RUNNER, WASI_SDK_PATH: '/sys' }, { CROSSBIND_WASI_SDK_PATH: '/env' })).toBeNull();
        });
    });

    test('leaves an invalid runner to the step that uses it, so `crossbind config set` can still repair it', () => {
        expect(resolveWasiSdkPath({ RUNNER: 'remote', WASI_SDK_PATH: '/sys' }, {})).toBeNull();
    });
});

describe('exportWasiSdkPath', () => {
    test('hands recipes the host sdk under RUNNER=local, from the system config too', () => {
        const env = { CROSSBIND_RUNNER: 'local' };

        exportWasiSdkPath({ WASI_SDK_PATH: '/sys' }, env);

        expect(env.CROSSBIND_WASI_SDK_PATH).toBe('/sys');
    });

    test('takes a host sdk away from recipes under the other runners, so no host path reaches the image', () => {
        const env = { CROSSBIND_WASI_SDK_PATH: '/env' };

        exportWasiSdkPath({ RUNNER: 'docker', WASI_SDK_PATH: '/sys' }, env);

        expect(env).not.toHaveProperty('CROSSBIND_WASI_SDK_PATH');
    });
});
