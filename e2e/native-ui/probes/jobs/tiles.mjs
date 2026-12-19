import { crc32, deflateSync } from 'node:zlib';

// Deterministic RGB test data. Each file has distinct pixels, not just a distinct URL.
function chunk(type, body) {
    const bytes = Buffer.alloc(body.length + 12);
    bytes.writeUInt32BE(body.length);
    bytes.write(type, 4);
    body.copy(bytes, 8);
    bytes.writeUInt32BE(crc32(bytes.subarray(4, -4)), bytes.length - 4);
    return bytes;
}

export function tile(index) {
    const size = 192;
    const header = Buffer.alloc(13);
    header.writeUInt32BE(size);
    header.writeUInt32BE(size, 4);
    header[8] = 8;
    header[9] = 2;
    const pixels = Buffer.alloc(size * (size * 3 + 1));
    for (let y = 0; y < size; y++) {
        let p = y * (size * 3 + 1) + 1;
        for (let x = 0; x < size; x++) {
            pixels[p++] = index * 53 + (x >> 2);
            pixels[p++] = Math.floor(index / 16) * 17 + (y >> 2);
            pixels[p++] = (x ^ y ^ index) & 192;
        }
    }
    return Buffer.concat([
        Buffer.from('89504e470d0a1a0a', 'hex'), chunk('IHDR', header),
        chunk('IDAT', deflateSync(pixels)), chunk('IEND', Buffer.alloc(0)),
    ]);
}

export default function profileTiles(count = 448) {
    return {
        name: 'profile-list-tiles',
        apply: 'build',
        buildStart() {
            for (let i = 0; i < count; i++) this.emitFile({ type: 'asset', fileName: 'tiles/' + i + '.png', source: tile(i) });
        },
    };
}
