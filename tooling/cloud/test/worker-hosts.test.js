import { test } from 'node:test';
import assert from 'node:assert/strict';
import { softPasskey } from './support/passkey.mjs';
import { handleRequest } from '../worker/api.js';
import { createAccounts } from '../worker/accounts.js';
import { createDeviceCodes } from '../worker/devices.js';
import { createQuota } from '../worker/quota.js';
import { SESSION_COOKIE, signSession } from '../worker/session.js';
import { memoryStorage } from '../scripts/memory-storage.mjs';
import { sqliteD1 } from '../scripts/sqlite-d1.mjs';

const SECRET = 's'.repeat(48);
const HOSTS = ['', '-staging'].map((suffix) => ({ api: `https://api${suffix}.crossbind.dev`, cloud: `https://cloud${suffix}.crossbind.dev` }));
const SHELL = '<!doctype html><title>crossbind Cloud</title>';

async function setup() {
    const db = sqliteD1();
    const accounts = createAccounts(db);
    const { user } = await accounts.signIn({ provider: 'github', subject: '1', login: 'dev1' });
    const cookie = `${SESSION_COOKIE}=${await signSession({ id: user.id, name: user.login }, SECRET)}`;
    const unlimited = { limit: async () => ({ success: true }) };
    const env = {
        DB: db, SESSION_SECRET: SECRET, PLAYGROUND_ENABLED: 'true', ALLOWED_ORIGINS: 'https://crossbind.dev', PLAYGROUND_URL: 'https://crossbind.dev/playground/',
        GITHUB_CLIENT_ID: 'made-up-id', GITHUB_CLIENT_SECRET: 'made-up-secret',
        PANEL: {
            fetch: async (request) => {
                const { pathname } = new URL(request.url);
                if (pathname === '/manifest.json') return Response.json({ 'index.html': { file: 'assets/main-123.js', css: ['assets/main-456.css'] } });
                if (pathname === '/index.html') return new Response(SHELL, { headers: { 'content-type': 'text/html; charset=utf-8' } });
                return pathname === '/assets/panel-abc123.js' ? new Response('run()', { headers: { 'content-type': 'text/javascript' } }) : new Response(null, { status: 404 });
            },
        },
    };
    const deps = {
        accounts, devices: createDeviceCodes(db), quota: createQuota(memoryStorage()), waitUntil: () => {},
        limits: { api: unlimited, login: unlimited, starts: unlimited, poll: unlimited, code: unlimited },
    };
    const ask = (url, { method = 'GET', headers, body } = {}) => handleRequest(new Request(url, { method, headers, body }), env, deps);
    return { ask, cookie, env };
}

