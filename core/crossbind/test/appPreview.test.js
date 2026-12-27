import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import upath from 'upath';
import {
    appHeaderBlocker, projectIdOf, projectPageApi, qrLines,
} from '../../../extensions/app/src/actions/appPreview.js';
import { halfBlocks, qrMatrix } from '../../../extensions/app/src/utils/qrMatrix.js';
import { linkApp } from './appHostPackage.js';
import { gateToken } from '../../../extensions/app/src/utils/previewSession.js';
import { previewTls } from '../../../extensions/app/src/utils/previewTls.js';
import { previewCertificate } from './previewCertificate.js';

const CLI = fileURLToPath(new URL('../src/cli.js', import.meta.url));
const TOKEN = `cbt_${'a'.repeat(43)}`;
const ACCOUNT = { id: '1099511627777', name: 'made-up-dev' };
const NOT_SIGNED_IN = 'crossbind: crossbind app preview opens on your devices through your crossbind account: run crossbind login first.';
const SNAPSHOT = 'IRVUB8Fpwuh0lT_7NkiJ8Q';
const BUILDING_VITE = `const out = page.dir;
fs.writeFileSync(page.record, JSON.stringify({ dir: out }));
fs.mkdirSync(out + '/assets', { recursive: true });
fs.writeFileSync(out + '/index.html', '<!doctype html><title>demo</title>');
fs.writeFileSync(out + '/assets/app.js', 'console.log(1);');
`;

const tls = previewCertificate();
let dir;
beforeEach(() => {
    vi.stubEnv('CROSSBIND_PREVIEW_CERT', undefined);
    vi.stubEnv('CROSSBIND_PREVIEW_KEY', undefined);
    dir = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-preview-'))));
    fs.mkdirSync(upath.join(dir, '.crossbind'), { recursive: true });
    fs.writeFileSync(upath.join(dir, '.crossbind/preview-cert.pem'), tls.cert);
    fs.writeFileSync(upath.join(dir, '.crossbind/preview-key.pem'), tls.key, { mode: 0o600 });
});
afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(dir, { recursive: true, force: true });
});

// The project uses the public app entry. The tool serves the page on loopback. Only the device
// receives the key, through the account's list. No preview credentials go to the tool.
function pageProject(config = '', script = '') {
    linkApp(dir);
    fs.writeFileSync(upath.join(dir, 'package.json'), JSON.stringify({
        name: 'demo', version: '1.0.0', type: 'module', devDependencies: { '@crossbind/extension-app': '*' },
    }));
    fs.writeFileSync(upath.join(dir, 'crossbind.config.mjs'), `import app from '@crossbind/extension-app';
export default { output: 'app', outDir: 'release', extensions: [app()], ...{ ${config} } };
`);
    fs.writeFileSync(upath.join(dir, 'vite.config.mjs'), 'export default {};\n');
    const vite = upath.join(dir, 'node_modules', 'vite');
    fs.mkdirSync(vite, { recursive: true });
    fs.writeFileSync(upath.join(vite, 'package.json'), JSON.stringify({ name: 'vite', main: 'cli.js' }));
    fs.writeFileSync(upath.join(vite, 'cli.js'), `const fs = require('node:fs');
const args = process.argv.slice(2);
const page = JSON.parse(process.env.CROSSBIND_PAGE);
if (process.env.CROSSBIND_APP_PREVIEW || !fs.existsSync(page.replaced['@crossbind/extension-app/page'])) process.exit(9);
console.log('VITE', args.join(' '));
${script}`);
}

const preview = (...args) => spawnSync(process.execPath, [CLI, 'app', 'preview', ...args], {
    cwd: dir, encoding: 'utf8', env: { ...process.env, HOME: dir, USERPROFILE: dir, CROSSBIND_CLOUD_URL: 'http://127.0.0.1:9' },
});

