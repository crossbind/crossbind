import { gunzipSync, gzipSync } from 'node:zlib';

const block = 512;
const padded = size => Math.ceil(size / block) * block;
const octal = (value, digits) => value.toString(8).padStart(digits, '0') + '\0';
const checksum = header => header.reduce((sum, byte) => sum + byte, 0);

// Fastly CLI 18 writes exactly these four USTAR entries. Verify the original
// package, including both payloads, before normalizing run-specific metadata.
export function normalizePackage(input, name, wasm, manifest) {
    const entries = [
        [name], [name + '/bin'], [name + '/bin/main.wasm', wasm], [name + '/fastly.toml', manifest],
    ];
    const length = (entries.length + 2) * block + padded(wasm.length) + padded(manifest.length);
    const tar = gunzipSync(input, { maxOutputLength: length });
    if (tar.length !== length || tar.subarray(-2 * block).some(Boolean)) throw new Error('Invalid Compute package length or trailer.');
    let offset = 0;
    for (const [file, data] of entries) {
        const header = tar.subarray(offset, offset + block);
        const size = data?.length ?? 0;
        const original = header.toString('latin1', 148, 156);
        header.fill(32, 148, 156);
        if (original !== octal(checksum(header), 6) + ' '
            || header.toString('latin1', 0, 100) !== file.padEnd(100, '\0')
            || header.toString('latin1', 124, 136) !== octal(size, 11)
            || header[156] !== (data ? 48 : 53)
            || header.toString('latin1', 257, 265) !== 'ustar\x0000'
            || header.subarray(157, 257).some(Boolean) || header.subarray(345).some(Boolean)) {
            throw new Error('Unexpected Compute package header for ' + file);
        }
        offset += block;
        if (data && !tar.subarray(offset, offset + size).equals(data)) throw new Error('Unexpected Compute package content for ' + file);
        tar.fill(0, offset + size, offset + padded(size));
        offset += padded(size);

        header.write(octal(data ? 0o644 : 0o755, 7), 100);
        header.write(octal(0, 7) + octal(0, 7), 108); // uid, gid
        header.write(octal(0, 11), 136); // mtime
        header.fill(0, 265, 329); // uname, gname
        header.write(octal(0, 7) + octal(0, 7), 329); // device numbers
        header.write(octal(checksum(header), 6) + ' ', 148);
    }
    const result = gzipSync(tar, { level: 9 });
    result.writeUInt32LE(0, 4);
    result[9] = 255; // gzip OS is unspecified, including on Darwin.
    return result;
}
