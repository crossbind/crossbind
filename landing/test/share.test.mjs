import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import vm from 'node:vm';
import { cloudClient } from '../../core/account/projects.js';
import { MAX_ARCHIVE, padding, readSnapshot, ustarHeader } from '../../core/account/snapshotFiles.js';
import { archive } from '../functions/share/archive.js';
import { openShared, ORIGIN, parseLink, sendBuild } from '../src/share/access.js';
import { shareFiles } from '../src/share/files.mjs';

const key = 'cbk_' + 'r'.repeat(43);
const ids = { workspace: 'team_1', project: 'notes', snapshot: 'v-1' };
const route = 'https://api.crossbind.dev/v1/workspaces/team_1/projects/notes/snapshots';
const endpoint = ORIGIN + '/share/archive';
const page = '<head><title>Test</title></head><body>Preview</body>';
const bytes = Buffer.concat([
    ustarHeader('index.html', page.length), Buffer.from(page), Buffer.alloc(padding(page.length)),
    ustarHeader('app.js', 1), Buffer.from('1'), Buffer.alloc(511 + 1024),
]);
const source = file => readFileSync(new URL('../src/share/' + file, import.meta.url), 'utf8');
const requestFor = (path, options) => new Request(new URL(path, ORIGIN), { ...options, headers: { Origin: ORIGIN, ...options.headers } });

test('an existing workspace preview opens with a different, authorized reader key and only the build reaches Studio', async () => {
    const creator = 'cbk_' + 'w'.repeat(43);
    const client = await cloudClient({ env: { CROSSBIND_API_KEY: creator }, fetcher: async (path, options) => {
        if (path === route) {
            assert.equal(options.headers.authorization, 'Bearer ' + creator);
            return Response.json({ snapshots: [{ id: ids.snapshot }] });
        }
        assert.equal(path, endpoint);
        assert.equal(options.headers, undefined);
        return archive(new Request(path, options));
    } });
    const link = new URL(await client.previewLink(ids.workspace, ids.project, ids.snapshot));
    assert.equal(link.origin + link.pathname, ORIGIN + '/share/');
    assert.equal(link.search, '');
    assert.deepEqual(parseLink(link.hash), ids);
    let reads = 0;
    const response = await openShared(parseLink(link.hash), key, async (path, options) => {
        assert.equal(path, '/share/archive');
        assert.equal(options.mode, 'same-origin');
        assert.equal(options.credentials, 'omit');
        assert.equal(options.redirect, 'error');
        return archive(requestFor(path, options), async (target, init) => {
            assert.equal(target, route + '/v-1');
            assert.deepEqual(init.headers, { Authorization: 'Bearer ' + key });
            assert.equal(init.redirect, 'error');
            reads++;
            return new Response(bytes, { headers: { 'Set-Cookie': 'bad', 'Content-Type': 'text/html', 'Access-Control-Allow-Origin': '*' } });
        });
    });
    assert.equal(reads, 1);
    assert.equal(response.headers.get('Content-Type'), 'application/octet-stream');
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.ok(!response.headers.has('Set-Cookie') && !response.headers.has('Access-Control-Allow-Origin'));
    const files = await readSnapshot(response);
    assert.equal(new TextDecoder().decode(files.get('index.html')), page);
    const messages = [];
    const frame = { postMessage: (...args) => messages.push(args) };
    const event = { source: frame, origin: ORIGIN, data: { type: 'crossbind:share-ready', key } };
    sendBuild({ ...event, origin: 'null' }, frame, files);
    sendBuild({ ...event, source: {} }, frame, files);
    sendBuild(event, frame, files);
    assert.deepEqual(messages, [[{ type: 'crossbind:share-files', files }, ORIGIN]]);
    assert.equal(Buffer.from(files.get('index.html').buffer).includes(key), false);
});

