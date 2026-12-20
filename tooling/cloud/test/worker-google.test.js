import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createAccounts, OWN_IDS_FROM } from '../worker/accounts.js';
import { handleRequest } from '../worker/api.js';
import { STATE_COOKIE } from '../worker/oauth.js';
import {
    signSession, NOTICE_COOKIE, PENDING_COOKIE, SESSION_COOKIE,
} from '../worker/session.js';
import { sqliteD1 } from '../scripts/sqlite-d1.mjs';
import {
    providerKeys, APPLE_ENV, GOOGLE_ENV, GOOGLE_SUB, codeFor, github, google as googleAt,
} from './support/providers.mjs';
import { API, CLOUD, hostOf } from './support/hosts.mjs';

const SITE = 'https://crossbind.dev';
const NOW = Date.parse('2026-12-07T10:00:00Z');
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
const OTHER_GOOGLE_SUB = '100000000000000000002';
const google = (options = {}) => googleAt({ now: NOW, ...options });
const s256 = (text) => createHash('sha256').update(text).digest('base64url');
const at = new Date(NOW).toISOString();

function setup({ fetcher = google().fetcher, environment = env } = {}) {
    const db = sqliteD1();
    const accounts = createAccounts(db, () => NOW, () => OWN_IDS_FROM + 1643);
    const deps = {
        providerKeys,
        limits: { api: { limit: async () => ({ success: true }) } }, accounts, quota: { remaining: async ({ limit }) => limit }, fetcher, now: () => NOW,
    };
    const send = (path, {
        method = 'GET', cookie, origin, form,
    } = {}) => handleRequest(new Request(`${hostOf(path)}${path}`, {
        method,
        headers: {
            ...(cookie ? { cookie } : {}), ...(origin ? { origin } : {}), ...(form ? { 'content-type': 'application/x-www-form-urlencoded' } : {}),
        },
        body: form ? new URLSearchParams(form).toString() : undefined,
    }), environment, deps);
    return { db, accounts, send };
}

const cookiesOf = (response) => Object.fromEntries(response.headers.getSetCookie().map((cookie) => cookie.split(';')[0].split(/=(.*)/s).slice(0, 2)));
const stateCookieOf = (started) => `${STATE_COOKIE}=${cookiesOf(started)[STATE_COOKIE]}`;
const madeUpDev = (db) => db.batch([
    db.prepare("INSERT INTO users (id, login, created_at, last_login_at) VALUES (583231, 'made_up_dev', ?1, ?1)").bind(at),
    db.prepare("INSERT INTO identities (provider, subject, user_id, created_at) VALUES ('github', '583231', 583231, ?1)").bind(at),
]);
const sessionOf = async (id, name) => `${SESSION_COOKIE}=${await signSession({ id, name }, env.SESSION_SECRET, NOW)}`;

// Google's answer to a start, at the callback, with the code `answer` makes of the URL the start sent the browser to.
async function backFrom(send, started, {
    cookie, answer = (asked) => ({ code: codeFor(asked), state: asked.searchParams.get('state') }),
} = {}) {
    const asked = new URL(started.headers.get('location'));
    const back = new URL(`${CLOUD}/playground/callback/google`);
    Object.entries(answer(asked)).forEach(([key, value]) => back.searchParams.set(key, value));
    const response = await send(`${back.pathname}${back.search}`, { cookie: [stateCookieOf(started), cookie].filter(Boolean).join('; ') });
    return { asked, response };
}

async function signIn(send, options) {
    const started = await send('/account/login/google');
    return { started, ...(await backFrom(send, started, options)) };
}

test('answers 503 while Signing in with Google is not set up, and the page offers it only once it is, after Apple and before GitHub', async () => {
    const unset = setup({ environment: { ...env, GOOGLE_CLIENT_SECRET: '' } });
    const { send } = setup();

    const refused = await unset.send('/account/login/google');
    const without = await (await unset.send('/login')).text();
    const all = await (await send('/login?next=playground')).text();
    const places = ['apple', 'google', 'github'].map((provider) => all.indexOf(`href="/account/login/${provider}?next=playground"`));

    assert.deepEqual([refused.status, (await refused.json()).error], [503, 'Signing in with Google is not set up.']);
    assert.ok(!without.includes('/account/login/google') && without.includes('Continue with Apple') && without.includes('Continue with GitHub'));
    assert.ok(places[0] > 0 && places[0] < places[1] && places[1] < places[2], `${places}`);
    assert.ok(all.includes('Continue with Google'));
});

