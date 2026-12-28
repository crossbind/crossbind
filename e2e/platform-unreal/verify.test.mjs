import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { verifyPlugin } from './verify.mjs';

const built = join(import.meta.dirname, 'dist/CrossbindProbe-Win64.zip');
const descriptor = 'CrossbindProbe/CrossbindProbe.uplugin';
const moduleDir = 'CrossbindProbe/Source/CrossbindProbe/';
const dlls = ['Cpp', 'Rust'].map(lang => 'CrossbindProbe/Binaries/Win64/CrossbindProbe' + lang + '.dll');

function folder(t) {
    const cwd = fs.mkdtempSync(join(import.meta.dirname, 'verify-test-'));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    return cwd;
}

test('inspect a transported plugin without a checkout, SDK or executable host', { skip: !fs.existsSync(built) }, t => {
    const cwd = folder(t);
    fs.copyFileSync(built, join(cwd, 'moved plugin.zip'));
    fs.copyFileSync(join(import.meta.dirname, 'verify.mjs'), join(cwd, 'verify.mjs'));
    const result = execFileSync(process.execPath, ['verify.mjs', '--package', 'moved plugin.zip'], { cwd, encoding: 'utf8' });
    assert.match(result, /PASS Win64 x64 package headers and runtime plugin/);
    assert.deepEqual(fs.readdirSync(cwd).sort(), ['moved plugin.zip', 'verify.mjs']);
});

test('the transported C++ and Rust DLLs must each expose the probe ABI under their own name', {
    skip: process.platform === 'win32' || !fs.existsSync(built),
}, t => {
    const cwd = folder(t);
    const [cpp, rust] = verifyPlugin(built);
    fs.mkdirSync(dirname(join(cwd, dlls[1])), { recursive: true });
    const repack = (file, bytes) => {
        fs.copyFileSync(built, join(cwd, file));
        fs.writeFileSync(join(cwd, dlls[1]), bytes);
        execFileSync('zip', ['-qX', file, dlls[1]], { cwd, env: { ...process.env, ZIPOPT: '' } });
        return join(cwd, file);
    };
    assert.throws(() => verifyPlugin(repack('duplicate.zip', cpp)), /exports.*CrossbindProbeRust/);
    const offset = rust.indexOf('probe_add\0');
    assert.notEqual(offset, -1);
    rust.write('wrong_add', offset);
    assert.throws(() => verifyPlugin(repack('missing.zip', rust)), /exports.*CrossbindProbeRust/);
});

test('reject DLL-only, mismatched, linked and truncated Unreal packages', { skip: process.platform === 'win32' }, t => {
    const cwd = folder(t);
    const root = join(cwd, 'CrossbindProbe');
    fs.cpSync(join(import.meta.dirname, 'CrossbindProbe'), root, { recursive: true });
    fs.copyFileSync(join(import.meta.dirname, '../platform-abi/host/probe.h'), join(cwd, moduleDir, 'Private/ProbeAbi.h'));
    fs.mkdirSync(dirname(join(cwd, dlls[0])), { recursive: true });
    // Deliberately incomplete PE files. The old machine and DLL checks alone accepted these headers.
    const bytes = Buffer.alloc(128);
    bytes.writeUInt16LE(0x5a4d);
    bytes.writeUInt32LE(64, 60);
    bytes.writeUInt32LE(0x4550, 64);
    bytes.writeUInt16LE(0x8664, 68);
    bytes.writeUInt16LE(0x2002, 86);
    bytes.writeUInt16LE(0x20b, 88);
    for (const file of dlls) fs.writeFileSync(join(cwd, file), bytes);
    let index = 0;
    const verify = (...paths) => {
        const archive = join(cwd, ++index + '.zip');
        execFileSync('zip', ['-qXrDy', archive, ...paths], { cwd, env: { ...process.env, ZIPOPT: '' } });
        verifyPlugin(archive);
    };
    assert.throws(() => verify(...dlls), /plugin descriptor/);
    const check = () => verify('CrossbindProbe');
    assert.throws(check, /complete Windows x64 DLL/);
    const file = join(cwd, descriptor);
    const plugin = JSON.parse(fs.readFileSync(file));
    plugin.Modules[0].Type = 'Editor';
    fs.writeFileSync(file, JSON.stringify(plugin));
    assert.throws(check, /runtime module/);
    plugin.Modules[0].Type = 'Runtime';
    plugin.Modules[0].PlatformDenyList = ['Win64'];
    fs.writeFileSync(file, JSON.stringify(plugin));
    assert.throws(check, /runtime module/);
    fs.copyFileSync(join(import.meta.dirname, descriptor), file);
    const rules = join(cwd, moduleDir, 'CrossbindProbe.Build.cs');
    fs.writeFileSync(rules, '');
    assert.throws(check, /Empty Unreal source/);
    fs.unlinkSync(rules);
    fs.symlinkSync(file, rules);
    assert.throws(check, /plugin descriptor/);
});
