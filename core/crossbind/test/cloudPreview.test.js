import { spawn } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import upath from 'upath';
import { expect, test, vi } from 'vitest';
import { cloudClient } from '@crossbind/core-account';
import { previewPage } from '../../../extensions/app/src/actions/appPreview.js';
import { linkApp } from './appHostPackage.js';

const CLI = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const route = '/v1/workspaces/team/projects/demo/snapshots';
const token = 'cbt_' + 'a'.repeat(43);
const key = 'cbk_' + 'b'.repeat(43);

test('the link option prints a credential-free URL and exits without opening a server', async () => {
    const log = vi.fn();
    const fetcher = vi.fn(async (url) => {
        if (url === 'https://api.crossbind.dev' + route) return Response.json({ snapshots: [{ id: 'shared' }] });
        if (url === 'https://crossbind.dev/share/archive') return new Response(null, { status: 204, headers: { 'Crossbind-Share': '1' } });
        throw new Error('Unexpected route');
    });
    vi.stubGlobal('fetch', fetcher);
    vi.stubEnv('CROSSBIND_CLOUD_URL', 'https://api.crossbind.dev');
    vi.stubEnv('CROSSBIND_API_KEY', key);
    vi.stubEnv('CROSSBIND_OIDC_GRANT', '');
    try {
        const options = { web: true, snapshot: 'shared', project: 'demo', workspace: 'team', link: true };
        expect(await previewPage({ options, project: {}, log })).toBe(0);
        expect(log.mock.calls).toEqual([['https://crossbind.dev/share/#workspace=team&project=demo&snapshot=shared']]);
        expect(fetcher).toHaveBeenCalledTimes(2);
    } finally {
        vi.unstubAllGlobals();
        vi.unstubAllEnvs();
    }
});

test('a member opens the uploaded build in the simulator without giving the browser cloud access', async () => {
    const dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-cloud-preview-')));
    const calls = [];
    let bytes;
    const cloud = http.createServer(async (req, res) => {
        calls.push([req.method, req.url, req.headers.authorization]);
        if (req.method === 'PUT' && req.url === route && req.headers.authorization === 'Bearer ' + key) {
            const chunks = [];
            for await (const chunk of req) chunks.push(chunk);
            bytes = Buffer.concat(chunks);
            return res.writeHead(201).end(JSON.stringify({ id: 'shared_1', version: 1 }));
        }
        if (req.method === 'GET' && req.url === route + '/shared_1' && req.headers.authorization === 'Bearer ' + token)
            return res.writeHead(200, { 'Content-Type': 'application/x-tar' }).end(bytes);
        res.writeHead(403).end('{"error":"Access denied"}');
    });
    let child, closed;
    try {
        cloud.listen(0, '127.0.0.1');
        await once(cloud, 'listening');
        const url = 'http://127.0.0.1:' + cloud.address().port;
        const build = upath.join(dir, 'build');
        fs.mkdirSync(upath.join(build, 'assets'), { recursive: true });
        fs.writeFileSync(upath.join(build, 'index.html'), '<head><script src="/assets/main.js"></script></head>');
        fs.writeFileSync(upath.join(build, 'assets/main.js'), 'window.ready = true');
        fs.writeFileSync(upath.join(build, 'assets/main.wasm'), Buffer.from([0, 97, 115, 109]));
        const client = await cloudClient({ env: { CROSSBIND_API_KEY: key, CROSSBIND_CLOUD_URL: url } });
        const { id } = await client.upload('team', 'demo', build);

        linkApp(dir);
        fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({ name: 'local', type: 'module', devDependencies: { '@crossbind/extension-app': '*' } }));
        fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), "import app from '@crossbind/extension-app'; export default { output: 'app', extensions: [app()] };");
        fs.mkdirSync(upath.join(dir, '.crossbind'));
        fs.writeFileSync(upath.join(dir, '.crossbind/credentials.json'), JSON.stringify({ [url]: { token, login: 'reader' } }));
        child = spawn(process.execPath, [CLI, 'app', 'preview', '--web', '--workspace', 'team', '--project', 'demo', '--snapshot', id], {
            cwd: dir, timeout: 12_000, env: { ...process.env, HOME: dir, USERPROFILE: dir,
                CROSSBIND_CLOUD_URL: url, CROSSBIND_API_KEY: '', CROSSBIND_OIDC_GRANT: '' },
        });
        closed = once(child, 'close');
        let output = '';
        for (const pipe of [child.stdout, child.stderr]) pipe.on('data', chunk => { output += chunk; });
        const studio = await vi.waitFor(() => {
            const found = output.match(/http:\/\/127\.0\.0\.1:\d+\/__crossbind\/web\//);
            if (!found) throw new Error(output || 'Waiting for the local preview');
            return new URL(found[0]);
        }, { timeout: 8000 });
        expect(output).not.toContain(token);
        const get = (name, init) => fetch(new URL(name, studio), init);
        expect(await (await get('config.json')).json()).toEqual({ name: 'Shared preview', entry: '/' });
        const page = await get('/');
        expect(page.headers.get('content-security-policy')).toContain("default-src 'self'");
        expect(page.headers.get('cross-origin-resource-policy')).toBe('same-origin');
        expect(await page.text()).toBe('<head><script src="/__crossbind/preview.js"></script><script src="/assets/main.js"></script></head>');
        expect((await get('/__crossbind/preview.js')).status).toBe(200);
        expect(await (await get('/assets/main.js?v=1')).text()).toBe('window.ready = true');
        const wasm = await get('/assets/main.wasm');
        expect(wasm.headers.get('content-type')).toBe('application/wasm');
        expect([...await wasm.bytes()]).toEqual([0, 97, 115, 109]);
        for (const name of ['/crossbind.config.mjs', '/.crossbind/credentials.json', '/__crossbind/web/account', route])
            expect((await get(name)).status).toBe(404);
        for (const headers of [{ Origin: 'https://elsewhere.example' }, { 'Sec-Fetch-Site': 'cross-site' }, { 'Service-Worker': 'script' }])
            expect((await get('/assets/main.js', { headers })).status).toBe(403);
        expect((await get('/', { method: 'POST' })).status).toBe(405);
        expect(calls).toEqual([['PUT', route, 'Bearer ' + key], ['GET', route + '/' + id, 'Bearer ' + token]]);
    } finally {
        child?.kill();
        await closed;
        cloud.close();
        fs.rmSync(dir, { recursive: true, force: true });
    }
}, 15_000);

test('a snapshot cannot be opened as a local project, a personal upload or a public web server', async () => {
    const shared = { web: true, snapshot: 'abc' };
    for (const options of [{ snapshot: 'abc' }, { project: 'a' }, { web: true, workspace: 'b' }, { web: true, link: true },
        { ...shared, cloud: true }, { ...shared, remove: true }, { ...shared, host: '0.0.0.0' }, { ...shared, port: '5000' }])
        await expect(previewPage({ options, project: {} })).rejects.toThrow('crossbind:');
});