// crossbind cloud as a preview asks it, on this machine: the account TOKEN signs in to, and the session's registration,
// which `refuse` answers with its [status, body], and its removal; a snapshot made, its upload, which `refuseUpload`
// answers, and its removal, which `refuseRemoval` answers; each call recorded with its body, JSON or the bytes sent, and
// the length it said.
function standInCloud({ refuse, refuseUpload, refuseRemoval } = {}) {
    const calls = [];
    const server = http.createServer((request, response) => {
        const chunks = [];
        request.on('data', (chunk) => { chunks.push(chunk); });
        request.on('end', () => {
            const sent = Buffer.concat(chunks);
            calls.push({
                call: `${request.method} ${request.url}`,
                authorization: request.headers.authorization,
                body: request.headers['content-type'] === 'application/json' ? JSON.parse(sent) : (sent.length > 0 && sent) || undefined,
                length: request.headers['content-length'],
            });
            const answer = (status, body) => response.writeHead(status, { 'content-type': 'application/json' }).end(body === undefined ? undefined : JSON.stringify(body));
            const isSession = request.url.startsWith('/v1/sessions/');
            if (request.url === '/v1/account') answer(...(request.headers.authorization === `Bearer ${TOKEN}` ? [200, ACCOUNT] : [401, { error: 'Sign in with crossbind login.' }]));
            else if (request.url === '/v1/snapshots' && request.method === 'POST') answer(200, { id: SNAPSHOT });
            else if (request.url === `/v1/snapshots/${SNAPSHOT}` && request.method === 'PUT') {
                answer(...(refuseUpload ?? [200, {
                    id: SNAPSHOT, version: 3, files: 2, bytes: 49, expiresAt: '2026-12-21T10:00:00.000Z',
                }]));
            } else if (request.url === `/v1/snapshots/${SNAPSHOT}` && request.method === 'DELETE') {
                answer(...(refuseRemoval ?? [204]));
            } else if (isSession && request.method === 'PUT') answer(...(refuse ?? [200, { id: request.url.slice('/v1/sessions/'.length), expiresAt: '2026-11-21T10:10:00.000Z' }]));
            else if (isSession && request.method === 'DELETE') answer(204);
            else answer(404, { error: 'Not found.' });
        });
    });
    return new Promise((resolve) => {
        server.listen(0, '127.0.0.1', () => resolve({ calls, url: `http://127.0.0.1:${server.address().port}`, close: () => server.close() }));
    });
}

// This machine signed in to the stand-in with crossbind login, as its credentials file keeps it.
function signIn(cloud, token = TOKEN) {
    const file = upath.join(dir, '.crossbind', 'credentials.json');
    fs.mkdirSync(upath.dirname(file), { recursive: true });
    fs.writeFileSync(file, JSON.stringify({ [cloud.url]: { token, login: ACCOUNT.name } }));
}

test('the device name, key and certificate must agree for either default or explicit paths', () => {
    const cert = upath.join(dir, '.crossbind/preview-cert.pem');
    const key = upath.join(dir, '.crossbind/preview-key.pem');
    const paths = { CROSSBIND_PREVIEW_CERT: cert, CROSSBIND_PREVIEW_KEY: key };
    expect(previewTls('preview.local', paths).cert.toString()).toBe(tls.cert);
    expect(previewTls('192.168.1.2', {}, dir).key.toString()).toBe(tls.key);
    expect(() => previewTls('other.local', paths)).toThrow(/does not cover/);
    expect(() => previewTls('192.168.1.3', paths)).toThrow(/does not cover/);
    expect(() => previewTls('preview.local', { CROSSBIND_PREVIEW_CERT: cert }, dir)).toThrow(/both paths/);
    expect(() => previewTls('preview.local', { ...paths, CROSSBIND_PREVIEW_KEY: cert })).toThrow(/invalid/);
    vi.spyOn(Date, 'now').mockReturnValue(Date.UTC(2100, 1, 1));
    try { expect(() => previewTls('preview.local', paths)).toThrow(/validity/); }
    finally { vi.restoreAllMocks(); }
});

test('a missing certificate prints the mkcert command and registers no session', async () => {
    pageProject();
    const cloud = await standInCloud();
    signIn(cloud);
    fs.unlinkSync(upath.join(dir, '.crossbind/preview-key.pem'));
    try {
        const { status, stderr } = await previewWith(cloud, '--host', '192.168.1.2');
        expect(status).toBe(1);
        expect(stderr).toMatch(/mkcert -cert-file .*192\.168\.1\.2/);
        expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account']);
    } finally { await cloud.close(); }
});

test('a local preview prints its address before compiling and withdraws the session if compilation fails', async () => {
    pageProject(`compileFlags() { console.log('COMPILING'); throw new Error('failed native build'); }`);
    fs.mkdirSync(upath.join(dir, 'src/native'), { recursive: true });
    fs.writeFileSync(upath.join(dir, 'src/native/demo.cpp'), 'int demo() { return 3; }');
    const cloud = await standInCloud();
    signIn(cloud);
    try {
        const { status, stdout, stderr } = await previewWith(cloud);
        expect(status).toBe(1);
        expect(stderr).toContain('failed native build');
        expect(stdout).toMatch(/ {2}on .+:\d+[\s\S]*COMPILING/);
        const id = stdout.match(/open https:\/\/crossbind\.dev\/open\/\?s=([A-Za-z0-9_-]{22})/)[1];
        expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account', 'PUT /v1/sessions/' + id, 'DELETE /v1/sessions/' + id]);
    } finally { await cloud.close(); }
});

