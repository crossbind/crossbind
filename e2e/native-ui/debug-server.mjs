import { readdir, readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve } from 'node:path';

const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png' };

// Snapshot only regular files from the packaged page before accepting requests.
// URL paths select entries in memory and never participate in filesystem access.
export async function createDebugServer(root, onPage) {
    const files = new Map();
    async function collect(directory, prefix) {
        for (const entry of await readdir(directory, { withFileTypes: true })) {
            if (entry.name.startsWith('.')) continue;
            const path = resolve(directory, entry.name);
            const route = prefix + entry.name;
            if (entry.isDirectory()) await collect(path, route + '/');
            if (entry.isFile()) {
                const type = types[entry.name.split('.').pop()] ?? 'application/octet-stream';
                files.set(route, { data: await readFile(path), type });
            }
        }
    }
    await collect(root, '/');
    return createServer((req, res) => {
        const path = req.url.split('?')[0];
        const route = path === '/' ? '/index.html' : path;
        const file = files.get(route);
        if (!file) return res.writeHead(404).end();
        if (route === '/index.html') onPage();
        res.writeHead(200, { 'Content-Type': file.type, 'Cache-Control': 'no-store' }).end(file.data);
    });
}
