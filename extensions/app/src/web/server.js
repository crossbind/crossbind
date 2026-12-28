import http from 'node:http';
import path from 'node:path';
import { iconPng } from '../crossbind.js';
import { previewPort } from '../utils/previewAddress.js';
import { webPreviewBlockers } from '../utils/previewBlockers.js';
import { forward, forwardSocket } from '../utils/previewProxy.js';
import { assets, BASE } from './assets.js';
import { labAccounts } from './accounts.js';

const LOOPBACK = '127.0.0.1';

// A page importing a header gives initNative the bundler's filenames. A UI-only
// page importing /crossbind.js directly uses the linker's defaults, including
// for the worker. Serve exactly these aliases at the root and the tool's base.
function runtimeFiles(url, target) {
    const files = new Map();
    for (const [name, asset] of [
        [target.jsName, 'crossbind.js'], [target.wasmName, 'crossbind.wasm'], [target.dataTxtName, 'crossbind.data.txt'],
    ]) {
        if (!name) continue;
        const path = new URL(asset, url).pathname;
        files.set('/' + name, path);
        files.set(new URL(name, url).pathname, path);
    }
    return files;
}

async function serve(url, port, app, target, lab) {
    const { port: inner, pathname, search } = new URL(url);
    const files = await assets(app, pathname + search);
    const runtime = runtimeFiles(url, target);
    const origin = new URL(`http://${LOOPBACK}:${port}`);
    const accounts = lab && labAccounts(lab);
    // An ordinary link can open the static studio from elsewhere. Only the
    // loopback origin can reach the project or have its Origin rewritten for HMR.
    const opensStudio = req => req.method === 'GET' && req.url === BASE && req.headers['sec-fetch-dest'] === 'document';
    const local = req => req.headers.host === origin.host && req.url.startsWith('/') && !req.url.startsWith('//')
        && (!req.headers.origin || req.headers.origin === origin.origin)
        && (!req.headers['sec-fetch-site'] || ['none', 'same-origin'].includes(req.headers['sec-fetch-site']) || opensStudio(req));
    const upstream = { inner: Number(inner), ready: Promise.resolve() };
    const server = http.createServer((req, res) => {
        if (!local(req)) return res.writeHead(403).end();
        const path = req.url.split('?')[0];
        if (path === BASE + 'account') {
            if (!accounts || req.method !== 'POST' || req.headers.origin !== origin.origin
                || req.headers['content-type'] !== 'application/json') return res.writeHead(403).end();
            return accounts.handle(req, res);
        }
        const file = files.get(path);
        if (!file) return forward(req, res, { ...upstream, path: runtime.get(path) ?? req.url });
        const [type, body] = file;
        res.writeHead(200, {
            'Content-Type': type.startsWith('font/') ? type : type + '; charset=utf-8', 'Cache-Control': 'no-store',
            'Cross-Origin-Resource-Policy': 'same-origin', 'X-Frame-Options': 'SAMEORIGIN',
        });
        res.end(body);
    });
    const sockets = new Set();
    server.on('upgrade', (req, socket, head) => {
        if (!local(req) || opensStudio(req)) return socket.destroy();
        sockets.add(socket);
        socket.once('close', () => sockets.delete(socket));
        forwardSocket(req, socket, head, { ...upstream, path: req.url });
    });
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(port, LOOPBACK, resolve);
    });
    console.log(`crossbind app preview --web: ${origin.origin}${BASE}`);
    return () => {
        sockets.forEach(socket => socket.destroy());
        server.close();
        server.closeAllConnections();
        return accounts?.close();
    };
}

export async function webPreview({ page, project, host, port, app, buildNative }) {
    if (host !== undefined && ![LOOPBACK, 'localhost'].includes(host))
        throw new Error('crossbind: --web listens on 127.0.0.1 only. Leave out --host.');
    const native = await page.native();
    const blockers = webPreviewBlockers(native);
    if (blockers.length) throw new Error(blockers.join('\n'));
    const preview = native.extensions?.find(extension => extension.name === 'preview');
    const lab = preview?.gives?.['app:part']?.options?.({ app: { ...app, version: project.version ?? '0.0.0' } });
    const chosen = await previewPort(LOOPBACK, port);
    const files = native.sources();
    if (files.length) await buildNative(native, files, project.root);
    // This single property is absent on the Web tab, just like the platform
    // define of a browser build. Reading device.platform there would throw.
    const served = await page.serve({ platformFrom: 'globalThis.__crossbind_preview_platform' }, { host: LOOPBACK, port: 0 });
    let close;
    try {
        // Use the 16px image from the Windows icon set. Keep the source path
        // and the original image out of the preview's public configuration.
        const icon = app.icon ? 'data:image/png;base64,' + iconPng(path.resolve(project.root, app.icon), 16).toString('base64') : undefined;
        close = await serve(served.url, chosen, { name: app.name ?? project.name, languages: app.languages, icon }, native.target, lab);
        return await served.ended;
    } finally {
        await Promise.all([close?.(), served.close()]);
    }
}
