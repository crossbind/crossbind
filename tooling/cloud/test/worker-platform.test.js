import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { generateKeyPair, SignJWT } from 'jose';
import { memoryStorage } from '../scripts/memory-storage.mjs';
import { sqliteD1 } from '../scripts/sqlite-d1.mjs';
import { memoryBucket, archiveOf } from './support/bucket.mjs';
import { createAccounts } from '../worker/accounts.js';
import { handleRequest } from '../worker/api.js';
import { signedInPage } from '../worker/oauth.js';
import { createQuota } from '../worker/quota.js';
import { createSnapshots } from '../worker/snapshots.js';
import { SESSION_COOKIE, signSession } from '../worker/session.js';
import { release, reserve, runnerPlan } from '../worker/capacity.js';
import { createMeter } from '../worker/metering.js';
import { pruneArtifacts } from '../worker/project-api.js';

const origin = 'https://api.example.test';
const source = { files: { 'main.js': 'export default 1;', 'native/test.h': 'int add(int, int);' } };
const method = 'POST';
const web = '/dashboard/api/workspaces';
const auth = '/account/auth/';
const secret = 's'.repeat(48);
const cookieOf = (response, name) => response.headers.getSetCookie().find((s) => s.startsWith(name + '=')).split(';')[0];

async function setup() {
    const db = sqliteD1();
    let at = Date.parse('2026-03-12T01:30:00Z');
    const now = () => at;
    const accounts = createAccounts(db, now);
    const email = [];
    const bucket = memoryBucket(now);
    const env = {
        SESSION_SECRET: secret, EMAIL_FROM: 'test@example.test', EMAIL: { send: async (data) => email.push(data) },
        DB: db, SNAPSHOTS: bucket, PLAYGROUND_ENABLED: 'true', SNAPSHOTS_ENABLED: 'true',
    };
    const limit = async () => ({ success: true });
    const deps = {
        accounts, now, snapshots: createSnapshots(db, bucket, now), limits: { api: { limit }, snapshot: { limit }, upload: { limit } },
        quota: createQuota(memoryStorage(), now), waitUntil: () => {},
        compiler: { fetch: async () => Response.json({ ok: true, wasm: 'AGFzbQ==', log: 'ok' }) },
    };
    async function member(subject) {
        const { user } = await accounts.signIn({ provider: 'github', subject, login: 'dev' + subject });
        const session = await signSession({ id: user.id, name: user.login }, secret, at);
        const id = await db.prepare('SELECT id FROM workspaces WHERE owner=?').bind(user.id).first('id');
        const cookie = SESSION_COOKIE + '=' + session;
        return { cookie, id, user, path: web + '/' + id };
    }
    const owner = await member('1');
    const request = (path, opts = {}) => {
        const { data, token, cookie = token ? '' : owner.cookie, raw, headers } = opts;
        return handleRequest(new Request(origin + path, {
            method: opts.method ?? (data ? 'POST' : 'GET'),
            headers: { origin, cookie, 'content-type': 'application/json', ...token ? { authorization: 'Bearer ' + token } : {}, ...headers },
            body: raw ?? JSON.stringify(data),
        }), env, deps);
    };
    const json = async (path, opts, expected = 200) => {
        const response = await request(path, opts);
        const data = await response.json();
        assert.equal(response.status, expected, path + ' ' + JSON.stringify(data));
        return data;
    };
    const project = async () => {
        const { id } = await json(owner.path + '/projects', { data: { name: 'Demo' } }, 201);
        const path = owner.path + '/projects/' + id;
        return { path, api: path.replace('/dashboard/api', '/v1'), id };
    };
    return { db, env, deps, accounts, bucket, now, advance: (ms) => { at += ms; }, owner, request, json, project, member, email };
}

test('email codes bind to a browser, require explicit creation, and cannot be replayed or used for password login', async () => {
    const h = await setup();
    const path = auth + 'email/';
    const data = { email: 'User@example.test' };
    assert.equal((await h.request(path + 'start', { data, headers: { origin: 'https://elsewhere.test' } })).status, 403);
    const sent = await h.request(path + 'start', { data, cookie: '' });
    assert.equal(sent.status, 200);
    const cookie = cookieOf(sent, '__Host-cb_verify');
    const code = h.email[0].text.match(/\d{8}/)[0];
    assert.equal(h.email[0].to, 'user@example.test');
    assert.equal((await h.request(path + 'start', { data })).status, 429);
    assert.equal((await h.request(path + 'finish', { data: { code }, cookie: '' })).status, 400);
    const finished = await h.request(path + 'finish', { data: { code }, cookie });
    assert.equal(finished.status, 200);
    const pending = cookieOf(finished, '__Host-pg_pending');
    const made = await h.request('/account/new', { method, cookie: pending });
    assert.equal(made.status, 303);
    assert.ok(cookieOf(made, SESSION_COOKIE));
    assert.equal((await h.request(path + 'finish', { data: { code }, cookie })).status, 400);
    assert.equal((await h.request(auth + 'password', { data })).status, 404);
    h.advance(61000);
    const again = await h.request(path + 'start', { data, cookie: '' });
    const second = await h.request(path + 'finish', { cookie: cookieOf(again, '__Host-cb_verify'), data: { code: h.email[1].text.match(/\d{8}/)[0] } });
    assert.ok(cookieOf(second, SESSION_COOKIE));
});