// crossbind app preview pointed at the stand-in, which answers while it runs, the QR code in its colours.
const previewWith = (cloud, ...args) => new Promise((resolve) => {
    const child = spawn(process.execPath, [CLI, 'app', 'preview', ...args], {
        cwd: dir, timeout: 10000, env: { ...process.env, HOME: dir, USERPROFILE: dir, CROSSBIND_CLOUD_URL: cloud.url, NO_COLOR: '' },
    });
    const said = { stdout: '', stderr: '' };
    child.stdout.on('data', (chunk) => { said.stdout += chunk; });
    child.stderr.on('data', (chunk) => { said.stderr += chunk; });
    child.on('close', (status) => resolve({ status, ...said }));
});

test('the page service proxies a preview under its gate, forwards words and withdraws the listing', async () => {
    pageProject("extensions: [app({ urlSchemes: ['acme'] })]", `
const inner = require('node:http').createServer((req, res) => {
    res.writeHead(200, { 'content-type': 'text/html' }).end('<head></head>');
    if (req.method === 'GET') inner.close();
});
inner.listen(Number(args[args.indexOf('--port') + 1]), args[args.indexOf('--host') + 1]);
`);
    const cloud = await standInCloud();
    signIn(cloud);
    try {
        const result = previewWith(cloud, '--host', '0.0.0.0', '--', '--mode', 'staging');
        const reply = await vi.waitFor(async () => {
            const port = cloud.calls[1]?.body.addresses[0].split(':').at(-1);
            if (!port) throw new Error('Waiting for the session');
            return fetch('https://127.0.0.1:' + port, { signal: AbortSignal.timeout(1000) });
        }, { timeout: 8000 });
        expect(reply.status).toBe(403);
        const { key } = cloud.calls[1].body;
        expect(key).toMatch(/^[A-Za-z0-9_-]{43}$/);
        const page = await fetch(reply.url, { headers: { 'x-crossbind-preview': gateToken(key) } });
        expect(await page.text()).toContain('<head><script src="/__crossbind/preview.js"></script></head>');
        const { status, stdout, stderr } = await result;
        expect(status, stderr).toBe(0);
        expect(stdout).toMatch(/^VITE --port \d+ --strictPort --host 127\.0\.0\.1 --clearScreen false --mode staging$/m);
        expect(stdout).toContain("app({ urlSchemes }) (links of acme open nothing of this project)");
        expect(stdout).not.toContain(key);
        const [, link, id] = stdout.match(/open (https:\/\/crossbind\.dev\/open\/\?s=([A-Za-z0-9_-]{22}))/);
        expect(stdout).toContain(qrLines(link, {}).map(line => '  ' + line).join('\n'));
        expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account', 'PUT /v1/sessions/' + id, 'DELETE /v1/sessions/' + id]);
        expect(cloud.calls.map(({ authorization }) => authorization)).toEqual(Array(3).fill(`Bearer ${TOKEN}`));
        expect(cloud.calls[1].body).toEqual({
            source: 'dev', project: { id: projectIdOf('demo', dir), name: 'demo' },
            addresses: [stdout.match(/^ {2}on (\S+)/m)[1]], protocol: 2, key,
        });
    } finally {
        cloud.close();
    }
}, 12000);

