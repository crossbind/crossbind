import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash, randomBytes } from 'node:crypto';
import { ACCOUNT_BLOCKED, createAccounts, OWN_IDS_FROM } from '../worker/accounts.js';
import { handleRequest } from '../worker/api.js';
import { createAppCodes, APP_COOKIE } from '../worker/app-sign-in.js';
import { STATE_COOKIE } from '../worker/oauth.js';
import { signSession, PENDING_COOKIE, SESSION_COOKIE } from '../worker/session.js';
import { sqliteD1 } from '../scripts/sqlite-d1.mjs';
import {
    providerKeys, APPLE_ENV, GOOGLE_ENV, codeFor, github, google,
} from './support/providers.mjs';
import { CLOUD, hostOf } from './support/hosts.mjs';

const SITE = 'https://crossbind.dev';
const NOW = Date.parse('2026-12-07T10:00:00Z');
const MINUTE = 60 * 1000;
const env = {
    SESSION_SECRET: 'a-session-secret-of-at-least-32-characters',
    GITHUB_CLIENT_ID: 'gh-id',
    GITHUB_CLIENT_SECRET: 'gh-secret',
    PLAYGROUND_URL: `${SITE}/playground/`,
    ALLOWED_ORIGINS: SITE,
    MIN_GITHUB_ACCOUNT_DAYS: '30',
    ...APPLE_ENV,
    ...GOOGLE_ENV,
};
const SCHEME = 'dev.crossbind.app://signed-in';
const LOOPBACK = 'http://127.0.0.1:53682/signed-in';
const APP = Object.freeze({
    client: 'app', version: '1.0.0', platform: 'ios', os: '27.1',
});
const at = new Date(NOW).toISOString();
const s256 = (text) => createHash('sha256').update(text).digest('base64url');
const drawn = () => randomBytes(32).toString('base64url');
// GitHub's stand-in for its addresses, Google's for the rest.
const providers = (url, init) => (url.startsWith('https://oauth2.googleapis.com/') ? google({ now: NOW }).fetcher(url, init) : github({ now: NOW })(url, init));

function setup() {
    let now = NOW;
    const db = sqliteD1();
    const accounts = createAccounts(db, () => now, () => OWN_IDS_FROM + 1643);
    const appCodes = createAppCodes(db, () => now);
    const deps = {
        providerKeys,
        limits: { api: { limit: async () => ({ success: true }) } }, accounts, appCodes, quota: { remaining: async ({ limit }) => limit }, fetcher: providers, now: () => now,
    };
    const send = (path, {
        method = 'GET', cookie, origin, form, json, token,
    } = {}) => handleRequest(new Request(`${hostOf(path)}${path}`, {
        method,
        headers: {
            ...(cookie ? { cookie } : {}),
            ...(origin ? { origin } : {}),
            ...(token ? { authorization: `Bearer ${token}` } : {}),
            ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}),
            ...(json ? { 'content-type': 'application/json' } : {}),
        },
        body: (form && new URLSearchParams(form).toString()) || (json && JSON.stringify(json)) || undefined,
    }), env, deps);
    return {
        db, accounts, appCodes, send, advance: (ms) => { now += ms; },
    };
}

// One browser: what it sends carries the cookies the answers before it set, and an answer of Max-Age=0 clears one.
function browserOf(send) {
    const cookies = new Map();
    const take = (response) => {
        response.headers.getSetCookie().forEach((line) => {
            const [pair, ...attributes] = line.split(';').map((part) => part.trim());
            const [name, value] = pair.split(/=(.*)/s);
            if (attributes.includes('Max-Age=0')) cookies.delete(name);
            else cookies.set(name, value);
        });
        return response;
    };
    const cookie = () => [...cookies].map(([name, value]) => `${name}=${value}`).join('; ') || undefined;
    return {
        cookies,
        cookie,
        visit: async (path) => take(await send(path, { cookie: cookie() })),
        // A form of the page, posted from the page.
        post: async (path, form) => take(await send(path, {
            method: 'POST', origin: CLOUD, form, cookie: cookie(),
        })),
    };
}

