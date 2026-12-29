// Godot's remote file system: a debug game started with --remote-fs gets res:// from here, and keeps it for its next start.
import { Readable } from 'node:stream';
import zlib from 'node:zlib';
import { contentOf } from './files.js';
import listen from './listen.js';

const VERSION = 1;
// Before what the game asks: GRFS, the protocol's version and a password.
const HEAD = 4 + 4 + 32;

const number = (value) => {
    const bytes = Buffer.alloc(4);
    bytes.writeUInt32LE(value);
    return bytes;
};
const long = (value) => {
    const bytes = Buffer.alloc(8);
    bytes.writeBigUInt64LE(BigInt(value));
    return bytes;
};

// The texture formats the game takes, and the stamps of the files it has. Null until the game has sent all of it.
export function requestIn(bytes) {
    let at = HEAD;
    const take = (size) => {
        at += size;
        if (at > bytes.length) throw new RangeError('more is to come');
        return bytes.subarray(at - size, at);
    };
    const next = () => take(4).readUInt32LE();
    try {
        const version = bytes.readUInt32LE(4);
        if (version !== VERSION) throw new Error(`it speaks version ${version} of Godot's remote file system, and crossbind version ${VERSION}.`);
        const tags = Array.from({ length: next() }, () => take(next()).toString());
        const size = next();
        const known = size ? zlib.zstdDecompressSync(take(next())).toString() : '';
        return { tags, known: new Map(known.split('\n').filter(Boolean).map((line) => line.split('::'))) };
    } catch (error) {
        if (error instanceof RangeError) return null;
        throw error;
    }
}

function* reply(known, files) {
    const sent = [...files].filter(([name, { stamp }]) => known.get(name) !== String(stamp));
    const gone = [...known.keys()].filter((name) => !files.has(name));
    yield number(sent.length + gone.length);
    for (const [name, stamp] of [...sent.map(([one, { stamp }]) => [one, stamp]), ...gone.map((one) => [one, 0])]) {
        const text = Buffer.from(name);
        yield Buffer.concat([number(text.length), text, long(stamp)]);
    }
    for (const [, file] of sent) {
        const content = contentOf(file);
        yield long(content.length);
        if (content.length) yield content;
    }
    yield Buffer.from('GEND');
}

export const serveFiles = (filesFor, log) => listen((socket) => {
    let had = Buffer.alloc(0);
    const fail = (error) => {
        log(`godot: the game did not get its files: ${error.message}`);
        socket.destroy();
    };
    socket.on('data', function take(bytes) {
        had = Buffer.concat([had, bytes]);
        try {
            const request = requestIn(had);
            if (!request) return;
            socket.off('data', take);
            Readable.from(reply(request.known, filesFor(request.tags))).on('error', fail).pipe(socket);
        } catch (error) {
            fail(error);
        }
    });
});