test('Android caps survive retries, simultaneous requests, workspace deletion of an app and UTC rollover', async () => {
    const h = await setup();
    Object.assign(h.env, { FREE_APP_HANDOFFS: '1', FREE_APP_DOWNLOADS: '1', FREE_APP_REVISIONS: '2', ANDROID_KIT: digest('kit') });
    const call = (op, data, status) => h.json(studioPath(h, op), { data }, status);
    const { app } = await call('create_app', { name: 'Track' });
    await chooseAppId(h, app);
    const edit = { app, base: 1, files: {}, listing: { title: 'My tracker', notes: 'First update', mark: 'MT' } };
    await call('apply_changes', { ...edit, listing: { color: 'red' } }, 400);
    await call('apply_changes', { ...edit, listing: { title: 'x'.repeat(31) } }, 400);
    const save = await call('apply_changes', edit);
    assert.deepEqual(save, await call('apply_changes', edit));
    assert.equal((await call('get_listing', { app, version: 2 })).listing.notes, 'First update');
    assert.equal((await call('read_files', { app })).listing.mark, 'MT');
    await call('apply_changes', { ...edit, base: 2 }, 429);
    const input = { app, platform: 'android', version: 2 };
    const jobs = await Promise.all(Array.from({ length: 24 }, () => call('prepare_handoff', input)));
    assert.equal(new Set(jobs.map((j) => j.id)).size, 1);
    await call('prepare_handoff', { ...input, version: 1 }, 429);
    const script = new URL(jobs[0].approvalUrl).pathname + '/kit.js';
    await h.bucket.put('android-kits/' + h.env.ANDROID_KIT + '.js', 'kit');
    assert.equal((await h.request(script, { headers: { 'sec-fetch-site': 'cross-site' } })).status, 403);
    assert.equal((await h.request(script)).status, 200);
    assert.equal((await h.request(script)).status, 429);
    await h.db.prepare('DELETE FROM projects WHERE id=?').bind(app).run();
    assert.deepEqual((await call('get_app_usage', {})).used, { handoffs: 1, revisions: 2, downloads: 1 });
    await call('create_app', { name: 'Test' }, 429);
    h.advance(86400000);
    assert.equal((await call('get_app_usage', {})).used.revisions, 0);
    await call('create_app', { name: 'Next' });
});

test('concurrent editors can reserve only one revision at a given head', async () => {
    const h = await setup();
    const { app } = await h.json(studioPath(h, 'create_app'), { data: { name: 'Burst' } });
    const results = await Promise.all(Array.from({ length: 64 }, (_, i) => h.request(studioPath(h, 'apply_changes'), {
        data: { app, base: 1, files: { 'main.js': 'const n=' + i } },
    })));
    assert.equal(results.filter((r) => r.status === 200).length, 1);
    assert.equal(results.filter((r) => r.status === 409).length, 63);
    assert.equal((await h.json(studioPath(h, 'get_app_usage'), { data: {} })).used.revisions, 2);
});

test('a verified link belongs to one account and expires after five guesses or ten minutes', async () => {
    const h = await setup();
    const path = auth + 'link-email/';
    for (const i of [0, 1, 2]) {
        const sent = await h.request(path + 'start', { data: { email: 'dev' + i + '@example.test' } });
        const cookie = h.owner.cookie + '; ' + cookieOf(sent, '__Host-cb_verify');
        const code = h.email[i].text.match(/\d{8}/)[0];
        if (i === 1) {
            for (let j = 0; j < 5; j += 1) await h.json(path + 'finish', { cookie, data: { code: code === '12345678' ? '23456789' : '12345678' } }, 400);
        }
        if (i === 2) h.advance(601000);
        await h.json(path + 'finish', { cookie, data: { code } }, i === 0 ? 200 : 400);
    }
    assert.deepEqual(await h.accounts.providersOf(h.owner.user.id), ['email', 'github']);
});

