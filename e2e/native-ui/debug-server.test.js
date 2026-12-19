import assert from 'node:assert/strict';
import { once } from 'node:events';
import { mkdir, mkdtemp, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { createDebugServer } from './debug-server.mjs';

test('debug reload counts page requests and serves only the packaged snapshot', async t => {
    const dir = await mkdtemp(resolve(tmpdir(), 'native-ui-debug-'));
    t.after(() => rm(dir, { recursive: true, force: true }));
    const root = resolve(dir, 'page');
    await mkdir(resolve(root, 'assets'), { recursive: true });
    await writeFile(resolve(root, 'index.html'), 'page');
    await writeFile(resolve(root, 'assets/app.js'), 'app');
    await writeFile(resolve(root, '.hidden'), 'hidden');
    await mkdir(resolve(dir, 'other'));
    await writeFile(resolve(dir, 'other/extra.js'), 'extra');
    await symlink(resolve(dir, 'other'), resolve(root, 'link'), 'junction');

    let pages = 0;
    const server = await createDebugServer(root, () => { pages++; });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    t.after(() => server.close());
    const url = 'http://127.0.0.1:' + server.address().port;
    await writeFile(resolve(root, 'assets/app.js'), 'changed');
    await writeFile(resolve(root, 'late.js'), 'late');
    for (const route of ['/', '/index.html?reload=1']) {
        const response = await fetch(url + route);
        assert.equal(response.headers.get('cache-control'), 'no-store');
        assert.equal(await response.text(), 'page');
    }
    const script = await fetch(url + '/assets/app.js?v=1');
    assert.equal(script.headers.get('content-type'), 'text/javascript');
    assert.equal(await script.text(), 'app');
    for (const route of ['/.hidden', '/link/extra.js', '/late.js', '/missing']) {
        assert.equal((await fetch(url + route)).status, 404);
    }
    assert.equal(pages, 2);
});
