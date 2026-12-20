import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { hashOf } from '../worker/accounts.js';
import { isAppId, suggestAppId } from '../worker/app-id.js';
import { cloudHarness } from './support/cloud.mjs';

const KIT = createHash('sha256').update('kit').digest('hex');
const choose = (h, workspace, app, appId, options = {}, status = 200) => h.json(`/dashboard/api/workspaces/${workspace}/projects/${app}/app-id`, { data: { appId }, ...options }, status);
// What the signing page's passkey does to a bundle (worker/delivery.js), without a passkey.
const approve = (h, job) => h.db.prepare("UPDATE app_jobs SET state='reviewed',approved_by=? WHERE id=?").bind(h.owner.user.id, job).run();

test('an app ID follows Android\'s rules: two segments or more, each starting with a letter, of letters, digits and _', () => {
    for (const id of ['com.example.takefive', 'io.github.dev1.take_five', 'A.b', 'com.a1', `com.${'a'.repeat(96)}`]) assert.ok(isAppId(id), id);
    for (const id of ['takefive', 'com.1take', 'com._x', 'com.take-five', 'com..x', '.com.x', 'com.x.', 'com.tåke', 'com. x', `com.${'a'.repeat(97)}`, '', null, 7]) {
        assert.ok(!isAppId(id), String(id));
    }
});

test('a change of app ID during preparation leaves no pending bundle for the old ID', async () => {
    const h = await cloudHarness({ ANDROID_KIT: KIT });
    const { app } = await h.studio('create_app', { name: 'Count' });
    await choose(h, h.owner.id, app, 'com.example.first');
    const batch = h.db.batch;
    // The owner changes the ID after the first request has read it but before its transaction starts.
    h.db.batch = async (statements) => {
        h.db.batch = batch;
        await choose(h, h.owner.id, app, 'com.example.second');
        return batch(statements);
    };
    const input = { app, platform: 'android', version: 1 };
    const refused = await h.studio('prepare_handoff', input, h.owner.id, {}, 409);
    assert.match(refused.error, /ID changed/);
    assert.equal(await h.db.prepare('SELECT count(*) AS n FROM app_jobs WHERE project=?').bind(app).first('n'), 0);
    assert.equal((await h.studio('prepare_handoff', input)).destination.appId, 'com.example.second');
});

test('the suggested app ID is made of the owner\'s name and the app\'s', () => {
    assert.equal(suggestAppId('dev-1', 'Take five'), 'com.dev1.takefive');
    assert.equal(suggestAppId('', 'Take five'), 'com.takefive');
    assert.equal(suggestAppId('Çay Evi', 'Şekerli çay'), 'com.cayevi.sekerlicay');
    assert.equal(suggestAppId('9lives', '5 breaths'), 'com.a9lives.a5breaths');
    assert.equal(suggestAppId('', '呼吸'), 'com.app');
    assert.ok(isAppId(suggestAppId('x'.repeat(200), 'y'.repeat(200))));
});

test('the owner chooses the app ID on the Publish page, which suggests one', async () => {
    const h = await cloudHarness();
    const { app } = await h.studio('create_app', { name: 'Take five' });

    const before = await h.page('project', { project: app });
    const chosen = await choose(h, h.owner.id, app, 'com.example.takefive');
    const after = await h.page('project', { project: app });

    assert.deepEqual(before.publish.appId, null);
    assert.equal(before.publish.suggested, 'com.dev1.takefive');
    assert.deepEqual(chosen, { appId: 'com.example.takefive' });
    assert.deepEqual([after.publish.appId, after.publish.isFixed], ['com.example.takefive', false]);
    const event = await h.db.prepare("SELECT target FROM audit_events WHERE action='project.app_id'").first('target');
    assert.equal(event, app);
});

test('only the workspace\'s owner chooses the app ID, and Android must take it', async () => {
    const h = await cloudHarness();
    const admin = await h.member('2');
    const stranger = await h.member('3');
    const team = await h.team('Access', h.owner);
    await h.join(team, admin, 'admin');
    const { app } = await h.studio('create_app', { name: 'Take five' }, team);

    await choose(h, team, app, 'takefive', {}, 400);
    await choose(h, team, app, 'com.example.takefive', { cookie: admin.cookie }, 403);
    await choose(h, team, app, 'com.example.takefive', { cookie: stranger.cookie }, 404);

    assert.equal((await h.page('project', { project: app })).publish.suggested, 'com.access.takefive');
    assert.equal((await h.page('project', { project: app }, admin)).publish.appId, null);
});