test('public OpenAPI describes credential boundaries, response schemas and retry behavior', async () => {
    const h = await setup();
    const spec = await h.json('/dashboard/openapi.json', { cookie: '' });
    assert.equal(spec.servers[0].url, origin + '/v1');
    const operations = Object.values(spec.paths).flatMap((methods) => Object.values(methods));
    const ids = new Set(operations.map((op) => op.operationId));
    assert.equal(ids.size, 29);
    assert.ok(ids.has('prepare_handoff') && !ids.has('prepare_release'));
    assert.deepEqual(operations.filter((op) => op.security).map((op) => op.operationId), ['exchange']);
    const build = operations.find((op) => op.operationId === 'compile');
    assert.deepEqual(Object.keys(build.responses), ['200', '201', '409', 'default']);
    assert.ok(build.parameters.some((p) => p.name === 'Idempotency-Key' && p.required));
    for (const [, name] of JSON.stringify(spec).matchAll(/#\/components\/schemas\/(\w+)/g)) assert.ok(spec.components.schemas[name]);
});

test('workspace control plane rejects app writes, cross-site forms, stale sessions and unknown token kinds', async () => {
    const h = await setup();
    const p = await h.project();
    const token = await h.accounts.issueToken(h.owner.user.id, { kind: 'app', label: 'Phone' });
    await h.json('/v1/workspaces', { token });
    await h.json('/v1/workspaces/' + h.owner.id + '/usage', { token });
    await h.json(p.api + '/builds', { token }, 403);
    await h.json(p.api + '/builds', { token, data: source }, 403);
    await h.json(web, { data: { name: 'Not mine' }, headers: { origin: 'https://other.example.test' } }, 403);
    await h.json('/dashboard/api/page/operations', {}, 404);
    h.env.CLOUD_ADMINS = h.owner.user.id;
    assert.equal((await h.json('/dashboard/api/page/operations')).operations.summary.projects, 1);
    await h.db.prepare("UPDATE tokens SET kind='partner'").run();
    await h.json('/v1/workspaces', { token }, 403);
    h.advance(16 * 60000);
    await h.json(p.path + '/grants', { data: { kind: 'key', label: 'CI', scopes: ['builds:read'] } }, 403);
    await h.json('/dashboard/api/page/operations', {}, 403);
    await h.json(p.path, { method: 'DELETE' }, 403);
});

test('workspace ownership, narrow API grants, idempotent builds, private results and revocation', async () => {
    const h = await setup();
    const other = await h.member('2');
    const p = await h.project();
    await h.json(p.path + '/builds', { cookie: other.cookie }, 404);
    const grant = await h.json(p.path + '/grants', { data: { kind: 'key', label: 'CI', scopes: ['builds:write', 'builds:read'] } }, 201);
    const { token } = grant;
    assert.ok(token.startsWith('cbk_'));
    assert.ok(!JSON.stringify(await h.json(p.path + '/grants')).includes(token));
    await h.json('/v1/account', { token }, 401);
    await h.json('/v1/workspaces/' + other.id + '/usage', { token }, 404);
    const options = { data: source, token, headers: { 'idempotency-key': 'build-0001' } };
    const url = p.api + '/builds';
    const build = await h.json(url, options, 201);
    assert.equal(build.state, 'succeeded');
    assert.equal((await h.json(url, options)).id, build.id);
    await h.json(url, { ...options, data: { files: { ...source.files, 'main.js': '2' } } }, 409);
    assert.equal((await h.json(url, { token })).builds.length, 1);
    await h.json(url + '/' + build.id + '/artifact', { token }, 403);
    assert.equal((await h.json(p.path + '/builds/' + build.id + '/artifact')).ok, true);
    await h.json(p.path + '/grants/' + grant.id, { method: 'DELETE' });
    await h.json(url, { token }, 401);
    await h.json(p.path, { method: 'DELETE' });
    await pruneArtifacts(h.env, h.now());
    assert.equal(h.bucket.objects.size, 0);
});

test('a build whose project is deleted while it compiles keeps nothing, and says so', async () => {
    const h = await setup();
    const p = await h.project();
    const compiled = h.deps.compiler.fetch;
    h.deps.compiler = {
        fetch: async (...args) => {
            await h.db.prepare('DELETE FROM projects WHERE id=?').bind(p.id).run();
            return compiled(...args);
        },
    };

    const answer = await h.json(p.path + '/builds', { data: source, headers: { 'idempotency-key': 'build-0001' } }, 404);

    assert.equal(answer.error, 'The project was deleted while it built.');
    assert.equal(h.bucket.objects.size, 0);
});

test('verified GitHub workflow gets short-lived access without an API key', async () => {
    const h = await setup();
    const p = await h.project();
    const workflow = 'org/repo/.github/workflows/build.yml@refs/heads/main';
    const grant = await h.json(p.path + '/grants', { data: { kind: 'github', workflow, repositoryId: '123', label: 'CI', scopes: ['builds:read'] } }, 201);
    const { publicKey, privateKey } = await generateKeyPair('RS256');
    h.deps.githubKeys = publicKey;
    const now = h.now() / 1000;
    const assertion = (ref) => new SignJWT({
        repository_id: '123', repository: 'org/repo', workflow_ref: workflow, ref, event_name: 'push',
    }).setProtectedHeader({ alg: 'RS256' }).setIssuer('https://token.actions.githubusercontent.com')
        .setAudience(grant.audience).setSubject('repo:org/repo:ref:' + ref).setJti(crypto.randomUUID())
        .setIssuedAt(now).setNotBefore(now).setExpirationTime(now + 300).sign(privateKey);
    const url = '/v1/oidc/' + grant.id;
    await h.json(url, { data: { assertion: await assertion('refs/heads/test') } }, 401);
    const data = { assertion: await assertion('refs/heads/main') };
    const { access_token: token } = await h.json(url, { data });
    await h.json(url, { data }, 401);
    await h.json(p.api + '/builds', { token });
    const call = { token, data: { jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name: 'list_builds' } } };
    assert.deepEqual((await h.json('/mcp', call)).result.structuredContent, { builds: [] });
    h.advance(600001);
    await h.json('/mcp', call, 401);
    await h.json(p.api + '/builds', { token }, 401);
});

test('Cloud pages use the same brand, fonts and theme script on the panel host', async () => {
    const h = await setup();
    const favicon = await readFile(new URL('../../../landing/public/favicon.svg', import.meta.url));
    const fonts = { 'geist-latin-400-normal.woff2': new Uint8Array([1, 2]) };
    for (const page of ['/login', '/device']) {
        const visit = (path) => handleRequest(new Request('https://cloud-staging.crossbind.dev' + path), h.env, { ...h.deps, fonts, favicon });
        const response = await visit(page);
        const html = await response.text();
        assert.match(html, /id="cb-strand"/);
        assert.match(html, /href="\/ui\/brand.css"/);
        assert.match(html, /src="\/ui\/theme.js"/);
        assert.match(response.headers.get('content-security-policy'), /font-src 'self'/);
        assert.match(html, /rel="icon" type="image\/svg\+xml" href="\/ui\/favicon\.svg"/);
        assert.match(response.headers.get('content-security-policy'), /img-src 'self'/);
        const icon = await visit('/ui/favicon.svg');
        assert.equal(icon.headers.get('content-type'), 'image/svg+xml');
        assert.deepEqual(Buffer.from(await icon.arrayBuffer()), favicon);
        const css = await visit('/ui/brand.css');
        assert.match(css.headers.get('content-type'), /^text\/css/);
        assert.match(await css.text(), /Geist Sans/);
        const script = await visit('/ui/theme.js');
        assert.match(script.headers.get('content-type'), /^text\/javascript/);
        const font = await visit('/ui/geist-latin-400-normal.woff2');
        assert.equal(font.headers.get('content-type'), 'font/woff2');
        assert.deepEqual(new Uint8Array(await font.arrayBuffer()), fonts['geist-latin-400-normal.woff2']);
        assert.equal((await visit('/ui/constructor')).status, 404);
    }
});

test('payment endpoints are absent, including for a signed-in owner', async () => {
    const h = await setup();
    for (const action of ['checkout', 'portal', 'cancel', 'discard', 'quote', 'change']) {
        assert.equal((await h.request(h.owner.path + '/billing/' + action, { data: {} })).status, 404);
    }
    assert.equal((await h.request('/webhooks/paddle', { data: {}, cookie: '' })).status, 404);
});

test('a single-use free organization invite grants read access to an explicit snapshot version and no local sessions', async () => {
    const h = await setup();
    const other = await h.member('2');
    const { id } = await h.json(web, { data: { name: 'Engineering' } }, 201);
    const path = web + '/' + id;
    assert.match(await h.accounts.deleteAccount(h.owner.user.id), /organizations/);
    assert.equal((await runnerPlan(h.env, h.owner.user.id, id, h.now())).plan, 'free');
    const revoked = await h.json(path + '/invitations', { data: { role: 'admin' } }, 201);
    const { invitations } = await h.json(path + '/invitations');
    await h.json(path + '/invitations/' + invitations[0].id, { method: 'DELETE' });
    await h.json('/dashboard/api/invitations/accept', { cookie: other.cookie, data: revoked }, 404);
    const invite = await h.json(path + '/invitations', { data: { role: 'viewer' } }, 201);
    const join = { cookie: other.cookie, data: { token: invite.token } };
    await h.json('/dashboard/api/invitations/accept', join);
    await h.json('/dashboard/api/invitations/accept', join, 404);
    await h.json(path + '/projects', { cookie: other.cookie, data: { name: 'bad' } }, 403);
    const p = await h.json(path + '/projects', { data: { name: 'Demo' } }, 201);
    const previews = path + '/projects/' + p.id + '/snapshots';
    const raw = archiveOf([['index.html', 'hi']]);
    const put = { method: 'PUT', raw, headers: { 'content-length': String(raw.length) } };
    const snap = await h.json(previews, put, 201);
    const list = await h.json(previews, { cookie: other.cookie });
    assert.equal(list.snapshots.length, 1);
    assert.equal(list.snapshots[0].key, undefined);
    const download = await h.request(previews + '/' + snap.id, { cookie: other.cookie });
    assert.equal((await download.arrayBuffer()).byteLength, raw.length);
    const change = (role) => h.json(path + '/members/' + other.user.id, { data: { role } });
    await change('admin');
    const { token } = await h.json(path + '/projects/' + p.id + '/grants', {
        cookie: other.cookie, data: { kind: 'key', label: 'reports', scopes: ['usage:read'] },
    }, 201);
    await h.json('/v1/workspaces/' + id + '/usage', { token });
    await change('viewer');
    await h.json('/v1/workspaces/' + id + '/usage', { token }, 401);
    await h.json(path + '/members/' + other.user.id, { method: 'DELETE' });
    await h.json(previews, { cookie: other.cookie }, 404);
});

test('Free runners share the organization calendar month, not personal usage or separate member allowances', async () => {
    const h = await setup();
    const { id } = await h.json(web, { data: { name: 'Studio' } }, 201);
    const owner = h.owner.user.id;
    const dev = (await h.member('2')).user.id;
    await h.db.prepare("INSERT INTO memberships VALUES(?,?,'developer')").bind(id, dev).run();
    const at = h.now();
    const plan = await runnerPlan(h.env, dev, id, at);
    assert.equal(plan.seconds, (await runnerPlan(h.env, owner, null, at)).seconds);
    assert.equal(plan.period.starts, Date.parse('2026-03-01T00:00:00Z'));
    const settings = { globalBuildSeconds: 10000, globalDailySeconds: 10000 };
    await h.accounts.recordSegment({ run: 'org', userId: dev, team: id, since: at - plan.seconds * 1000, until: at }, 'web');
    assert.equal(await reserve(h.db, owner, id, 'android', plan, settings, at), 0);
    assert.equal((await h.json(web + '/' + id + '/usage')).builds.availableSeconds, 0);
    assert.equal((await h.json(h.owner.path + '/usage')).builds.usedSeconds, 0);
    const next = await runnerPlan(h.env, dev, id, plan.period.ends);
    assert.equal(await reserve(h.db, owner, id, 'android', next, settings, plan.period.ends), 60);
});

test('Free eligibility follows the account owner on both account types, including when an established member builds', async () => {
    const h = await setup();
    const { id } = await h.json(web, { data: { name: 'Studio' } }, 201);
    const dev = await h.member('2');
    await h.db.prepare("INSERT INTO memberships VALUES(?,?,'developer')").bind(id, dev.user.id).run();
    await h.db.prepare('UPDATE identities SET github_created_at=? WHERE user_id=?').bind(new Date(h.now()).toISOString(), h.owner.user.id).run();
    const personal = await h.json(h.owner.path + '/usage');
    const shared = await h.json(web + '/' + id + '/usage', { cookie: dev.cookie });
    assert.ok(personal.builds.opensOn);
    assert.equal(shared.builds.opensOn, personal.builds.opensOn);
    assert.equal(shared.playground.limit, personal.playground.limit);
    assert.equal((await runnerPlan(h.env, dev.user.id, id, h.now())).seconds, 0);
});

test('team runner budget reserves across images and stays separate from personal usage', async () => {
    const h = await setup();
    const user = h.owner.user.id;
    const at = h.now();
    const { id } = await h.json(web, { data: { name: 'Team' } }, 201);
    h.env.FREE_BUILD_SECONDS = 110;
    const plan = await runnerPlan(h.env, user, id, at);
    const settings = { globalBuildSeconds: 10000, globalDailySeconds: 1000 };
    await h.accounts.recordSegment({ run: 'team-build', userId: user, team: id, since: at - 50000, until: at }, 'web');
    const hold = (image) => reserve(h.db, user, id, image, plan, settings, at);
    assert.deepEqual(await Promise.all(['web', 'android', 'linux', 'windows'].map(hold)), [60, 0, 0, 0]);
    assert.equal(await hold('web'), 60);
    const shared = await h.json(web + '/' + id + '/usage');
    assert.equal(shared.builds.usedSeconds, 50);
    assert.equal(shared.builds.availableSeconds, 0);
    assert.equal((await h.json(h.owner.path + '/usage')).builds.usedSeconds, 0);
    await release(h.db, user, id, 'web');
    assert.equal(await hold('android'), 60);
    assert.equal(await runnerPlan(h.env, (await h.member('2')).user.id, id, at), null);
    assert.equal((await runnerPlan(h.env, user, id, at + 86400000)).plan, 'free');
    h.env.CLOUD_BUILDS_ENABLED = 'true';
    h.deps.runner = (image, instance) => ({ fetch: async (req) => Response.json({ instance, path: new URL(req.url).pathname }) });
    const token = await h.accounts.issueToken(user);
    const url = '/runner/web/workspaces/' + id + '/v1/health';
    assert.deepEqual(await h.json(url, { token }), { instance: id + ':' + user, path: '/v1/health' });
    await h.json(url, { token: await h.accounts.issueToken((await h.member('3')).user.id) }, 403);
});

test('lost meter acknowledgement cannot count the same interval twice', async () => {
    const h = await setup();
    const storage = memoryStorage();
    let fail = true;
    const record = h.accounts.recordSegment;
    h.accounts.recordSegment = async (...args) => {
        await record(...args);
        if (fail) throw new Error('lost ack');
    };
    const meter = createMeter({ storage, accounts: h.accounts, image: 'web', limits: {}, now: h.now });
    await meter.begin(h.owner.user.id);
    h.advance(60000);
    await assert.rejects(meter.flush());
    fail = false;
    h.advance(10000);
    await meter.end();
    assert.deepEqual(await h.accounts.buildSeconds(h.owner.user.id, '2026-03'), { web: 70 });
});

test('a sign-in for the panel lands on it, and the API description names the API host', async () => {
    const h = await setup();
    for (const suffix of ['', '-staging']) {
        const api = 'https://api' + suffix + '.crossbind.dev';
        const cloud = 'https://cloud' + suffix + '.crossbind.dev';
        assert.equal(signedInPage(cloud, 'dashboard', h.env), cloud + '/');
        const described = await handleRequest(new Request(cloud + '/dashboard/openapi.json'), h.env, h.deps);
        assert.equal((await described.json()).servers[0].url, api + '/v1');
    }
});

test('a workflow granted on the Cloud host signs its tokens for the API host', async () => {
    const h = await setup();
    const p = await h.project();
    const data = { kind: 'github', label: 'CI', scopes: ['builds:read'], repositoryId: '1', workflow: 'org/repo/.github/workflows/build.yml@refs/heads/main' };
    const response = await handleRequest(new Request('https://cloud.crossbind.dev' + p.path + '/grants', {
        method, body: JSON.stringify(data), headers: { origin: 'https://cloud.crossbind.dev', cookie: h.owner.cookie, 'content-type': 'application/json' },
    }), h.env, h.deps);
    const grant = await response.json();
    assert.deepEqual([response.status, grant.audience], [201, 'https://api.crossbind.dev/v1/oidc/' + grant.id]);
});

test('MCP scopes, protocol negotiation, bounded project calls, idempotency and revocation', async () => {
    const h = await setup();
    const p = await h.project();
    const issue = (scopes) => h.json(p.path + '/grants', { data: { kind: 'key', label: 'MCP', scopes } }, 201);
    const { token, id } = await issue(['builds:read', 'builds:write', 'usage:read', 'snapshots:read', 'artifacts:read']);
    const rpc = (name, params, opts = {}, status = 200) => h.json('/mcp', {
        token, data: { jsonrpc: '2.0', id: 0, method: name, params }, ...opts,
    }, status);
    const call = (name, args, opts) => rpc('tools/call', { name, arguments: args }, opts);
    await rpc('ping', {}, { token: undefined }, 401);
    await rpc('ping', {}, { headers: { origin: 'https://elsewhere.test' } }, 403);
    await rpc('ping', {}, { headers: { 'mcp-protocol-version': 'bogus' } }, 400);
    const init = await rpc('initialize', { protocolVersion: '2025-06-18' });
    assert.equal(init.result.protocolVersion, '2025-06-18');
    assert.equal(init.id, 0);
    assert.equal((await h.request('/mcp', { token, data: { jsonrpc: '2.0', method: 'notifications/initialized' } })).status, 202);
    assert.equal((await h.request('/mcp', { token })).status, 405);
    assert.equal((await rpc('unknown')).error.code, -32601);
    const listed = (await rpc('tools/list')).result.tools.map((t) => t.name);
    assert.deepEqual(listed, ['project', 'usage', 'list_builds', 'get_build', 'get_logs', 'artifact_link', 'compile', 'list_previews', 'preview_link']);
    assert.equal((await call('project')).result.structuredContent.projects[0].id, p.id);
    assert.equal((await call('usage')).result.structuredContent.plan, 'free');
    assert.deepEqual((await call('list_previews')).result.structuredContent.snapshots, []);
    assert.equal((await call('unshare_preview', { session: 'abc' })).error.code, -32602);
    assert.equal((await call('get_logs', { build: '../x' })).error.code, -32602);
    assert.equal((await call('list_builds', { project: 'other' })).error.code, -32602);
    const args = { ...source, key: 'test-key' };
    const read = await issue(['builds:read']);
    assert.equal((await call('compile', args, { token: read.token })).error.code, -32602);
    assert.equal((await call('compile', { ...args, files: {} })).result.isError, true);
    const build = (await call('compile', args)).result.structuredContent;
    assert.equal(build.state, 'succeeded');
    assert.equal((await call('compile', args)).result.structuredContent.id, build.id);
    const link = (await call('artifact_link', { build: build.id })).result.structuredContent;
    assert.equal(link.url, origin + p.api + '/builds/' + build.id + '/artifact');
    assert.equal((await call('artifact_link', { build: build.id }, { token: read.token })).error.code, -32602);
    assert.equal((await call('get_logs', { build: build.id })).result.structuredContent.log, 'ok');
    assert.equal((await h.json(p.api + '/builds', { token })).builds.length, 1);
    await h.json(p.path + '/grants/' + id, { method: 'DELETE' });
    await rpc('tools/list', {}, {}, 401);
});

const studioPath = (h, op) => h.owner.path + '/studio/' + op;
// The owner's choice on the Publish page, which a bundle needs first (worker/app-id.js).
const chooseAppId = (h, app) => h.json(h.owner.path + '/projects/' + app + '/app-id', { data: { appId: 'com.example.app' } });
const digest = (s, format = 'hex') => createHash('sha256').update(s).digest(format);
const encoded = (data, cookie) => ({
    method, raw: new URLSearchParams(data).toString(), cookie, headers: { 'content-type': 'application/x-www-form-urlencoded' },
});
const clientId = 'crossbind-chatgpt';
const callback = 'https://chatgpt.com/connector_platform_oauth_redirect';

async function authorize(h) {
    const verifier = 'z'.repeat(64);
    const params = new URLSearchParams({
        client_id: clientId, redirect_uri: callback, response_type: 'code', state: 'unique', resource: origin + '/mcp',
        code_challenge_method: 'S256', code_challenge: digest(verifier, 'base64url'),
    });
    const path = '/oauth/authorize?' + params;
    const res = await h.request(path);
    assert.equal(res.status, 303);
    const flow = cookieOf(res, '__Host-cb_connect');
    const cookie = flow + '; ' + h.owner.cookie;
    assert.equal((await h.request('/connect/consent', { cookie: flow })).headers.get('location'), '/login?next=connect');
    const html = await (await h.request('/connect/consent', { cookie })).text();
    const proof = html.match(/name="proof" value="([^"]+)"/)[1];
    const allow = encoded({ proof, workspace: h.owner.id, decision: 'allow', 'apps:create': 'on', 'apps:write': 'on', 'apps:build': 'on' }, cookie);
    const result = await h.request('/connect/consent', allow);
    assert.equal(result.status, 303);
    const url = new URL(result.headers.get('location'));
    assert.equal(url.searchParams.get('iss'), origin);
    assert.equal(url.searchParams.get('state'), 'unique');
    await h.json('/connect/consent', allow, 400);
    const input = { client_id: clientId, grant_type: 'authorization_code', code: url.searchParams.get('code'), code_verifier: verifier, redirect_uri: callback };
    await h.json('/oauth/token', encoded({ ...input, code_verifier: 'w'.repeat(64) }), 400);
    await h.json('/oauth/token', encoded({ ...input, resource: 'https://other.test/mcp' }), 400);
    const pair = await h.json('/oauth/token', encoded(input));
    await h.json('/oauth/token', encoded(input), 400);
    return pair;
}