test('Cloud offers email and passkey first, without a previous API passkey prompt', async () => {
    const { ask, env, cookie } = await setup();
    env.EMAIL_FROM = 'cloud@example.test';
    env.EMAIL = {};
    for (const { cloud } of HOSTS) {
        const html = await (await ask(cloud + '/login?next=dashboard')).text();
        assert.match(html, /<form method="post" data-op="email">[\s\S]*autocomplete="email"[\s\S]*data-key="authenticate"[\s\S]*class="providers"/);
        assert.match(html, /Continue with a passkey<\/button>/);
        assert.doesNotMatch(html, /sign-help|Having trouble signing in/);
        assert.doesNotMatch(html, /type="password"/);
        const account = await (await ask(cloud + '/account', { headers: { cookie } })).text();
        const script = await (await ask(cloud + '/account.js')).text();
        for (const body of [html, account, script]) assert.doesNotMatch(body, /data-key=["']?legacy|previous passkey|old API site/i);
    }
});

test('the API host sends every page of a browser to the Cloud host, with its query, and takes no form', async () => {
    const { ask, cookie } = await setup();
    const pages = ['/login?next=playground-tr', '/device', '/connect', '/connect/consent', '/app/sign-in?state=s&code_challenge=c', '/oauth/authorize?client_id=x&state=y',
        '/handoff/00000000-0000-0000-0000-000000000000', '/account/login/github?next=device'];
    for (const { api, cloud } of HOSTS) {
        for (const path of pages) {
            const response = await ask(api + path, { headers: { cookie } });
            assert.deepEqual([response.status, response.headers.get('location')], [302, cloud + path]);
            assert.equal(response.headers.getSetCookie().length, 0);
        }
        assert.equal((await ask(`${api}/dashboard`)).headers.get('location'), `${cloud}/`);
        for (const path of ['/account/logout', '/account/auth/email/start', '/connect/consent', '/dashboard/api/workspaces']) {
            const response = await ask(api + path, { method: 'POST', headers: { origin: cloud, cookie, 'content-type': 'application/json' }, body: '{}' });
            assert.deepEqual([path, response.status, response.headers.has('access-control-allow-origin')], [path, 404, false]);
        }
        assert.equal((await ask(`${api}/dashboard/api/workspaces`, { headers: { cookie } })).status, 404, 'the API host reads no panel data for a cookie');
    }
});

test('a device is sent to the page on the API host, the one origin every released crossbind login takes, and from there to the Cloud host', async () => {
    const { ask } = await setup();
    for (const { api, cloud } of HOSTS) {
        const started = await (await ask(`${api}/v1/device/authorize`, {
            method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ client: 'cli', version: '1.0.0' }),
        })).json();
        assert.equal(new URL(started.verification_uri).origin, api, JSON.stringify(started));
        assert.equal((await ask(started.verification_uri)).headers.get('location'), `${cloud}/device`);
    }
});

test('a provider comes back to the callback on the API host, which hands the browser to the Cloud host that holds the state', async () => {
    const { ask } = await setup();
    for (const { api, cloud } of HOSTS) {
        const started = await ask(`${cloud}/account/login/github`);
        const location = new URL(started.headers.get('location'));
        assert.equal(location.searchParams.get('redirect_uri'), `${api}/playground/callback/github`, 'the address the provider lists');
        const query = `?code=the-code&state=${location.searchParams.get('state')}`;
        for (const provider of ['github', 'apple', 'google']) {
            const relayed = await ask(`${api}/playground/callback/${provider}${query}`);
            assert.deepEqual([relayed.status, relayed.headers.get('location')], [302, `${cloud}/playground/callback/${provider}${query}`]);
        }
        const other = await ask(`${cloud}/playground/callback/github${query}`);
        assert.equal(other.headers.get('location'), `${cloud}/login?next=playground#login=failed`, 'a browser without the state signs in nothing');
    }
});

test('the Cloud host answers the panel at each of its addresses, and none of the API', async () => {
    const { ask } = await setup();
    const policy = "default-src 'none'; connect-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'";
    for (const { cloud } of HOSTS) {
        for (const path of ['/', '/new', '/p/abc_-1', '/p/abc/versions', '/p/abc/versions/4', '/p/abc/publish', '/p/abc/builds', '/p/abc/builds/b1', '/p/abc/previews', '/p/abc/ci', '/p/abc/settings', '/usage', '/usage/abc_-1', '/members', '/settings']) {
            const response = await ask(cloud + path);
            assert.deepEqual([path, response.status, await response.text()], [path, 200, SHELL]);
            assert.equal(response.headers.get('content-security-policy'), policy);
            assert.equal(response.headers.get('cache-control'), 'no-store');
        }
        for (const path of ['/billing', '/billing/abc_-1', '/p/abc/nothing', '/p/abc/versions/r4']) {
            const unknown = await ask(cloud + path);
            assert.deepEqual([path, unknown.status, await unknown.text()], [path, 404, SHELL], 'the shell says there is no such page');
        }
        for (const path of ['/v1/workspaces', '/v1/usage', '/mcp', '/webhooks/paddle', '/runner/start', '/oauth/token', '/.well-known/oauth-authorization-server']) {
            assert.deepEqual([path, (await ask(cloud + path, { method: 'POST', body: '{}' })).status], [path, 404]);
        }
    }
});