test('sends the browser to Google asking for openid and the profile\'s name, with the callback Google lists, a state it remembers, the challenge of a verifier it keeps and the account chooser', async () => {
    const { send } = setup();

    const started = await send('/account/login/google?next=playground');
    const asked = new URL(started.headers.get('location'));
    const [state, secret, next, provider] = cookiesOf(started)[STATE_COOKIE].split('.');

    assert.equal(started.status, 302);
    assert.equal(`${asked.origin}${asked.pathname}`, 'https://accounts.google.com/o/oauth2/v2/auth');
    assert.deepEqual(Object.fromEntries(asked.searchParams), {
        client_id: 'made-up.apps.googleusercontent.com',
        redirect_uri: `${API}/playground/callback/google`,
        response_type: 'code',
        scope: 'openid profile',
        state,
        code_challenge: s256(secret),
        code_challenge_method: 'S256',
        prompt: 'select_account',
    });
    assert.deepEqual([next, provider], ['playground', 'google']);
    assert.ok(!asked.href.includes(secret));
    assert.match(started.headers.getSetCookie()[0], /^__Host-pg_oauth=[^;]+; Max-Age=600; Path=\/; Secure; HttpOnly; SameSite=Lax$/);
});

test('exchanges the code with the client secret and the verifier, keeps no token, and reads nothing but sub', async () => {
    const { fetcher, calls } = google();
    const { db, accounts, send } = setup({ fetcher });
    await madeUpDev(db);
    await db.prepare("INSERT INTO identities (provider, subject, user_id, created_at) VALUES ('google', ?1, 583231, ?2)").bind(GOOGLE_SUB, at).run();

    const { started, response } = await signIn(send);

    assert.equal(response.headers.get('location'), `${CLOUD}/login#login=ok`);
    assert.ok(cookiesOf(response)[SESSION_COOKIE]);
    assert.deepEqual(calls.token, [{
        client_id: 'made-up.apps.googleusercontent.com',
        client_secret: 'made-up-google-secret',
        code: calls.token[0].code,
        code_verifier: cookiesOf(started)[STATE_COOKIE].split('.')[1],
        grant_type: 'authorization_code',
        redirect_uri: `${API}/playground/callback/google`,
    }]);
    // The account keeps its GitHub name through a sign-in with its Google account, which brings none.
    assert.equal((await accounts.standing('583231')).name, 'made_up_dev');
    const kept = JSON.stringify([...(await db.prepare('SELECT * FROM users').all()).results, ...(await db.prepare('SELECT * FROM identities').all()).results]);
    assert.ok(!kept.includes('made-up-google-access-token'));
});

test('asks before it makes an account for a Google account crossbind does not know, then names it by the last four digits of its id', async () => {
    const { db, send } = setup();

    const { response } = await signIn(send);
    const pending = `${PENDING_COOKIE}=${cookiesOf(response)[PENDING_COOKIE]}`;
    const asked = await (await send('/login', { cookie: pending })).text();
    const made = await send('/account/new', { method: 'POST', origin: CLOUD, cookie: pending });
    const page = await (await send('/login', { cookie: `${SESSION_COOKIE}=${cookiesOf(made)[SESSION_COOKIE]}` })).text();

    assert.deepEqual([response.headers.get('location'), cookiesOf(response)[SESSION_COOKIE]], [`${CLOUD}/login`, undefined]);
    assert.ok(asked.includes('No crossbind account signs in with this Google account yet.'));
    const apple = asked.indexOf('<a class="signin apple" href="/account/login/apple">');
    assert.ok(asked.includes('<p>Sign in to your existing account to link this Google account.</p>'));
    assert.ok(apple > 0 && apple < asked.indexOf('<a class="signin github" href="/account/login/github">'), 'Apple first, then GitHub');
    assert.ok(asked.includes('href="/account/login/apple"') && asked.includes('href="/account/login/github"'));
    assert.deepEqual([made.status, made.headers.get('location')], [303, `${CLOUD}/login#login=ok`]);
    assert.deepEqual((await db.prepare('SELECT id, login FROM users').all()).results, [{ id: OWN_IDS_FROM + 1643, login: '' }]);
    assert.deepEqual((await db.prepare('SELECT provider, subject FROM identities').all()).results, [{ provider: 'google', subject: GOOGLE_SUB }]);
    assert.ok(page.includes(`Signed in as <strong>crossbind account …${String(OWN_IDS_FROM + 1643).slice(-4)}</strong>.`));
});