test('ChatGPT\'s consent takes a sign-in of the last 15 minutes: an older one is sent to confirm and back, and connects nothing meanwhile', async () => {
    const h = await setup();
    h.advance(16 * 60000);
    const params = new URLSearchParams({
        client_id: clientId, redirect_uri: callback, response_type: 'code', state: 'unique', resource: origin + '/mcp',
        code_challenge_method: 'S256', code_challenge: digest('z'.repeat(64), 'base64url'),
    });
    const flow = cookieOf(await h.request('/oauth/authorize?' + params), '__Host-cb_connect');
    const cookie = flow + '; ' + h.owner.cookie;
    // The proof the page would hold: its flow's and its session's, as connect.js makes it.
    const proof = digest(digest(flow.split('=')[1]) + h.owner.cookie.split(/=(.*)/s)[1]);

    const asked = await h.request('/connect/consent', { cookie });
    const posted = await h.request('/connect/consent', encoded({ proof, workspace: h.owner.id, decision: 'allow' }, cookie));

    assert.deepEqual([asked.status, asked.headers.get('location')], [303, '/account/confirm?next=connect']);
    assert.deepEqual([posted.status, posted.headers.get('location')], [303, '/account/confirm?next=connect']);
    assert.equal(await h.db.prepare('SELECT count(*) AS n FROM studio_connections').first('n'), 0);
    assert.equal(await h.db.prepare('SELECT count(*) AS n FROM studio_requests').first('n'), 1);
});

