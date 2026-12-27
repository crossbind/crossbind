import {
    afterEach, describe, expect, test, vi,
} from 'vitest';
import crypto from 'node:crypto';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import vm from 'node:vm';
import { previewCertificate } from './previewCertificate.js';
import {
    GATE_HEADER, PREVIEW_PROTOCOL, gateToken, newPreviewKey, socketToken,
} from '../../../extensions/app/src/utils/previewSession.js';
import { consoleLine } from '../../../extensions/app/src/utils/previewConsole.js';
import startPreviewProxy, { previewScript, underToken, withPreviewScript } from '../../../extensions/app/src/utils/previewProxy.js';

const tls = previewCertificate();
const key = newPreviewKey();
const token = socketToken(key);
const preview = { key, session: { protocol: PREVIEW_PROTOCOL, project: { name: 'demo' } }, update: 'pnpm up crossbind' };
const PAGE = '<!doctype html><html><head lang="en"><title>demo</title></head><body></body></html>';
const SCRIPT_TAG = '<script src="/__crossbind/preview.js"></script>';
const closers = [];
afterEach(async () => {
    await Promise.all(closers.splice(0).map((close) => close()));
});

const freePort = () => new Promise((resolve) => {
    const server = net.createServer().listen(0, '127.0.0.1', () => {
        const { port } = server.address();
        server.close(() => resolve(port));
    });
});

// A tool's dev server on the loopback: its page, a script, an event stream, and a socket that says hello; what it is
// asked, recorded.
function startTool(port) {
    const asked = [];
    const server = http.createServer((req, res) => {
        asked.push({ url: req.url, headers: req.headers });
        if (req.url === '/') res.writeHead(200, { 'content-type': 'text/html', 'content-length': Buffer.byteLength(PAGE) }).end(PAGE);
        else if (req.url === '/events') res.writeHead(200, { 'content-type': 'text/event-stream' }).end('data: reload\n\n');
        else res.writeHead(200, { 'content-type': 'text/javascript', 'content-length': 2 }).end('1;');
    });
    const sockets = [];
    server.on('upgrade', (req, socket) => {
        sockets.push(socket);
        asked.push({ url: req.url, headers: req.headers });
        const accept = crypto.createHash('sha1').update(`${req.headers['sec-websocket-key']}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`).digest('base64');
        socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
        socket.write(Buffer.concat([Buffer.from([0x81, 5]), Buffer.from('hello')]));
    });
    return new Promise((resolve) => {
        server.listen(port, '127.0.0.1', () => {
            closers.push(() => new Promise((done) => {
                sockets.forEach((socket) => socket.destroy());
                server.closeAllConnections();
                server.close(done);
            }));
            resolve(asked);
        });
    });
}

async function startProxy(inner, pathname) {
    const port = await freePort();
    const logger = { info: vi.fn(), warn: vi.fn(), error: vi.fn() };
    const proxy = await startPreviewProxy({
        preview, tls, listen: '127.0.0.1', port, reach: `192.168.1.2:${port}`, inner, pathname, logger,
    });
    closers.push(async () => proxy.close());
    return { at: `127.0.0.1:${port}`, logger };
}

const gated = { [GATE_HEADER]: gateToken(key) };

// What a socket opened to the proxy says first, or how it ends.
const firstWord = (url) => new Promise((resolve) => {
    const socket = new WebSocket(url);
    socket.addEventListener('message', ({ data }) => {
        socket.close();
        resolve(`said ${data}`);
    });
    socket.addEventListener('error', () => resolve('refused'));
});