test('the receiver rejects forged links, account credentials, foreign origins, redirects, oversized archives and API errors', async () => {
    const link = project => `#workspace=${ids.workspace}&project=${project}&snapshot=${ids.snapshot}`;
    const hash = link(ids.project);
    assert.deepEqual(parseLink(hash), ids);
    for (const bad of ['', hash + '&token=secret', hash + '&workspace=extra', link('%2E%2E'), link(key)])
        assert.equal(parseLink(bad), null);
    const never = () => { throw new Error('No request should be sent'); };
    await assert.rejects(openShared(ids, 'cbt_' + 'a'.repeat(43), never), /project key/);
    await assert.rejects(openShared({ ...ids, project: 'x/../y' }, key, never), /Invalid/);
    const options = { method: 'POST', headers: { Origin: ORIGIN, Authorization: 'Bearer ' + key,
        'Crossbind-Workspace': ids.workspace, 'Crossbind-Project': ids.project, 'Crossbind-Snapshot': ids.snapshot } };
    for (const headers of [{ Origin: 'null' }, { Origin: 'https://attacker.example' }, { Authorization: 'Bearer invalid' }, { 'Crossbind-Snapshot': '..' }]) {
        const request = new Request(endpoint, { ...options, headers: { ...options.headers, ...headers } });
        assert.ok((await archive(request, never)).status >= 400);
    }
    for (const reply of [new Response('Denied', { status: 403 }), Response.redirect('https://elsewhere.example'),
        new Response('Too large', { headers: { 'Content-Length': MAX_ARCHIVE + 1 } })]) {
        const response = await archive(new Request(endpoint, options), async () => reply);
        assert.ok([403, 502].includes(response.status));
        assert.equal(await response.text(), '');
        await assert.rejects(openShared(ids, key, async () => response), /permission|unavailable/);
    }
});

test('the device gives its local assets once to an opaque network-denied guest, with no privileged DOM or host access', async () => {
    const files = await readSnapshot(new Response(bytes));
    const parent = { postMessage() {} };
    const messages = [];
    let receiver, loaded, frame;
    const runner = source('guest.js');
    vm.runInNewContext(source('Device.js').replace(/^import runner.*$/m, ''), {
        parent, runner, Map, window: {}, location: { origin: ORIGIN },
        addEventListener: (type, fn) => { receiver = fn; }, removeEventListener() {},
        document: {
            createElement: tag => ({
                tag, setAttribute(name, value) { this[name] = value; },
                addEventListener(type, fn) { loaded = fn; }, contentWindow: { postMessage: (...args) => messages.push(args) },
            }),
            body: { replaceChildren: item => { frame = item; } },
        },
    });
    const event = { source: parent, origin: ORIGIN, data: { type: 'crossbind:share-files', files } };
    receiver({ ...event, origin: 'null' });
    receiver({ ...event, source: {} });
    assert.equal(frame, undefined);
    receiver(event);
    assert.equal(frame.sandbox, 'allow-scripts');
    assert.equal(frame.tag, 'iframe');
    assert.match(frame.src, /^data:text\/html/);
    const bootstrap = decodeURIComponent(frame.src);
    assert.match(bootstrap, /default-src 'none'.*form-action 'none'.*connect-src 'none'/);
    assert.ok(!bootstrap.includes(page));
    assert.match(source('Device.html'), /frame-src data:/);
    loaded();
    assert.equal(messages.length, 1);
    assert.equal(messages[0][0], files);
    const assets = vm.runInNewContext(runner + '\nassets', { URL, Blob, Response, TextDecoder, addEventListener() {} });
    const local = assets(files);
    assert.equal(await (await local.fetchLocal('/app.js?v=1')).text(), '1');
    await assert.rejects(local.fetchLocal('https://elsewhere.example/app.js'), /offline/);
    await assert.rejects(local.fetchLocal('/share/archive'), /offline/);
    assert.match(local.address('./app.js'), /^blob:/);
    URL.revokeObjectURL(local.address('/app.js'));
    const published = shareFiles();
    assert.ok(published.has('/share/index.html') && published.has('/share/snapshotFiles.js'));
    assert.doesNotMatch(published.get('/share/share.js'), /localStorage|sessionStorage|\.innerHTML/);
});
