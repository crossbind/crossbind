export const BLOCK = 512;
const encoder = new TextEncoder();
// The paths crossbind cloud keeps a snapshot's files at: plain names between slashes, none of them . or .., and none
// under __crossbind/, whose paths the crossbind app answers itself.
const PLAIN_PATH = /^([A-Za-z0-9_@.+-]+\/)*[A-Za-z0-9_@.+-]+$/;
export const OWN_PATHS = '__crossbind/';
// A header holds a path of 100 characters, or one cut at a slash into a prefix of 155 and a name of 100.
export const NAME_LENGTH = 100;
export const PREFIX_LENGTH = 155;

export const padding = (size) => (BLOCK - (size % BLOCK)) % BLOCK;

// [prefix, name] of a path as a header holds it, or null for a path no header holds.
function headerParts(path) {
    if (path.length <= NAME_LENGTH) return ['', path];
    for (let at = path.indexOf('/'); at !== -1 && at <= PREFIX_LENGTH; at = path.indexOf('/', at + 1)) {
        if (path.length - at - 1 <= NAME_LENGTH) return [path.slice(0, at), path.slice(at + 1)];
    }
    return null;
}

export const isSnapshotPath = (path) => PLAIN_PATH.test(path) && !path.startsWith(OWN_PATHS)
    && path.split('/').every((name) => name !== '.' && name !== '..') && headerParts(path) !== null;

// The header of a regular file of `size` bytes at `path`, as ustar writes it.
export function ustarHeader(path, size) {
    const [prefix, name] = headerParts(path);
    const block = new Uint8Array(BLOCK);
    const put = (at, text) => block.set(encoder.encode(text), at);
    [[0, name], [100, '0000644\0'], [108, '0000000\0'], [116, '0000000\0'], [124, `${size.toString(8).padStart(11, '0')}\0`], [136, '00000000000\0'],
        [148, '        '], [156, '0'], [257, 'ustar\0'], [263, '00'], [345, prefix]].forEach(([at, text]) => put(at, text));
    const sum = block.reduce((total, byte) => total + byte, 0);
    put(148, `${sum.toString(8).padStart(6, '0')}\0 `);
    return block;
}

// The cloud's file and byte ceilings, plus room for a header and padding per file.
const MAX_FILES = 500;
export const MAX_BYTES = 50 * 1024 * 1024;
export const MAX_ARCHIVE = MAX_BYTES + (2 * MAX_FILES + 2) * BLOCK;

// Keep workspace downloads in memory. Only accept the regular-file records archiveStream
// writes. Comparing the whole header also checks its checksum, file type and link fields.
export async function readSnapshot(response) {
    const invalid = new Error('crossbind: expected a web build archive from crossbind cloud upload.');
    if (response.status !== 200 || !response.body || Number(response.headers.get('content-length')) > MAX_ARCHIVE) {
        await response.body?.cancel();
        throw invalid;
    }
    let bytes = new Uint8Array(0);
    let length = 0;
    const reader = response.body.getReader();
    for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const needed = length + value.byteLength;
        if (needed > MAX_ARCHIVE) {
            await reader.cancel();
            throw invalid;
        }
        if (needed > bytes.length) {
            const grown = new Uint8Array(Math.min(MAX_ARCHIVE, Math.max(needed, bytes.length * 2)));
            grown.set(bytes);
            bytes = grown;
        }
        bytes.set(value, length);
        length = needed;
    }
    bytes = bytes.subarray(0, length);
    const files = new Map();
    const end = length - 2 * BLOCK;
    if (end < 0 || end % BLOCK || bytes.subarray(end).some(Boolean)) throw invalid;
    let total = 0;
    for (let at = 0; at < end; ) {
        const header = bytes.subarray(at, at + BLOCK);
        const field = (start, width) => String.fromCharCode(...header.subarray(start, start + width)).split('\0')[0];
        const prefix = field(345, PREFIX_LENGTH);
        const path = (prefix ? prefix + '/' : '') + field(0, NAME_LENGTH);
        const size = Number.parseInt(field(124, 12), 8);
        total += size;
        if (files.size >= MAX_FILES || !isSnapshotPath(path) || files.has(path) || !Number.isSafeInteger(size)
            || size < 0 || total > MAX_BYTES || !ustarHeader(path, size).every((byte, index) => header[index] === byte)) throw invalid;
        const start = at + BLOCK;
        at = start + size + padding(size);
        if (at > end || bytes.subarray(start + size, at).some(Boolean)) throw invalid;
        files.set(path, bytes.subarray(start, start + size));
    }
    return files;
}
