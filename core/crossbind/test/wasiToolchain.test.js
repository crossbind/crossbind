import { describe, test, expect, vi, afterEach } from 'vitest';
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

describe('the platform reads the local SDK setting without exporting it to later builds', () => {
    afterEach(() => vi.unstubAllEnvs());

    test.each([
        ['local', '/env', '/env'], ['local', undefined, '/system'],
        ['docker', '/env', '/opt/wasi-sdk'], ['remote', '/env', '/opt/wasi-sdk'],
    ])('runner %s with override %s uses %s', (runner, override, expected) => {
        vi.stubEnv('CROSSBIND_RUNNER', runner);
        vi.stubEnv('CROSSBIND_WASI_SDK_PATH', override);
        const config = { system: { WASI_SDK_PATH: '/system' } };
        const { buildEnv } = toolchainFor(config, { platform: 'wasi', arch: 'wasm32' });
        expect(buildEnv.CC).toBe(expected + '/bin/clang');
        expect(process.env.CROSSBIND_WASI_SDK_PATH).toBe(override);
    });
});
