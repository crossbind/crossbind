import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pruneInvitations } from '../worker/members.js';
import { cloudHarness } from './support/cloud.mjs';

const LINK = /https:\/\/cloud\.example\.test\/join#([\w-]+)/;
const DAY = 86400000;

async function team(h) {
    const id = await h.team('Studio', h.owner);
    const [developer, outsider] = [await h.member('2'), await h.member('3')];
    await h.join(id, developer, 'developer');
    return { id, path: `/dashboard/api/workspaces/${id}`, developer, outsider };
}

test('Members lists the team and its roles, and its open invitations for one who can invite', async () => {
    const h = await cloudHarness();
    const { id, path, developer } = await team(h);
    await h.json(`${path}/invitations`, { data: { role: 'viewer' } }, 201);
    const page = await h.page('members', { workspace: id });
    assert.deepEqual(page.members.map(({ login, role }) => [login, role]).toSorted(), [['dev1', 'owner'], ['dev2', 'developer']]);
    assert.deepEqual(page.invitations.map(({ role, sentTo }) => [role, sentTo]), [['viewer', null]]);
    const theirs = await h.page('members', { workspace: id }, developer);
    assert.equal(theirs.members.length, 2);
    assert.equal(theirs.invitations, null);
});

test('pending links are bounded per organization', async () => {
    const h = await cloudHarness();
    const first = await h.team('First', h.owner);
    const other = await h.team('Other', h.owner);
    const invite = (id, status = 201) => h.json('/dashboard/api/workspaces/' + id + '/invitations', { data: { role: 'viewer' } }, status);
    const accept = (cookie, token, status = 200) => h.json('/dashboard/api/invitations/accept', { cookie, data: { token } }, status);
    const person = await h.member('2');
    const { token } = await invite(first);
    for (let i = 1; i < 100; i++) await invite(first);
    await invite(first, 409);
    const pending = await invite(other);
    await accept(person.cookie, token);
    const next = await invite(first);
    await accept((await h.member('3')).cookie, next.token);
    await accept(person.cookie, pending.token);
    const free = await h.page('usage', { workspace: first });
    assert.equal(free.workspace.plan, 'free');
    assert.equal(free.usage.builds.limitSeconds, (await h.page('usage')).usage.builds.limitSeconds);
    assert.equal((await h.page('members', { workspace: first })).members.length, 3);
    assert.equal((await h.page('usage', { workspace: other }, person)).usage.plan, 'free');
});

test('an invitation by email sends its link to that address alone, and the link shows the team before it joins once', async () => {
    const h = await cloudHarness();
    const { id, path, outsider } = await team(h);
    await h.json(`${path}/invitations`, { data: { role: 'developer', email: 'not-an-address' } }, 400);
    const { sentTo } = await h.json(`${path}/invitations`, { data: { role: 'developer', email: ' Ada@Example.test ' } }, 201);
    assert.equal(sentTo, 'ada@example.test');
    const [mail] = h.email;
    assert.equal(mail.to, 'ada@example.test');
    assert.match(mail.subject, /Studio/);
    const [, token] = mail.text.match(LINK);
    assert.deepEqual((await h.page('members', { workspace: id })).invitations.map(({ sentTo: to }) => to), ['ada@example.test']);

    const seen = await h.json('/dashboard/api/invitations/look', { data: { token }, cookie: outsider.cookie });
    assert.deepEqual({ ...seen, expires: typeof seen.expires }, {
        workspace: 'Studio', role: 'developer', by: 'dev1', expires: 'number', sentTo: 'ada@example.test',
    });
    await h.json('/dashboard/api/invitations/accept', { data: { token }, cookie: outsider.cookie });
    await h.json('/dashboard/api/invitations/look', { data: { token }, cookie: outsider.cookie }, 404);
    const joined = (await h.page('members', { workspace: id })).members.find(({ login }) => login === 'dev3');
    assert.deepEqual([joined.role, joined.invitedAs], ['developer', 'ada@example.test']);
    const { events } = await h.page('settings', { workspace: id });
    assert.deepEqual(events.slice(0, 2).map(({ action, about }) => [action, about]), [['member.joined', 'dev3'], ['invite.sent', 'developer']]);
});

