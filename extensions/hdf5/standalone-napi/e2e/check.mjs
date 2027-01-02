import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import os from 'node:os';
import path from 'node:path';
import { inflateSync } from 'node:zlib';
import {
    initNative, H5get_libversion, H5Dclose, H5Dcreate2, H5Dget_chunk_info, H5Dopen2, H5Dread, H5Dwrite, H5Fclose, H5Fcreate, H5Fopen,
    H5LTtext_to_dtype, H5LT_lang_t, H5Pcreate, H5Pset_chunk, H5Pset_deflate, H5Screate_simple, H5F_ACC_RDONLY, H5F_ACC_TRUNC, H5P_DEFAULT,
    H5P_DATASET_CREATE_ID, H5S_ALL, AllSymbols,
} from '@crossbind/extension-hdf5-standalone-napi';

await initNative();

// The expected values come from elsewhere: the version from package.json, the compressed data from Node's own zlib.
const { allocBuffer, writeBuffer, readBuffer, readNumberAt } = AllSymbols;
const COUNT = 1000;
const values = Int32Array.from({ length: COUNT }, (_, index) => (index * index) % 1009);
const bufferOf = (array) => {
    const buffer = allocBuffer(array.byteLength);
    writeBuffer(buffer, new Uint8Array(array.buffer));
    return buffer;
};
const numbersOf = (bytes) => new Int32Array(Uint8Array.from(bytes).buffer);

const version = [allocBuffer(4), allocBuffer(4), allocBuffer(4)];
H5get_libversion(...version);
assert.equal(version.map((part) => readNumberAt(part, 0, 'uint32')).join('.'), process.env.NATIVE_VERSION);

const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'hdf5-'));
const file = path.join(folder, 'values.h5');
try {
    const int32 = H5LTtext_to_dtype('H5T_STD_I32LE', H5LT_lang_t.H5LT_DDL);
    const size = bufferOf(BigUint64Array.of(BigInt(COUNT)));
    const creation = H5Pcreate(H5P_DATASET_CREATE_ID());
    assert.equal(H5Pset_chunk(creation, 1, size), 0);
    assert.equal(H5Pset_deflate(creation, 6), 0);

    const written = H5Fcreate(file, H5F_ACC_TRUNC, H5P_DEFAULT, H5P_DEFAULT);
    const target = H5Dcreate2(written, 'values', int32, H5Screate_simple(1, size, null), H5P_DEFAULT, creation, H5P_DEFAULT);
    assert.equal(H5Dwrite(target, int32, H5S_ALL, H5S_ALL, H5P_DEFAULT, bufferOf(values)), 0);
    H5Dclose(target);
    assert.equal(H5Fclose(written), 0);

    const opened = H5Fopen(file, H5F_ACC_RDONLY, H5P_DEFAULT);
    const source = H5Dopen2(opened, 'values', H5P_DEFAULT);
    const read = allocBuffer(values.byteLength);
    assert.equal(H5Dread(source, int32, H5S_ALL, H5S_ALL, H5P_DEFAULT, read), 0);
    assert.deepEqual(numbersOf(readBuffer(read, values.byteLength)), values);

    const [filters, offset, bytes] = [allocBuffer(4), allocBuffer(8), allocBuffer(8)];
    assert.equal(H5Dget_chunk_info(source, H5S_ALL, 0, null, filters, offset, bytes), 0);
    const start = Number(readNumberAt(offset, 0, 'uint64'));
    const chunk = fs.readFileSync(file).subarray(start, start + Number(readNumberAt(bytes, 0, 'uint64')));
    assert.ok(chunk.length < values.byteLength);
    assert.deepEqual(numbersOf(inflateSync(chunk)), values);
    H5Dclose(source);
    H5Fclose(opened);
} finally {
    fs.rmSync(folder, { recursive: true, force: true });
}

assert.equal(createRequire(import.meta.url)('@crossbind/extension-hdf5-standalone-napi').H5Fopen, H5Fopen);
console.log(`ok: hdf5 ${process.env.NATIVE_VERSION} on ${process.platform}-${process.arch}`);
