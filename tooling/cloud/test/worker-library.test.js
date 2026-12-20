import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleRequest } from '../worker/api.js';
import { cloudHarness } from './support/cloud.mjs';

const API = 'https://api.example.test';
const source = { files: { 'main.js': 'export default 1;', 'native/test.h': 'int add(int, int);' } };
const failing = { fetch: async () => Response.json({ ok: false, log: 'native/test.cpp:3:5: error: unknown type name' }) };

async function library(h) {
    const workspace = `/dashboard/api/workspaces/${h.owner.id}`;
    const { id } = await h.json(`${workspace}/projects`, { data: { name: 'geometry' } }, 201);
    const path = `${workspace}/projects/${id}`;
    // As CI does: with a project key, to the API's host.
    const build = async (token, key) => {
        const response = await handleRequest(new Request(`${API}/v1/workspaces/${h.owner.id}/projects/${id}/builds`, {
            method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json', 'idempotency-key': key }, body: JSON.stringify(source),
        }), h.env, h.deps);
        assert.equal(response.status, 201, await response.clone().text());
        return response.json();
    };
    return { id, path, build };
}

test("a library's page holds its builds, who or which key made each, its previews, and its keys for an admin", async () => {
    const h = await cloudHarness();
    const { id, path, build } = await library(h);
    const { token, id: key } = await h.json(`${path}/grants`, { data: { kind: 'key', label: 'release-ci', scopes: ['builds:write', 'builds:read'] } }, 201);
    h.deps.compiler = failing;
    const failed = await build(token, 'build-0001');
    assert.equal(failed.state, 'failed');
    h.advance(1000);
    h.deps.compiler = { fetch: async () => Response.json({ ok: true, wasm: 'AGFzbQ==', log: 'ok' }) };
    await h.json(`${path}/builds`, { data: source, headers: { 'idempotency-key': 'build-0002' } }, 201);

    const page = await h.page('project', { project: id });
    assert.equal(page.project.kind, 'library');
    assert.deepEqual(page.library.builds.map(({ state, by }) => [state, by]), [['succeeded', { person: 'you' }], ['failed', { key: 'key', label: 'release-ci' }]]);
    assert.deepEqual(page.library.keys.map(({ id: one, label, kind, scopes }) => [one, label, kind, scopes]), [[key, 'release-ci', 'key', ['builds:write', 'builds:read']]]);
    assert.ok(!JSON.stringify(page).includes(token), 'a key is shown once, when it is made');
    assert.deepEqual(page.library.previews, { shared: [], mine: [] });

    const developer = await h.member('2');
    await h.join(h.owner.id, developer, 'developer');
    const theirs = await h.page('project', { project: id }, developer);
    assert.equal(theirs.library.keys, null, 'project keys are an admin\'s');
    assert.deepEqual(theirs.library.builds[0].by, { person: 'dev1' });

    await h.json(`${path}/grants/${key}`, { method: 'DELETE' });
    assert.deepEqual((await h.page('project', { project: id })).library.builds[1].by, { key: 'removed' });
});

test('members share the free organization compile allowance across projects', async () => {
    const h = await cloudHarness({ FREE_DAILY: 10 });
    const id = await h.team('Studio', h.owner);
    const developer = await h.member('2');
    await h.join(id, developer, 'developer');
    const base = '/dashboard/api/workspaces/' + id;
    const projects = [];
    for (const name of ['One', 'Two']) {
        const item = await h.json(base + '/projects', { data: { name } }, 201);
        projects.push(item.id);
    }
    const compile = (i, status) => h.json(base + '/projects/' + projects[i % 2] + '/builds', {
        cookie: (i % 2 ? developer : h.owner).cookie, data: source, headers: { 'idempotency-key': 'free-build-' + i },
    }, status);
    for (let i = 0; i < 10; i++) await compile(i, 201);
    await compile(10, 429);
    await compile(11, 429);
    assert.equal((await h.json(base + '/usage')).playground.remaining, 0);
    const personal = await h.page('usage');
    assert.equal(personal.usage.playground.remaining, personal.usage.playground.limit);
    await h.db.prepare("INSERT INTO subscriptions(workspace,subscription_id,customer,plan,status,starts,ends,updated,checked) VALUES(?,'sub_studio','ctm','team','active',?,?,?,0)")
        .bind(id, h.now(), h.now() + 86400000, h.now()).run();
    const free = await h.json(base + '/usage');
    assert.equal(free.plan, 'free');
    assert.equal(free.playground.remaining, 0);
    await compile(13, 429);
});

test('a GitHub Actions key trusts the repository its address names, by the ID GitHub gives for it', async () => {
    const h = await cloudHarness({ GITHUB_CLIENT_ID: 'client', GITHUB_CLIENT_SECRET: 'secret' });
    const { path } = await library(h);
    const asked = [];
    h.deps.fetcher = async (url, { headers }) => {
        asked.push([url, headers.authorization]);
        if (url.endsWith('/Org/Tools')) return Response.json({ id: 42, full_name: 'org/tools' });
        return url.endsWith('/org/down') ? Promise.reject(new TypeError('fetch failed')) : new Response('{}', { status: 404 });
    };
    const key = (workflow, extra) => h.json(`${path}/grants`, { data: { kind: 'github', label: 'build', workflow, scopes: ['builds:read'], ...extra } }, 201);
    const made = await key('Org/Tools/.github/workflows/build.yml@refs/heads/main');
    assert.equal(made.workflow, 'org/tools/.github/workflows/build.yml@refs/heads/main', 'the name as GitHub writes it, which the token carries');
    assert.deepEqual(asked, [['https://api.github.com/repos/Org/Tools', `Basic ${btoa('client:secret')}`]]);
    assert.equal(await h.db.prepare('SELECT repository_id FROM api_grants WHERE id=?').bind(made.id).first('repository_id'), '42');

    const hidden = await h.json(`${path}/grants`, { data: { kind: 'github', label: 'build', workflow: 'org/private/.github/workflows/ci.yml@refs/heads/main', scopes: ['builds:read'] } }, 400);
    assert.match(hidden.error, /gh api repos\/org\/private --jq \.id/);
    await h.json(`${path}/grants`, { data: { kind: 'github', label: 'build', workflow: 'org/down/.github/workflows/ci.yml@refs/heads/main', scopes: ['builds:read'] } }, 503);

    await h.json(`${path}/grants`, { data: { kind: 'github', label: 'build', workflow: '../../.github/workflows/ci.yml@refs/heads/main', scopes: ['builds:read'] } }, 400);
    asked.length = 0;
    await key('org/private/.github/workflows/ci.yml@refs/heads/main', { repositoryId: '7' });
    assert.deepEqual(asked, [], 'an ID typed is trusted as it is');
});
