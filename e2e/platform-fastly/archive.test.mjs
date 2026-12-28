import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { gzipSync, gunzipSync } from 'node:zlib';
import { normalizePackage } from '../../extensions/fastly/archive.js';
import { compare } from './reproduce.mjs';

const wasm = Buffer.from([0, 97, 115, 109, 1, 0, 0, 0]);
const manifest = Buffer.from('name = "probe"\n');
const normalize = packed => normalizePackage(packed, 'probe', wasm, manifest);

// Model the four Fastly CLI entries without downloading or running any tools.
function fixture(seed, edit = () => {}) {
    const tar = Buffer.alloc(8 * 512);
    for (const [block, path, data] of [
        [0, 'probe'], [1, 'probe/bin'], [2, 'probe/bin/main.wasm', wasm], [4, 'probe/fastly.toml', manifest],
    ]) {
        const header = tar.subarray(block * 512, (block + 1) * 512);
        header.write(path);
        header.write(seed === 1 ? '0000700' : '0000664', 100);
        header.write('000010' + seed, 108);
        header.write('000020' + seed, 116);
        header.write((data?.length ?? 0).toString(8).padStart(11, '0'), 124);
        header.write('1234567012' + seed, 136);
        header.fill(32, 148, 156);
        header.write(data ? '0' : '5', 156);
        header.write('ustar', 257);
        header.write('00', 263);
        header.write('user' + seed, 265);
        header.write('group' + seed, 297);
        edit(header, path);
        header.write(header.reduce((n, byte) => n + byte, 0).toString(8).padStart(6, '0') + '\0 ', 148);
        data?.copy(tar, (block + 1) * 512);
    }
    const packed = gzipSync(tar);
    packed.writeUInt32LE(seed, 4);
    packed[9] = seed;
    return packed;
}

test('Compute archive ignores host metadata and preserves both files', () => {
    const first = normalize(fixture(1));
    assert.deepEqual(normalize(fixture(2)), first);
    assert.deepEqual(normalize(first), first);
    assert.equal(first.readUInt32LE(4), 0);
    assert.equal(first[9], 255);
    const tar = gunzipSync(first);
    for (const block of [0, 1, 2, 4]) {
        const header = tar.subarray(block * 512, (block + 1) * 512);
        assert.equal(header.toString('latin1', 100, 107), block < 2 ? '0000755' : '0000644');
        assert.equal(header.toString('latin1', 108, 124), '0000000\0'.repeat(2));
        assert.equal(header.toString('latin1', 136, 147), '00000000000');
        assert.ok(header.subarray(265, 329).every(byte => byte === 0));
    }
    for (const [file, data] of [['bin/main.wasm', wasm], ['fastly.toml', manifest]]) {
        assert.deepEqual(execFileSync('tar', ['-xzOf', '-', 'probe/' + file], { input: first }), data);
    }
});

test('Compute archive rejects changed payloads, links, paths and bad checksums', () => {
    for (const [offset, error] of [[0, /header/], [1536, /content/], [2560, /content/], [4095, /trailer/]]) {
        const tar = gunzipSync(fixture(1));
        tar[offset] ^= 1;
        assert.throws(() => normalize(gzipSync(tar)), error);
    }
    assert.throws(() => normalize(fixture(1, h => h.write('2', 156))), /header/);
    assert.throws(() => normalize(fixture(1, h => h.write('../'))), /header/);
});

test('comparison catches even a changed gzip timestamp with valid file hashes', t => {
    const dirs = [1, 2].map(seed => {
        const root = fs.mkdtempSync(join(import.meta.dirname, '.test-proof-'));
        t.after(() => fs.rmSync(root, { recursive: true, force: true }));
        const packed = normalize(fixture(seed));
        packed.writeUInt32LE(seed, 4);
        const files = { 'cpp.wasm': wasm, 'rust.wasm': wasm, 'cpp.tar.gz': packed, 'rust.tar.gz': packed };
        const sums = Object.entries(files).map(([name, bytes]) => {
            fs.writeFileSync(join(root, name), bytes);
            return createHash('sha256').update(bytes).digest('hex') + '  ' + name + '\n';
        });
        fs.writeFileSync(join(root, 'SHA256SUMS'), sums.join(''));
        return root;
    });
    assert.throws(() => compare(dirs), /cpp\.tar\.gz differs/);
});