// The app opens its sign-in with the challenge of a verifier it keeps and a state, and says how it is to come back.
function appSignIn(redirect = SCHEME) {
    const verifier = drawn();
    const state = drawn();
    const query = new URLSearchParams({
        code_challenge: s256(verifier), code_challenge_method: 'S256', state, redirect_uri: redirect,
    });
    return {
        verifier, state, start: `/app/sign-in?${query}`,
    };
}

// The provider's answer to a sign-in the page started: its callback, with the code the stand-in takes.
async function answer(browser, started, provider) {
    const asked = new URL(started.headers.get('location'));
    return browser.visit(`/playground/callback/${provider}?code=${codeFor(asked)}&state=${asked.searchParams.get('state')}`);
}

const madeUpDev = (db) => db.batch([
    db.prepare("INSERT INTO users (id, login, created_at, last_login_at) VALUES (583231, 'made_up_dev', ?1, ?1)").bind(at),
    db.prepare("INSERT INTO identities (provider, subject, user_id, created_at) VALUES ('github', '8000000001', 583231, ?1)").bind(at),
]);
const sessionOf = async (id, name) => signSession({ id, name }, env.SESSION_SECRET, NOW);
const backOf = (response) => new URL(response.headers.get('location'));
const tokenFor = (send, code, verifier, device = APP) => send('/v1/app/token', { method: 'POST', json: { code, code_verifier: verifier, ...device } });

test('starts the app\'s sign-in only with its challenge, its state and a way back of the app\'s own, then shows the page that signs it in', async () => {
    const { send } = setup();
    const { verifier, state } = appSignIn();
    const ask = (fields) => send(`/app/sign-in?${new URLSearchParams({
        code_challenge: s256(verifier), code_challenge_method: 'S256', state, redirect_uri: SCHEME, ...fields,
    })}`);
    const refused = {
        'no challenge': { code_challenge: '' },
        'a challenge of 42 characters': { code_challenge: s256(verifier).slice(1) },
        'a plain challenge': { code_challenge_method: 'plain' },
        'no state': { state: '' },
        'a state with a dot': { state: `${state.slice(1)}.` },
        'a page of another site': { redirect_uri: 'https://evil.example/signed-in' },
        'another link of the app': { redirect_uri: 'dev.crossbind.app://open' },
        'localhost by its name': { redirect_uri: 'http://localhost:53682/signed-in' },
        'a port below 1024': { redirect_uri: 'http://127.0.0.1:80/signed-in' },
        'a port past 65535': { redirect_uri: 'http://127.0.0.1:70000/signed-in' },
        'another path': { redirect_uri: 'http://127.0.0.1:53682/other' },
        'a query of its own': { redirect_uri: `${LOOPBACK}?next=x` },
        'someone before the host': { redirect_uri: 'http://made-up@127.0.0.1:53682/signed-in' },
    };

    const started = { scheme: await ask({}), loopback: await ask({ redirect_uri: LOOPBACK }) };
    const answers = {};
    for (const [name, fields] of Object.entries(refused)) {
        const response = await ask(fields);
        answers[name] = [response.status, response.headers.getSetCookie().length];
    }

    for (const response of Object.values(started)) {
        assert.equal(response.status, 302);
        assert.equal(response.headers.get('location'), `${CLOUD}/login?next=app`);
        assert.match(response.headers.getSetCookie()[0], /^__Host-pg_app=[^;]+; Max-Age=1800; Path=\/; Secure; HttpOnly; SameSite=Lax$/);
    }
    assert.deepEqual(answers, Object.fromEntries(Object.keys(refused).map((name) => [name, [400, 0]])));
    assert.match((await (await ask({ redirect_uri: 'https://evil.example/signed-in' })).json()).error, /^Open the sign-in from the crossbind app/);
});