test('a built file is kept by the browser for good, and one that is not there is no page', async () => {
    const { ask, env } = await setup();
    const file = await ask(`${HOSTS[0].cloud}/assets/panel-abc123.js`);
    assert.deepEqual([file.status, file.headers.get('content-type'), file.headers.get('cache-control'), file.headers.get('x-content-type-options')],
        [200, 'text/javascript', 'public, max-age=31536000, immutable', 'nosniff']);
    const gone = await ask(`${HOSTS[0].cloud}/assets/panel-old.js`);
    assert.deepEqual([gone.status, gone.headers.get('cache-control')], [404, 'no-store']);
    delete env.PANEL;
    const unbuilt = await ask(`${HOSTS[0].cloud}/`);
    assert.equal(unbuilt.status, 503);
});

test('the pages sign in, sign out and read the account on the Cloud host, from its own origin alone', async () => {
    const { ask, cookie } = await setup();
    const [{ api, cloud }] = HOSTS;
    const page = await ask(`${cloud}/login`, { headers: { cookie } });
    assert.match(await page.text(), /Signed in as <strong>dev1</);
    const data = await ask(`${cloud}/dashboard/api/workspaces`, { headers: { cookie } });
    assert.equal((await data.json()).workspaces.length, 1);
    for (const origin of [api, HOSTS[1].cloud, 'https://crossbind.dev', 'https://cloud.crossbind.dev.example.org', 'null']) {
        const headers = { origin, cookie, 'content-type': 'application/json' };
        assert.equal((await ask(`${cloud}/dashboard/api/workspaces`, { method: 'POST', headers, body: '{"name":"Team"}' })).status, 403);
        assert.equal((await ask(`${cloud}/account/logout`, { method: 'POST', headers })).status, 403);
    }
    const made = await ask(`${cloud}/dashboard/api/workspaces`, { method: 'POST', headers: { origin: cloud, cookie, 'content-type': 'application/json' }, body: '{"name":"Team"}' });
    assert.equal(made.status, 201);
    const out = await ask(`${cloud}/account/logout`, { method: 'POST', headers: { origin: cloud, cookie } });
    assert.deepEqual([out.status, out.headers.get('location')], [303, `${cloud}/login`]);
});

test('the account\'s address leads to its page, from either host', async () => {
    const { ask } = await setup();
    const [{ api, cloud }] = HOSTS;
    const there = await ask(`${cloud}/account`, { redirect: 'manual' });
    const fromApi = await ask(`${api}/account`, { redirect: 'manual' });
    assert.deepEqual([there.status, there.headers.get('location'), fromApi.status, fromApi.headers.get('location')], [303, `${cloud}/login`, 302, `${cloud}/account`]);
});

test('an assistant is told to ask for consent on the Cloud host and for tokens on the API host', async () => {
    const { ask } = await setup();
    for (const { api, cloud } of HOSTS) {
        const metadata = await (await ask(`${api}/.well-known/oauth-authorization-server`)).json();
        assert.deepEqual([metadata.issuer, metadata.authorization_endpoint, metadata.token_endpoint], [api, `${cloud}/oauth/authorize`, `${api}/oauth/token`]);
    }
});

test('the playground reads its session from the Cloud host for crossbind.dev alone', async () => {
    const { ask, cookie } = await setup();
    const [{ cloud }] = HOSTS;
    const answer = await ask(`${cloud}/playground/session`, { headers: { origin: 'https://crossbind.dev', cookie } });
    assert.deepEqual([(await answer.json()).user, answer.headers.get('access-control-allow-origin')], [{ name: 'dev1' }, 'https://crossbind.dev']);
    const elsewhere = await ask(`${cloud}/playground/session`, { headers: { origin: 'https://evil.example', cookie } });
    assert.equal(elsewhere.headers.has('access-control-allow-origin'), false);
});