test('the connection pages are the panel\'s: its header and nav, the question and each connection in rows', async () => {
    const h = await setup();
    const params = new URLSearchParams({
        client_id: clientId, redirect_uri: callback, response_type: 'code', state: 'unique', resource: origin + '/mcp',
        code_challenge_method: 'S256', code_challenge: digest('z'.repeat(64), 'base64url'), scope: 'apps:read apps:create',
    });
    const flow = cookieOf(await h.request('/oauth/authorize?' + params), '__Host-cb_connect');
    const question = await (await h.request('/connect/consent', { cookie: flow + '; ' + h.owner.cookie })).text();
    await authorize(h);
    const list = await (await h.request('/connect')).text();
    const panel = (html) => ['<main class="wide">', '<nav aria-label="Account">'].every((part) => html.includes(part));

    assert.ok(panel(question) && panel(list));
    for (const html of [question, list]) assert.doesNotMatch(html, />Docs<|class="docs"/);
    assert.ok(list.includes('href="/connect" aria-current="page"'));
    assert.equal(signedInPage(origin, 'assistants', h.env), origin + '/connect');
    assert.equal(signedInPage(origin, 'connect', h.env), origin + '/connect/consent');
    assert.ok(question.includes('<title>Connect ChatGPT? · crossbind Cloud</title>') && question.includes('<h2>Account</h2>'), question);
    assert.ok(question.includes('<label><input type="checkbox" name="apps:create"> Create new projects</label>') && !question.includes('name="apps:write"'));
    assert.match(list, /<section class="row"><div><h2>ChatGPT · [^<]+<\/h2><p>Reads apps and their source, Edits apps and shares previews, Makes projects, Prepares Android packages<\/p><\/div>/);
    assert.ok(list.includes('<title>Connected assistants · crossbind Cloud</title>') && list.includes('>Disconnect</button>'));
});