test('signed out, the app\'s page offers Apple, Google and GitHub, in that order, as forms only that page can post, and lets them go back to the app', async () => {
    const { send } = setup();
    const browser = browserOf(send);
    const { start } = appSignIn();

    const without = await browser.visit('/login?next=app');
    const forged = browserOf(send);
    forged.cookies.set(APP_COOKIE, Buffer.from(JSON.stringify({ challenge: drawn(), state: drawn(), redirect: 'https://evil.example/signed-in' })).toString('base64url'));
    const forgedText = await (await forged.visit('/login?next=app')).text();
    await browser.visit(start);
    const response = await browser.visit('/login?next=app');
    const html = await response.text();
    const places = ['apple', 'google', 'github'].map((provider) => html.indexOf(`<form method="post" action="/account/login/${provider}">`));
    const account = await send('/login');

    assert.ok(forgedText.includes('This sign-in has ended. Start it again in the crossbind app.') && !forgedText.includes('<form'), 'a cookie the start did not make names no way back');
    assert.ok(html.includes('<title>Sign in to the crossbind app</title>'));
    assert.ok(places[0] > 0 && places[0] < places[1] && places[1] < places[2], `${places}`);
    assert.ok(!html.includes('href="/account/login/'), 'no link starts the app\'s sign-in');
    assert.ok(response.headers.get('content-security-policy').includes("form-action 'self' https://github.com https://appleid.apple.com https://accounts.google.com dev.crossbind.app: http://127.0.0.1:* https://crossbind.dev;"));
    assert.ok(!account.headers.get('content-security-policy').includes('dev.crossbind.app:'), 'the account\'s own page sends no form to the app');
    assert.ok((await without.text()).includes('<p>This sign-in has ended. Start it again in the crossbind app.</p>'));
});

test('starts a provider\'s sign-in for the app from its page\'s form alone, never from a navigation or another site', async () => {
    const { send } = setup();
    const browser = browserOf(send);
    await browser.visit(appSignIn().start);

    const navigated = await browser.visit('/account/login/github?next=app');
    const elsewhere = await send('/account/login/github', { method: 'POST', origin: SITE, form: {} });
    const unnamed = await send('/account/login/github', { method: 'POST', form: {} });
    const stale = await browserOf(send).post('/account/login/github', {});
    const posted = await browser.post('/account/login/github', {});
    const [, , next, provider] = browser.cookies.get(STATE_COOKIE).split('.');

    assert.deepEqual([navigated.status, (await navigated.json()).error], [400, 'The crossbind app signs in from its own page.']);
    assert.deepEqual([elsewhere.status, unnamed.status], [403, 403]);
    assert.deepEqual([stale.status, stale.headers.get('location')], [303, `${CLOUD}/login?next=app`], 'a page left open past its half hour comes back to say so');
    assert.equal(posted.status, 302);
    assert.ok(posted.headers.get('location').startsWith('https://github.com/login/oauth/authorize?'));
    assert.deepEqual([next, provider], ['app', 'github']);
});

test('signs the app in in one pass: the provider\'s answer sends the browser back to the app with a code and its state, and the code with its verifier gives the app a token of its own', async () => {
    const { db, send } = setup();
    await madeUpDev(db);
    const browser = browserOf(send);
    const { verifier, state, start } = appSignIn();

    await browser.visit(start);
    const back = await answer(browser, await browser.post('/account/login/github', {}), 'github');
    const { searchParams } = backOf(back);
    const token = await tokenFor(send, searchParams.get('code'), verifier);
    const body = await token.json();
    const again = await tokenFor(send, searchParams.get('code'), verifier);
    const account = await send('/v1/account', { token: body.access_token });

    assert.equal(back.status, 302);
    assert.equal(`${backOf(back).protocol}//${backOf(back).host}${backOf(back).pathname}`, SCHEME);
    assert.deepEqual([...searchParams.keys()], ['code', 'state']);
    assert.equal(searchParams.get('state'), state);
    assert.ok(browser.cookies.has(SESSION_COOKIE), 'the browser stays signed in');
    assert.ok(!browser.cookies.has(APP_COOKIE) && !browser.cookies.has(STATE_COOKIE));
    assert.equal(token.status, 200);
    assert.match(body.access_token, /^cbt_[A-Za-z0-9_-]{43}$/);
    assert.deepEqual({ ...body, access_token: 'checked above' }, { access_token: 'checked above', token_type: 'Bearer', account: { id: '583231', name: 'made_up_dev' } });
    assert.deepEqual((await db.prepare('SELECT kind, label FROM tokens').all()).results, [{ kind: 'app', label: 'crossbind app 1.0.0 on iOS 27.1' }]);
    assert.deepEqual([again.status, (await again.json()).error], [400, 'invalid_grant']);
    assert.deepEqual(await account.json(), { id: '583231', name: 'made_up_dev' });
});

