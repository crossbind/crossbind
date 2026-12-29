import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
    canRemove, checkingWords, cloudHostOf, compilingOf, leftWords, openLines, openRows, projectsState,
    rememberWorkspace, roleName, rowLine, workspaceFor,
} from '../src/projects.js';

const ACCOUNT = { id: '1099511627777', name: 'made-up-dev' };
const DEV = {
    id: 'AAAAAAAAAAAAAAAAAAAAAA', source: 'dev', project: { name: 'made-up-app' }, on: '192.168.1.6:5173',
};
const SNAPSHOT = {
    id: 'BBBBBBBBBBBBBBBBBBBBBB', source: 'snapshot', project: { name: 'other-app' }, version: 4, opened: 3,
};

test('the workspace selection belongs to one signed-in account and can fall back to personal previews', (context) => {
    const original = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    const values = new Map();
    Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: {
        getItem: (key) => values.get(key), setItem: (key, value) => values.set(key, value), removeItem: (key) => values.delete(key),
    } });
    context.after(() => {
        if (original) Object.defineProperty(globalThis, 'localStorage', original);
        else delete globalThis.localStorage;
    });
    rememberWorkspace(ACCOUNT, 'design');
    assert.equal(workspaceFor(ACCOUNT), 'design');
    assert.equal(workspaceFor(null), '');
    assert.equal(workspaceFor({ id: 'second' }), '');
    rememberWorkspace(ACCOUNT, '');
    assert.equal(workspaceFor(ACCOUNT), '');
    assert.equal(values.size, 0);
});

test('organization entries show their source and version and have no removal action on either sheet', () => {
    const row = { ...SNAPSHOT, workspace: 'design' };
    assert.equal(roleName('viewer'), 'Viewer');
    assert.deepEqual(rowLine(row), { where: 'App v4', changed: null });
    assert.equal(rowLine({ ...row, shared: true }).where, 'Shared preview v4');
    const checked = { ...row, organization: 'Design', account: ACCOUNT };
    assert.deepEqual(openLines(checked), { title: 'Open other-app?', runsAs: ACCOUNT.name, from: { organization: 'Design · v4' } });
    assert.equal(canRemove(checked), false);
    const { content } = openRows(checked);
    assert.equal(content[1].children[0].children[1].text, 'Design · v4');
    assert.deepEqual(content.filter((item) => item.type === 'button').map((item) => item.id), ['open']);
});

test("Projects' state comes from the account the page knows and the list the extension read", () => {
    assert.equal(projectsState({ account: undefined, listed: null }), 'unknown');
    assert.equal(projectsState({ account: null, listed: { sessions: [DEV], failure: null } }), 'out');
    assert.equal(projectsState({ account: ACCOUNT, listed: null }), 'reading');
    assert.equal(projectsState({ account: ACCOUNT, listed: { sessions: [], failure: null } }), 'empty');
    assert.equal(projectsState({ account: ACCOUNT, listed: { sessions: [DEV, SNAPSHOT], failure: null } }), 'list');
    assert.equal(projectsState({ account: ACCOUNT, listed: { sessions: [], failure: "Projects needs the network to read your account's list." } }), 'failed');
});

test("a row's line is a dev server's address, or a snapshot's version and the one this device opened before it", () => {
    assert.deepEqual(rowLine(DEV), { where: '192.168.1.6:5173', changed: null });
    assert.deepEqual(rowLine(SNAPSHOT), { where: 'snapshot v4', changed: 'changed since v3' });
    assert.deepEqual(rowLine({ ...SNAPSHOT, opened: 4 }), { where: 'snapshot v4', changed: null });
    assert.deepEqual(rowLine({ ...SNAPSHOT, opened: null }), { where: 'snapshot v4', changed: null });
    assert.equal(checkingWords(DEV), 'Checking 192.168.1.6:5173…');
    assert.equal(checkingWords(SNAPSHOT), 'Checking…');
});