test('public MCP discovery, exact callback, browser consent, PKCE, scoped tools, refresh and revoke', async () => {
    const h = await setup();
    const unauthenticated = await h.request('/mcp', { data: {} });
    assert.match(unauthenticated.headers.get('www-authenticate'), /oauth-protected-resource\/mcp/);
    assert.equal((await h.json('/.well-known/oauth-protected-resource/mcp')).resource, origin + '/mcp');
    assert.deepEqual((await h.json('/.well-known/oauth-authorization-server')).code_challenge_methods_supported, ['S256']);
    await h.json('/oauth/register', { data: { redirect_uris: [callback + '.invalid'] } }, 400);
    assert.equal((await h.json('/oauth/register', { data: { redirect_uris: [callback] } }, 201)).client_id, clientId);
    const pair = await authorize(h);
    const rpc = (token, name, args, status) => h.json('/mcp', { token, data: {
        jsonrpc: '2.0', id: 1, method: name ? 'tools/call' : 'tools/list', params: name ? { name, arguments: args } : {},
    } }, status);
    const token = pair.access_token;
    const names = (await rpc(token)).result.tools.map((t) => t.name);
    assert.ok(names.includes('prepare_handoff') && names.includes('create_app') && !names.includes('prepare_release') && !names.includes('approve_release'));
    const { app } = (await rpc(token, 'create_app', { name: 'Example' })).result.structuredContent;
    await chooseAppId(h, app);
    assert.equal((await rpc(token, 'read_files', { app })).result.structuredContent.version, 1);
    assert.equal((await rpc(token, 'apply_changes', { app, base: 1, files: { '../code.js': 'bad' } })).result.isError, true);
    await h.json('/v1/workspaces', { token }, 401);
    h.env.ANDROID_KIT = digest('kit');
    const handoff = (await rpc(token, 'prepare_handoff', { app, version: 1, platform: 'android' })).result.structuredContent;
    const route = new URL(handoff.approvalUrl).pathname;
    assert.equal((await h.request(route, { token })).status, 401);
    assert.equal((await h.request(route)).status, 200);
    const refresh = encoded({ client_id: clientId, grant_type: 'refresh_token', refresh_token: pair.refresh_token });
    const next = await h.json('/oauth/token', refresh);
    await h.json('/oauth/token', refresh, 400);
    await rpc(token, null, null, 401);
    assert.equal((await rpc(next.access_token, 'list_apps', {})).result.structuredContent.apps[0].app, app);
    await h.json('/oauth/revoke', encoded({ token: next.refresh_token }));
    await rpc(next.access_token, null, null, 401);
    assert.equal((await h.request(route)).status, 404);
});