test('an app ID is fixed once a bundle is approved for signing, and changing it before cancels the bundles waiting', async () => {
    const h = await cloudHarness({ ANDROID_KIT: KIT });
    const { app } = await h.studio('create_app', { name: 'Take five' });
    const input = { app, platform: 'android', version: 1 };

    const refused = await h.json(`/dashboard/api/workspaces/${h.owner.id}/studio/prepare_handoff`, { data: input }, 409);
    await choose(h, h.owner.id, app, 'com.example.first');
    const waiting = await h.studio('prepare_handoff', input);
    await choose(h, h.owner.id, app, 'com.example.takefive');
    const cancelled = await h.studio('get_job', { app, job: waiting.id });
    const job = await h.studio('prepare_handoff', input);
    await approve(h, job.id);
    await choose(h, h.owner.id, app, 'com.example.other', {}, 409);
    const page = await h.page('project', { project: app });

    assert.match(refused.error, /Publish page/);
    assert.equal(waiting.destination.appId, 'com.example.first');
    assert.equal(cancelled.state, 'canceled');
    assert.equal(job.destination.appId, 'com.example.takefive');
    assert.deepEqual([page.publish.appId, page.publish.isFixed, page.publish.signed], ['com.example.takefive', true, [1]]);
    assert.equal((await h.studio('check_store_setup', { app, platform: 'android' })).appId, 'com.example.takefive');
});

test('an app approved under the ID crossbind made keeps that ID', async () => {
    const h = await cloudHarness({ ANDROID_KIT: KIT });
    const { app } = await h.studio('create_app', { name: 'Take five' });
    const job = crypto.randomUUID();
    const made = `dev.crossbind.apps.a${(await hashOf(app)).slice(0, 24)}`;
    const binding = JSON.stringify({ appId: made, name: 'Take five', version: '1.0.1', kit: KIT });
    await h.db.prepare(`INSERT INTO app_jobs(id,project,actor,delegated,platform,version,digest,build_number,binding,target,state,created,updated,expires,approved_by)
        SELECT ?,project,?,0,'android',version,digest,version,?,'handoff','reviewed',?,?,?,? FROM app_versions WHERE project=?`)
        .bind(job, h.owner.user.id, binding, h.now(), h.now(), h.now() + 1000, h.owner.user.id, app).run();

    const { publish } = await h.page('project', { project: app });

    assert.deepEqual([publish.appId, publish.isFixed], [made, true]);
    await choose(h, h.owner.id, app, 'com.example.takefive', {}, 409);
    await h.studio('apply_changes', { app, base: 1, files: { 'main.js': 'let breaths = 5;' } });
    assert.equal((await h.studio('prepare_handoff', { app, platform: 'android', version: 2 })).destination.appId, made);
});

test('an assistant learns the app ID is the owner\'s to choose, and where', async () => {
    const h = await cloudHarness({ ANDROID_KIT: KIT });
    const { app } = await h.studio('create_app', { name: 'Take five' });

    const setup = (await h.assistant('check_store_setup', { app, platform: 'android' })).structuredContent;
    const prepared = await h.assistant('prepare_handoff', { app, platform: 'android', version: 1 });

    assert.equal(setup.appId, null);
    assert.equal(setup.publish, `https://cloud.example.test/p/${app}/publish`);
    assert.equal(prepared.isError, true);
    assert.match(JSON.stringify(prepared.content), /Publish page/);
});

test('the signing page saves a new key\'s backup in the click that makes it, and leads back to Publish', async () => {
    const h = await cloudHarness({ ANDROID_KIT: KIT });
    const { app } = await h.studio('create_app', { name: 'Take five' });
    await choose(h, h.owner.id, app, 'com.example.takefive');
    const job = await h.studio('prepare_handoff', { app, platform: 'android', version: 1 });

    const response = await h.request(new URL(job.approvalUrl).pathname);
    const page = await response.text();
    const nonce = /script-src 'nonce-([^']+)'/.exec(response.headers.get('content-security-policy'))[1];

    assert.match(page, new RegExp(`<a href="/p/${app}/publish">Back to Publish</a>`));
    assert.match(page, /<button id="create">Create key and save backup<\/button>/);
    assert.ok(page.includes(`<script nonce="${nonce}">new MutationObserver(`), 'the page\'s own script, under its nonce');
    assert.match(response.headers.get('content-security-policy'), /connect-src 'self'/);
});
