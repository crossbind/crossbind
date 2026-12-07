import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test } from 'vitest';
import startServedPage from '../../../extensions/app/src/utils/servedPageServer.js';

// Whether this machine lets a test make a link, as Windows may not.
const canLink = (() => {
    const probe = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-link-'));
    try {
        fs.symlinkSync(upath.join(probe, 'to'), upath.join(probe, 'from'));
        return true;
    } catch {
        return false;
    } finally {
        fs.rmSync(probe, { recursive: true, force: true });
    }
})();

let work;
let server;
const freePort = () => new Promise((resolve) => {
    const probe = net.createServer().listen(0, 'localhost', () => {
        const { port } = probe.address();
        probe.close(() => resolve(port));
    });
});

// A page and a runtime as a build would have written them.
function pair(name, { html = '<!doctype html><html><head><title>t</title></head><body><p>hi</p></body></html>' } = {}) {
    const dir = upath.join(work, name);
    fs.mkdirSync(upath.join(dir, 'assets'), { recursive: true });
    fs.writeFileSync(upath.join(dir, 'index.html'), html);
    fs.writeFileSync(upath.join(dir, 'assets', 'main.js'), `console.log('${name}');`);
    const glue = upath.join(work, `${name}-glue.js`);
    fs.writeFileSync(glue, `// glue of ${name}`);
    return { dir, glue };
}

beforeEach(async () => {
    work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'served-page-')));
    fs.writeFileSync(upath.join(work, 'secret.txt'), 'secret');
    server = await startServedPage({ port: await freePort() });
});

afterEach(async () => {
    await server.close();
    fs.rmSync(work, { recursive: true, force: true });
});

const get = async (path) => {
    const response = await fetch(`http://localhost:${server.port}${path}`);
    return { status: response.status, type: response.headers.get('content-type'), text: await response.text() };
};

describe("crossbind's own dev server", () => {
    test('answers that the page has not built yet, before any pair', async () => {
        expect((await get('/')).status).toBe(503);
    });

    // Node listens on localhost's first address, ::1 on macOS and on a Linux whose hosts file maps localhost to it, where
    // a client that resolves localhost only to the IPv4 loopback, as Node's own fetch does there, finds no server.
    test('answers on the IPv4 loopback, which every client of localhost tries', async () => {
        expect((await fetch(`http://127.0.0.1:${server.port}/`)).status).toBe(503);
    });

    test("serves the pair it is told: the page's files, its HTML with crossbind's reload script, and the runtime", async () => {
        server.serve(pair('one'));

        const page = await get('/');
        expect(page.type).toMatch(/^text\/html/);
        expect(page.text).toBe('<!doctype html><html><head><title>t</title><script src="/_crossbind/reload.js?pair=1"></script></head><body><p>hi</p></body></html>');
        expect((await get('/assets/main.js')).text).toBe("console.log('one');");
        expect((await get('/crossbind.js')).text).toBe('// glue of one');
        expect((await get('/_crossbind/reload.js')).text).toContain("new EventSource(`/_crossbind/events${new URL(document.currentScript.src).search}`)");
    });

    test('serves the next pair once told, which it says it serves, and refuses what lies outside the page or is not there', async () => {
        await server.serve(pair('one'));
        await server.serve(pair('two'));

        expect((await get('/assets/main.js')).text).toBe("console.log('two');");
        expect((await get('/crossbind.js')).text).toBe('// glue of two');
        expect((await get('/%2e%2e/secret.txt')).status).toBe(404);
        expect((await get('/missing.js')).status).toBe(404);
    });

    test.runIf(canLink)('serves no file outside the page through a link inside it, and one inside it through a link', async () => {
        const one = pair('one');
        fs.symlinkSync(upath.join(work, 'secret.txt'), upath.join(one.dir, 'linked.txt'));
        fs.symlinkSync(upath.join(one.dir, 'assets', 'main.js'), upath.join(one.dir, 'alias.js'));

        await server.serve(one);

        expect((await get('/linked.txt')).status).toBe(404);
        expect((await get('/alias.js')).text).toBe("console.log('one');");
    });

    // Windows reads a file whose mode is 000, and so does root, as in a container.
    test.skipIf(process.platform === 'win32' || process.getuid() === 0)('answers a file it cannot read with 404, and goes on serving', async () => {
        const one = pair('one');
        fs.chmodSync(upath.join(one.dir, 'assets', 'main.js'), 0o000);
        await server.serve(one);

        expect((await get('/assets/main.js')).status).toBe(404);
        expect((await get('/crossbind.js')).text).toBe('// glue of one');
    });

    test('tells the pages it serves to reload', async () => {
        server.serve(pair('one'));
        const events = await fetch(`http://localhost:${server.port}/_crossbind/events?pair=1`);
        const reader = events.body.getReader();
        expect(new TextDecoder().decode((await reader.read()).value)).not.toContain('event: reload');

        server.reload();

        expect(new TextDecoder().decode((await reader.read()).value)).toContain('event: reload');
        await reader.cancel();
    });

    test('tells a page of an earlier pair to reload as it connects, as one that loaded just before the next pair missed it', async () => {
        server.serve(pair('one'));
        const [, loaded] = (await get('/')).text.match(/reload\.js\?pair=(\d+)/);
        server.serve(pair('two'));
        server.reload();

        const late = await fetch(`http://localhost:${server.port}/_crossbind/events?pair=${loaded}`);
        const reader = late.body.getReader();

        expect(new TextDecoder().decode((await reader.read()).value)).toContain('event: reload');
        await reader.cancel();
    });

    test("answers while the session's thread waits on a build that runs synchronously", () => {
        server.serve(pair('one'));
        const fetchScript = `fetch('http://localhost:${server.port}/crossbind.js').then((r) => r.text()).then((t) => process.stdout.write(t))`;

        expect(execFileSync(process.execPath, ['-e', fetchScript], { encoding: 'utf8', timeout: 20000 })).toBe('// glue of one');
    });
});
