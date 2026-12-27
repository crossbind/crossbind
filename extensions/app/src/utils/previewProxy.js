import http from 'node:http';
import https from 'node:https';
import net from 'node:net';
import {
    GATE_HEADER, PREVIEW_SCRIPT_PATH, SOCKETS_PATH, isSameSecret, previewGate, socketToken,
} from './previewSession.js';
import { CONSOLE_PATH, consoleScript, takeConsole } from './previewConsole.js';

const LOOPBACK = '127.0.0.1';
const POLL_MS = 250;
const HEAD_TAG = /<head(\s[^>]*)?>/i;
const SCRIPT_TAG = `<script src="${PREVIEW_SCRIPT_PATH}"></script>`;

// The script a page takes before its own: its console's lines go to the terminal (previewConsole.js), and a socket or an
// event stream the page opens to the tool's server, which the device's proxy does not carry, goes to this server at the
// address a device reaches, under the path of the sockets' token. A tool's client opens it to the page's origin, which
// the device's proxy serves, or to the loopback's port the tool listens on (`inner`), which on a device is the device's.
export function previewScript(reach, token, inner, pathname = '/', secure = true) {
    const at = `//${reach}${SOCKETS_PATH}/${token}`;
    const toolHosts = ['127.0.0.1', 'localhost', '[::1]', '0.0.0.0'].map((host) => `${host}:${inner}`);
    return [
        '(() => {',
        // A device opens / and rejects redirects. Give the page its own base before its scripts run.
        ...(pathname === '/' ? [] : [`    if (location.pathname === '/') history.replaceState(history.state, '', ${JSON.stringify(pathname)} + location.search + location.hash);`]),
        `    const at = ${JSON.stringify(at)};`,
        `    const toolHosts = ${JSON.stringify(toolHosts)};`,
        consoleScript(at, secure),
        '    const rerouted = (Native, scheme) => new Proxy(Native, {',
        '        construct(target, [url, ...rest], newTarget) {',
        '            const asked = new URL(url, location.href);',
        '            const isTools = asked.host === location.host || toolHosts.includes(asked.host);',
        '            const routed = isTools ? `${scheme}:${at}${asked.pathname}${asked.search}` : url;',
        '            return Reflect.construct(target, [routed, ...rest], newTarget);',
        '        },',
        '    });',
        `    if (globalThis.WebSocket) globalThis.WebSocket = rerouted(globalThis.WebSocket, '${secure ? 'wss' : 'ws'}');`,
        `    if (globalThis.EventSource) globalThis.EventSource = rerouted(globalThis.EventSource, '${secure ? 'https' : 'http'}');`,
        '})();',
        '',
    ].join('\n');
}

// A page with the script's tag first in its head, else first of all.
export function withPreviewScript(html) {
    const head = HEAD_TAG.exec(html);
    if (!head) return `${SCRIPT_TAG}${html}`;
    const at = head.index + head[0].length;
    return `${html.slice(0, at)}${SCRIPT_TAG}${html.slice(at)}`;
}

// The path a request under the sockets' token goes on to the tool with, or null for one that is not under it.
export function underToken(url, token) {
    const target = URL.parse(url, 'http://preview');
    if (!target?.pathname.startsWith(`${SOCKETS_PATH}/`)) return null;
    const [given, ...rest] = target.pathname.slice(SOCKETS_PATH.length + 1).split('/');
    if (!isSameSecret(given, token)) return null;
    return `/${rest.join('/')}${target.search}`;
}

const sendText = (res, status, text) => {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(text);
};

const accepts = (port) => new Promise((resolve) => {
    const socket = net.connect({ port, host: LOOPBACK });
    socket.once('connect', () => {
        socket.destroy();
        resolve(true);
    });
    socket.once('error', () => resolve(false));
});

async function untilAccepts(port) {
    while (!(await accepts(port))) {
        await new Promise((resolve) => {
            setTimeout(resolve, POLL_MS);
        });
    }
}

// What the tool is asked with: as its own server on the loopback would be, in no encoding, so that a page's script goes in.
function forwardedHeaders(req, inner) {
    const headers = Object.fromEntries(Object.entries(req.headers).filter(([name]) => name !== GATE_HEADER));
    return {
        ...headers, host: `${LOOPBACK}:${inner}`, 'accept-encoding': 'identity', ...(headers.origin ? { origin: `http://${LOOPBACK}:${inner}` } : {}),
    };
}

