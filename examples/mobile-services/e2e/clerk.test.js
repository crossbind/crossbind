import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-clerk/page';
import { launch } from './test.mjs';

test('Clerk account screens follow session changes without exposing tokens', async (t) => {
    const events = [];
    let notify;
    class Clerk {
        constructor(key) { events.push(key); }
        async load() { events.push('load'); }
        addListener(callback) {
            notify = ({ user, session }) => {
                this.user = user;
                this.session = session;
                callback(this);
            };
            return () => events.push('unsubscribe');
        }
        openSignIn() { events.push('sign-in'); }
        openSignUp() { events.push('sign-up'); }
        openUserProfile() { events.push('profile'); }
        async signOut() { notify({}); }
    }
    const provider = { id: '@clerk/clerk-js', name: 'Clerk', implementation: Clerk };
    const { click, el, window } = await launch(t, build, parseHTML, sdk, 'services/clerk', assert.fail, { provider });
    assert.deepEqual(Object.keys(sdk), ['initialize']);
    el('key').value = 'sk_test_wrong';
    await click('connect');
    assert.deepEqual(events, []);
    el('key').value = 'pk_test_sample';
    await click('connect');
    assert.deepEqual(events, ['pk_test_sample', 'load']);
    assert.ok(el('member').hidden);
    await click('signIn');
    await click('signUp');
    notify({ user: { id: 'private-user' }, session: { getToken: async () => 'private-token' } });
    assert.ok(el('guest').hidden);
    await click('profile');
    assert.deepEqual(events.slice(-3), ['sign-in', 'sign-up', 'profile']);
    await click('token');
    assert.match(el('status').textContent, /Token received/);
    assert.doesNotMatch(document.body.textContent, /private-|pk_test_sample/);
    await click('signOut');
    assert.equal(el('state').textContent, 'Signed out');
    window.dispatchEvent(new window.Event('pagehide'));
    assert.equal(events.at(-1), 'unsubscribe');
});
