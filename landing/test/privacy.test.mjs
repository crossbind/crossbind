import { test } from 'node:test';
import assert from 'node:assert/strict';
import PRIVACY_PAGE from '../src/pages/privacy.js';
import { SITE_ROUTES } from '../src/site-pages.js';
import googlePlay from '../../extensions/google-play/index.js';
import { PLAY_SCOPE } from '../../extensions/google-play/src/googlePlay.js';
import {
    APP_CODE_SECONDS, APP_SIGN_IN_SECONDS, DEVICE_CODE_SECONDS, DEV_SESSION_SECONDS, MIN_GITHUB_ACCOUNT_DAYS,
    NEW_ACCOUNT_DAILY, PENDING_TTL_SECONDS, RUNNER_IDLE_SECONDS, SESSION_TTL_MS, SNAPSHOT_DAYS, TOKEN_IDLE_DAYS, USAGE_MONTHS_KEPT,
} from '../../tooling/cloud-contracts/policy.js';

const DAY_MS = 24 * 3600 * 1000;
const text = JSON.stringify(PRIVACY_PAGE);

test('is a page of the site', () => {
    assert.ok(SITE_ROUTES.includes('/privacy/'));
});

test('names the published Cloud retention periods', () => {
    assert.ok(text.includes(`${TOKEN_IDLE_DAYS} days unused`));
    assert.ok(text.includes(`signed in for ${SESSION_TTL_MS / DAY_MS} days`));
    assert.equal(USAGE_MONTHS_KEPT, 3);
    assert.ok(text.includes('the three before it'));
    assert.equal(RUNNER_IDLE_SECONDS, 60);
    assert.ok(text.includes('a minute after your last step'));
    assert.ok(!text.includes('two minutes after your last step'));
});

test('names what an account with no GitHub account linked has, and how long a first sign-in waits', () => {
    assert.equal(MIN_GITHUB_ACCOUNT_DAYS, 30);
    assert.equal(NEW_ACCOUNT_DAILY, 20);
    assert.ok(text.includes('compiles 20 a day of its own') && text.includes('for its first 30 days'));
    assert.ok(text.includes('It records your GitHub id and name, and when GitHub made a GitHub account younger than 30 days'));
    assert.ok(text.includes('["Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days","Until you delete your account"]'));
    assert.ok(text.includes('has the same until that GitHub account is 30 days old'));
    assert.equal(PENDING_TTL_SECONDS, 600);
    assert.ok(text.includes('for ten minutes') && text.includes('Ten minutes, in your browser alone'));
});

test('names how long a device\'s sign-in code works, and when it is deleted', () => {
    assert.equal(DEVICE_CODE_SECONDS, 10 * 60);
    assert.ok(text.includes('The code works for ten minutes') && text.includes('is deleted within a day'));
    assert.ok(text.includes('It works ten minutes, and is deleted within a day'));
});

test("names how long the crossbind app's sign-in waits and its code works, and when the code is deleted", () => {
    assert.equal(APP_SIGN_IN_SECONDS, 30 * 60);
    assert.equal(APP_CODE_SECONDS, 2 * 60);
    assert.ok(text.includes('waits in your browser alone, for half an hour') && text.includes('Half an hour, in your browser alone'));
    assert.ok(text.includes('the code works once and for two minutes') && text.includes('It works two minutes and once, and is deleted within a day'));
});

test('names how long a preview\'s session stays listed once it ends without stopping, and when it is deleted', () => {
    assert.equal(DEV_SESSION_SECONDS, 10 * 60);
    assert.ok(text.includes('leaves your devices\' list within ten minutes, and is deleted within a day'));
    assert.ok(text.includes('within ten minutes if it ends without stopping, and deleted within a day'));
});

test('names how long a snapshot is kept after its last upload, when its files are deleted, and that removing it deletes it at once', () => {
    assert.equal(SNAPSHOT_DAYS, 30);
    assert.ok(text.includes('A snapshot is kept for 30 days after its last upload'));
    assert.ok(text.includes('30 days after its last upload, or until a new upload replaces it or you remove it'));
    assert.ok(text.includes('removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once'));
});

test("names the one permission the CLI's Google Play sign-in asks for, and the keychain entry it keeps", () => {
    assert.equal(googlePlay().settings.GOOGLE_PLAY_SIGN_IN.isSecret, true);
    assert.ok(text.includes(`(\`${PLAY_SCOPE.split('/').at(-1)}\`)`));
    assert.ok(text.includes('`crossbind config delete GOOGLE_PLAY_SIGN_IN`'));
});