describe("the page's script", () => {
    test('goes first in the head, else first of all', () => {
        expect(withPreviewScript(PAGE)).toBe(PAGE.replace('<head lang="en">', `<head lang="en">${SCRIPT_TAG}`));
        expect(withPreviewScript('<p>no head</p>')).toBe(`${SCRIPT_TAG}<p>no head</p>`);
        expect(withPreviewScript('<header></header><head>')).toBe(`<header></header><head>${SCRIPT_TAG}`);
    });

    test('the preview puts the page at its own base before scripts resolve relative paths', () => {
        const replaceState = vi.fn();
        const page = {
            location: new URL('http://demo.localhost/?test#here'),
            history: { replaceState }, console: {}, addEventListener() {},
        };
        vm.runInNewContext(previewScript('192.168.1.2:5173', token, 4100, '/app/'), page);
        expect(replaceState).toHaveBeenCalledWith(undefined, '', '/app/?test#here');
    });

    test("sends the sockets and event streams a page opens to its own origin or to the tool's port under the token, and no other", () => {
        const opened = [];
        const Native = class {
            constructor(url) { opened.push(url); }

            addEventListener() {}
        };
        const page = {
            location: new URL('http://demo.localhost:9000/'),
            URL,
            WebSocket: Native,
            EventSource: class extends Native {},
            console: { log() {}, info() {}, warn() {}, error() {}, debug() {} },
            addEventListener() {},
        };
        page.globalThis = page;
        vm.runInNewContext(previewScript('192.168.1.2:5173', token, 4100), page);
        const under = `//192.168.1.2:5173/__crossbind/sockets/${token}`;
        new page.WebSocket('ws://demo.localhost:9000/ws?token=t');
        new page.WebSocket('ws://127.0.0.1:4100/_next/webpack-hmr');
        new page.WebSocket('ws://localhost:4100/rsbuild-hmr');
        new page.WebSocket('wss://example.com/feed');
        new page.WebSocket('ws://127.0.0.1:4101/other');
        new page.EventSource('/_crossbind/events');
        expect(opened).toEqual([
            `wss:${under}/__crossbind/console`,
            `wss:${under}/ws?token=t`,
            `wss:${under}/_next/webpack-hmr`,
            `wss:${under}/rsbuild-hmr`,
            'wss://example.com/feed',
            'ws://127.0.0.1:4101/other',
            `https:${under}/_crossbind/events`,
        ]);
    });

    test('takes a path under the token alone, the rest of it as the tool asked', () => {
        expect(underToken(`/__crossbind/sockets/${token}/ws?x=1`, token)).toBe('/ws?x=1');
        expect(underToken(`/__crossbind/sockets/${token}`, token)).toBe('/');
        expect(underToken(`/__crossbind/sockets/${socketToken(newPreviewKey())}/ws`, token)).toBeNull();
        expect(underToken('/ws', token)).toBeNull();
    });
});

describe("a console line a page sends", () => {
    test('is printed at its level, and one of no such form is not', () => {
        expect(consoleLine(JSON.stringify({ level: 'warn', message: 'low' }))).toEqual({ level: 'warn', line: '[console.warn] low' });
        expect(consoleLine(JSON.stringify({ level: 'trace', message: 'x' }))).toBeNull();
        expect(consoleLine(JSON.stringify({ level: 'log', message: 2 }))).toBeNull();
        expect(consoleLine('not json')).toBeNull();
    });
});