test('a Google account\'s name names the account it makes, and one it signs in to that has no name; a GitHub name or one its person set stays', async () => {
    const { db, accounts, send } = setup({ fetcher: google({ claims: { name: '  Ada   Lovelace ' } }).fetcher });
    const { response } = await signIn(send);
    const pending = `${PENDING_COOKIE}=${cookiesOf(response)[PENDING_COOKIE]}`;
    const made = await send('/account/new', { method: 'POST', origin: CLOUD, cookie: pending });
    const id = String(OWN_IDS_FROM + 1643);
    const page = await (await send('/login', { cookie: `${SESSION_COOKIE}=${cookiesOf(made)[SESSION_COOKIE]}` })).text();
    const named = (await accounts.standing(id)).name;

    await db.prepare('UPDATE users SET name=NULL WHERE id=?').bind(id).run();
    await signIn(send);
    const signedIn = (await accounts.standing(id)).name;
    await accounts.rename(id, 'Grace');
    await signIn(send);
    const kept = (await accounts.standing(id)).name;
    const other = setup({ fetcher: google({ claims: { name: 'Ada Lovelace' } }).fetcher });
    await madeUpDev(other.db);
    await other.db.prepare("INSERT INTO identities (provider, subject, user_id, created_at) VALUES ('google', ?1, 583231, ?2)").bind(GOOGLE_SUB, at).run();
    await signIn(other.send);

    assert.equal(named, 'Ada Lovelace');
    assert.ok(page.includes('Signed in as <strong>Ada Lovelace</strong>.'));
    assert.deepEqual([signedIn, kept, (await other.accounts.standing('583231')).name], ['Ada Lovelace', 'Grace', 'made_up_dev']);
});

test('signs nobody in on an answer that is not this sign-in\'s, and takes Google\'s issuer with or without its scheme', async () => {
    const tries = {
        'Google\'s cancel': [{}, (asked) => ({ error: 'access_denied', state: asked.searchParams.get('state') })],
        'another state': [{}, (asked) => ({ code: codeFor(asked), state: 'made-up-state' })],
        'another verifier': [{}, (asked) => ({ code: Buffer.from(JSON.stringify({ challenge: s256('made-up-verifier') })).toString('base64url'), state: asked.searchParams.get('state') })],
        'Google\'s 500': [{ status: 500 }],
        'another issuer': [{ claims: { iss: 'https://evil.example' } }],
        'another audience': [{ claims: { aud: 'another.apps.googleusercontent.com' } }],
        'an expired token': [{ claims: { exp: Math.floor(NOW / 1000) - 1 } }],
        'no user': [{ claims: { sub: '' } }],
        'an id over 255 characters': [{ claims: { sub: '1'.repeat(256) } }],
        'the issuer without its scheme': [{ claims: { iss: 'accounts.google.com' } }],
    };

    const outcomes = {};
    for (const [name, [answer, code]] of Object.entries(tries)) {
        const { db, send } = setup({ fetcher: google(answer).fetcher });
        const { response } = await signIn(send, code ? { answer: code } : {});
        const cookies = cookiesOf(response);
        outcomes[name] = {
            location: response.headers.get('location'), signedIn: Boolean(cookies[SESSION_COOKIE]), asked: Boolean(cookies[PENDING_COOKIE]), accounts: await db.prepare('SELECT count(1) AS n FROM users').first('n'),
        };
    }

    const failed = {
        location: `${CLOUD}/login#login=failed`, signedIn: false, asked: false, accounts: 0,
    };
    assert.deepEqual(outcomes, {
        'Google\'s cancel': { ...failed, location: `${CLOUD}/login#login=cancelled` },
        'another state': failed,
        'another verifier': failed,
        'Google\'s 500': failed,
        'another issuer': failed,
        'another audience': failed,
        'an expired token': failed,
        'no user': failed,
        'an id over 255 characters': failed,
        'the issuer without its scheme': {
            location: `${CLOUD}/login`, signedIn: false, asked: true, accounts: 0,
        },
    });
});

