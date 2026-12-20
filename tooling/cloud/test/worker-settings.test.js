import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cloudHarness } from './support/cloud.mjs';

const DAY = 86400000;

async function studio(h) {
    const id = await h.team('Studio', h.owner);
    const developer = await h.member('2');
    await h.join(id, developer, 'developer');
    return { id, path: `/dashboard/api/workspaces/${id}`, developer };
}

test('Settings names who did what in the workspace, and what to, for one who manages it', async () => {
    const h = await cloudHarness();
    const { id, path, developer } = await studio(h);
    const { id: project } = await h.json(`${path}/projects`, { data: { name: 'Atlas' } }, 201);
    await h.json(`${path}/invitations`, { data: { role: 'viewer' } }, 201);
    await h.json(`${path}/members/${developer.user.id}`, { data: { role: 'viewer' } });
    const { events } = await h.page('settings', { workspace: id });
    assert.deepEqual(events.map(({ action, by, about }) => [action, by, about]), [
        ['member.role.viewer', 'dev1', 'dev2'],
        ['invite.created', 'dev1', 'viewer'],
        ['project.created', 'dev1', 'Atlas'],
    ]);
    assert.equal(typeof events[0].at, 'number');
    assert.equal((await h.page('settings', { workspace: id }, developer)).events, null);

    await h.json(`${path}/projects/${project}`, { method: 'DELETE' });
    const after = (await h.page('settings', { workspace: id })).events;
    assert.deepEqual(after.filter(({ action }) => action.startsWith('project.')).map(({ action, about }) => [action, about]),
        [['project.deleted', null], ['project.created', null]], 'a deleted project is named by nothing the page could open');
});

test('Settings lists the assistants a person connected to this workspace, and disconnects theirs alone', async () => {
    const h = await cloudHarness();
    const { id, path, developer } = await studio(h);
    const connect = (cid, { user }, workspace) => h.db.prepare(`INSERT INTO studio_connections(id,client,user_id,workspace,scope,access_hash,access_until,expires)
        VALUES(?,'crossbind-chatgpt',?,?,'apps:read apps:write',?,?,?)`).bind(cid, user.id, workspace, `${cid}-hash`, h.now() + DAY, h.now() + DAY).run();
    await connect('mine', h.owner, id);
    await connect('theirs', developer, id);
    await connect('elsewhere', h.owner, h.owner.id);
    const { connections } = await h.page('settings', { workspace: id });
    assert.deepEqual(connections, [{ id: 'mine', client: 'crossbind-chatgpt', scopes: ['apps:read', 'apps:write'] }]);

    await h.json(`${path}/connections/theirs`, { method: 'DELETE' }, 404);
    await h.json(`${path}/connections/mine`, { method: 'DELETE' });
    assert.deepEqual((await h.page('settings', { workspace: id })).connections, []);
    const left = await h.db.prepare('SELECT id FROM studio_connections ORDER BY id').all();
    assert.deepEqual(left.results.map((row) => row.id), ['elsewhere', 'theirs']);
});

test('only the owner can delete an organization', async () => {
    const h = await cloudHarness();
    const { id, path, developer } = await studio(h);
    assert.equal((await h.page('settings', { workspace: id })).deletable, true);
    assert.equal((await h.page('settings', { workspace: id }, developer)).deletable, false);
    assert.equal((await h.page('settings', { workspace: h.owner.id })).deletable, false);
    await h.json(path, { method: 'DELETE' });
});