test('a member without a GitHub name is listed by the name its account goes by, and so is the one who invited', async () => {
    const h = await cloudHarness();
    const { id, path } = await team(h);
    await h.db.prepare("UPDATE users SET login='' WHERE login IN ('dev1','dev2')").run();
    const { members } = await h.page('members', { workspace: id });
    assert.ok(members.every(({ login }) => /^crossbind account …\d{4}$/.test(login)), JSON.stringify(members));
    const { token } = await h.json(`${path}/invitations`, { data: { role: 'viewer' } }, 201);
    const seen = await h.json('/dashboard/api/invitations/look', { data: { token } });
    assert.match(seen.by, /^crossbind account …\d{4}$/);
    await h.db.prepare("UPDATE users SET name='Ada Lovelace' WHERE login='' AND id=?").bind(h.owner.user.id).run();
    assert.ok((await h.page('members', { workspace: id })).members.some(({ login }) => login === 'Ada Lovelace'));
    assert.equal((await h.json('/dashboard/api/invitations/look', { data: { token } })).by, 'Ada Lovelace');
    const { events } = await h.page('settings', { workspace: id });
    assert.equal(events.find(({ action }) => action === 'invite.created').by, 'Ada Lovelace');
});

test('the address a member joined by stays past the daily cleanup, and goes with the member; a team whose owner is blocked is listed to no one', async () => {
    const h = await cloudHarness();
    const { id, path, outsider, developer } = await team(h);
    await h.json(`${path}/invitations`, { data: { role: 'developer', email: 'ada@example.test' } }, 201);
    const [, token] = h.email[0].text.match(LINK);
    await h.json('/dashboard/api/invitations/accept', { data: { token }, cookie: outsider.cookie });
    await h.json(`${path}/invitations`, { data: { role: 'viewer' } }, 201);
    const count = () => h.db.prepare('SELECT count(*) AS n FROM invitations').first('n');

    await pruneInvitations(h.db, Number.MAX_SAFE_INTEGER).run();
    const kept = (await h.page('members', { workspace: id })).members.find(({ login }) => login === 'dev3');
    const left = await count();
    await h.json(`${path}/members/${outsider.user.id}`, { method: 'DELETE' });
    await pruneInvitations(h.db, Number.MAX_SAFE_INTEGER).run();
    await h.db.prepare('UPDATE users SET blocked=1 WHERE id=?').bind(h.owner.user.id).run();
    const { workspaces } = await h.json('/dashboard/api/workspaces', { cookie: developer.cookie });

    assert.deepEqual([kept.invitedAs, left, await count()], ['ada@example.test', 1, 0]);
    assert.ok(!workspaces.some((one) => one.id === id), JSON.stringify(workspaces));
});

test('a member\'s assistants stay through a role that rises or stays and go when it falls; one who leaves takes the versions they shared', async () => {
    const h = await cloudHarness();
    const { id, path, developer } = await team(h);
    const role = (name) => h.json(`${path}/members/${developer.user.id}`, { data: { role: name } });
    const connections = async () => (await h.db.prepare('SELECT id FROM studio_connections').all()).results.map((row) => row.id);
    await h.db.prepare(`INSERT INTO studio_connections(id,client,user_id,workspace,scope,access_hash,access_until,expires)
        VALUES('c1','crossbind-chatgpt',?,?,'apps:read',?,?,?)`).bind(developer.user.id, id, 'c1-hash', h.now() + DAY, h.now() + DAY).run();
    const { id: project } = await h.json(`${path}/projects`, { data: { name: 'Atlas' } }, 201);
    const at = new Date(h.now()).toISOString();
    await h.db.prepare(`INSERT INTO sessions (id, user_id, source, project_id, project_name, addresses, protocol, key, created_at, expires_at, version)
        VALUES ('s1', ?, 'snapshot', ?, 'Atlas', '[]', 1, 'made-up-key', ?, ?, 1)`).bind(developer.user.id, project, at, at).run();
    await h.db.prepare('INSERT INTO shared_previews VALUES(?,?,1)').bind(project, 's1').run();

    await role('developer');
    await role('admin');
    const kept = await connections();
    await role('viewer');
    const fallen = await connections();
    await h.json(`${path}/members/${developer.user.id}`, { method: 'DELETE' });

    assert.deepEqual([kept, fallen], [['c1'], []]);
    assert.equal(await h.db.prepare('SELECT count(*) AS n FROM shared_previews').first('n'), 0);
});