test('source snapshots enforce workspace boundaries, retry, conflict, restore, retention and isolated preview expiry', async () => {
    const h = await setup();
    h.env.SNAPSHOTS_HOST = 'previews.example.test';
    const call = (op, data, status) => h.json(studioPath(h, op), { data }, status);
    const { app } = await call('create_app', { name: 'App' });
    const other = await h.member('2');
    await h.json(other.path + '/studio/read_files', { data: { app }, cookie: other.cookie }, 404);
    const edit = { app, base: 1, files: { 'index.html': '"><script>alert(1)</script>' } };
    const saved = await call('apply_changes', edit);
    assert.deepEqual(await call('apply_changes', edit), saved);
    await call('apply_changes', { ...edit, files: { 'main.js': 'changed' } }, 409);
    await call('apply_changes', { ...edit, files: { 'main.js': 'x'.repeat(99000) } }, 413);
    const preview = () => call('start_preview', { app, version: 2 });
    const load = (url) => handleRequest(new Request(url), h.env, h.deps);
    const { url } = await preview();
    const result = await load(url);
    assert.equal(result.status, 200);
    assert.match(result.headers.get('content-security-policy'), /sandbox allow-scripts/);
    assert.doesNotMatch(await result.text(), /<script>alert/);
    await call('stop_preview', { app });
    assert.equal((await load(url)).status, 404);
    const second = await preview();
    h.advance(900001);
    assert.equal((await load(second.url)).status, 404);
    const restored = await call('restore_version', { app, base: 2, version: 1 });
    assert.equal(restored.digest, (await call('read_files', { app, version: 1 })).digest);
    for (let base = 3; base <= 31; base += 1) await call('apply_changes', { ...edit, base });
    assert.equal((await call('list_versions', { app })).versions.length, 30);
    await call('read_files', { app, version: 1 }, 404);
});

