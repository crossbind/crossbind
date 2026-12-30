import fs from 'node:fs';
import upath from 'upath';
import { expect, test } from 'vitest';
import { cloudClient } from '@crossbind/core-account';
import { archiveStream, webBuildFiles } from '../../account/snapshotArchive.js';
import { makeRoot, writeFiles } from './libraryTree.js';

const key = 'cbk_' + 'a'.repeat(43);
const url = 'https://api.crossbind.dev';
const env = { CROSSBIND_API_KEY: key, CROSSBIND_PROJECT: 'demo', CROSSBIND_WORKSPACE: 'personal' };

test('a private link names an existing authorized snapshot and checks site availability without forwarding credentials', async () => {
    const calls = [];
    let live = true;
    const client = await cloudClient({ env, fetcher: async (address, options) => {
        calls.push({ address, options });
        if (address.startsWith(url + '/')) return Response.json({ snapshots: [{ id: 'shared_1' }] });
        return live ? new Response(null, { status: 204, headers: { 'Crossbind-Share': '1' } }) : new Response('offline');
    } });
    const link = await client.previewLink(undefined, undefined, 'shared_1');
    expect(link).toBe('https://crossbind.dev/share/#workspace=personal&project=demo&snapshot=shared_1');
    expect(calls[0].address).toBe(url + '/v1/workspaces/personal/projects/demo/snapshots');
    expect(calls[0].options.headers.authorization).toBe('Bearer ' + key);
    expect(calls[1]).toMatchObject({ address: 'https://crossbind.dev/share/archive', options: { method: 'HEAD', redirect: 'error', credentials: 'omit' } });
    expect(calls[1].options.headers).toBeUndefined();
    await expect(client.previewLink('a', 'b', key)).rejects.toThrow('IDs only');
    await expect(client.previewLink('a', 'b', 'missing')).rejects.toThrow('no such shared snapshot');
    live = false;
    await expect(client.previewLink('a', 'b', 'shared_1')).rejects.toThrow('unavailable');
    const other = await cloudClient({ env: { ...env, CROSSBIND_CLOUD_URL: 'https://staging.example' }, fetcher: () => { throw new Error('unexpected request'); } });
    await expect(other.previewLink('a', 'b', 'shared_1')).rejects.toThrow('production');
});

test('downloading a shared preview respects the project, rejects invalid IDs and stops if access is denied', async () => {
    const calls = [];
    const client = await cloudClient({ env, fetcher: async (address, options) => {
        calls.push({ address, options });
        return Response.json({ error: 'Access denied' }, { status: 403 });
    } });
    await expect(client.download(undefined, undefined, '../account')).rejects.toThrow('snapshot ID');
    await expect(client.download(undefined, undefined, 'shared')).rejects.toThrow('403 (Access denied)');
    expect(calls).toHaveLength(1);
    expect(calls[0]).toMatchObject({
        address: url + '/v1/workspaces/personal/projects/demo/snapshots/shared',
        options: { redirect: 'error', headers: { authorization: 'Bearer ' + key } },
    });
});

test('a scoped API key sends a build to the selected project and can retry it with the same key', async () => {
    const calls = [];
    const client = await cloudClient({ env, fetcher: async (address, options) => {
        calls.push({ address, options });
        return Response.json({ id: 'build' });
    } });
    const source = { files: { 'main.js': '1' } };
    await client.compile(undefined, undefined, source, 'request1');
    expect(calls[0].address).toBe(url + '/v1/workspaces/personal/projects/demo/builds');
    expect(calls[0].options).toMatchObject({
        method: 'POST', redirect: 'error', body: JSON.stringify(source), headers: { authorization: 'Bearer ' + key, 'idempotency-key': 'request1' },
    });
    expect(() => client.logs('personal', 'demo', '../account')).toThrow('build ID');
    await expect(cloudClient({ env, system: { CLOUD_URL: 'https://other.example' } })).rejects.toThrow('explicitly');
});

