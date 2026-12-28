import { once } from 'node:events';
import http from 'node:http';
import { extname } from 'node:path';
import { cloudClient } from '@crossbind/core-account';
import { withPreviewScript } from '../utils/previewProxy.js';
import { assets, BASE } from './assets.js';

const LOOPBACK = '127.0.0.1';
const types = {
    '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
    '.json': 'application/json', '.map': 'application/json', '.txt': 'text/plain', '.wasm': 'application/wasm',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif',
    '.webp': 'image/webp', '.ico': 'image/x-icon', '.avif': 'image/avif', '.bmp': 'image/bmp',
    '.woff': 'font/woff', '.woff2': 'font/woff2', '.ttf': 'font/ttf', '.otf': 'font/otf',
    '.mp4': 'video/mp4', '.m4v': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.ogv': 'video/ogg',
    '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.aac': 'audio/aac', '.wav': 'audio/wav', '.ogg': 'audio/ogg',
    '.oga': 'audio/ogg', '.opus': 'audio/ogg', '.flac': 'audio/flac', '.vtt': 'text/vtt', '.csv': 'text/csv',
    '.xml': 'application/xml', '.pdf': 'application/pdf', '.zip': 'application/zip',
};

// A fresh loopback origin for this one offline build. No proxy, account routes,
// project files or cloud credentials are available to scripts running here.
function serve(files) {
    const policy = [
        "default-src 'self'", "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:",
        "style-src 'self' 'unsafe-inline'", "img-src 'self' data: blob:", "worker-src 'self' blob:",
        "object-src 'none'", "frame-ancestors 'self'", "form-action 'self'", "base-uri 'self'",
    ].join('; ');
    const server = http.createServer((req, res) => {
        const { headers, url } = req;
        const host = LOOPBACK + ':' + server.address().port;
        if (headers.host !== host || !url.startsWith('/') || url.startsWith('//')
            || (headers.origin && headers.origin !== 'http://' + host)
            || (headers['sec-fetch-site'] && !['none', 'same-origin'].includes(headers['sec-fetch-site']))
            || headers['service-worker'] || headers['sec-fetch-dest'] === 'serviceworker') return res.writeHead(403).end();
        if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, { Allow: 'GET, HEAD' }).end();
        const path = url.split('?')[0];
        const file = files.get(path) ?? (path.endsWith('/') && files.get(path + 'index.html'));
        if (!file) return res.writeHead(404).end();
        const [type, body] = file;
        res.writeHead(200, {
            'Content-Type': type.startsWith('text/') ? type + '; charset=utf-8' : type,
            'Cache-Control': 'no-store', 'Content-Security-Policy': policy,
            'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp',
            'Cross-Origin-Resource-Policy': 'same-origin', 'X-Content-Type-Options': 'nosniff',
            'Referrer-Policy': 'no-referrer',
        });
        res.end(body);
    });
    return server;
}

export async function snapshotPreview({ workspace, project, snapshot, link }, settings, log) {
    const client = await cloudClient({ system: settings });
    if (link) {
        log(await client.previewLink(workspace, project, snapshot));
        return 0;
    }
    const build = await client.download(workspace, project, snapshot);
    if (!build.has('index.html')) throw new Error('crossbind: the shared web build needs index.html at its root.');
    const files = await assets({ name: 'Shared preview' }, '/');
    for (const [path, bytes] of build) {
        const type = types[extname(path).toLowerCase()] ?? 'application/octet-stream';
        files.set('/' + path, [type, type === 'text/html' ? withPreviewScript(new TextDecoder().decode(bytes)) : bytes]);
    }
    const server = serve(files);
    server.listen(0, LOOPBACK);
    await once(server, 'listening');
    const url = 'http://' + LOOPBACK + ':' + server.address().port + BASE;
    log('crossbind app preview --web: ' + url);
    return {
        url, ended: once(server, 'close').then(() => 0),
        close() {
            server.close();
            server.closeAllConnections();
        },
    };
}
