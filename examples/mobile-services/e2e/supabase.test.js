import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-supabase/page';
import { launch } from './test.mjs';

test('Supabase uses secure storage and releases notes and listeners on sign-out', async (t) => {
    const session = { user: { id: 'private-user' } };
    let connected, changed, notify, status, listener, credentials, scope;
    let removed = 0;
    let unsubscribed = false;
    const channel = {
        on(event, filter, callback) {
            listener = { event, filter };
            changed = callback;
            return this;
        },
        subscribe(callback) { status = callback; },
    };
    const client = {
        auth: {
            async getSession() {
                await connected.options.auth.storage.getItem('session');
                return { data: { session: null } };
            },
            onAuthStateChange(callback) {
                notify = callback;
                return { data: { subscription: { unsubscribe() { unsubscribed = true; } } } };
            },
            async signInWithPassword(options) {
                credentials = options;
                await connected.options.auth.storage.setItem('session', 'private-token');
                return { data: { session } };
            },
            async signOut(options) {
                scope = options.scope;
                await connected.options.auth.storage.removeItem('session');
                return {};
            },
        },
        from(table) {
            return { select: (fields) => ({ limit: async (limit) => {
                assert.deepEqual([table, fields, limit], ['notes', 'id, title', 10]);
                return { data: [{ title: '<b>private-note</b>' }] };
            } }) };
        },
        channel: () => channel,
        removeChannel() { removed++; },
    };
    const provider = {
        id: '@supabase/supabase-js', name: 'createClient',
        implementation(url, key, options) {
            connected = { url, key, options };
            return client;
        },
    };
    const { calls, click, el, window } = await launch(t, build, parseHTML, sdk, 'services/supabase', () => null, { provider });
    assert.deepEqual(Object.keys(sdk), ['createClient']);
    el('key').value = 'sb_publishable_sample';
    el('url').value = 'http://test.supabase.co';
    await click('connect');
    assert.equal(connected, undefined);
    el('url').value = 'https://test.supabase.co';
    await click('connect');
    assert.equal(connected.url, 'https://test.supabase.co');
    assert.equal(connected.key, 'sb_publishable_sample');
    assert.equal(connected.options.auth.detectSessionInUrl, false);
    assert.ok(el('notes').hidden);
    el('email').value = 'test@example.com';
    el('password').value = 'private-password';
    await click('signIn');
    assert.deepEqual(credentials, { email: 'test@example.com', password: 'private-password' });
    assert.equal(el('password').value, '');
    await click('read');
    assert.equal(el('rows').textContent, '<b>private-note</b>');
    assert.equal(el('rows').firstElementChild.childElementCount, 0);
    await click('watch');
    assert.deepEqual(listener, { event: 'postgres_changes', filter: { event: '*', schema: 'public', table: 'notes' } });
    status('SUBSCRIBED');
    assert.equal(el('stream').textContent, 'Listening');
    changed();
    assert.match(el('status').textContent, /Notes changed/);
    await click('watch');
    assert.equal(removed, 1);
    await click('watch');
    await click('signOut');
    assert.equal(scope, 'local');
    assert.equal(removed, 2);
    assert.ok(el('notes').hidden);
    assert.equal(el('rows').textContent, '');
    changed();
    assert.match(el('status').textContent, /Signed out/);
    assert.doesNotMatch(document.body.textContent, /private-/);
    assert.deepEqual(calls.map(({ name }) => name), [
        'secure-storage.getItem', 'secure-storage.setItem', 'secure-storage.removeItem',
    ]);
    notify('SIGNED_IN', session);
    await click('watch');
    status('CHANNEL_ERROR');
    assert.equal(removed, 3);
    window.dispatchEvent(new window.Event('pagehide'));
    assert.ok(unsubscribed);
});