test('takes no state of a GitHub sign-in at Google\'s callback, nor one of Google\'s at GitHub\'s, though the answer would hold', async () => {
    const both = (url, init) => (url.startsWith('https://oauth2.googleapis.com/') ? google().fetcher(url, init) : github({ now: NOW })(url, init));
    const { db, send } = setup({ fetcher: both });
    const githubStart = await send('/account/login/github');
    const googleStart = await send('/account/login/google');
    const asked = (started) => new URL(started.headers.get('location'));
    // Codes each callback would take but for the provider its state cookie names.
    const code = (started) => codeFor(asked(started));

    const atGoogle = await send(`/playground/callback/google?code=${code(githubStart)}&state=${asked(githubStart).searchParams.get('state')}`, { cookie: stateCookieOf(githubStart) });
    const atGitHub = await send(`/playground/callback/github?code=${code(googleStart)}&state=${asked(googleStart).searchParams.get('state')}`, { cookie: stateCookieOf(googleStart) });

    assert.deepEqual([atGoogle, atGitHub].map((response) => response.headers.get('location')), [`${CLOUD}/login#login=failed`, `${CLOUD}/login#login=failed`]);
    assert.equal(await db.prepare('SELECT count(1) AS n FROM users').first('n'), 0);
});

test('links a Google account from the account\'s page, lists it among the sign-ins, and unlinks it', async () => {
    const { db, send } = setup();
    await madeUpDev(db);
    const session = await sessionOf('583231', 'made_up_dev');
    const offered = await (await send('/login', { cookie: session })).text();

    const started = await send('/account/link/google', { method: 'POST', origin: CLOUD, cookie: session });
    const { response } = await backFrom(send, started, { cookie: session });
    const page = await (await send('/login', { cookie: `${session}; ${NOTICE_COOKIE}=${cookiesOf(response)[NOTICE_COOKIE]}` })).text();
    const unlinked = await send('/account/unlink', {
        method: 'POST', origin: CLOUD, cookie: session, form: { provider: 'google' },
    });

    assert.ok(offered.includes('<form method="post" action="/account/link/google"><button type="submit">Link a Google account</button></form>'));
    assert.equal(response.headers.get('location'), `${CLOUD}/login`);
    assert.ok(page.includes('The Google account is linked: it signs in to this account too.'));
    assert.ok(page.includes('<span>Google account</span>') && page.includes('<input type="hidden" name="provider" value="google">'));
    assert.equal(unlinked.status, 303);
    assert.deepEqual((await db.prepare('SELECT provider FROM identities WHERE unlinked_at IS NULL').all()).results, [{ provider: 'github' }]);
});

test('links no second Google account to an account that has one, and says so', async () => {
    const { db, send } = setup({ fetcher: google({ subject: OTHER_GOOGLE_SUB }).fetcher });
    await madeUpDev(db);
    await db.prepare("INSERT INTO identities (provider, subject, user_id, created_at) VALUES ('google', ?1, 583231, ?2)").bind(GOOGLE_SUB, at).run();
    const session = await sessionOf('583231', 'made_up_dev');

    const started = await send('/account/link/google', { method: 'POST', origin: CLOUD, cookie: session });
    const { response } = await backFrom(send, started, { cookie: session });
    const page = await (await send('/login', { cookie: `${session}; ${NOTICE_COOKIE}=${cookiesOf(response)[NOTICE_COOKIE]}` })).text();

    assert.ok(page.includes('<p class="notice" role="status">This account already has a Google account linked: unlink it first.</p>'));
    assert.deepEqual((await db.prepare("SELECT subject FROM identities WHERE provider = 'google'").all()).results, [{ subject: GOOGLE_SUB }]);
});

test('never logs Google\'s id, a token or a code, and says why a sign-in failed', async (t) => {
    const lines = t.mock.method(console, 'log', () => {});
    const ok = google();
    const { db, send } = setup({ fetcher: ok.fetcher });
    await madeUpDev(db);
    await db.prepare("INSERT INTO identities (provider, subject, user_id, created_at) VALUES ('google', ?1, 583231, ?2)").bind(GOOGLE_SUB, at).run();
    const lying = setup({ fetcher: google({ claims: { aud: 'another.apps.googleusercontent.com' } }).fetcher });

    const { response } = await signIn(send);
    const { response: refused } = await signIn(lying.send);

    assert.equal(response.headers.get('location'), `${CLOUD}/login#login=ok`);
    assert.equal(refused.headers.get('location'), `${CLOUD}/login#login=failed`);
    const logged = lines.mock.calls.map((each) => each.arguments[0]);
    assert.deepEqual(logged.map((line) => JSON.parse(line)), [{ event: 'login-failed', provider: 'google', message: 'Google\'s id_token is not for this sign-in' }]);
    assert.ok(![GOOGLE_SUB, 'made-up-google-access-token', ok.calls.token[0].code].some((secret) => logged.join('\n').includes(secret)));
});