test('an Actions identity is exchanged for a scoped token and is never passed to a project route', async () => {
    const ci = {
        GITHUB_ACTIONS: 'true', ACTIONS_ID_TOKEN_REQUEST_URL: 'https://job.actions.githubusercontent.com/identity?x=1',
        ACTIONS_ID_TOKEN_REQUEST_TOKEN: 'github-request', CROSSBIND_OIDC_GRANT: 'deployment',
    };
    const calls = [];
    const answers = [{ value: 'assertion' }, { access_token: 'cbo_' + 'b'.repeat(43) }, { workspaces: [] }];
    const client = await cloudClient({ env: ci, fetcher: async (address, options) => {
        calls.push({ address, options });
        return Response.json(answers.shift());
    } });
    await client.workspaces();
    expect(new URL(calls[0].address).searchParams.get('audience')).toBe(url + '/v1/oidc/deployment');
    expect(calls[1].address).toBe('https://auth.crossbind.dev/oauth/token');
    expect(Object.fromEntries(new URLSearchParams(calls[1].options.body))).toEqual({
        grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', grant_id: 'deployment', resource: url, assertion: 'assertion',
    });
    expect(calls[2].options.headers.authorization).toBe('Bearer cbo_' + 'b'.repeat(43));
    expect(calls.every((call) => call.options.redirect === 'error')).toBe(true);
    await expect(cloudClient({ env: { ...ci, ACTIONS_ID_TOKEN_REQUEST_URL: 'https://elsewhere.test' } })).rejects.toThrow('GitHub Actions');
});

const MB = 2 ** 20;
const snapshots = `${url}/v1/workspaces/personal/projects/demo/snapshots`;
const buildOf = (size) => {
    const root = makeRoot();
    writeFiles(root, { 'index.html': 'play' });
    fs.writeFileSync(upath.join(root, 'game.pck.0'), Buffer.alloc(size, 'game'));
    return root;
};

test('a build past one request goes up in the parts the cloud asks for, in order, as one archive', async () => {
    const root = buildOf(52 * MB);
    const whole = Buffer.from(await new Response(archiveStream(webBuildFiles(root))).arrayBuffer());
    const sent = [];
    const bodies = [];
    const client = await cloudClient({ env, fetcher: async (address, { method, body, headers }) => {
        const { origin, pathname, searchParams } = new URL(address);
        sent.push([method, origin + pathname, Object.fromEntries(searchParams)]);
        expect(headers.authorization).toBe(`Bearer ${key}`);
        if (method === 'PUT') {
            expect(headers['content-length']).toBe(String(body.length));
            bodies.push(Buffer.from(body));
            return Response.json({ etag: `etag ${searchParams.get('part')}` });
        }
        const asked = JSON.parse(body);
        sent.push(asked);
        return Response.json(asked.bytes ? { upload: 'one', uploadId: 'a+/=', partBytes: 20 * MB } : { id: 'shared' });
    } });

    expect(await client.upload(undefined, undefined, root)).toEqual({ id: 'shared' });

    const part = (number) => ['PUT', `${snapshots}/parts`, { upload: 'one', uploadId: 'a+/=', part: String(number) }];
    expect(sent).toEqual([
        ['POST', `${snapshots}/parts`, {}], { bytes: whole.length }, part(1), part(2), part(3),
        ['POST', `${snapshots}/parts`, {}], { upload: 'one', uploadId: 'a+/=', etags: ['etag 1', 'etag 2', 'etag 3'] },
    ]);
    expect(bodies.map(({ length }) => length)).toEqual([20 * MB, 20 * MB, whole.length - 40 * MB]);
    expect(Buffer.concat(bodies).equals(whole)).toBe(true);
    fs.rmSync(root, { recursive: true, force: true });
});

test('a build one request holds goes up in one, and a refused large one stops before its parts', async () => {
    const [small, large] = [buildOf(50 * MB - 4), buildOf(50 * MB)];
    const sent = [];
    const client = await cloudClient({ env, fetcher: async (address, { method }) => {
        sent.push([method, address]);
        return method === 'PUT' ? Response.json({ id: 'shared' }) : Response.json({ error: 'A snapshot holds 50 MB at most.' }, { status: 413 });
    } });

    await client.upload(undefined, undefined, small);
    await expect(client.upload(undefined, undefined, large)).rejects.toThrow('413 (A snapshot holds 50 MB at most.)');

    expect(sent).toEqual([['PUT', snapshots], ['POST', `${snapshots}/parts`]]);
    [small, large].forEach((root) => fs.rmSync(root, { recursive: true, force: true }));
});