describe('crossbind app preview', () => {
    test('rejects a threaded page before it registers a preview', () => {
        pageProject("threading: 'mt'");
        const { status, stderr } = preview();
        expect(status).toBe(1);
        expect(stderr).toContain('a preview runs single-threaded WebAssembly');
        expect(stderr).toContain('threading');
    });

    test("rejects native app:part sources the preview's host does not carry", () => {
        fs.writeFileSync(upath.join(dir, 'camera.cpp'), '');
        pageProject(`extensions: [app(), {
            name: 'acme-camera', contract: 13, root: import.meta.dirname,
            gives: { 'app:part': { sources: ['camera.cpp'] } },
        }]`);
        const { status, stdout, stderr } = preview();
        expect(status).toBe(1);
        expect(stderr).toContain('the extension acme-camera has native code');
        expect(stdout).not.toContain('VITE');
    });

    test('rejects a snapshot that reports success without writing a page', async () => {
        pageProject();
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const { status, stderr } = await previewWith(cloud, '--cloud');
            expect(status).toBe(1);
            expect(stderr).toContain('vite ended well and wrote no page with crossbind() in it');
            expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account']);
        } finally {
            cloud.close();
        }
    });

    test('uploads the folder reported by a custom page command', async () => {
        pageProject("page: [process.execPath, 'custom.cjs']");
        fs.writeFileSync(upath.join(dir, 'custom.cjs'), `
const { record } = JSON.parse(process.env.CROSSBIND_PAGE);
const fs = require('node:fs');
fs.mkdirSync('out');
fs.writeFileSync('out/index.html', '<title>custom page</title>');
fs.writeFileSync(record, JSON.stringify({ dir: process.cwd() + '/out' }));
`);
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const { status, stderr } = await previewWith(cloud, '--cloud');
            expect(status, stderr).toBe(0);
            const { body } = cloud.calls[2];
            expect(spawnSync('tar', ['-xOf', '-', 'index.html'], { input: body, encoding: 'utf8' }).stdout).toBe('<title>custom page</title>');
        } finally {
            cloud.close();
        }
    });

    test.skipIf(process.platform === 'win32')('takes its session off the list as a Ctrl-C ends Vite, before crossbind ends', async () => {
        pageProject('', "console.log('VITE running'); setInterval(() => {}, 1000);");
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const child = spawn(process.execPath, [CLI, 'app', 'preview'], {
                cwd: dir, env: { ...process.env, HOME: dir, USERPROFILE: dir, CROSSBIND_CLOUD_URL: cloud.url },
            });
            const ended = new Promise((resolve) => { child.on('close', resolve); });
            await new Promise((resolve) => { child.stdout.on('data', (chunk) => { if (String(chunk).includes('VITE running')) resolve(); }); });
            child.kill('SIGINT');
            expect(await ended).toBe(130);
            expect(cloud.calls.map(({ call }) => call.split(' ')[0])).toEqual(['GET', 'PUT', 'DELETE']);
        } finally {
            cloud.close();
        }
    });

    test('stops before it asks crossbind cloud anything where the project\'s name is one the cloud lists no project by, saying what to set', async () => {
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            for (const name of ['a'.repeat(65), 'made-up#app']) {
                pageProject(`name: ${JSON.stringify(name)}`);
                const { status, stdout, stderr } = await previewWith(cloud);
                expect(status).toBe(1);
                expect(stderr).toContain(`crossbind: crossbind app preview lists this project on your account by its name, ${JSON.stringify(name)}, which crossbind cloud takes as 1 to 64 letters, digits, spaces and ._@/- alone: set name in crossbind.config.js to such a name.`);
                expect(stdout).not.toContain('VITE');
            }
            expect(cloud.calls).toEqual([]);
        } finally {
            cloud.close();
        }
    });

    test('with --cloud builds the web build in preview mode, which takes no key, uploads it as a snapshot in one archive, prints the QR code of its link, and ends', async () => {
        pageProject('', BUILDING_VITE);
        fs.unlinkSync(upath.join(dir, '.crossbind/preview-key.pem'));
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const { status, stdout } = await previewWith(cloud, '--cloud', '--', '--mode', 'staging');
            const link = `https://crossbind.dev/open/?s=${SNAPSHOT}`;
            const put = cloud.calls[2];
            fs.writeFileSync(upath.join(dir, 'snapshot.tar'), put.body);
            fs.mkdirSync(upath.join(dir, 'unpacked'));
            const tar = spawnSync('tar', ['-xf', 'snapshot.tar', '-C', 'unpacked'], { cwd: dir, encoding: 'utf8' });

            expect(status).toBe(0);
            expect(stdout).toContain('VITE build --mode staging');
            expect(stdout).toContain(`crossbind app preview: demo, protocol 1\n  signed in to crossbind cloud as made-up-dev\n  uploaded as a snapshot, version 3, kept until 21 December 2026\n  scan this with a phone's camera, or open ${link}\n${qrLines(link, {}).map((line) => `  ${line}`).join('\n')}\n  Projects lists it in the crossbind app on every device signed in as made-up-dev\n`);
            expect(stdout).not.toContain('open: http');
            expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account', 'POST /v1/snapshots', `PUT /v1/snapshots/${SNAPSHOT}`]);
            expect(cloud.calls.map(({ authorization }) => authorization)).toEqual(Array(3).fill(`Bearer ${TOKEN}`));
            expect(cloud.calls[1].body).toEqual({ project: { id: projectIdOf('demo', dir), name: 'demo' }, protocol: 1 });
            expect([put.length, tar.status]).toEqual([String(put.body.length), 0]);
            expect(['index.html', 'assets/app.js'].map((name) => fs.readFileSync(upath.join(dir, 'unpacked', name), 'utf8'))).toEqual(['<!doctype html><title>demo</title>', 'console.log(1);']);
        } finally {
            cloud.close();
        }
    });

    test("gives an extension's page, which imports @crossbind/core-app-page, the preview's module, as the page's own import", async () => {
        pageProject('', `${BUILDING_VITE}console.log('REPLACED', JSON.stringify(Object.entries(page.replaced).map(([name, file]) => [name, file === page.replaced['@crossbind/extension-app/page']])));\n`);
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const { status, stdout } = await previewWith(cloud, '--cloud');

            expect(status).toBe(0);
            expect(stdout).toContain('REPLACED [["@crossbind/extension-app/page",true],["@crossbind/core-app-page",true]]');
        } finally {
            cloud.close();
        }
    });

    test("with --cloud stops with crossbind cloud's words where it refuses the upload, and prints no QR code", async () => {
        pageProject('', BUILDING_VITE);
        const cloud = await standInCloud({ refuseUpload: [413, { error: 'A snapshot holds 50 MB at most.' }] });
        signIn(cloud);
        try {
            const { status, stdout, stderr } = await previewWith(cloud, '--cloud');
            expect(status).toBe(1);
            expect(stderr).toContain('crossbind: A snapshot holds 50 MB at most.');
            expect(stdout).not.toContain('scan this');
        } finally {
            cloud.close();
        }
    });

    test('with --cloud --remove finds the project\'s snapshot as an upload finds it and removes it, with no Vite and no build, and says so', async () => {
        pageProject();
        fs.rmSync(upath.join(dir, 'vite.config.mjs'));
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const { status, stdout } = await previewWith(cloud, '--cloud', '--remove');

            expect(status).toBe(0);
            expect(stdout).toBe('crossbind app preview: demo\n  signed in to crossbind cloud as made-up-dev\n  removed its snapshot from crossbind cloud: no device signed in as made-up-dev lists it now\n');
            expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account', 'POST /v1/snapshots', `DELETE /v1/snapshots/${SNAPSHOT}`]);
            expect(cloud.calls.map(({ authorization }) => authorization)).toEqual(Array(3).fill(`Bearer ${TOKEN}`));
            expect(cloud.calls[1].body).toEqual({ project: { id: projectIdOf('demo', dir), name: 'demo' }, protocol: 1 });
            expect(fs.existsSync(upath.join(dir, '.crossbind', 'build', 'page', 'preview'))).toBe(false);
        } finally {
            cloud.close();
        }
    });

    test("with --cloud --remove stops with crossbind cloud's words where it refuses the removal, and with --remove alone asks for --cloud before anything", async () => {
        pageProject();
        const cloud = await standInCloud({ refuseRemoval: [404, { error: 'No snapshot of this account has this id.' }] });
        signIn(cloud);
        try {
            const refused = await previewWith(cloud, '--cloud', '--remove');
            const calls = cloud.calls.length;
            const alone = await previewWith(cloud, '--remove');

            expect([refused.status, alone.status]).toEqual([1, 1]);
            expect(refused.stderr).toContain('crossbind: No snapshot of this account has this id.');
            expect(refused.stdout).not.toContain('removed');
            expect(alone.stderr).toContain('crossbind: --remove removes this project\'s snapshot from crossbind cloud, with --cloud: crossbind app preview --cloud --remove.');
            expect(cloud.calls.length).toBe(calls);
        } finally {
            cloud.close();
        }
    });

    test('with --cloud reports the build exit code where Vite fails, and asks the cloud nothing past the account', async () => {
        pageProject('', "console.error('VITE failed'); process.exit(3);");
        const cloud = await standInCloud();
        signIn(cloud);
        try {
            const { status, stdout, stderr } = await previewWith(cloud, '--cloud');
            expect(status).toBe(1);
            expect(stderr).toContain('vite ended with 3');
            expect(stdout).not.toContain('uploaded');
            expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account']);
        } finally {
            cloud.close();
        }
    });

    test('stops before Vite, asking for crossbind login, where this machine is not signed in, or its sign-in no longer holds', async () => {
        pageProject();
        const cloud = await standInCloud();
        try {
            const unsigned = await previewWith(cloud);
            signIn(cloud, `cbt_${'b'.repeat(43)}`);
            const lapsed = await previewWith(cloud);
            for (const { status, stdout, stderr } of [unsigned, lapsed]) {
                expect(status).toBe(1);
                expect(stderr).toContain(NOT_SIGNED_IN);
                expect(stdout).not.toContain('VITE');
            }
            // The machine not signed in asked nothing.
            expect(cloud.calls.map(({ call }) => call)).toEqual(['GET /v1/account']);
        } finally {
            cloud.close();
        }
    });

    test("stops before Vite with crossbind cloud's words where it refuses the session, and prints no address", async () => {
        pageProject();
        const cloud = await standInCloud({ refuse: [429, { error: 'This account has 10 previews running, as many as it may: stop one first.' }] });
        signIn(cloud);
        try {
            const { status, stdout, stderr } = await previewWith(cloud);
            expect(status).toBe(1);
            expect(stderr).toContain('crossbind: This account has 10 previews running, as many as it may: stop one first.');
            expect(stdout).not.toContain('VITE');
            expect(stdout).not.toContain('open:');
        } finally {
            cloud.close();
        }
    });
});