test("the Open sheet's lines are what the check answered, and nothing else", () => {
    const checked = {
        session: DEV.id, source: 'dev', project: { name: 'made-up-app' }, account: { name: 'made-up-dev' }, on: '192.168.1.6:5173',
    };
    assert.deepEqual(openLines(checked), { title: 'Open made-up-app?', runsAs: 'made-up-dev', from: { on: '192.168.1.6:5173' } });
    const snapshot = {
        session: SNAPSHOT.id, source: 'snapshot', project: { name: 'other-app' }, account: { name: 'made-up-dev' }, version: 4, opened: 3,
    };
    assert.deepEqual(openLines(snapshot), { title: 'Open other-app?', runsAs: 'made-up-dev', from: { snapshot: 4, since: 3 } });
    assert.deepEqual(openLines({ ...snapshot, opened: null }).from, { snapshot: 4, since: null });
});

test("a phone's own sheet shows the same lines, and removes a snapshot alone", () => {
    const text = (rows) => rows.filter(({ type }) => type === 'row').map(({ children: [{ children }] }) => children.map((each) => each.text));
    const buttons = (rows) => rows.filter(({ type }) => type === 'button').map(({ id }) => id);
    const base = { project: { name: 'made-up-app' }, account: { name: 'made-up-dev' } };
    const dev = openRows({ ...base, source: 'dev', on: '192.168.1.6:5173' });
    assert.equal(dev.title, 'Open made-up-app?');
    assert.deepEqual(text(dev.content), [['Runs as', 'made-up-dev'], ['From', '192.168.1.6:5173, this network']]);
    assert.deepEqual(buttons(dev.content), ['open']);
    const snapshot = openRows({ ...base, source: 'snapshot', version: 4, opened: 3 });
    assert.deepEqual(text(snapshot.content)[1], ['From', 'snapshot v4, changed since v3']);
    assert.deepEqual(buttons(snapshot.content), ['open', 'remove']);
    assert.deepEqual(text(openRows({ ...base, source: 'snapshot', version: 4, opened: null }).content)[1], ['From', 'snapshot v4']);
});

test('VR is a separate choice on a headset only, never a preference supplied by a project', () => {
    const sheet = { ...DEV, account: ACCOUNT, immersive: true, canUseVR: true };
    const choices = (content) => content.filter(row => row.type === 'button').map(({ id, label }) => [id, label]);
    assert.deepEqual(choices(openRows(sheet).content), [['open', 'Open']]);
    const { content } = openRows(sheet, true);
    assert.deepEqual(choices(content), [['open', 'Open in window'], ['open-vr', 'Open with VR']]);
    assert.ok(content.some(row => row.type === 'text' && row.text.includes('hand tracking')));
    assert.deepEqual(choices(openRows({ ...SNAPSHOT, account: ACCOUNT }, true).content).map(([id]) => id), ['open', 'open-vr', 'remove']);
    assert.deepEqual(choices(openRows(sheet, false).content), [['open', 'Open']]);
    assert.deepEqual(choices(openRows({ ...sheet, presentation: 'window' }, true).content), [['open', 'Open']]);
    assert.deepEqual(choices(openRows({ ...sheet, presentation: 'vr' }, true).content), [['open-vr', 'Open with VR']]);
    assert.deepEqual(choices(openRows({ ...sheet, presentation: 'vr' }, false).content), [['open', 'Open']]);
    assert.deepEqual(choices(openRows({ ...sheet, presentation: 'hybrid' }, true).content), choices(content));
});

test("a bench compiles with the account signed in, through the extension's compile, and not at all signed out", () => {
    const compile = () => Promise.resolve({ status: 200 });
    assert.deepEqual(compilingOf(ACCOUNT, compile), { canCompile: true, compile });
    assert.deepEqual(compilingOf(null, compile), { canCompile: false, compile: null });
    assert.deepEqual(compilingOf(undefined, compile), { canCompile: false, compile: null });
});

test("what is left of the day's compiles, as the cloud counts it, and the packages' limit, as the compiler takes it", () => {
    assert.equal(leftWords(18), '18 compiles left today');
    assert.equal(leftWords(1), '1 compile left today');
    assert.equal(leftWords(0), '0 compiles left today');
});

test("Settings names the cloud a build asks where it is not production's", () => {
    assert.equal(cloudHostOf('https://api.crossbind.dev'), null);
    assert.equal(cloudHostOf('https://api-staging.crossbind.dev'), 'api-staging.crossbind.dev');
    assert.equal(cloudHostOf('http://127.0.0.1:27853'), '127.0.0.1:27853');
    assert.equal(cloudHostOf(null), null);
});
