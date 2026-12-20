import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cloudHarness } from './support/cloud.mjs';

const projectRow = (h, { id, workspace, name, at }) => h.db.prepare('INSERT INTO projects(id,workspace,name,created_at) VALUES(?,?,?,?)').bind(id, workspace, name, at).run();

test('every page of the panel comes with who is signed in, their workspaces and what they may do', async () => {
    const h = await cloudHarness();
    const other = await h.member('2');
    const team = await h.team('Access', h.owner);
    await h.join(team, other, 'viewer');

    const mine = await h.page('projects');
    const theirs = await h.page('projects', { workspace: team }, other);
    const unknown = await h.page('projects', { workspace: 'made-up' }, other);

    assert.deepEqual(mine.self, { id: h.owner.user.id, name: 'dev1' });
    assert.deepEqual(mine.workspaces.map(({ name, kind, role }) => [name, kind, role]), [['Personal', 'personal', 'owner'], ['Access', 'team', 'owner']]);
    assert.deepEqual(mine.workspace, { id: h.owner.id, name: 'Personal', kind: 'personal', role: 'owner', plan: 'free', can: { write: true, manage: true, own: true } });
    assert.deepEqual([theirs.workspace.role, theirs.workspace.can], ['viewer', { write: false, manage: false, own: false }]);
    assert.equal(unknown.workspace.id, other.id, 'a workspace left since falls back to the own one');
    assert.equal(mine.operator, false);
});

test('only current member roles can view previews', async () => {
    const h = await cloudHarness();
    const viewer = await h.member('2');
    const billing = await h.member('3');
    const team = await h.team('Previews', h.owner);
    await h.join(team, viewer, 'viewer');
    await h.join(team, billing, 'billing');
    const { app } = await h.studio('create_app', { name: 'Team app' }, team);
    const path = `/dashboard/api/covers/${team}?v=${app}.1`;
    assert.equal((await h.json(path, { cookie: viewer.cookie })).covers.length, 1);
    assert.equal((await h.request(path, { cookie: billing.cookie })).status, 404);
    assert.equal((await h.request(path, { cookie: '' })).status, 401);
});

test('covers return only the requested versions in an accessible workspace, at most twelve at once', async () => {
    const h = await cloudHarness();
    const other = await h.member('2');
    const { app } = await h.studio('create_app', { name: 'One' });
    const second = await h.studio('create_app', { name: 'Two' });
    const url = `/dashboard/api/covers/${h.owner.id}?v=${app}.1&v=${second.app}.1&v=${app}.2`;
    const { covers } = await h.json(url);
    assert.deepEqual(covers.map((cover) => cover.id).sort(), [app, second.app].sort());
    assert.ok(covers.every(({ files, version }) => version === 1 && 'main.js' in files && !('store.json' in files)));
    assert.equal((await h.request(url, { cookie: other.cookie })).status, 404);
    assert.deepEqual(await h.json(url.replace(h.owner.id, other.id), { cookie: other.cookie }), { covers: [] });
    assert.equal((await h.request(url + '&v=bad')).status, 404);
    assert.equal((await h.request(url + '&v=a.1'.repeat(10))).status, 404);
});

test('the projects of a workspace say what each holds, the last one touched first', async () => {
    const h = await cloudHarness();
    const { app } = await h.studio('create_app', { name: 'Take five' });
    const at = h.now();
    await projectRow(h, { id: 'lib', workspace: h.owner.id, name: 'geo-tools', at: at - 5000 });
    await projectRow(h, { id: 'bare', workspace: h.owner.id, name: 'empty', at: at - 9000 });
    for (const [id, state, created] of [['b1', 'succeeded', at + 10], ['b2', 'failed', at + 20]]) {
        await h.db.prepare('INSERT INTO project_builds(id,project,request_id,digest,actor,state,created_at,duration,expires) VALUES(?,?,?,?,?,?,?,?,?)')
            .bind(id, 'lib', id, 'd', h.owner.user.id, state, created, 4000, at + 1e6).run();
    }
    await h.studio('start_preview', { app, version: 1 });

    const { projects } = await h.page('projects');

    assert.deepEqual(projects.map(({ id, kind }) => [id, kind]), [['lib', 'library'], [app, 'app'], ['bare', 'new']]);
    assert.deepEqual(projects[0].build, { id: 'b2', state: 'failed', at: at + 20, duration: 4000 });
    assert.deepEqual([projects[1].version, projects[1].edited, projects[1].editor, projects[1].shared > at], [1, at, 'you', true]);
    assert.equal(JSON.stringify(projects).includes('cbStore'), false, 'no source travels with the list');
});

test('a free organization opens for its owner and keeps projects private from billing and strangers', async () => {
    const h = await cloudHarness();
    const other = await h.member('2');
    const free = await h.team('Free', h.owner);
    const team = await h.team('Access', h.owner);
    await h.join(team, other, 'billing');
    await projectRow(h, { id: 'secret', workspace: team, name: 'secret', at: h.now() });

    const open = await h.page('projects', { workspace: free });
    const fallback = await h.page('projects', { workspace: team }, other);
    assert.equal(fallback.workspace.id, other.id);
    assert.deepEqual(fallback.projects, []);
    assert.ok(!fallback.workspaces.some((w) => w.id === team));

    assert.deepEqual([open.workspace.plan, open.projects], ['free', []]);
    assert.equal((await h.request('/dashboard/api/page/projects', { cookie: '' })).status, 401);
    assert.equal((await h.request('/dashboard/api/page/constructor')).status, 404);
    assert.equal((await h.request('/dashboard/api/page/projects', { method: 'POST', data: {} })).status, 404);
});

test('Operations is an operator\'s alone, across every workspace, and asks again for a sign-in after 15 minutes', async () => {
    const h = await cloudHarness();
    const other = await h.member('2');
    await h.json(`/dashboard/api/workspaces/${h.owner.id}/projects`, { data: { name: 'Atlas' } }, 201);

    await h.page('operations', {}, h.owner, 404);
    h.env.CLOUD_ADMINS = `not-an-account, ${h.owner.user.id}`;
    const { operations, operator } = await h.page('operations');
    await h.page('operations', {}, other, 404);

    assert.equal(operator, true);
    assert.deepEqual(Object.keys(operations), ['summary', 'studio', 'usage']);
    assert.equal(operations.summary.accounts, 2);
    assert.equal(operations.summary.projects, 1);
    h.advance(16 * 60000);
    assert.equal((await h.page('operations', {}, h.owner, 403)).confirm, true);
});
