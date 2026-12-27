import crypto from 'node:crypto';

// The path, under the sockets' token, of the socket a preview's page sends its console's lines and its uncaught errors
// on, which crossbind's own proxy takes itself and prints, as Vite's forwardConsole does for a page on Vite.
export const CONSOLE_PATH = '/__crossbind/console';
const LEVELS = ['log', 'info', 'warn', 'error', 'debug'];
const ACCEPT_GUID = '258EAFA5-E914-47DA-95CA-C5AB0DC85B11';
const TEXT = 0x1;
const CLOSE = 0x8;
const MAX_MESSAGE = 1024 * 1024;

// The part of the page's script that sends them, once its socket opens, in order, the page's own console going on as it was.
export function consoleScript(at, secure = true) {
    return [
        '    const lines = [];',
        '    let link = null;',
        '    const send = (entry) => {',
        '        if (link?.readyState === 1) link.send(JSON.stringify(entry));',
        '        else lines.push(entry);',
        '    };',
        '    try {',
        `        link = new globalThis.WebSocket(\`${secure ? 'wss' : 'ws'}:\${at}${CONSOLE_PATH}\`);`,
        '        link.addEventListener("open", () => lines.splice(0).forEach((entry) => link.send(JSON.stringify(entry))));',
        '    } catch {}',
        '    const text = (value) => {',
        '        if (typeof value === "string") return value;',
        '        if (value instanceof Error) return value.stack || String(value);',
        '        try { return JSON.stringify(value) ?? String(value); } catch { return String(value); }',
        '    };',
        `    for (const level of ${JSON.stringify(LEVELS)}) {`,
        '        const own = console[level];',
        '        console[level] = (...args) => {',
        '            send({ level, message: args.map(text).join(" ") });',
        '            own.apply(console, args);',
        '        };',
        '    }',
        '    addEventListener("error", (event) => send({ level: "error", message: `uncaught ${event.error?.stack ?? event.message}` }));',
        '    addEventListener("unhandledrejection", (event) => send({ level: "error", message: `unhandled rejection: ${text(event.reason)}` }));',
    ].join('\n');
}

// A line a page sent, as the terminal prints it, or null for one of no such form.
export function consoleLine(text) {
    let entry;
    try {
        entry = JSON.parse(text);
    } catch {
        return null;
    }
    if (!LEVELS.includes(entry?.level) || typeof entry.message !== 'string') return null;
    return { level: entry.level, line: `[console.${entry.level}] ${entry.message}` };
}

// The text messages of a client's frames, which a client masks, as they come: each whole frame's, of one frame each,
// as a page's short lines are sent; a close, or a frame too big, ends the socket.
function readFrames(socket, onText) {
    let held = Buffer.alloc(0);
    socket.on('data', (chunk) => {
        held = Buffer.concat([held, chunk]);
        while (held.length >= 2) {
            const opcode = held[0] & 0x0f;
            const short = held[1] & 0x7f;
            const lengthBytes = { 126: 2, 127: 8 }[short] ?? 0;
            const maskAt = 2 + lengthBytes;
            if (held.length < maskAt + 4) return;
            const length = lengthBytes === 0 ? short : Number(lengthBytes === 2 ? held.readUInt16BE(2) : held.readBigUInt64BE(2));
            if (length > MAX_MESSAGE || (held[1] & 0x80) === 0) {
                socket.destroy();
                return;
            }
            const start = maskAt + 4;
            if (held.length < start + length) return;
            const mask = held.subarray(maskAt, start);
            const payload = Buffer.from(held.subarray(start, start + length).map((byte, i) => byte ^ mask[i % 4]));
            held = held.subarray(start + length);
            if (opcode === CLOSE) {
                socket.end();
                return;
            }
            if (opcode === TEXT) onText(payload.toString('utf8'));
        }
    });
}

// The console's socket of a page, opened: each line it sends printed at its level.
export function takeConsole(req, socket, print) {
    const key = req.headers['sec-websocket-key'];
    if (typeof key !== 'string') {
        socket.destroy();
        return;
    }
    const accept = crypto.createHash('sha1').update(`${key}${ACCEPT_GUID}`).digest('base64');
    socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
    socket.on('error', () => socket.destroy());
    readFrames(socket, (text) => {
        const line = consoleLine(text);
        if (line) print(line);
    });
}
