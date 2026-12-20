import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    inkOn, listingToSave, openStep, pinOf, rebased, shownListing, signedHere, stepsOf,
} from '../panel/src/publish.js';

const NONE = { appId: null, signed: [] };
const done = (state) => stepsOf(state).filter((step) => step.isDone).map((step) => step.id);

test('Publish opens at the first step not done, and Upload stays open once the version is signed', () => {
    const cases = [
        [{ stored: null, publish: NONE, version: 3, pin: null }, 'store'],
        [{ stored: { title: 'Take five' }, publish: NONE, version: 3, pin: null }, 'appId'],
        [{ stored: { title: 'Take five' }, publish: { appId: 'com.example.app', signed: [] }, version: 3, pin: null }, 'key'],
        [{ stored: { title: 'Take five' }, publish: { appId: 'com.example.app', signed: [] }, version: 3, pin: 'AB:CD' }, 'sign'],
        [{ stored: { title: 'Take five' }, publish: { appId: 'com.example.app', signed: [2] }, version: 3, pin: null }, 'sign'],
        [{ stored: { title: 'Take five' }, publish: { appId: 'com.example.app', signed: [3, 2] }, version: 3, pin: null }, 'sign'],
        [{ stored: { title: 'Take five' }, publish: { appId: 'com.example.app', signed: [3, 2] }, version: 3, pin: 'AB:CD', isSigned: true }, 'upload'],
        [{ stored: { title: 'Take five' }, publish: { appId: 'com.example.app', signed: [3, 2] }, version: 3, pin: 'AB:CD', isSigned: false }, 'sign'],
    ];
    for (const [state, open] of cases) assert.equal(openStep(stepsOf(state)), open, JSON.stringify(state));
    assert.deepEqual(done(cases[6][0]), ['store', 'appId', 'key', 'sign']);
    assert.deepEqual(stepsOf(cases[0][0]).map((step) => step.id), ['store', 'appId', 'key', 'sign', 'upload']);
});

test('the key a browser signed with is the one the signing page left in it, for that app ID alone', () => {
    const kept = new Map([['crossbind.upload.com.example.app', 'AB:CD']]);
    const storage = { getItem: (key) => kept.get(key) ?? null };
    const refusing = { getItem: () => { throw new Error('blocked'); } };

    assert.equal(pinOf(storage, 'com.example.app'), 'AB:CD');
    assert.equal(pinOf(storage, 'com.example.other'), null);
    assert.equal(pinOf(storage, null), null);
    assert.equal(pinOf(refusing, 'com.example.app'), null);
    kept.set('crossbind.cloud.signed.project', '2');
    assert.equal(signedHere(storage, 'project', 2), true);
    assert.equal(signedHere(storage, 'project', 3), false);
    assert.equal(signedHere(refusing, 'project', 2), false);
});

test('the icon\'s letters are dark on a light colour and white on a dark one, as the signing page draws them', () => {
    assert.equal(inkOn('#006952'), '#ffffff');
    assert.equal(inkOn('#f6d743'), '#142019');
    assert.equal(inkOn('#929292'), '#ffffff');
    assert.equal(inkOn('#939393'), '#142019');
});

const DERIVED = {
    title: 'Atlas', short: 'Maps offline', description: 'Maps offline, on the phone.', notes: 'Atlas · revision 4', color: '#006952', mark: 'A',
};

test('the store form shows the saved page under the fields its person changed, and saves no notes the page derives', () => {
    const edits = { short: { from: 'Maps offline', value: '  Maps, offline  ' } };

    assert.deepEqual(shownListing(DERIVED, edits), { ...DERIVED, short: '  Maps, offline  ' });
    assert.deepEqual(listingToSave({ listing: DERIVED, stored: null }, edits), {
        title: 'Atlas', short: 'Maps, offline', description: 'Maps offline, on the phone.', color: '#006952', mark: 'A',
    });
    assert.deepEqual(listingToSave({ listing: { ...DERIVED, notes: 'Faster' }, stored: { notes: 'Faster' } }, {}).notes, 'Faster', 'notes once written stay');
    assert.equal(listingToSave({ listing: DERIVED, stored: null }, { notes: { from: DERIVED.notes, value: 'Dark mode' } }).notes, 'Dark mode');
    assert.equal(listingToSave({ listing: DERIVED, stored: null }, { short: { from: 'Maps offline', value: ' ' } }).short, undefined, 'an emptied field is left out');
});

test('a field its person changed that a teammate saved since is a conflict, which a second save puts theirs over', () => {
    const edits = { short: { from: 'Maps offline', value: 'Mine' }, title: { from: 'Atlas', value: 'Atlas Pro' } };
    const saved = { ...DERIVED, short: 'Theirs', description: 'Their words' };

    assert.equal(listingToSave({ listing: saved, stored: { short: 'Theirs', description: 'Their words' } }, edits), null);
    const again = rebased(saved, edits);
    assert.deepEqual(again, { short: { from: 'Theirs', value: 'Mine' }, title: { from: 'Atlas', value: 'Atlas Pro' } });
    assert.deepEqual(listingToSave({ listing: saved, stored: { short: 'Theirs', description: 'Their words' } }, again), {
        title: 'Atlas Pro', short: 'Mine', description: 'Their words', color: '#006952', mark: 'A',
    });
});
