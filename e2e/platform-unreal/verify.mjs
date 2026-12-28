// After crossbind build -o unreal, run this in a Windows x64 checkout with both dist artifacts.
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';

const dist = join(import.meta.dirname, 'dist');
const archive = join(dist, 'CrossbindProbe-Win64.zip');
const host = join(dist, 'CrossbindProbeHost.exe');
const names = ['CrossbindProbeCpp.dll', 'CrossbindProbeRust.dll'];
for (const file of [archive, host]) {
    if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Missing crossbind build -o unreal artifact ' + file);
}

function checkImage(bytes, dll) {
    assert.equal(bytes.readUInt16LE(0), 0x5a4d);
    const offset = bytes.readUInt32LE(60);
    assert.equal(bytes.readUInt32LE(offset), 0x4550);
    assert.equal(bytes.readUInt16LE(offset + 4), 0x8664);
    assert.equal(Boolean(bytes.readUInt16LE(offset + 22) & 0x2000), dll);
}

checkImage(fs.readFileSync(host), false);
const cwd = fs.mkdtempSync(join(dist, 'verify-'));
try {
    for (const name of names) {
        const file = 'CrossbindProbe/Binaries/Win64/' + name;
        // Windows ships bsdtar. Extract only these two known members into a new directory.
        const bytes = process.platform === 'win32'
            ? execFileSync('tar.exe', ['-xOf', archive, file])
            : execFileSync('unzip', ['-p', archive, file]);
        checkImage(bytes, true);
        fs.writeFileSync(join(cwd, name), bytes, { flag: 'wx' });
    }
    console.log('PASS Win64 x64 package headers');
    if (process.platform === 'win32' && process.arch === 'x64') {
        const run = args => spawnSync(host, args, { cwd, encoding: 'utf8', timeout: 15000 });
        const dlls = names.map(name => '.\\' + name);
        assert.equal(run(['.\\missing.dll', dlls[1]]).status, 2);
        const result = run(dlls);
        assert.equal(result.status, 0, result.stderr);
        assert.deepEqual(result.stdout.trim().split(/\r?\n/), dlls.map(file => 'PASS ' + file));
        console.log('PASS Windows C++ and Rust plugin calls');
    } else {
        console.log('Windows x64 is required to execute the packaged DLLs.');
    }
} finally {
    fs.rmSync(cwd, { force: true, recursive: true });
}
