import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { parentPort, workerData } from 'node:worker_threads';

// The thread of crossbind's own dev server: see servedPageServer.js.
const RELOADER_PATH = '/_crossbind/reload.js';
const EVENTS_PATH = '/_crossbind/events';
// A file of the page's own origin, as a page's content security policy may refuse a script written inline. The page tells
// its events the pair it loaded with, which its tag names.
const RELOADER = `new EventSource(\`${EVENTS_PATH}\${new URL(document.currentScript.src).search}\`).addEventListener('reload', () => location.reload());\n`;
const RELOAD = 'event: reload\ndata: \n\n';
const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
    '.map': 'application/json', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
    '.txt': 'text/plain; charset=utf-8',
};

let pair = null;
let pairs = 0;
const pages = new Set();

function answer(res, status, type, body) {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
}

const isInside = (dir, file) => {
    const relative = path.relative(dir, file);
    return relative !== '..' && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
};

// The page's file a path names, which never lies outside the page's folder, by any path or link, or null.
function fileOf(pathname) {
    try {
        const named = path.resolve(pair.dir, `.${pathname}`);
        const file = fs.statSync(named).isDirectory() ? path.join(named, 'index.html') : named;
        const real = fs.realpathSync(file);
        return isInside(pair.realDir, real) ? real : null;
    } catch {
        return null;
    }
}

// What a file holds, or null for one gone or that cannot be read, as a pair the session no longer serves.
function contentOf(file) {
    try {
        return fs.readFileSync(file);
    } catch {
        return null;
    }
}

const withReloader = (html) => {
    const tag = `<script src="${RELOADER_PATH}?pair=${pair.n}"></script>`;
    const at = html.search(/<\/head>/i);
    if (at !== -1) return `${html.slice(0, at)}${tag}${html.slice(at)}`;
    const end = html.search(/<\/body>/i);
    return end === -1 ? `${html}${tag}` : `${html.slice(0, end)}${tag}${html.slice(end)}`;
};

function handle(req, res) {
    let pathname;
    let loaded;
    try {
        const url = new URL(req.url, 'http://localhost');
        pathname = decodeURIComponent(url.pathname);
        loaded = url.searchParams.get('pair');
    } catch {
        answer(res, 400, 'text/plain', 'crossbind: no path the page has.');
        return;
    }
    if (pathname === EVENTS_PATH) {
        res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
        // A page of an earlier pair, which loaded just before the one served now, missed its reload.
        const isEarlier = pair !== null && loaded !== String(pair.n);
        res.write(`: crossbind\n\n${isEarlier ? RELOAD : ''}`);
        pages.add(res);
        req.on('close', () => pages.delete(res));
        return;
    }
    if (pathname === RELOADER_PATH) {
        answer(res, 200, TYPES['.js'], RELOADER);
        return;
    }
    if (!pair) {
        answer(res, 503, 'text/plain', 'crossbind: the page has not built yet.');
        return;
    }
    const file = pathname === '/crossbind.js' ? pair.glue : fileOf(pathname);
    const content = file && contentOf(file);
    if (!content) {
        answer(res, 404, 'text/plain', 'crossbind: the page has no such file.');
        return;
    }
    const type = TYPES[path.extname(file).toLowerCase()] ?? 'application/octet-stream';
    answer(res, 200, type, type.startsWith('text/html') ? withReloader(content.toString('utf8')) : content);
}

parentPort.on('message', (message) => {
    if (message.type === 'serve') {
        pairs += 1;
        pair = { dir: message.dir, realDir: fs.realpathSync(message.dir), glue: message.glue, n: pairs };
        parentPort.postMessage({ type: 'served' });
    }
    if (message.type === 'reload') pages.forEach((res) => res.write(RELOAD));
});

const server = http.createServer(handle);
server.once('error', (error) => parentPort.postMessage({ type: 'error', error: error.message }));
// localhost's first address is ::1 on macOS and on many Linux machines, which a client resolving localhost to the IPv4
// loopback alone misses; every client of localhost tries 127.0.0.1.
server.listen(workerData.port, workerData.host ?? '127.0.0.1', () => parentPort.postMessage({ type: 'listening' }));