test('a delete that finds nothing answers 404 and writes no event: a used invitation, one not in the team, a revoked key', async () => {
    const h = await cloudHarness();
    const { id, path, outsider } = await team(h);
    const { token } = await h.json(`${path}/invitations`, { data: { role: 'viewer' } }, 201);
    const [invitation] = (await h.page('members', { workspace: id })).invitations;
    await h.json('/dashboard/api/invitations/accept', { data: { token }, cookie: outsider.cookie });
    const { id: project } = await h.json(`${path}/projects`, { data: { name: 'Atlas' } }, 201);

    await h.json(`${path}/invitations/${invitation.id}`, { method: 'DELETE' }, 404);
    await h.json(`${path}/members/not-a-member`, { method: 'DELETE' }, 404);
    await h.json(`${path}/projects/${project}/grants/not-a-key`, { method: 'DELETE' }, 404);

    const { events } = await h.page('settings', { workspace: id });
    assert.deepEqual(events.map(({ action }) => action).filter((action) => /revoked|removed/.test(action)), []);
    assert.ok((await h.page('members', { workspace: id })).members.some(({ login }) => login === 'dev3'));
});

test('an invitation opened by someone already in the team says so, and is left for another', async () => {
    const h = await cloudHarness();
    const { id, path, outsider } = await team(h);
    const { token } = await h.json(`${path}/invitations`, { data: { role: 'viewer' } }, 201);

    const own = await h.json('/dashboard/api/invitations/look', { data: { token } });
    const other = await h.json('/dashboard/api/invitations/look', { data: { token }, cookie: outsider.cookie });

    assert.deepEqual([own.isMember, own.id], [true, id]);
    assert.deepEqual([other.isMember, other.id], [undefined, undefined]);
    await h.json('/dashboard/api/invitations/accept', { data: { token } }, 409);
    await h.json('/dashboard/api/invitations/look', { data: { token }, cookie: outsider.cookie });
});

test('a member leaves a team by its own row, and its owner stays in it', async () => {
    const h = await cloudHarness();
    const { id, path, developer } = await team(h);
    const { members } = await h.page('members', { workspace: id }, developer);
    const own = members.find(({ login }) => login === 'dev2');
    await h.json(`${path}/members/${h.owner.user.id}`, { method: 'DELETE', cookie: developer.cookie }, 403);
    await h.json(`${path}/members/${own.id}`, { method: 'DELETE', cookie: developer.cookie });
    assert.ok(!(await h.page('members', { workspace: id }, developer)).workspaces.some((one) => one.id === id));
    const mine = (await h.page('members', { workspace: id })).members.find(({ role }) => role === 'owner');
    const stays = await h.json(`${path}/members/${mine.id}`, { method: 'DELETE' }, 409);
    assert.equal(stays.error, 'Owners cannot leave their organization.');
    assert.ok((await h.page('members', { workspace: id })).members.some(({ role }) => role === 'owner'));
});

test('a free organization supports more than ten members and keeps personal and organization usage separate', async () => {
    const h = await cloudHarness();
    const id = await h.team('Studio', h.owner);
    const path = '/dashboard/api/workspaces/' + id;
    const tokens = [];
    for (let i = 0; i < 12; i++) {
        const role = i === 0 ? 'viewer' : 'developer';
        const { token } = await h.json(path + '/invitations', { data: { role } }, 201);
        tokens.push(token);
    }
    const people = [];
    for (const token of tokens) {
        const person = await h.member(String(people.length + 2));
        await h.json('/dashboard/api/invitations/accept', { data: { token }, cookie: person.cookie });
        people.push(person);
    }
    assert.equal((await h.page('members', { workspace: id })).members.length, 13);
    const { workspaces } = await h.json('/dashboard/api/workspaces');
    assert.deepEqual(workspaces.map((one) => one.accountType), ['personal', 'organization']);
    const { usage } = await h.page('usage', { workspace: id }, people[0]);
    assert.deepEqual(usage.account, { id, type: 'organization', memberLimit: null });
    assert.equal(usage.builds.limitSeconds, 60 * 60);
    assert.equal(usage.playground.limit, 100);
    assert.deepEqual((await h.page('usage', { workspace: id }, people[1])).usage, usage);
    const personal = await h.page('usage', { workspace: h.owner.id });
    assert.equal(personal.usage.plan, 'free');
    assert.equal(personal.usage.account.type, 'personal');
    await h.page('usage', { workspace: id }, await h.member('20'), 404);
    await h.json(path + '/invitations', { data: { role: 'billing' } }, 403);
});