test('continues as the account the browser is signed in to with one tap on the app\'s page, and goes back to a Windows or Linux app on its own port', async () => {
    const { db, send } = setup();
    await madeUpDev(db);
    const browser = browserOf(send);
    browser.cookies.set(SESSION_COOKIE, await sessionOf('583231', 'made_up_dev'));
    const { verifier, state, start } = appSignIn(LOOPBACK);

    await browser.visit(start);
    const html = await (await browser.visit('/login?next=app')).text();
    const elsewhere = await send('/account/app/continue', { method: 'POST', origin: SITE, cookie: browser.cookie() });
    const back = await browser.post('/account/app/continue', {});
    const token = await tokenFor(send, backOf(back).searchParams.get('code'), verifier, {
        client: 'app', version: '1.0.0', platform: 'linux', os: '6.8',
    });
    const ended = await browser.post('/account/app/continue', {});

    assert.ok(html.includes('<p>Signed in as <strong>made_up_dev</strong>.</p>'));
    assert.ok(html.includes('<form method="post" action="/account/app/continue"><button type="submit" class="primary">Continue as made_up_dev</button></form>'));
    assert.ok(html.indexOf('Use another account') < html.indexOf('<form method="post" action="/account/login/apple">'));
    assert.equal(elsewhere.status, 403);
    assert.equal(back.status, 303);
    assert.equal(`${backOf(back).origin}${backOf(back).pathname}`, LOOPBACK);
    assert.equal(backOf(back).searchParams.get('state'), state);
    assert.equal(token.status, 200);
    assert.deepEqual((await db.prepare('SELECT label FROM tokens').all()).results, [{ label: 'crossbind app 1.0.0 on Linux 6.8' }]);
    assert.deepEqual([ended.status, ended.headers.get('location')], [303, `${CLOUD}/login?next=app`]);
});

test('asks a first sign-in before it makes an account, offering the other providers as forms of the page, then goes back to the app with the new account', async () => {
    const { send } = setup();
    const browser = browserOf(send);
    const { verifier, start } = appSignIn();

    await browser.visit(start);
    const asked = await answer(browser, await browser.post('/account/login/google', {}), 'google');
    const html = await (await browser.visit('/login?next=app')).text();
    const made = await browser.post('/account/new', {});
    const token = await (await tokenFor(send, backOf(made).searchParams.get('code'), verifier)).json();

    assert.deepEqual([asked.status, asked.headers.get('location')], [302, `${CLOUD}/login?next=app`]);
    assert.ok(html.includes('<h1>Create an account?</h1>') && html.includes('No crossbind account signs in with this Google account yet.'));
    assert.ok(html.includes('Sign in to your existing account to link this Google account.'));
    assert.ok(html.includes('<form method="post" action="/account/login/apple">') && html.includes('<form method="post" action="/account/login/github">'));
    assert.ok(!html.includes('<form method="post" action="/account/login/google">') && !html.includes('href="/account/login/'));
    assert.equal(made.status, 303);
    assert.equal(`${backOf(made).protocol}//${backOf(made).host}${backOf(made).pathname}`, SCHEME);
    assert.ok(!browser.cookies.has(PENDING_COOKIE) && !browser.cookies.has(APP_COOKIE));
    assert.deepEqual(token.account, { id: String(OWN_IDS_FROM + 1643), name: `crossbind account …${String(OWN_IDS_FROM + 1643).slice(-4)}` });
});