describe("a preview's session on the account's list", () => {
    test('names a project alike at each run, from its name and its root, and another root or name otherwise, in 16 bytes', () => {
        const other = upath.join(dir, 'other');
        fs.mkdirSync(other);
        expect(projectIdOf('demo', dir)).toMatch(/^[A-Za-z0-9_-]{22}$/);
        expect(projectIdOf('demo', dir)).toBe(projectIdOf('demo', dir));
        expect(new Set([projectIdOf('demo', dir), projectIdOf('demo', other), projectIdOf('demo-2', dir)]).size).toBe(3);
    });

    test.skipIf(process.platform === 'win32')("names a project by its root's real path, whatever link leads to it", () => {
        const link = upath.join(os.tmpdir(), `crossbind-preview-link-${process.pid}`);
        fs.symlinkSync(dir, link);
        try {
            expect(projectIdOf('demo', link)).toBe(projectIdOf('demo', dir));
        } finally {
            fs.rmSync(link);
        }
    });

    test("draws a session's QR code black on bright white, and in the terminal's own colours under NO_COLOR", () => {
        const link = 'https://crossbind.dev/open/?s=IRVUB8Fpwuh0lT_7NkiJ8Q';
        const plain = halfBlocks(qrMatrix(link).modules);
        expect(qrLines(link, { NO_COLOR: '1' })).toEqual(plain);
        expect(qrLines(link, {})).toEqual(plain.map((line) => `\x1b[30;107m${line}\x1b[0m`));
        expect(qrLines(link, { NO_COLOR: '' })).toEqual(qrLines(link, {}));
    });
});

