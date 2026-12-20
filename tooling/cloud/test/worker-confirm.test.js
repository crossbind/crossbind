import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cloudHarness } from './support/cloud.mjs';
import { softPasskey } from './support/passkey.mjs';

const ORIGIN = 'https://cloud.example.test';
const MINUTE = 60_000;
const AUTH = '/account/auth/';
const cookieOf = (response, name) => response.headers.getSetCookie().find((one) => one.startsWith(`${name}=`))?.split(';')[0];
const KEY = { kind: 'key', label: 'ci', scopes: ['builds:read'] };

// An owner whose sign-in is 16 minutes old, and an action that asks for a recent one.
async function stale() {
    const h = await cloudHarness();
    const workspace = `/dashboard/api/workspaces/${h.owner.id}`;
    const { id } = await h.json(`${workspace}/projects`, { data: { name: 'geometry' } }, 201);
    h.advance(16 * MINUTE);
    const makeKey = (cookie = h.owner.cookie, status = 201) => h.json(`${workspace}/projects/${id}/grants`, { data: KEY, cookie }, status);
    return { h, makeKey };
}

const passkey = (h, key, user) => h.db.prepare('INSERT INTO passkeys VALUES(?,?,?,?,?,?,NULL)').bind(key.id, user.id, key.publicKey, 0, 'Laptop', h.now()).run();
const linkEmail = (h, user, address) => h.db.prepare("INSERT INTO identities(provider,subject,user_id,created_at) VALUES('email',?,?,?)")
    .bind(address, user.id, new Date(h.now()).toISOString()).run();

test('an action that needs a recent sign-in says that a confirmation will do', async () => {
    const { makeKey } = await stale();
    const answer = await makeKey(undefined, 403);
    assert.equal(answer.confirm, true);
    assert.match(answer.error, /Confirm it’s you/);
});

test('a passkey confirms the same account alone, and renews the session for the action', async () => {
    const { h, makeKey } = await stale();
    const other = await h.member('2');
    const [mine, theirs] = [softPasskey('mine'), softPasskey('theirs')];
    await passkey(h, mine, h.owner.user);
    await passkey(h, theirs, other.user);
    const confirm = async (key, user, status) => {
        const started = await h.request(`${AUTH}confirm/start`, { data: {} });
        const { options } = await started.json();
        assert.deepEqual(options.allowCredentials.map(({ id }) => id), ['mine']);
        assert.equal(options.userVerification, 'required');
        const cookie = `${h.owner.cookie}; ${cookieOf(started, '__Host-cb_verify')}`;
        const finished = await h.request(`${AUTH}confirm/finish`, { data: { credential: key.answer(options, ORIGIN, user.id) }, cookie });
        assert.equal(finished.status, status);
        return cookieOf(finished, '__Host-pg_session');
    };
    await confirm(theirs, other.user, 400);
    await makeKey(await confirm(mine, h.owner.user, 200));
});

test('without a passkey at hand, a code goes to the account’s own email, and it renews the session for the action', async () => {
    const { h, makeKey } = await stale();
    await linkEmail(h, h.owner.user, 'owner@example.test');
    await passkey(h, softPasskey('on-a-phone'), h.owner.user);
    const started = await h.request(`${AUTH}confirm/start`, { data: { passkey: false, email: 'someone@example.test' } });
    assert.deepEqual(await started.json(), { sent: true, to: 'o•••@example.test' });
    assert.deepEqual(h.email.map(({ to }) => to), ['owner@example.test'], 'never an address the page names');
    const flow = `${h.owner.cookie}; ${cookieOf(started, '__Host-cb_verify')}`;
    const [code] = h.email[0].text.match(/\d{8}/);
    const finished = await h.request(`${AUTH}confirm/finish`, { data: { code }, cookie: flow });
    assert.equal(finished.status, 200);
    assert.deepEqual(await finished.json(), { confirmed: true });
    const session = cookieOf(finished, '__Host-pg_session');
    await makeKey(session);
    await h.json(`${AUTH}confirm/finish`, { data: { code }, cookie: flow }, 400);
});

test('a code of another flow, or another account’s, confirms nothing', async () => {
    const { h } = await stale();
    const other = await h.member('2');
    await linkEmail(h, other.user, 'other@example.test');
    const theirs = await h.request(`${AUTH}confirm/start`, { data: {}, cookie: other.cookie });
    const [code] = h.email[0].text.match(/\d{8}/);
    await h.json(`${AUTH}confirm/finish`, { data: { code }, cookie: `${h.owner.cookie}; ${cookieOf(theirs, '__Host-cb_verify')}` }, 400);
    const linking = await h.request(`${AUTH}link-email/start`, { data: { email: 'new@example.test' }, cookie: other.cookie });
    const [mailed] = h.email[1].text.match(/\d{8}/);
    await h.json(`${AUTH}confirm/finish`, { data: { code: mailed }, cookie: `${other.cookie}; ${cookieOf(linking, '__Host-cb_verify')}` }, 400);
});

test('an account with neither a passkey nor an email signs in again with its own providers', async () => {
    const { h } = await stale();
    await h.db.prepare("INSERT INTO identities(provider,subject,user_id,created_at,unlinked_at) VALUES('google','g',?,'',?)").bind(h.owner.user.id, '2026-03-01').run();
    assert.deepEqual(await h.json(`${AUTH}confirm/start`, { data: {} }), { signIn: ['github'] });
});