test('links a first sign-in to the account the browser is signed in to, from the page, then goes back to the app', async () => {
    const { db, send } = setup();
    await madeUpDev(db);
    const browser = browserOf(send);
    browser.cookies.set(SESSION_COOKIE, await sessionOf('583231', 'made_up_dev'));
    const { verifier, start } = appSignIn();

    await browser.visit(start);
    await answer(browser, await browser.post('/account/login/google', {}), 'google');
    const html = await (await browser.visit('/login?next=app')).text();
    const linked = await browser.post('/account/link-pending', {});
    const token = await (await tokenFor(send, backOf(linked).searchParams.get('code'), verifier)).json();

    assert.ok(html.includes('<h2>Link this Google account?</h2>') && html.includes('Continue as made_up_dev'));
    assert.equal(`${backOf(linked).protocol}//${backOf(linked).host}${backOf(linked).pathname}`, SCHEME);
    assert.deepEqual(token.account, { id: '583231', name: 'made_up_dev' });
    assert.deepEqual((await db.prepare('SELECT provider FROM identities WHERE user_id = 583231 ORDER BY provider').all()).results, [{ provider: 'github' }, { provider: 'google' }]);
});

test('signed out, links a first sign-in to the account its person signs in to from the question, before it goes back to the app', async () => {
    const { db, send } = setup();
    await madeUpDev(db);
    const browser = browserOf(send);
    const { verifier, start } = appSignIn();

    await browser.visit(start);
    await answer(browser, await browser.post('/account/login/google', {}), 'google');
    const signedIn = await answer(browser, await browser.post('/account/login/github', {}), 'github');
    const html = await (await browser.visit('/login?next=app')).text();
    const linked = await browser.post('/account/link-pending', {});
    const token = await (await tokenFor(send, backOf(linked).searchParams.get('code'), verifier)).json();

    assert.equal(signedIn.headers.get('location'), `${CLOUD}/login?next=app#login=ok`, 'the Google account waits to be linked, so the page asks first');
    assert.ok(html.includes('<h2>Link this Google account?</h2>') && html.includes('Continue as made_up_dev'));
    assert.equal(`${backOf(linked).protocol}//${backOf(linked).host}${backOf(linked).pathname}`, SCHEME);
    assert.deepEqual(token.account, { id: '583231', name: 'made_up_dev' });
    assert.deepEqual((await db.prepare('SELECT provider FROM identities WHERE user_id = 583231 ORDER BY provider').all()).results, [{ provider: 'github' }, { provider: 'google' }]);
});

test('sends no code back where the provider says no, the account is blocked, or the page\'s half hour is over', async () => {
    const { db, send, advance } = setup();
    await madeUpDev(db);
    const cancelled = browserOf(send);
    const blocked = browserOf(send);
    const late = browserOf(send);

    await cancelled.visit(appSignIn().start);
    const started = await cancelled.post('/account/login/github', {});
    const stateOf = new URL(started.headers.get('location')).searchParams.get('state');
    const cancel = await cancelled.visit(`/playground/callback/github?error=access_denied&state=${stateOf}`);
    await late.visit(appSignIn().start);
    advance(30 * MINUTE);
    const lateStart = await late.post('/account/login/github', {});
    // The browser drops the cookie of the app's sign-in when its half hour is over.
    late.cookies.delete(APP_COOKIE);
    const lateBack = await answer(late, lateStart, 'github');
    const lateText = await (await late.visit('/login?next=app')).text();
    await db.prepare('UPDATE users SET blocked = 1 WHERE id = 583231').run();
    await blocked.visit(appSignIn().start);
    const refused = await answer(blocked, await blocked.post('/account/login/github', {}), 'github');

    assert.equal(cancel.headers.get('location'), `${CLOUD}/login?next=app#login=cancelled`);
    assert.equal(refused.headers.get('location'), `${CLOUD}/login?next=app#login=blocked`);
    assert.equal(lateBack.headers.get('location'), `${CLOUD}/login?next=app#login=ok`);
    assert.ok(lateText.includes('This sign-in has ended. Start it again in the crossbind app.'));
    assert.equal(await db.prepare('SELECT count(1) AS n FROM app_codes').first('n'), 0);
});