describe("crossbind's proxy in front of a tool's dev server", () => {
    test('fails closed without TLS on a network address, and refuses plaintext on the secure port', async () => {
        await expect(startPreviewProxy({ preview, listen: '0.0.0.0', port: 5173, reach: '192.168.1.2:5173' })).rejects.toThrow(/HTTPS/);
        const inner = await freePort();
        const asked = await startTool(inner);
        const { at } = await startProxy(inner);
        await expect(fetch('http://' + at + '/')).rejects.toThrow();
        const untrusted = new Promise((resolve, reject) => {
            https.get('https://' + at + '/', { ca: [], agent: false }, resolve).once('error', reject);
        });
        await expect(untrusted).rejects.toThrow(/self.signed|certificate/i);
        expect(asked).toEqual([]);
    });
    test('the HTTP test fixture is restricted to loopback on both sides', async () => {
        const inner = await freePort();
        await startTool(inner);
        const port = await freePort();
        const listen = '127.0.0.1';
        const reach = listen + ':' + port;
        await expect(startPreviewProxy({ preview, listen, port, reach: '192.168.1.2:' + port, inner })).rejects.toThrow(/HTTPS/);
        const proxy = await startPreviewProxy({ preview, listen, port, reach, inner, logger: console });
        closers.push(async () => proxy.close());
        const script = await fetch('http://' + reach + '/__crossbind/preview.js', { headers: gated });
        expect(await script.text()).toContain("'ws'");
    });
    test('a device reaches the served path without a redirect and keeps the query', async () => {
        const inner = await freePort();
        const asked = await startTool(inner);
        const { at } = await startProxy(inner, '/app/');
        const url = `https://${at}/?theme=dark`;
        expect((await fetch(url)).status).toBe(403);
        const response = await fetch(url, { headers: gated, redirect: 'error' });
        expect(response.status).toBe(200);
        expect(asked.map(req => req.url)).toEqual(['/app/?theme=dark']);
    });
    test("answers the device that holds the gate's token alone, the page with its script, as the tool's own server on the loopback is asked", async () => {
        const inner = await freePort();
        const asked = await startTool(inner);
        const { at } = await startProxy(inner);
        expect((await fetch(`https://${at}/`)).status).toBe(403);
        const page = await fetch(`https://${at}/`, { headers: { ...gated, 'accept-encoding': 'gzip' } });
        expect(page.status).toBe(200);
        expect(await page.text()).toBe(withPreviewScript(PAGE));
        expect(asked[0].headers).toMatchObject({ host: `127.0.0.1:${inner}`, 'accept-encoding': 'identity' });
        expect(asked[0].headers[GATE_HEADER]).toBeUndefined();
        const script = await fetch(`https://${at}/__crossbind/preview.js`, { headers: gated });
        expect(script.headers.get('content-type')).toBe('text/javascript');
        expect(await script.text()).toContain(`/__crossbind/sockets/${token}`);
        const asset = await fetch(`https://${at}/main.js`, { headers: gated });
        expect([asset.headers.get('content-length'), await asset.text()]).toEqual(['2', '1;']);
    });

    test("holds a device's requests until the tool's server listens", async () => {
        const inner = await freePort();
        const { at } = await startProxy(inner);
        const answer = fetch(`https://${at}/main.js`, { headers: gated });
        await new Promise((resolve) => { setTimeout(resolve, 400); });
        await startTool(inner);
        expect(await (await answer).text()).toBe('1;');
    });

    test('passes on an event stream under the token, readable from the page, and nothing else under it', async () => {
        const inner = await freePort();
        await startTool(inner);
        const { at } = await startProxy(inner);
        const stream = await fetch(`https://${at}/__crossbind/sockets/${token}/events`, { headers: { accept: 'text/event-stream', origin: 'http://demo.localhost' } });
        expect(stream.headers.get('access-control-allow-origin')).toBe('http://demo.localhost');
        expect(await stream.text()).toBe('data: reload\n\n');
        expect((await fetch(`https://${at}/__crossbind/sockets/${token}/main.js`)).status).toBe(403);
    });

    test("passes on a socket under the token to the tool, refuses one without it, saying so, and prints the page's console", async () => {
        const inner = await freePort();
        const asked = await startTool(inner);
        const { at, logger } = await startProxy(inner);
        expect(await firstWord(`wss://${at}/__crossbind/sockets/${token}/ws?t=1`)).toBe('said hello');
        expect(asked.at(-1)).toMatchObject({ url: '/ws?t=1', headers: { host: `127.0.0.1:${inner}` } });
        expect(await firstWord(`wss://${at}/ws`)).toBe('refused');
        expect(logger.warn).toHaveBeenCalledWith("crossbind: refused a socket without the page's token from 127.0.0.1");
        const long = 'x'.repeat(300);
        const lines = new WebSocket(`wss://${at}/__crossbind/sockets/${token}/__crossbind/console`);
        await new Promise((resolve) => { lines.addEventListener('open', resolve); });
        lines.send(JSON.stringify({ level: 'log', message: 'one' }));
        lines.send('no line');
        lines.send(JSON.stringify({ level: 'error', message: long }));
        await vi.waitFor(() => expect(logger.error).toHaveBeenCalledWith(`[console.error] ${long}`));
        expect(logger.info).toHaveBeenCalledWith('[console.log] one');
        expect(logger.info).toHaveBeenCalledTimes(1);
        lines.close();
    });
});
