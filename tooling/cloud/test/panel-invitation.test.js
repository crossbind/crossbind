import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dropInvitation, invitationOf, keepInvitation } from '../panel/src/invitation.js';

const storage = () => {
    const kept = new Map();
    return { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value), removeItem: (key) => kept.delete(key) };
};

test('an invitation link’s secret is kept in the tab and taken off the address, so a sign-in on the way loses nothing', () => {
    const tab = storage();
    const cleared = [];
    keepInvitation(tab, { pathname: '/join', hash: '#abc_DEF-123' }, (address) => cleared.push(address));
    assert.deepEqual(cleared, ['/join']);
    assert.equal(invitationOf(tab), 'abc_DEF-123');
    keepInvitation(tab, { pathname: '/join', hash: '' }, (address) => cleared.push(address));
    assert.equal(invitationOf(tab), 'abc_DEF-123', 'the address after a sign-in has no secret, and the kept one stays');
    dropInvitation(tab);
    assert.equal(invitationOf(tab), null);
});

test('only a join address with a secret of its shape is kept', () => {
    const tab = storage();
    keepInvitation(tab, { pathname: '/', hash: '#abc' }, () => assert.fail());
    keepInvitation(tab, { pathname: '/join', hash: '#<script>' }, () => {});
    assert.equal(invitationOf(tab), null);
});

test('a browser that refuses storage keeps the secret in its address and joins from there', () => {
    const refusing = { getItem: () => { throw new Error('no'); }, setItem: () => { throw new Error('no'); }, removeItem: () => { throw new Error('no'); } };
    keepInvitation(refusing, { pathname: '/join', hash: '#abc_DEF-123' }, () => assert.fail('the address keeps its secret'));
    assert.equal(invitationOf(refusing, '#abc_DEF-123'), 'abc_DEF-123');
    assert.equal(invitationOf(refusing), null);
    assert.doesNotThrow(() => dropInvitation(refusing));
});
