// After crossbind build -o unreal, run this in a Windows x64 checkout with both dist artifacts.
// Use --package plugin.zip for a read-only check of a transported plugin without executing code.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';

const dist = join(import.meta.dirname, 'dist');
const names = ['CrossbindProbeCpp.dll', 'CrossbindProbeRust.dll'];
const descriptor = 'CrossbindProbe/CrossbindProbe.uplugin';
const sources = ['CrossbindProbe.Build.cs', 'Public/CrossbindProbe.h', 'Private/CrossbindProbe.cpp',
    'Private/ProbeBridge.h', 'Private/ProbeAbi.h'].map(file => 'CrossbindProbe/Source/CrossbindProbe/' + file);
const libraries = names.map(file => 'CrossbindProbe/Binaries/Win64/' + file);

function checkImage(bytes, dll) {
    const invalid = () => { throw new Error('Expected a complete Windows x64 ' + (dll ? 'DLL' : 'executable')); };
    if (bytes.length < 64 || bytes.readUInt16LE(0) !== 0x5a4d) invalid();
    const offset = bytes.readUInt32LE(60);
    if (offset < 64 || offset + 26 > bytes.length || bytes.readUInt32LE(offset) !== 0x4550
        || bytes.readUInt16LE(offset + 4) !== 0x8664 || bytes.readUInt16LE(offset + 24) !== 0x20b
        || (bytes.readUInt16LE(offset + 22) & 0x2002) !== (dll ? 0x2002 : 0x0002)) invalid();
    const sections = bytes.readUInt16LE(offset + 6);
    const size = bytes.readUInt16LE(offset + 20);
    const table = offset + 24 + size;
    const end = table + sections * 40;
    if (!sections || size < 112 || end > bytes.length) invalid();
    const ranges = [];
    for (let i = 0; i < sections; i++) {
        const header = table + i * 40;
        const start = bytes.readUInt32LE(header + 20);
        const length = bytes.readUInt32LE(header + 16);
        if (!length) continue;
        if (start < end || start + length > bytes.length) invalid();
        const executable = Boolean(bytes.readUInt32LE(header + 36) & 0x20000000);
        ranges.push({ start, length, rva: bytes.readUInt32LE(header + 12), executable });
    }
    if (!ranges.some(range => range.executable)) invalid();
    if (!dll) return;

    // PE32+ uses relative virtual addresses. Resolve them only within the raw section data.
    const missing = () => { throw new Error('Unexpected probe exports in ' + dll); };
    function read(rva, length, code = false) {
        const range = ranges.find(section => rva >= section.rva && rva + length <= section.rva + section.length);
        if (!range || (code && !range.executable)) missing();
        const start = range.start + rva - range.rva;
        return bytes.subarray(start, start + length);
    }
    const directory = offset + 24 + 112;
    if (size < 120 || !bytes.readUInt32LE(directory - 4) || bytes.readUInt32LE(directory + 4) < 40) missing();
    const entry = read(bytes.readUInt32LE(directory), 40);
    const expected = ['probe_add', 'probe_copy', 'probe_free'];
    if (!read(entry.readUInt32LE(12), dll.length + 1).equals(Buffer.from(dll + '\0'))
        || entry.readUInt32LE(20) !== expected.length || entry.readUInt32LE(24) !== expected.length) missing();
    const addresses = read(entry.readUInt32LE(28), expected.length * 4);
    const pointers = read(entry.readUInt32LE(32), expected.length * 4);
    const ordinals = read(entry.readUInt32LE(36), expected.length * 2);
    const targets = new Set();
    for (const [index, name] of expected.entries()) {
        const ordinal = ordinals.readUInt16LE(index * 2);
        const symbol = read(pointers.readUInt32LE(index * 4), name.length + 1);
        if (ordinal >= expected.length || !symbol.equals(Buffer.from(name + '\0'))) missing();
        const target = addresses.readUInt32LE(ordinal * 4);
        read(target, 1, true);
        targets.add(target);
    }
    if (targets.size !== expected.length) missing();
}

export function verifyPlugin(file) {
    const archive = resolve(file);
    if (!fs.lstatSync(archive, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing Unreal plugin ZIP ' + archive);
    // Read only the known entries. Windows ships bsdtar, the other hosts already use Info-ZIP.
    const windows = process.platform === 'win32';
    const run = (...args) => execFileSync(windows ? 'tar.exe' : 'unzip', args, {
        env: { ...process.env, TAR_OPTIONS: '', UNZIP: '', UNZIPOPT: '', ZIPINFO: '', ZIPINFOOPT: '' },
        timeout: 10000, maxBuffer: 8 << 20,
    });
    const lines = (...args) => run(...args, archive).toString().replace(/\r?\n$/, '').split(/\r?\n/);
    const entries = lines(windows ? '-tf' : '-Z1');
    const listing = windows ? lines('-tvf') : lines('-Z', '-l');
    const expected = [descriptor, ...sources, ...libraries];
    if (entries.length !== expected.length || !expected.every(name => entries.includes(name))
        || !expected.every(name => listing.some(line => line.startsWith('-') && line.endsWith(' ' + name)))) {
        throw new Error('Expected exactly the Unreal plugin descriptor, sources and two regular DLLs.');
    }
    const read = name => run(windows ? '-xOf' : '-p', archive, name);
    const plugin = JSON.parse(read(descriptor));
    const [module] = plugin.Modules ?? [];
    const win64 = platforms => Array.isArray(platforms) && platforms.length === 1 && platforms[0] === 'Win64';
    if (plugin.FileVersion !== 3 || !win64(plugin.SupportedTargetPlatforms) || plugin.Modules?.length !== 1
        || module?.Name !== 'CrossbindProbe' || module.Type !== 'Runtime' || !win64(module.PlatformAllowList)
        || module.PlatformDenyList?.includes('Win64')) {
        throw new Error('Expected a Win64 CrossbindProbe runtime module.');
    }
    for (const source of sources) {
        if (!read(source).toString().trim()) throw new Error('Empty Unreal source ' + source);
    }
    return libraries.map((name, index) => {
        const bytes = read(name);
        checkImage(bytes, names[index]);
        return bytes;
    });
}

function verifyHost(binaries) {
    const host = join(dist, 'CrossbindProbeHost.exe');
    if (!fs.lstatSync(host, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing Unreal probe host ' + host);
    checkImage(fs.readFileSync(host));
    if (process.platform !== 'win32' || process.arch !== 'x64') {
        console.log('Windows x64 is required to execute the packaged DLLs.');
        return;
    }
    const cwd = fs.mkdtempSync(join(dist, 'verify-'));
    try {
        names.forEach((name, i) => fs.writeFileSync(join(cwd, name), binaries[i], { flag: 'wx' }));
        const run = args => spawnSync(host, args, { cwd, encoding: 'utf8', timeout: 15000 });
        const dlls = names.map(name => '.\\' + name);
        assert.equal(run(['.\\missing.dll', dlls[1]]).status, 2);
        const result = run(dlls);
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(result.stdout.trim().split(/\r?\n/), dlls.map(file => 'PASS ' + file));
        console.log('PASS Windows C++ and Rust plugin calls');
    } finally {
        fs.rmSync(cwd, { force: true, recursive: true });
    }
}

if (import.meta.main) {
    const { values } = parseArgs({ options: { package: { type: 'string' } } });
    const binaries = verifyPlugin(values.package ?? join(dist, 'CrossbindProbe-Win64.zip'));
    console.log('PASS Win64 x64 package headers and runtime plugin');
    if (values.package === undefined) verifyHost(binaries);
}
