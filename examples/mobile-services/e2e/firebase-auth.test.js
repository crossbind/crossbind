import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-auth/page';
import { launch } from './test.mjs';

test('guest, account creation, sign-in, token and sign-out use the selected project', async (t) => {
    let user = null;
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/firebase-auth', (name, options) => {
        if (name === 'firebase.isInitialized') return false;
        if (name === 'firebase-auth.signOut') user = null;
        if (name === 'firebase-auth.signInAnonymously') user = { anonymous: true, uid: 'visitor' };
        if (name === 'firebase-auth.createUser' || name === 'firebase-auth.signIn') {
            if (options.password === 'invalid') throw new Error('invalid password');
            user = { anonymous: false, email: options.email, uid: 'member' };
        }
        if (name === 'firebase-auth.getIdToken') return 'private-token';
        return user;
    });
    await click('initialize');
    assert.equal(calls.length, 1);
    const project = { appId: 'demo', senderId: '123', projectId: 'sample', apiKey: 'example-key' };
    for (const [id, text] of Object.entries(project)) el(id).value = text;
    await click('initialize');
    assert.deepEqual(calls[1], { name: 'firebase.initialize', options: project });
    await click('guest');
    assert.equal(el('profile').textContent, 'Guest');
    await click('token');
    assert.match(el('status').textContent, /token received/);
    await click('signOut');
    el('email').value = 'tester@example.com';
    el('password').value = 'invalid';
    await click('signIn');
    assert.match(el('status').textContent, /failed/);
    for (const id of ['createUser', 'signIn']) {
        el('password').value = ' pass word ';
        await click(id);
        assert.equal(calls.at(-1).options.password, ' pass word ');
        assert.equal(el('password').value, '');
        await click('refresh');
        assert.equal(el('profile').textContent, 'tester@example.com');
        await click('signOut');
        assert.equal(el('profile').textContent, 'Signed out');
    }
    assert.doesNotMatch(el('log').textContent, /private-token|pass word|invalid password|example-key/);
    coverage();
});