test('handoff is bound to one workspace owner, source revision, kit and lifetime', async () => {
    const h = await setup();
    const call = (op, data, status) => h.json(studioPath(h, op), { data }, status);
    const { app } = await call('create_app', { name: 'Breathe' });
    await chooseAppId(h, app);
    const platform = 'android';
    const input = { app, platform, version: 1 };
    await call('prepare_handoff', input, 409);
    h.env.ANDROID_KIT = digest('tool');
    await call('prepare_handoff', { ...input, platform: 'ios' }, 400);
    await call('prepare_handoff', { ...input, token: 'never' }, 400);
    await call('prepare_release', input, 404);
    await call('prepare_handoff', { ...input, version: 2 }, 404);
    const job = await call('prepare_handoff', input);
    const setupInfo = await call('check_store_setup', { app, platform });
    assert.equal(setupInfo.appId, job.destination.appId);
    assert.equal((await call('prepare_handoff', input)).id, job.id);
    assert.equal((await call('get_handoff', { app, version: 1 })).id, job.id);
    const route = new URL(job.approvalUrl).pathname;
    const other = await h.member('2');
    assert.equal((await h.request(route, { cookie: other.cookie })).status, 404);
    const login = await h.request(route, { cookie: '' });
    assert.equal(login.headers.get('location'), '/login?next=handoff-' + job.id);
    assert.equal(signedInPage(origin, 'handoff-' + job.id, h.env), job.approvalUrl);
    assert.equal(signedInPage(origin, 'handoff-//evil.example', h.env), origin + '/login');
    assert.match(await (await h.request(route)).text(), /integrity="sha256-/);
    await h.bucket.put('android-kits/' + h.env.ANDROID_KIT + '.js', 'tool');
    assert.equal(await (await h.request(route + '/kit.js')).text(), 'tool');
    assert.equal((await h.request(route + '/kit.js', { cookie: other.cookie })).status, 404);
    await h.json(route, { data: { start: true } }, 409);
    await h.json(route, { data: { credential: {} } }, 403);
    h.env.ANDROID_KIT = digest('new');
    assert.equal((await h.request(route)).status, 404);
    const next = await call('prepare_handoff', input);
    assert.notEqual(next.id, job.id);
    h.advance(86400001);
    assert.equal((await call('get_job', { app, job: next.id })).state, 'expired');
    const renewed = await call('prepare_handoff', input);
    assert.notEqual(renewed.id, next.id);
    await h.db.prepare('DELETE FROM app_versions WHERE project=?').bind(app).run();
    assert.equal((await call('get_job', { app, job: renewed.id })).state, 'expired');
});
