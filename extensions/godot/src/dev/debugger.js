// Godot's remote debugger, which a debug game started with --remote-debug joins. A packet is a length and an array in Godot's
// binary form: [message, thread, data].
import listen from './listen.js';

const TYPE = { boolean: 1, number: 2, string: 4, array: 28, bytes: 29 };
const MAIN_THREAD = 1;
// Godot takes a packet of at most 8 MiB.
const PART = 4 * 1024 * 1024;

const numbers = (...values) => {
    const bytes = Buffer.alloc(4 * values.length);
    values.forEach((value, at) => bytes.writeUInt32LE(value, 4 * at));
    return bytes;
};
const padded = (type, bytes) => Buffer.concat([numbers(type, bytes.length), bytes, Buffer.alloc(-bytes.length & 3)]);

function encode(value) {
    if (Buffer.isBuffer(value)) return padded(TYPE.bytes, value);
    if (Array.isArray(value)) return Buffer.concat([numbers(TYPE.array, value.length), ...value.map(encode)]);
    if (typeof value === 'string') return padded(TYPE.string, Buffer.from(value));
    return numbers(TYPE[typeof value], Number(value));
}

export function packetOf(message, data = []) {
    const body = encode([message, MAIN_THREAD, data]);
    return Buffer.concat([numbers(body.length), body]);
}

// The message's name follows the array's type and length and its own.
const messageOf = (body) => body.toString('utf8', 16, 16 + body.readUInt32LE(12));

export async function openDebugger() {
    let game;
    let join;
    let taken;
    const joined = new Promise((resolve) => { join = resolve; });
    const send = (message, data) => game.write(packetOf(message, data));
    // As a script begins on one message Godot already takes the next, so nothing follows a file until the game has it.
    const give = (message, data) => new Promise((resolve) => { taken = resolve; send(message, data); });
    const server = await listen((socket) => {
        let had = Buffer.alloc(0);
        game = socket;
        socket.on('data', (bytes) => {
            had = Buffer.concat([had, bytes]);
            while (had.length >= 4 && had.length >= 4 + had.readUInt32LE()) {
                const end = 4 + had.readUInt32LE();
                const message = messageOf(had.subarray(4, end));
                // A debugged game waits where it breaks, as an editor would show the place.
                if (message === 'debug_enter') send('continue');
                // The game drops a message sent before its script listens.
                if (message === 'crossbind:ready') join();
                if (message === 'crossbind:done') taken?.();
                had = had.subarray(end);
            }
        });
        send('set_ignore_error_breaks', [true]);
    });
    return {
        ...server, joined, send,
        async write(name, content) {
            for (let at = 0; at === 0 || at < content.length; at += PART) await give('crossbind:write', [name, at, content.subarray(at, at + PART)]);
        },
        remove: (name) => give('crossbind:remove', [name]),
    };
}
