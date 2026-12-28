import { test } from 'node:test';
import assert from 'node:assert/strict';
import PRIVACY_PAGE from '../src/pages/privacy.js';
import { SITE_ROUTES } from '../src/site-pages.js';
import googlePlay from '../../extensions/google-play/index.js';
import snapStore from '../../extensions/snap-store/index.js';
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
    assert.ok(text.includes('It records that address, your GitHub id and name, and when GitHub made a GitHub account younger than 30 days'));
    assert.ok(text.includes('["Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days","Until you delete your account"]'));
    assert.ok(text.includes('has the same until that GitHub account is 30 days old'));
    assert.equal(PENDING_TTL_SECONDS, 600);
    assert.ok(text.includes('for ten minutes') && text.includes('Ten minutes, in your browser alone'));
});

test('names the email address every account has, what each provider is asked for, and how long the address is kept', () => {
    assert.ok(!/no email/i.test(text));
    assert.ok(text.includes('Every account has one email address, which has to be verified'));
    assert.ok(text.includes('whoever reads its mail can sign in to the account'));
    assert.ok(text.includes('asks Apple for your email address, and for no name'));
    assert.ok(text.includes('asks Google for your email address, and for no name'));
    assert.ok(text.includes('asks GitHub for permission to read your email addresses'));
    assert.ok(text.includes('["Your email address","Until you change it or delete your account"]'));
    assert.ok(text.includes('["An email address that a team invites","Up to two days; if the invitation is accepted, until a day after the member leaves the team"]'));
});

test("names the one token of a provider that is kept, Apple's, and what ends it", () => {
    assert.ok(text.includes('No GitHub or Google token, nothing to pay with'));
    assert.ok(text.includes("the token of your last sign-in, encrypted, only to end crossbind's access at Apple"));
    assert.ok(text.includes('crossbind then revokes the token, and Apple may email you about it'));
    assert.ok(text.includes('["Apple\'s token of your last sign-in, encrypted","Until you unlink it or delete your account"]'));
    assert.ok(!/no Apple token|revoked at once/.test(text));
});

test('names who sees the address and the name of an account', () => {
    assert.ok(text.includes('No sign-in asks for a name'));
    assert.ok(text.includes('The members of an organization you join see your email address'));
    assert.ok(text.includes("the last four digits of your account's id, and never your email address"));
});

test('says how to delete the account on the web, in the app and with the CLI, in that order, under the address the stores list', () => {
    const at = PRIVACY_PAGE.blocks.findIndex(({ id }) => id === 'delete');
    const [ways, command, what] = PRIVACY_PAGE.blocks.slice(at + 1);
    const places = ["[your account's page](https://api.crossbind.dev/login)", 'In the crossbind app, open Settings, press Delete account…', '`crossbind login`'].map((way) => ways.text.indexOf(way));

    assert.ok(places[0] >= 0 && places[0] < places[1] && places[1] < places[2], places.join());
    assert.equal(command.code, 'crossbind account delete --yes');
    assert.match(what.text, /^Each of these deletes your account, .*Two things stay after it/);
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

test('names what is kept of an app made with an assistant, who reads it, and what ends an assistant\'s connection', () => {
    assert.ok(text.includes('the source of every version you save') && text.includes('and so can an assistant you let read it'));
    assert.ok(text.includes('["An app you make with an assistant: the source of each version, its name, store texts and notes","Until the app, or the account that owns its workspace, is deleted"]'));
    assert.ok(text.includes('also reaches the company that runs it'));
    assert.ok(text.includes('["An assistant you connect: which one, what you allowed, and its tokens as hashes","Until you disconnect it, or 30 days"]'));
    assert.ok(text.includes('No link opens the app to someone who is signed out'));
});

test('names what crossbind cloud does with a Google sign-in from a chat, and the upload key it keeps', () => {
    assert.ok(text.includes('It never stores the token and asks for no lasting access; the token expires within the hour'));
    assert.ok(text.includes('It keeps the key encrypted') && text.includes("You can download the key or remove it on the app's Publish page"));
    assert.ok(text.includes('["The upload key of an app you send to Google Play from a chat, encrypted","Until you remove it, or delete the app or your account"]'));
    assert.ok(text.includes('["Google\'s tokens","None: each expires within the hour"]'));
});

test("names the one permission the CLI's Google Play sign-in asks for, and the keychain entry it keeps", () => {
    assert.equal(googlePlay().settings.GOOGLE_PLAY_SIGN_IN.isSecret, true);
    assert.ok(text.includes(`(\`${PLAY_SCOPE.split('/').at(-1)}\`)`));
    assert.ok(text.includes('`crossbind config delete GOOGLE_PLAY_SIGN_IN`'));
});

test("names the keychain entry the CLI's Snap Store sign-in keeps", () => {
    assert.equal(snapStore().settings.SNAP_STORE_CREDENTIALS.isSecret, true);
    assert.ok(text.includes('`crossbind config delete SNAP_STORE_CREDENTIALS`'));
});
