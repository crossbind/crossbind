import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cloudHarness } from './support/cloud.mjs';

const FILES = { 'index.html': '<p>two</p>', 'style.css': 'p{color:red}', 'main.js': 'let a=1;' };
const rename = (h, id, name, options = {}, status = 200) => h.json(`/dashboard/api/workspaces/${h.owner.id}/projects/${id}`, { data: { name }, ...options }, status);

test('a project opens by its address alone, with its source, its versions and who wrote each', async () => {
    const h = await cloudHarness();
    const other = await h.member('2');
    const team = await h.team('Access', h.owner);
    await h.join(team, other, 'viewer');
    const { app } = await h.studio('create_app', { name: 'Take five' }, team);
    h.advance(60_000);
    await h.studio('apply_changes', { app, base: 1, files: FILES }, team);

    const mine = await h.page('project', { project: app });
    const theirs = await h.page('project', { project: app, workspace: other.id }, other);

    assert.deepEqual([mine.workspace.id, mine.project.id, mine.project.kind, mine.project.version], [team, app, 'app', 2]);
    assert.deepEqual(mine.files, FILES);
    assert.deepEqual(mine.versions.map(({ version, editor, via, note }) => [version, editor, via, note]), [[2, 'you', null, null], [1, 'you', null, null]]);
    assert.equal(mine.versions[0].created - mine.versions[1].created, 60_000);
    assert.deepEqual([mine.listing.mark, mine.listing.color], ['T', '#006952']);
    assert.deepEqual([mine.revisions.used, mine.revisions.limit > 2], [2, true]);
    assert.deepEqual([theirs.workspace.id, theirs.workspace.can.write, theirs.versions[0].editor], [team, false, 'dev1'], 'the project says the workspace');
});

test('a project is there for the members who may read it alone', async () => {
    const h = await cloudHarness();
    const stranger = await h.member('2');
    const payer = await h.member('3');
    const team = await h.team('Access', h.owner);
    await h.join(team, payer, 'billing');
    const { app } = await h.studio('create_app', { name: 'Take five' }, team);

    for (const path of [`page/project?project=${app}`, `source/${app}/1`, `head/${app}`]) {
        assert.equal((await h.request(`/dashboard/api/${path}`, { cookie: stranger.cookie })).status, 404, path);
        assert.equal((await h.request(`/dashboard/api/${path}`, { cookie: '' })).status, 401, path);
    }
    await h.page('project', { project: app }, payer, 404);
    const free = await h.page('project', { project: app });
    assert.equal(free.workspace.plan, 'free');
    assert.ok(free.files);
    assert.equal((await h.request(`/dashboard/api/source/${app}/1`)).status, 200);
    assert.equal((await h.request(`/dashboard/api/source/${app}/1`, { cookie: payer.cookie })).status, 404);
});

test('a saved version never changes, so its source is kept by the browser of its reader', async () => {
    const h = await cloudHarness();
    const { app } = await h.studio('create_app', { name: 'Take five' });

    const response = await h.request(`/dashboard/api/source/${app}/1`);

    assert.deepEqual([response.headers.get('cache-control'), response.headers.get('vary')], ['private, max-age=86400, immutable', 'cookie']);
    assert.deepEqual(Object.keys((await response.json()).files), ['index.html', 'style.css', 'main.js']);
    for (const version of ['2', '0', 'x']) assert.equal((await h.request(`/dashboard/api/source/${app}/${version}`)).status, 404, version);
});

test('an open page asks for the last version with one small answer', async () => {
    const h = await cloudHarness();
    const { app } = await h.studio('create_app', { name: 'Take five' });
    await h.studio('apply_changes', { app, base: 1, files: FILES });

    assert.deepEqual(await h.json(`/dashboard/api/head/${app}`), { version: 2 });
});

