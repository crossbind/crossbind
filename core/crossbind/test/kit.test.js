import { expect, test, vi } from 'vitest';
import manifest from '../package.json' with { type: 'json' };
import * as kit from 'crossbind/kit';
import { UNBOUND_MESSAGE } from 'crossbind/runtime/adapters/unboundMessage.js';
import { UNBOUND_MESSAGE as original } from '../src/runtime/adapters/unboundMessage.js';

test('the kit exposes the shared file, page and recipe helpers', () => {
    expect(Object.keys(kit).sort()).toEqual([
        'appleCompilerEnvironment', 'cacheDir', 'checkFiles', 'checkProgram', 'cmake', 'configure', 'copyPage', 'copySource',
        'download', 'embedWasm', 'findFiles',
        'iconIco', 'iconPng', 'joinPrograms', 'localPage', 'make', 'withLock', 'withLockSync', 'writeIfChanged',
    ]);
    for (const helper of Object.values(kit)) expect(typeof helper).toBe('function');
});

test('Apple builds track inherited search paths and only the effective deployment target', () => {
    const machine = { version: '11.0' };
    try {
        for (const key of ['CPATH', 'CPLUS_INCLUDE_PATH', 'LIBRARY_PATH', 'SDKROOT', 'DEVELOPER_DIR']) {
            const before = kit.appleCompilerEnvironment(machine);
            vi.stubEnv(key, (process.env[key] ?? '') + '/alternate');
            expect(kit.appleCompilerEnvironment(machine)).not.toBe(before);
        }
        vi.stubEnv('MACOSX_DEPLOYMENT_TARGET', '12.0');
        const inherited = kit.appleCompilerEnvironment();
        const fixed = kit.appleCompilerEnvironment(machine);
        vi.stubEnv('MACOSX_DEPLOYMENT_TARGET', '13.1');
        expect(kit.appleCompilerEnvironment()).not.toBe(inherited);
        expect(kit.appleCompilerEnvironment(machine)).toBe(fixed);
    } finally {
        vi.unstubAllEnvs();
    }
});

test('the runtime subpath serves the adapter used by the app host', () => {
    expect(UNBOUND_MESSAGE).toBe(original);
});

test('the image helper is available to production installs of crossbind/kit', () => {
    expect(manifest.dependencies.pngjs).toBeTruthy();
});

test('the kit checks the requested ELF machine, OS ABI and entry point before accepting a static executable', () => {
    const image = Buffer.alloc(128);
    image.write('\x7fELF\x02\x01\x01\x09');
    image.writeUInt16LE(2, 16);
    image.writeUInt16LE(62, 18);
    image.writeUInt32LE(1, 20);
    image.writeBigUInt64LE(0x4078n, 24);
    image.writeBigUInt64LE(64n, 32);
    image.writeUInt16LE(64, 52);
    image.writeUInt16LE(56, 54);
    image.writeUInt16LE(1, 56);
    image.writeUInt32LE(1, 64); // PT_LOAD
    image.writeUInt32LE(5, 68);
    image.writeBigUInt64LE(0x4000n, 80);
    image.writeBigUInt64LE(128n, 96);
    image.writeBigUInt64LE(256n, 104);
    const options = { target: 'FreeBSD amd64', machine: 62, abi: [9], loader: '/libexec/ld-elf.so.1', allowStatic: true };
    expect(() => kit.checkProgram(image, options)).not.toThrow();
    expect(() => kit.checkProgram(image, { ...options, machine: 183 })).toThrow(/ELF64 header/);
    expect(() => kit.checkProgram(image, { ...options, abi: [0] })).toThrow(/ELF64 header/);
    expect(() => kit.checkProgram(image, { ...options, allowStatic: false })).toThrow(/Missing loader/);
    expect(() => kit.checkProgram(image.subarray(0, 121), options)).toThrow(/beyond the file/);
    // Memory beyond the bytes in the file is zero-filled and cannot supply an entry point.
    image.writeBigUInt64LE(0x4080n, 24);
    expect(() => kit.checkProgram(image, options)).toThrow(/Entry point/);
});
