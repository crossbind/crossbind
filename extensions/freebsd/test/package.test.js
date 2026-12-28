import assert from 'node:assert/strict';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import freebsd from '@crossbind/extension-freebsd';

test('discovery needs no SDK and another platform does not trigger a FreeBSD tool check', () => {
    const extension = freebsd();
    assert.equal(extension.contract, 13);
    assert.equal(extension.name, 'freebsd');
    assert.deepEqual(Object.keys(extension.platform.machines), ['x64']);
    assert.throws(() => extension.platform.toolchain({ arch: 'arm64' }), /only x64/);
    const missing = freebsd({ sysroot: 'relative' });
    assert.deepEqual(missing.doctor({ platforms: ['linux'] }), []);
    assert.deepEqual(missing.doctor({ config: { platforms: ['wasm', 'macos'] } }), []);
    assert.match(missing.doctor({ config: { platforms: ['freebsd'], arch: 'arm64' } })[0].fail, /only x64/);
    assert.match(missing.doctor({ platforms: ['freebsd'] })[0].fail, /absolute path/);
});

test('doctor checks the same SDK as the linker and reports missing host tools', t => {
    const sdk = fs.mkdtempSync(join(import.meta.dirname, 'base-'));
    t.after(() => fs.rmSync(sdk, { recursive: true, force: true }));
    const { CROSSBIND_FREEBSD_SYSROOT, PATH } = process.env;
    t.after(() => {
        if (CROSSBIND_FREEBSD_SYSROOT === undefined) delete process.env.CROSSBIND_FREEBSD_SYSROOT;
        else process.env.CROSSBIND_FREEBSD_SYSROOT = CROSSBIND_FREEBSD_SYSROOT;
        process.env.PATH = PATH;
    });
    process.env.CROSSBIND_FREEBSD_SYSROOT = sdk;
    process.env.PATH = sdk;
    const extension = freebsd();
    const report = () => extension.doctor({ config: { platforms: ['freebsd'], arch: ['x64'] } })[0];
    assert.match(report().fail, /missing usr\/include\/sys\/param.h/);
    const write = (file, bytes) => {
        fs.mkdirSync(dirname(join(sdk, file)), { recursive: true });
        fs.writeFileSync(join(sdk, file), bytes);
    };
    write('usr/include/sys/param.h', '#define __FreeBSD_version 1404000\n');
    write('usr/include/c++/v1/vector', '');
    write('usr/lib/libc.so', 'GROUP ( /lib/libc.so.7 )');
    write('usr/lib/libc++.so', 'GROUP ( /lib/libc++.so.1 /usr/lib/libcxxrt.so )');
    for (const file of ['usr/lib/crt1.o', 'libexec/ld-elf.so.1', 'lib/libc.so.7', 'lib/libc++.so.1', 'usr/lib/libcxxrt.so']) {
        const header = Buffer.alloc(64);
        header.write('\x7fELF\x02\x01\x01\x09');
        header.writeUInt16LE(file.endsWith('.o') ? 1 : 3, 16);
        header.writeUInt16LE(62, 18);
        write(file, header);
    }
    assert.match(report().fail, /clang, clang\+\+, ld\.lld/);
    const { cmake, compileFlags, linkFlags } = extension.platform.toolchain({ arch: 'x64' });
    assert.equal(cmake.CMAKE_SYSROOT, sdk);
    assert.equal(cmake.CMAKE_CXX_COMPILER_TARGET, 'x86_64-unknown-freebsd14.4');
    assert.ok(compileFlags.includes('--sysroot=' + sdk));
    assert.ok(linkFlags.includes('-fuse-ld=lld'));
    assert.throws(() => freebsd({ sysroot: 'relative' }).platform.toolchain(), /absolute path/);
    write('usr/lib/crt1.o', 'corrupt');
    assert.match(report().fail, /crt1\.o.*FreeBSD amd64/);
    assert.throws(() => extension.platform.toolchain(), /crt1\.o.*FreeBSD amd64/);
});