test('a version says the assistant that wrote it and what it changed', async () => {
    const h = await cloudHarness();
    const { app } = await h.studio('create_app', { name: 'Take five' });

    const saved = await h.assistant('apply_changes', { app, base: 1, files: FILES, note: 'Bigger button' });
    const refused = await h.assistant('apply_changes', { app, base: 2, files: FILES, note: 'x'.repeat(121) });
    const hidden = await h.assistant('apply_changes', { app, base: 2, files: FILES, note: 'one\u0000two' });
    await h.studio('restore_version', { app, base: 2, version: 1 });
    const { versions } = await h.page('project', { project: app });

    assert.notEqual(saved.isError, true, JSON.stringify(saved));
    assert.deepEqual([refused.isError, hidden.isError], [true, true]);
    assert.deepEqual(versions.map(({ version, via, note }) => [version, via, note]), [[3, null, 'Restored r1'], [2, 'chatgpt', 'Bigger button'], [1, null, null]]);
});

test('a new app starts from the example that was picked', async () => {
    const h = await cloudHarness();

    const { app } = await h.studio('create_app', { name: 'Tips', starter: 'tip-split' });
    await h.studio('create_app', { name: 'Other', starter: 'made-up' }, h.owner.id, {}, 400);

    const { files } = await h.page('project', { project: app });
    assert.match(files['index.html'], /Bill/);
    const { names, mcp } = await h.page('new');
    assert.deepEqual([names, mcp], [['Tips'], 'https://cloud.example.test/mcp']);
});

test('a project takes another name from whoever may change it, and no name twice', async () => {
    const h = await cloudHarness();
    const { app } = await h.studio('create_app', { name: 'Take five' });
    await h.studio('create_app', { name: 'Other' });

    await rename(h, app, 'Five breaths');
    await rename(h, app, 'Other', {}, 409);
    await rename(h, app, '<b>', {}, 400);
    await rename(h, 'made-up', 'Free', {}, 404);

    assert.equal((await h.page('project', { project: app })).project.name, 'Five breaths');
    const team = await h.team('Access', h.owner);
    const viewer = await h.member('2');
    await h.join(team, viewer, 'viewer');
    const { app: theirs } = await h.studio('create_app', { name: 'Shared' }, team);
    await h.json(`/dashboard/api/workspaces/${team}/projects/${theirs}`, { data: { name: 'Mine' }, cookie: viewer.cookie }, 403);
});

test('an app runs in a frame of the snapshot host, which takes it from the panel alone', async () => {
    const h = await cloudHarness();

    const { frame } = await h.page('projects');
    const answer = await h.ask('https://snapshots.example.test/app-frame');
    const text = await answer.text();
    const policy = answer.headers.get('content-security-policy');

    assert.equal(frame, 'https://snapshots.example.test/app-frame');
    assert.deepEqual([answer.status, answer.headers.get('origin-agent-cluster')], [200, '?1']);
    ["default-src 'none'", 'sandbox allow-scripts', 'frame-ancestors https://localhost'].forEach((part) => assert.ok(policy.includes(part), policy));
    assert.ok(!policy.includes('allow-same-origin') && !policy.includes('connect-src'));
    assert.ok(text.includes('sandbox="allow-scripts"') && text.includes("e.origin!=='https://localhost'"));
    assert.equal((await h.ask('https://cloud.example.test/app-frame')).status, 404);

    const staging = await h.ask('https://snapshots-staging.crossbind.dev/app-frame', { SNAPSHOTS_HOST: 'snapshots-staging.crossbind.dev' });
    assert.ok(staging.headers.get('content-security-policy').includes('frame-ancestors https://cloud-staging.crossbind.dev'));
});

test('without the snapshot host the panel shows no live view, and frames nothing', async () => {
    const h = await cloudHarness({ SNAPSHOTS_ENABLED: 'false' });
    assert.equal((await h.page('projects')).frame, null);
});

test('the reads an open page goes on making leave a network\'s saves their own limit', async () => {
    const spent = new Set();
    const limiter = (name) => ({ limit: async () => ({ success: !spent.has(name) }) });
    const h = await cloudHarness({}, { limits: { api: limiter('api'), panel: limiter('panel') } });
    const { app } = await h.studio('create_app', { name: 'Take five' });
    const statuses = async () => Promise.all([`source/${app}/1`, `head/${app}`, `page/project?project=${app}`].map(async (path) => (await h.request(`/dashboard/api/${path}`)).status));

    spent.add('api');
    assert.deepEqual(await statuses(), [200, 200, 429]);
    spent.delete('api');
    spent.add('panel');
    assert.deepEqual(await statuses(), [429, 429, 200]);
});