test('gives a token for a code once, for its verifier alone and within two minutes, to an account that may sign in', async () => {
    const { db, appCodes, send, advance } = setup();
    await madeUpDev(db);
    const verifier = drawn();
    const code = await appCodes.issue('583231', s256(verifier));
    const current = await appCodes.issue('583231', s256(verifier));
    const malformed = {
        'no code': { code_verifier: verifier, ...APP },
        'a code of 42 characters': { code: current.slice(1), code_verifier: verifier, ...APP },
        'a verifier of 42 characters': { code: current, code_verifier: verifier.slice(1), ...APP },
        'the CLI': { code: current, code_verifier: verifier, client: 'cli', version: '2.0.0-beta.88' },
        'a field more': {
            code: current, code_verifier: verifier, ...APP, name: 'made-up',
        },
        'a platform crossbind has no app for': {
            code: current, code_verifier: verifier, ...APP, platform: 'tvos',
        },
    };

    const answers = {};
    for (const [name, json] of Object.entries(malformed)) {
        const response = await send('/v1/app/token', { method: 'POST', json });
        answers[name] = [response.status, (await response.json()).error];
    }
    const wrong = await tokenFor(send, current, drawn());
    const right = await tokenFor(send, current, verifier);
    const replaced = await tokenFor(send, code, verifier);
    const late = await appCodes.issue('583231', s256(verifier));
    advance(2 * MINUTE);
    const expired = await tokenFor(send, late, verifier);
    const forBlocked = await appCodes.issue('583231', s256(verifier));
    await db.prepare('UPDATE users SET blocked = 1 WHERE id = 583231').run();
    const blocked = await tokenFor(send, forBlocked, verifier);

    assert.deepEqual(answers, Object.fromEntries(Object.keys(malformed).map((name) => [name, [400, 'invalid_request']])));
    assert.deepEqual([wrong.status, (await wrong.json()).error], [400, 'invalid_grant']);
    assert.equal(right.status, 200, 'a wrong verifier leaves the code as it was');
    assert.deepEqual([replaced.status, (await replaced.json()).error], [400, 'invalid_grant'], 'a new code takes the place of the last');
    assert.deepEqual([expired.status, (await expired.json()).error], [400, 'invalid_grant']);
    assert.deepEqual([blocked.status, await blocked.json()], [400, { error: 'access_denied', error_description: ACCOUNT_BLOCKED }]);
});

test('keeps one code an account, as its hash alone, gone with its account, and prunes those past their two minutes', async () => {
    const { db, accounts, appCodes, advance } = setup();
    await madeUpDev(db);
    const verifier = drawn();

    const code = await appCodes.issue('583231', s256(verifier));
    const kept = (await db.prepare('SELECT * FROM app_codes').all()).results;
    await accounts.deleteAccount('583231');
    const afterDelete = await db.prepare('SELECT count(1) AS n FROM app_codes').first('n');
    await madeUpDev(db);
    await appCodes.issue('583231', s256(verifier));
    advance(2 * MINUTE + 1);
    await appCodes.prune();

    assert.deepEqual(kept, [{
        user_id: 583231, hash: createHash('sha256').update(code).digest('hex'), challenge: s256(verifier), expires_at: new Date(NOW + 2 * MINUTE).toISOString(),
    }]);
    assert.equal(afterDelete, 0);
    assert.equal(await db.prepare('SELECT count(1) AS n FROM app_codes').first('n'), 0);
});