describe("what crossbind app preview reads of the project's code", () => {
    test('stops at a page API Node cannot import, saying so', async () => {
        // A page module that reads the browser's window as it loads, which Node has not.
        const file = upath.join(dir, 'app.mjs');
        fs.writeFileSync(file, 'export const app = window.crossbind;\n');
        await expect(projectPageApi(file)).rejects.toThrow(`crossbind: crossbind app preview reads the names of this project's @crossbind/extension-app/page from ${file}, which Node cannot import: window is not defined. Update @crossbind/extension-app to match crossbind.`);
    });

    test('names the native sources that include <crossbind/app.h> where the compile stopped at it', () => {
        const including = upath.join(dir, 'src', 'native', 'app.cpp');
        const other = upath.join(dir, 'src', 'native', 'other.cpp');
        fs.mkdirSync(upath.dirname(including), { recursive: true });
        fs.writeFileSync(including, '#include <crossbind/app.h>\n');
        fs.writeFileSync(other, '#include "other.h"\n');
        const failed = new Error('crossbind: command failed (make) with exit code 2', { cause: { stderr: Buffer.from("src/native/app.cpp:1:10: fatal error: 'crossbind/app.h' file not found") } });
        expect(appHeaderBlocker(failed, [including, other], dir).message).toBe("crossbind: src/native/app.cpp includes <crossbind/app.h>, the app's native API, which a preview's WebAssembly does not have: keep it under #ifdef CROSSBIND_APP, or run crossbind app dev.");
        expect(appHeaderBlocker(new Error('crossbind: command failed', { cause: { stderr: Buffer.from('other.cpp: error') } }), [including], dir)).toBeNull();
    });
});
