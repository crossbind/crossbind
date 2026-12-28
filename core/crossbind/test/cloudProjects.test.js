import { expect, test } from 'vitest';
import { cloudClient } from '@crossbind/core-account';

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