test('Cloud passkeys use their own origin, reject a different account and return to the dashboard', async () => {
    for (const { cloud } of HOSTS) {
        const { env, ask } = await setup();
        const user = String(await env.DB.prepare('SELECT id FROM users').first('id'));
        const key = softPasskey('Y2xvdWQ');
        await env.DB.prepare('INSERT INTO passkeys VALUES(?,?,?,?,?,?,NULL)').bind(key.id, user, key.publicKey, 0, 'Laptop', Date.now()).run();
        const post = (phase, cookie = '', credential = null) => ask(cloud + '/account/auth/authenticate/' + phase, {
            method: 'POST', headers: { origin: cloud, cookie, 'content-type': 'application/json' }, body: JSON.stringify({ next: 'dashboard', credential }),
        });
        const login = async (id) => {
            const start = await post('start');
            const { options } = await start.json();
            assert.equal(options.rpId, new URL(cloud).hostname);
            assert.equal(options.userVerification, 'required');
            return post('finish', start.headers.getSetCookie()[0].split(';')[0], key.answer(options, cloud, id));
        };
        const denied = await login('wrong');
        assert.equal(denied.status, 400);
        assert.match((await denied.json()).error, /passkey/);
        const accepted = await login(user);
        assert.equal(accepted.status, 200);
        assert.equal((await accepted.json()).location, cloud + '/');
        assert.ok(accepted.headers.getSetCookie().some((value) => value.startsWith(SESSION_COOKIE + '=')));
    }
});

test('old API passkeys work only on the paired Cloud origin and only for a dedicated sign-in challenge', async () => {
    for (const { cloud, api } of HOSTS) {
        const { env, ask } = await setup();
        const user = String(await env.DB.prepare('SELECT id FROM users').first('id'));
        const key = softPasskey('bGVnYWN5');
        await env.DB.prepare('INSERT INTO passkeys VALUES(?,?,?,?,?,?,NULL)').bind(key.id, user, key.publicKey, 0, 'Laptop', Date.now()).run();
        assert.deepEqual(await (await ask(api + '/.well-known/webauthn')).json(), { origins: [cloud] });
        const post = (op, cookie = '', credential = null) => ask(cloud + '/account/auth/' + op, {
            method: 'POST', headers: { origin: cloud, cookie, 'content-type': 'application/json' }, body: JSON.stringify({ credential }),
        });
        const start = await post('legacy/start');
        const { options } = await start.json();
        assert.equal(options.rpId, new URL(api).hostname);
        const cookie = start.headers.getSetCookie()[0].split(';')[0];
        const credential = key.answer(options, cloud, user);
        assert.equal((await post('authenticate/finish', cookie, credential)).status, 400);
        const answer = await post('legacy/finish', cookie, credential);
        assert.equal(answer.status, 200);
        assert.ok(answer.headers.getSetCookie().some((value) => value.startsWith(SESSION_COOKIE + '=')));
        assert.equal((await post('legacy/finish', cookie, credential)).status, 400);
        const fresh = await post('legacy/start');
        const wrong = key.answer((await fresh.json()).options, HOSTS.find((host) => host.cloud !== cloud).cloud, user);
        assert.equal((await post('legacy/finish', fresh.headers.getSetCookie()[0].split(';')[0], wrong)).status, 400);
    }
});

test('Account and assistants use the shared navigation, with the signed-in user and no selected workspace page', async () => {
    const { ask, cookie } = await setup();
    const { cloud } = HOSTS[1];
    for (const [path, page] of [['/account', 'account'], ['/connect', 'assistants']]) {
        const response = await ask(cloud + path, { headers: { cookie } });
        const html = await response.text();
        assert.equal(response.status, 200);
        assert.doesNotMatch(html, />Docs<|class="docs"/);
        assert.ok(html.includes(`id="account-navigation" data-page="${page}"`));
        assert.ok(html.includes(`href="${path}" aria-current="page"`));
        assert.ok(html.includes('src="/assets/main-123.js"') && html.includes('href="/assets/main-456.css"'));
        assert.equal(response.headers.get('cache-control'), 'no-store');
    }
    assert.equal((await ask(cloud + '/account')).headers.get('location'), cloud + '/login');
    assert.equal((await ask(cloud + '/connect')).headers.get('location'), '/login?next=assistants');
});