// A request passed on to the tool, its page with the script's tag; one the tool does not answer, 502 with the reason. An
// event stream a page opened under the sockets' token is another origin's to the page, which its answer lets read.
function forward(req, res, {
    inner, path, ready, isStream = false,
}) {
    ready.then(() => {
        const upstream = http.request({
            host: LOOPBACK, port: inner, method: req.method, path, headers: forwardedHeaders(req, inner),
        }, (answer) => {
            const type = answer.headers['content-type'] ?? '';
            const encoding = answer.headers['content-encoding'] ?? 'identity';
            if (!type.startsWith('text/html') || encoding !== 'identity' || req.method === 'HEAD') {
                res.writeHead(answer.statusCode, isStream ? { ...answer.headers, 'access-control-allow-origin': req.headers.origin ?? '*' } : answer.headers);
                answer.pipe(res);
                return;
            }
            const chunks = [];
            answer.on('data', (chunk) => chunks.push(chunk));
            answer.on('end', () => {
                const headers = Object.fromEntries(Object.entries(answer.headers).filter(([name]) => !['content-length', 'transfer-encoding'].includes(name)));
                res.writeHead(answer.statusCode, headers);
                res.end(withPreviewScript(Buffer.concat(chunks).toString('utf8')));
            });
        });
        upstream.on('error', (error) => {
            if (res.headersSent) res.destroy();
            else sendText(res, 502, `crossbind: the tool's dev server did not answer: ${error.message}`);
        });
        req.pipe(upstream);
    });
}

// A socket under the sockets' token passed on to the tool, as the page opened it to its own origin.
function forwardSocket(req, socket, head, { inner, path, ready }) {
    ready.then(() => {
        const upstream = net.connect({ port: inner, host: LOOPBACK }, () => {
            const lines = Object.entries(forwardedHeaders(req, inner)).filter(([name]) => name !== 'accept-encoding')
                .flatMap(([name, value]) => (Array.isArray(value) ? value : [value]).map((one) => `${name}: ${one}`));
            upstream.write(`${req.method} ${path} HTTP/${req.httpVersion}\r\n${lines.join('\r\n')}\r\n\r\n`);
            if (head.length > 0) upstream.write(head);
            socket.pipe(upstream).pipe(socket);
        });
        upstream.on('error', () => socket.destroy());
        socket.on('error', () => upstream.destroy());
    });
}

// crossbind's own server in front of a tool's dev server, for a tool whose integration leaves the gate to crossbind: it
// listens where a device reaches it and passes on to the tool's server on the loopback (`inner`) what the gate lets
// through, the session to anyone, every other request with the gate's token; each page takes the script that sends its
// sockets and event streams here under the sockets' token, which alone a page that came through the gate holds, and
// which no other request passes with. `reach` is the host and port a device reaches it at; `logger` takes info, warn
// and error.
export default async function startPreviewProxy({
    preview, tls, listen, port, reach, inner, pathname = '/', logger,
}) {
    if (!tls && (listen !== LOOPBACK || reach !== `${LOOPBACK}:${port}`)) throw new Error('crossbind: network preview requires HTTPS.');
    const token = socketToken(preview.key);
    const script = previewScript(reach, token, inner, pathname, Boolean(tls));
    const gate = previewGate(preview, logger);
    const print = ({ level, line }) => (['warn', 'error'].includes(level) ? logger[level] : logger.info)(line);
    const ready = untilAccepts(inner);
    const server = tls ? https.createServer(tls) : http.createServer();
    server.on('request', (req, res) => {
        const path = underToken(req.url, token);
        if (path !== null) {
            if ((req.headers.accept ?? '').includes('text/event-stream')) {
                forward(req, res, {
                    inner, path, ready, isStream: true,
                });
            }
            else sendText(res, 403, 'crossbind: the path of the sockets takes a socket or an event stream alone');
            return;
        }
        gate(req, res, () => {
            const url = URL.parse(req.url, 'http://preview');
            if (url.pathname === PREVIEW_SCRIPT_PATH) {
                res.writeHead(200, { 'Content-Type': 'text/javascript', 'Cache-Control': 'no-store' });
                res.end(script);
                return;
            }
            const page = url.pathname === '/' ? pathname + url.search : req.url;
            forward(req, res, { inner, path: page, ready });
        });
    });
    // The sockets a page opened, which no longer count as the server's connections, end with it.
    const sockets = new Set();
    server.on('upgrade', (req, socket, head) => {
        sockets.add(socket);
        socket.once('close', () => sockets.delete(socket));
        const path = underToken(req.url, token);
        if (path === null) {
            logger.warn(`crossbind: refused a socket without the page's token from ${req.socket.remoteAddress}`);
            socket.destroy();
            return;
        }
        if (URL.parse(path, 'http://preview').pathname === CONSOLE_PATH) takeConsole(req, socket, print);
        else forwardSocket(req, socket, head, { inner, path, ready });
    });
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, listen, resolve);
    });
    return Object.freeze({
        close: () => {
            sockets.forEach((socket) => socket.destroy());
            server.closeAllConnections();
            server.close();
        },
    });
}
