import assert from 'node:assert/strict';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import executable from '../../extensions/executable/index.js';
import nodeAddon from '../../extensions/node-addon/index.js';
import config from './project/crossbind.config.mjs';
import freebsd, { checkElf } from '@crossbind/extension-freebsd';
import { checkGuest, pinnedRevision, stageBridge, vmOptions } from './vm/host.mjs';

test('the pinned bridge is an explicit native build option, independent of flag order', () => {
    assert.deepEqual(vmOptions([]), { native: false, pinned: false, direct: false });
    assert.deepEqual(vmOptions(['--native']), { native: true, pinned: false, direct: false });
    const flags = ['--native', '--pinned-bridge'];
    assert.deepEqual(vmOptions(flags), { native: true, pinned: true, direct: false });
    assert.deepEqual(vmOptions(['--direct', ...flags]), { native: true, pinned: true, direct: true });
    assert.deepEqual(vmOptions(flags.toReversed()), vmOptions(flags));
    for (const args of [['--pinned-bridge'], ['--other'], ['--native', '--native'], [...flags, '--pinned-bridge']]) {
        assert.throws(() => vmOptions(args), /Usage/);
    }
});

test('pinned mode needs no workspace path and propagates integrity failures before extraction', async () => {
    const failure = new Error('archive integrity failure');
    await assert.rejects(stageBridge({
        pinned: true, modules: import.meta.dirname,
        fetchFile(url, sha256) {
            assert.equal(new URL(url).hostname, 'registry.npmjs.org');
            assert.match(url, /@crossbind\/bridge-tools\/-\/bridge-tools-2\.0\.0-beta\.93\.tgz$/);
            assert.match(sha256, /^[0-9a-f]{64}$/);
            throw failure;
        },
        run: () => assert.fail('extraction must not run'),
    }), error => error === failure);
});

test('an incomplete guest or a different SWIG build cannot pass the native package test', () => {
    const options = vmOptions(['--native', '--pinned-bridge']);
    const log = [
        'FreeBSD 14.4-RELEASE amd64', 'SWIG revision ' + pinnedRevision,
        'PASS FreeBSD extension package', 'PASS SWIG embind on freebsd x64', 'PASS FreeBSD Rust ABI', '\x1b[?25hFreeBSD x64: 42',
        'PASS FreeBSD x64 CLI and Node-API v26.15.1', 'PASS FreeBSD native -p host', 'PASS FreeBSD guest', 'Guest status 0',
    ].join('\r\n');
    checkGuest(log, options);
    assert.throws(() => checkGuest(log.replace(pinnedRevision, 'other'), options), /pinned SWIG/);
    assert.throws(() => checkGuest(log.replace('Guest status 0', 'Guest status 1'), options), /Guest status 1/);
    assert.throws(() => checkGuest(log.replace('PASS FreeBSD Rust ABI', ''), options), /Rust ABI/);
    assert.throws(() => checkGuest(log.replace('PASS FreeBSD extension package', ''), options), /extension package/);
});

test('the external FreeBSD platform exposes only amd64, first to the CLI then to Node', () => {
    const platform = config.extensions.find(item => item.name === 'freebsd').platform;
    assert.deepEqual([config.platforms, config.arch, config.output], [['freebsd'], 'x64', ['executable', 'node-addon']]);
    assert.deepEqual(platform.machines, { x64: { cpu: 'x86_64', os: 'freebsd' } });
    for (const extension of [executable(), nodeAddon()]) {
        assert.equal(extension.outputs[extension.name].runsOn({ machine: platform.machines.x64 }), true);
    }
});

test('a missing or incomplete FreeBSD SDK fails before falling back to host headers or libraries', () => {
    assert.throws(() => freebsd({ sysroot: '.' }).platform.toolchain(), /absolute path/);
    assert.throws(() => freebsd({ sysroot: import.meta.dirname }).platform.toolchain(), /missing usr\/include\/sys\/param.h/);
    const native = freebsd({ sysroot: '' }).platform;
    if (process.platform === 'freebsd' && process.arch === 'x64') {
        assert.equal(native.toolchain().buildEnv.CXX, 'clang++');
    } else {
        assert.throws(() => native.toolchain(), /CROSSBIND_FREEBSD_SYSROOT/);
    }
});

function elfHeader(type) {
    const elf = Buffer.alloc(64);
    elf.write('\x7fELF\x02\x01\x01\x09');
    elf.writeUInt16LE(type, 16);
    elf.writeUInt16LE(62, 18);
    return elf;
}

test('the cross SDK must match the FreeBSD release, architecture and loader', t => {
    const dir = fs.mkdtempSync(join(import.meta.dirname, 'sdk-'));
    t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
    const sdk = join(dir, 'base');
    const toolchain = () => freebsd({ sysroot: sdk }).platform.toolchain();
    const write = (file, data) => {
        const path = join(sdk, file);
        fs.mkdirSync(dirname(path), { recursive: true });
        fs.writeFileSync(path, data);
    };
    const version = 'usr/include/sys/param.h';
    write(version, '#define __FreeBSD_version 1304000\n');
    assert.throws(toolchain, /14\.4 headers/);
    write(version, '#define\t__FreeBSD_version 1404001\n');
    assert.throws(toolchain, /missing usr\/include\/c\+\+/);
    write('usr/include/c++/v1/vector', '// vector');
    write('usr/lib/libc.so', 'GROUP ( /lib/libc.so.7 )');
    write('usr/lib/libc++.so', 'GROUP ( /lib/libc++.so.1 /usr/lib/libcxxrt.so )');
    write('usr/lib/crt1.o', elfHeader(1));
    assert.throws(toolchain, /missing libexec\/ld-elf/);
    for (const file of ['libexec/ld-elf.so.1', 'lib/libc.so.7', 'lib/libc++.so.1', 'usr/lib/libcxxrt.so']) write(file, elfHeader(3));
    const { cmake, compileFlags } = toolchain();
    assert.equal(cmake.CMAKE_SYSROOT, sdk);
    assert.ok(compileFlags.includes('--target=x86_64-unknown-freebsd14.4'));
    const linux = elfHeader(3);
    linux[7] = 0;
    write('lib/libc.so.7', linux);
    assert.throws(toolchain, /libc\.so\.7.*FreeBSD amd64/);
    if (process.platform !== 'win32') {
        fs.writeFileSync(join(dir, 'host.so'), elfHeader(3));
        fs.unlinkSync(join(sdk, 'lib/libc.so.7'));
        fs.symlinkSync('../../host.so', join(sdk, 'lib/libc.so.7'));
        assert.throws(toolchain, /outside FreeBSD sysroot/);
    }
});

test('reject Linux amd64, FreeBSD arm64, truncated and incorrectly typed ELF files', () => {
    const elf = elfHeader(3);
    checkElf(elf, [3]);
    assert.throws(() => checkElf(elf.subarray(0, 8), [3]), /FreeBSD amd64/);
    assert.throws(() => checkElf(elf, [1]), /FreeBSD amd64/);
    elf[7] = 0;
    assert.throws(() => checkElf(elf, [3]), /FreeBSD amd64/);
    elf[7] = 9;
    elf.writeUInt16LE(183, 18);
    assert.throws(() => checkElf(elf, [3]), /FreeBSD amd64/);
});
