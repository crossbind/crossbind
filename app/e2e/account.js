// The scripted flow's part of the account, Projects and Settings (e2e/flow.js runs it, in a test build alone). Each
// step presses the page's own controls by their role and their words and reads what the page shows; what the run's
// stand-in for crossbind cloud answers next, a link the system hands, or a press of the preview's own menu, it asks of
// the run. A step whose page goes, as a preview opens or a clearing begins, ends there: `leave()` keeps that the flow
// goes on from the next step as the page loads anew. In a build without Projects, as the run says it has, a step runs
// what of it is not Projects'.
import { events, invoke } from '@crossbind/extension-app/page';
import { preview } from '@crossbind/extension-preview/page';
import { PROJECTS_FUNCTIONS } from './functions.js';
import { IS_PHONE } from '../src/phone.js';
import {
    canRefresh, isOpenSheetUp, openSheetGone, openSheetUp, pressOpenSheet, readOpenSheet, refreshList, refusalUp, removalAsked,
} from './open-sheet.js';
import {
    area, closePage, control, discardEdits, find, go, isOn, nameOf, openStep, pick, pollFor, press, runShown, say, sheet, sleep, toRun, type, waitFor,
} from './page.js';

const SHEET_MS = 30000;
const QUIET_MS = 60000;
// How long a press has to take, and how long a link handed to the app in the background has to bring a read.
const PRESS_MS = 5000;
const AWAY_MS = 10000;
// How long a call let go may still be on its way, and a loopback closed may still take one.
const LET_GO_MS = 3000;
const TRADE_POLL_MS = 200;
const SIGN_IN = 'Sign in';
const DELETE = 'Delete account';
// A step of Learn's whose C++ an edit keeps from running, which offers Sign in signed out.
const STEP = '1.1 A function';

const textIn = (node, selector) => node?.querySelector(selector)?.textContent ?? null;
const textsIn = (node, selector) => [...(node?.querySelectorAll(selector) ?? [])].map((each) => each.textContent);
const up = (label) => waitFor(() => sheet(label), SHEET_MS, `the sheet "${label}"`);
const down = (label) => waitFor(() => !sheet(label), SHEET_MS, `the sheet "${label}" gone`);
const showing = (name) => waitFor(() => area()?.getAttribute('aria-label') === name, SHEET_MS, `${name} showing`);

// A screen beside the drawing, of the pull request that drew it: in the theme shown, then in the other, which the
// page's own variables key, each until the run answers that its shot is taken.
async function shot(name, part = '6b') {
    const root = document.documentElement;
    const theme = root.dataset.theme;
    for (const each of [theme, theme === 'dark' ? 'light' : 'dark']) {
        root.dataset.theme = each;
        await sleep(500);
        await toRun('shot', { name: `${part}-${name}-${each}` });
    }
    root.dataset.theme = theme;
}

const rows = () => [...area().querySelectorAll('.rows > button.row')];
// A touch as its user's on Android, on an area's tab, which is the system's.
const touchTab = (name) => toRun('touch', { words: name });
const nameOfAccount = (row) => row.querySelector('.main.name').firstChild.textContent;
const nameOfRow = (row) => row.querySelector('.main')?.firstChild?.textContent ?? '';
const listed = () => rows().map((row) => ({ name: nameOfRow(row), sub: textIn(row, '.sub') }));
const rowOf = (name) => waitFor(() => rows().find((row) => nameOfRow(row) === name), SHEET_MS, `the row of ${name}`);
async function okay() {
    await pressOpenSheet('OK');
    await openSheetGone();
}

// Where no system's sheet of iOS or macOS shows the sign-in's page, the run opens it as the system's browser would and
// hands the app its return as the system does (e2e/stand-in.mjs, browse): the page the app would open goes to the run,
// as the run's plan says for each load of the page (e2e/flow.js).
export function browseByRun() {
    const { signIn } = preview;
    let page = null;
    preview.signIn = (options = {}) => signIn({
        ...options,
        onMessage: (message) => {
            page = message.page ?? page;
            options.onMessage?.(message);
        },
    });
    preview.openSignInPage = () => toRun('browse', { page });
}

// The sign-in's codes the run's stand-in took, as the app trades each for its token; and a wait for one more.
const trades = async () => (await toRun('calls', { call: 'POST /v1/app/token' })).count;
async function traded(before) {
    const isTraded = await pollFor(async () => (await trades()) > before, SHEET_MS, TRADE_POLL_MS);
    if (!isTraded) throw new Error(`the sign-in traded no code in ${SHEET_MS / 1000} s`);
}

// A sign-in as its user makes one: the run approves the next for an account, whose page goes back to the app at once.
async function signIn(account) {
    await toRun('approve', { account });
    const before = await trades();
    await press('button', SIGN_IN);
    await traded(before);
    await down(SIGN_IN);
    // The page reads its account once the sheet has gone, and shows itself signed out until then.
    await waitFor(() => !find('button', SIGN_IN, area()), SHEET_MS, 'the account signed in');
}

// A bench with a C++ edit: Run, why it is off, and Sign in where it is.
async function editedBench() {
    await go('Playground');
    await pick('Sample', 'function');
    await discardEdits();
    await press('tab', 'native.cpp');
    await type('native.cpp', `${(await control('textbox', 'native.cpp')).value}\n// an edit of the run's\n`);
    const bench = area().querySelector('.bench');
    const why = bench.querySelector('.why');
    return {
        runOff: find('button', 'Run', bench)?.disabled ?? null, why: why?.firstChild?.textContent ?? null, signIn: Boolean(find('button', SIGN_IN, why ?? bench)),
    };
}

async function signedOut({ projects: hasProjects }) {
    let shownProjects = null;
    if (hasProjects) {
        await go('Projects');
        const projects = area();
        await control('button', SIGN_IN, projects);
        shownProjects = { hint: textIn(projects, '.hint'), signIn: Boolean(find('button', SIGN_IN, projects)), side: textIn(projects, '.head .side') };
        await shot('projects-out');
    }
    await go('Settings');
    const settings = area();
    await control('button', SIGN_IN, settings);
    const shownSettings = { row: textIn(settings, '.rows .row .main'), labels: textsIn(settings, '.label') };
    await shot('settings-out');
    const bench = await editedBench();
    await shot('pg-signin');
    await discardEdits();
    say('SIGNEDOUT', { projects: shownProjects, settings: shownSettings, bench });
}

// A sign-in from Projects, or from Settings in a build without Projects.
async function signIns({ projects: hasProjects }) {
    await go(hasProjects ? 'Projects' : 'Settings');
    // A code that has ended by the time the app trades it: its words, and the page signed out.
    await toRun('approve', { account: 'empty', isEnded: true });
    await press('button', SIGN_IN);
    const shown = await up(SIGN_IN);
    const refused = await waitFor(() => textIn(sheet(SIGN_IN), '.say.warn'), SHEET_MS, 'the refusal of a code that had ended')
        .catch(async (error) => {
            const { starts, trades } = await toRun('signInCounts', {});
            throw new Error(`${error.message} (local starts ${starts}, token exchanges ${trades}, sheet replaced ${shown !== sheet(SIGN_IN)})`);
        });
    await shot('signin-refused');
    // Start again, which no account is approved for: its page waits, as its user's does until they sign in, and the
    // sheet with it. Cancel ends the sign-in, and on Windows and Linux its loopback with it.
    await press('button', 'Start again', sheet(SIGN_IN));
    const waiting = await waitFor(() => !textIn(sheet(SIGN_IN), '.say.warn') && textIn(sheet(SIGN_IN), '.say'), SHEET_MS, 'the sheet that waits');
    await shot('signin-waiting');
    await press('button', 'Cancel', sheet(SIGN_IN));
    await down(SIGN_IN);
    await sleep(LET_GO_MS);
    const cancelled = {
        wayBack: await toRun('wayBack'),
        ...(hasProjects ? { hint: textIn(area(), '.hint') } : { row: textIn(area(), '.rows .row .main') }),
    };
    // A sign-in started over another before its page came: one sheet, and nothing of the first's end.
    const button = await control('button', SIGN_IN);
    button.click();
    await sleep(0);
    button.click();
    const over = await up(SIGN_IN);
    await waitFor(() => textIn(over, '.say'), SHEET_MS, 'the sheet of the second');
    await sleep(LET_GO_MS);
    const overShown = { warn: textIn(over, '.say.warn'), sheets: document.querySelectorAll('dialog[open]').length };
    await press('button', 'Cancel', over);
    await down(SIGN_IN);
    // The empty account: the page's own words for an empty list, the account's name at the head's side and in Settings.
    await signIn('empty');
    let empty = {};
    if (hasProjects) {
        await showing('Projects');
        await waitFor(() => textIn(area(), '.hint'), SHEET_MS, 'the empty list');
        empty = {
            ...empty, hint: textIn(area(), '.hint'), side: textIn(area(), '.head .side'), refresh: canRefresh(),
        };
        await shot('projects-empty');
    }
    await go('Settings');
    empty.settings = await waitFor(() => area().querySelector('.rows .row .main.name')?.firstChild?.textContent, SHEET_MS, "Settings' account");
    await press('button', 'Sign out');
    await control('button', SIGN_IN);
    say('SIGNIN', {
        refused,
        waiting,
        cancelled,
        over: overShown,
        empty,
        signedOut: textIn(area(), '.rows .row .main'),
    });
}

// A link handed as the system hands one while the app is signed out: Projects shows, and the link waits for a sign-in,
// here made from Settings. The link's check runs as the account comes, Projects not showing: its sheet opens in no area
// that does not show, and the page takes the next press, on Android a touch.
async function linkSignedOut() {
    const { dev, isAndroid } = await toRun('sessions');
    await go('Learn');
    await toRun('link', { session: dev.id });
    await showing('Projects');
    const waiting = { signIn: Boolean(await control('button', SIGN_IN)), sheet: isOpenSheetUp() };
    await go('Settings');
    await signIn('main');
    if (IS_PHONE) await sleep(PRESS_MS);
    else await waitFor(() => document.querySelector('main.view[aria-label="Projects"] dialog.sheet dl.kv'), SHEET_MS, "the link's sheet, checked as the account came");
    const openInHidden = IS_PHONE ? Number(isOpenSheetUp()) : document.querySelectorAll('main.view[hidden] dialog[open]').length;
    if (isAndroid) await touchTab('Learn').catch(() => null);
    else await go('Learn');
    const took = await waitFor(() => area()?.getAttribute('aria-label') === 'Learn', PRESS_MS, 'Learn after a press').then(() => true, () => false);
    say('LINKWAITED', { waiting, hidden: { openInHidden, took } });
}

// The link that waited opens once Projects shows.
async function linkOpens() {
    await go('Projects');
    await openSheetUp("the dev session's Open sheet");
    const lines = readOpenSheet();
    await shot('open');
    await pressOpenSheet('Cancel');
    await openSheetGone();
    say('LINKOPENED', { lines });
}

// A TV's QR code opens the app with its code: what asks, then Approve with no number, then with one, and Deny.
async function tvApproval() {
    const title = 'Sign in on your TV';
    const approve = async (number) => {
        const { code } = await toRun('tvLink', { number });
        const shown = await up(title);
        await waitFor(() => find('button', 'Approve', shown), SHEET_MS, "the TV's code looked up");
        const asked = { code: textIn(shown, '.bigcode') === code, label: textIn(shown, '.say.dim'), account: textIn(shown, '.kv dd') };
        if (number === null) await shot('tv-asks');
        await press('button', 'Approve', shown);
        await waitFor(() => find('button', 'Done', shown), SHEET_MS, 'the answer of Approve');
        if (number !== null) await shot('tv-number');
        const answered = { number: textIn(shown, '.bigcode'), words: textIn(shown, '.say'), ...(await toRun('tvDecided', { code })) };
        await press('button', 'Done', shown);
        await down(title);
        return { asked, answered };
    };
    const [near, far] = [await approve(null), await approve(53)];
    const { code } = await toRun('tvLink', {});
    const shown = await up(title);
    await press('button', 'Deny', shown);
    await down(title);
    say('TV', { near, far, denied: await toRun('tvDecided', { code }) });
}

async function list() {
    await go('Projects');
    await waitFor(() => rows().length > 0, SHEET_MS, 'the list');
    say('LIST', { side: textIn(area(), '.head .side'), rows: listed() });
    await shot('projects');
    await pick('Workspace', 'design');
    (await rowOf('Notes')).click();
    await openSheetUp('an organization app');
    say('ORGANIZATION', { role: textIn(area(), '.workspace > span'), rows: listed(), sheet: readOpenSheet() });
    await pressOpenSheet('Cancel');
    await openSheetGone();
    await pick('Workspace', '');
    await rowOf('e2e snapshot');
    // Read as Projects comes to show, as the app comes to the front with it showing, and at Refresh, and by no timer:
    // the minute's reads are one, and one for each time the app came to the front in it, as its user brought it.
    await go('Learn');
    const before = (await toRun('calls', { call: 'GET /v1/sessions' })).count;
    let actives = 0;
    const stopHearing = events.on('active', () => {
        actives += 1;
    });
    await go('Projects');
    await sleep(QUIET_MS);
    stopHearing();
    const quiet = (await toRun('calls', { call: 'GET /v1/sessions' })).count - before;
    await refreshList();
    await sleep(LET_GO_MS);
    const refreshed = (await toRun('calls', { call: 'GET /v1/sessions' })).count - before - quiet;
    // A list that could not be read: its words, then the list again.
    await toRun('unreachable', { call: 'GET /v1/sessions' });
    await refreshList();
    const failure = await waitFor(() => rows().length === 0 && textIn(area(), '.hint'), SHEET_MS, 'the list unread');
    await shot('projects-offline');
    await toRun('unreachable', { call: 'GET /v1/sessions', isUnreachable: false });
    await refreshList();
    await waitFor(() => rows().length > 0, SHEET_MS, 'the list again');
    say('LISTREAD', {
        quiet, actives, refreshed, failure,
    });
}

// Each session that stops before anything of its project loads: its words with OK, its source asked for its check alone.
async function failures() {
    const { failing, plain } = await toRun('sessions');
    const words = {};
    for (const [key, name] of Object.entries(failing)) {
        (await rowOf(name)).click();
        words[key] = await refusalUp();
        if (key === 'other') await shot('open-failed');
        await okay();
    }
    // A link to a session the account's list does not have, and one that names none.
    await toRun('link', { session: 'unlisted' });
    words.unlisted = await refusalUp();
    await okay();
    await toRun('link', { session: 'none' });
    words.noSession = await waitFor(() => textIn(area(), '.note'), SHEET_MS, "the link's words");
    // One at a time: a second tap while a check goes starts nothing; Cancel on the Open sheet opens nothing.
    const plainRow = await rowOf(plain.name);
    const otherRow = await rowOf(Object.values(failing)[0]);
    plainRow.click();
    otherRow.click();
    await openSheetUp("the plain project's Open sheet");
    const second = { title: readOpenSheet().title, sheets: IS_PHONE ? 1 : document.querySelectorAll('dialog[open]').length };
    await pressOpenSheet('Cancel');
    await openSheetGone();
    say('FAILURES', { words, second, asked: await toRun('asked') });
}

// A compile with the account signed in, as its user meets each of its answers.
async function compiling({ projects: hasProjects }) {
    const compiled = {};
    await toRun('compiles', { as: 'module', isHeld: true });
    await editedBench();
    const bench = area().querySelector('.bench');
    find('button', 'Run', bench).click();
    await waitFor(() => bench.querySelector('.dimline'), SHEET_MS, 'Compiling…');
    compiled.compiling = { words: textIn(bench, '.dimline'), runOff: !isOn(find('button', 'Run', bench)), packages: Boolean(find('button', 'Packages', bench)) };
    await shot('pg-compiling');
    await toRun('compiles', { as: 'module' });
    await waitFor(() => !bench.querySelector('.dimline') && !document.querySelector('iframe') && isOn(find('button', 'Run', bench)), SHEET_MS, "the compile's run");
    compiled.module = { lines: textsIn(bench, '.out .lines > div > div'), left: textIn(bench, '.why'), sent: await toRun('compiled') };
    await shot('pg-compiled');
    await toRun('compiles', { as: 'failed' });
    compiled.failed = await runShown();
    await shot('pg-error');
    await toRun('compiles', { as: 'unreachable' });
    compiled.unreachable = await runShown();
    await shot('pg-notice');
    await toRun('compiles', { as: 'last' });
    compiled.last = await runShown();
    // In a step of Learn too.
    await toRun('compiles', { as: 'module' });
    await go('Learn');
    await press('button', '1.1 A function');
    await press('tab', 'native.cpp');
    await type('native.cpp', `${(await control('textbox', 'native.cpp')).value}\n// an edit of the run's\n`);
    compiled.learn = await runShown();
    await discardEdits();
    await closePage('Learn');
    // The cloud no longer takes the token: the device signs out, and Run is off with Sign in under it.
    await toRun('revoke');
    await go('Playground');
    const playground = area().querySelector('.bench');
    find('button', 'Run', playground).click();
    await waitFor(() => find('button', SIGN_IN, playground), SHEET_MS, 'Sign in under Run');
    compiled.signedOut = { notice: textIn(playground, '.out .warn'), why: playground.querySelector('.why')?.firstChild?.textContent, runOff: find('button', 'Run', playground)?.disabled };
    await discardEdits();
    await go(hasProjects ? 'Projects' : 'Settings');
    await signIn('main');
    say('COMPILED', compiled);
}

async function packages() {
    await go('Playground');
    await pick('Sample', 'function');
    await discardEdits();
    await press('button', 'Packages');
    await control('region', 'crates.io');
    await shot('packages');
    const rowIn = (source, name) => find('group', name, find('region', source));
    await press('button', 'Add', rowIn('crossbind ports', 'sqlite3'));
    await press('button', 'Add', rowIn('crossbind ports', 'zlib'));
    const lines = { sqlite3: textIn(rowIn('crossbind ports', 'sqlite3'), '.use'), zlib: textIn(rowIn('crossbind ports', 'zlib'), '.use') };
    await closePage('Playground');
    const tabs = [...area().querySelectorAll('.files [role="tab"]')].map(nameOf);
    await press('tab', 'main.js');
    const main = (await control('textbox', 'main.js')).value.split('\n')[0];
    await press('button', 'Packages');
    await control('region', 'crates.io');
    await press('button', 'Remove', rowIn('crossbind ports', 'zlib'));
    const removed = !textIn(rowIn('crossbind ports', 'zlib'), '.use');
    for (const [source, name] of [['crossbind ports', 'expat'], ['crossbind ports', 'iconv'], ['crossbind ports', 'zlib'], ['crossbind ports', 'zstd'], ['crates.io', 'uuid'], ['crates.io', 'semver'], ['ConanCenter', 'fmt']]) {
        await press('button', 'Add', rowIn(source, name));
    }
    const full = { hint: textIn(area(), '.hint'), addOff: find('button', 'Add', rowIn('crossbind ports', 'tiff'))?.disabled ?? null };
    await shot('packages-full');
    await closePage('Playground');
    await discardEdits();
    say('PACKAGES', {
        lines, tabs, main, removed, full,
    });
}

// The dev session opened from its row: the page goes to the project's; the run hands a link to the snapshot once the
// project's page has said its lines in the preview's terminal, which ends the preview and brings the app's page back.
async function openDev({ leave }) {
    const { dev } = await toRun('sessions');
    await go('Projects');
    (await rowOf(dev.name)).click();
    await openSheetUp("the dev session's Open sheet");
    await toRun('arm', { session: dev.id, then: 'link' });
    const left = leave();
    await pressOpenSheet('Open');
    return left;
}

// Back with the snapshot's link: its Open sheet and its removal asked and kept; then opened, the run raising its version
// as its page loads and handing the dev session's link.
async function openSnapshot({ leave }) {
    const { snapshot } = await toRun('sessions');
    await openSheetUp("the snapshot's Open sheet");
    const lines = readOpenSheet();
    await shot('open-snapshot');
    await pressOpenSheet('Remove snapshot…');
    const asked = await removalAsked();
    await shot('open-snapshot-remove');
    await pressOpenSheet('Keep');
    await openSheetUp("the snapshot's Open sheet, kept");
    say('SNAPSHOTSHEET', { lines, asked, kept: true });
    await toRun('arm', { session: snapshot.id, then: 'raise' });
    const left = leave();
    await pressOpenSheet('Open');
    return left;
}

// Back with the dev session's link: its sheet closed; the list says the snapshot changed since the version opened. Then
// the snapshot opened again, which the run removes as its page loads: its page's next request ends the preview.
async function snapshotChanged({ leave }) {
    const { snapshot } = await toRun('sessions');
    await openSheetUp("the dev session's Open sheet");
    await pressOpenSheet('Cancel');
    await openSheetGone();
    await waitFor(() => listed().some((row) => row.name === snapshot.name && row.sub.includes('changed')), SHEET_MS, 'the snapshot changed');
    say('CHANGED', listed().find((row) => row.name === snapshot.name));
    (await rowOf(snapshot.name)).click();
    await openSheetUp("the snapshot's Open sheet again");
    await toRun('arm', { session: snapshot.id, then: 'remove' });
    const left = leave();
    await pressOpenSheet('Open');
    return left;
}

async function snapshotGone() {
    const { snapshot } = await toRun('sessions');
    await showing('Projects');
    const note = await waitFor(() => textIn(area(), '.note'), SHEET_MS, "Projects' note");
    await waitFor(() => rows().length > 0, SHEET_MS, 'the list after the end');
    await shot('projects-ended');
    say('GONE', { note, listed: listed().some((row) => row.name === snapshot.name) });
}

// Close preview pressed in the preview's own menu, where the run can press it: Projects shows, with no note.
async function closedFromMenu({ leave }) {
    const { plain, canPressMenu } = await toRun('sessions');
    if (!canPressMenu) return undefined;
    await go('Projects');
    (await rowOf(plain.name)).click();
    await openSheetUp("the plain project's Open sheet");
    await toRun('arm', { session: plain.id, then: 'close' });
    const left = leave();
    await pressOpenSheet('Open');
    return left;
}

async function afterMenuClose() {
    const { canPressMenu } = await toRun('sessions');
    if (!canPressMenu) {
        say('CLOSED', { pressed: false });
        return;
    }
    await showing('Projects');
    await waitFor(() => rows().length > 0, SHEET_MS, 'the list after Close preview');
    say('CLOSED', { pressed: true, note: textIn(area(), '.note') });
}

// A second account beside the first: added in Settings, it is in use, with a list of its own; the first chosen again has
// its own back; and the second signed out leaves the first in use.
async function accounts({ projects: hasProjects }) {
    const [MAIN, EMPTY] = ['made-up-e2e', 'empty-e2e'];
    const listed = () => [...area().querySelectorAll('.rows .row')].filter((row) => row.querySelector('.main.name'))
        .map((row) => ({ name: nameOfAccount(row), isUsed: Boolean(find('button', 'Sign out', row)) }));
    const usedInProjects = async () => {
        if (!hasProjects) return null;
        await go('Projects');
        await waitFor(canRefresh, SHEET_MS, "the account's list");
        const shown = { side: textIn(area(), '.head .side'), hint: textIn(area(), '.hint'), rows: rows().length };
        await go('Settings');
        return shown;
    };
    await go('Settings');
    const one = listed();
    await toRun('approve', { account: 'empty' });
    const before = await trades();
    await press('button', 'Add account');
    await traded(before);
    await down(SIGN_IN);
    await control('button', `Use ${MAIN}`);
    await shot('settings-two');
    const added = { listed: listed(), projects: await usedInProjects() };
    await press('button', `Use ${MAIN}`);
    await control('button', `Use ${EMPTY}`);
    const chosen = { listed: listed(), projects: await usedInProjects() };
    await press('button', `Use ${EMPTY}`);
    await control('button', `Use ${MAIN}`);
    await press('button', 'Sign out');
    await waitFor(() => !find('button', `Use ${MAIN}`), SHEET_MS, 'the second account signed out');
    say('ACCOUNTS', { one, added, chosen, left: listed() });
}

// Settings' data of the projects opened, and Clear data…, which asks in the project's block: Keep, then Clear, which
// clears it in the page's window, the app's page coming back after it.
async function projectData({ leave }) {
    const { dev } = await toRun('sessions');
    await go('Settings');
    const settings = area();
    const block = await waitFor(() => find('region', dev.name, settings), SHEET_MS, "the dev session's project data");
    const blocks = [...settings.querySelectorAll('section.row.block')].map((each) => ({
        name: each.getAttribute('aria-label'), side: textIn(each, '.title .of'), kinds: textsIn(each, '.kinds > *'),
    }));
    await shot('settings');
    await press('button', 'Clear data…', block);
    const asked = textIn(block, '.confirm .ask');
    await shot('settings-clear');
    await press('button', 'Keep', block);
    const kept = Boolean(await control('button', 'Clear data…', block));
    say('DATA', {
        host: textIn(settings, '.rows .row .main .sub'), blocks, asked, kept,
    });
    await press('button', 'Clear data…', block);
    const left = leave();
    await press('button', 'Clear', block);
    return left;
}

async function cleared() {
    const { dev } = await toRun('sessions');
    await showing('Settings');
    await waitFor(() => !find('region', dev.name, area()), SHEET_MS, 'the cleared project gone from Settings');
    say('CLEARED', { blocks: [...area().querySelectorAll('section.row.block')].map((each) => each.getAttribute('aria-label')) });
}

// Sign out with the network off: signed out on the device, with the words of a token that could not be revoked. Then the
// account's deletion: its button off until delete is typed; with the network off, its words, the account staying; then
// deleted, its answer under Not signed in.
// A sheet of an area a link hides closes with it, and the page takes the next press: left open and modal in a hidden
// area, it would leave the page taking none. On Android a touch tells; elsewhere a script's click reaches what a modal
// sheet keeps from its user, so a sheet left open in a hidden area tells.
async function sheetInHiddenArea() {
    await press('button', 'Delete account…');
    await up(DELETE);
    await toRun('link', { session: 'none' });
    await showing('Projects');
    // The sheet closes a moment after its area hides, as the page draws again.
    const openInHidden = await waitFor(() => !document.querySelector('main.view[hidden] dialog[open]'), PRESS_MS, 'the sheet closed')
        .then(() => 0, () => document.querySelectorAll('main.view[hidden] dialog[open]').length);
    const { isAndroid } = await toRun('sessions');
    if (isAndroid) await touchTab('Settings').catch(() => null);
    else await go('Settings');
    const took = await waitFor(() => area()?.getAttribute('aria-label') === 'Settings', PRESS_MS, 'Settings after a press').then(() => true, () => false);
    // A run that found a sheet left open goes on as its Cancel would.
    document.querySelectorAll('dialog[open]').forEach((dialog) => dialog.dispatchEvent(new Event('cancel', { cancelable: true })));
    if (!took) await go('Settings');
    return { openInHidden, took };
}

async function account({ projects: hasProjects }) {
    await go('Settings');
    await toRun('unreachable', { call: 'DELETE /v1/token' });
    await press('button', 'Sign out');
    // Its words show once the device is signed out: signed in, a system with no keyring has a note line of its own.
    await control('button', SIGN_IN);
    const unrevoked = await waitFor(() => textIn(area(), '.note.line'), SHEET_MS, "the sign-out's words");
    await toRun('unreachable', { call: 'DELETE /v1/token', isUnreachable: false });
    if (hasProjects) await go('Projects');
    await signIn('main');
    await go('Settings');
    // A link hides Settings: Projects' alone.
    const hidden = hasProjects ? await sheetInHiddenArea() : null;
    await press('button', 'Delete account…');
    const shown = await up(DELETE);
    const words = { title: textIn(shown, 'h2'), says: textsIn(shown, '.say') };
    await shot('delete-account');
    await type('Type delete to confirm.', 'delet', shown);
    const offShort = find('button', DELETE, shown)?.disabled;
    await type('Type delete to confirm.', 'delete', shown);
    const onTyped = find('button', DELETE, shown)?.disabled === false;
    await toRun('unreachable', { call: 'DELETE /v1/account' });
    await press('button', DELETE, shown);
    const refused = await waitFor(() => textIn(shown, '.say.warn'), SHEET_MS, "the deletion's words");
    await shot('delete-account-failed');
    await press('button', 'Cancel', shown);
    await down(DELETE);
    const stays = area().querySelector('.rows .row .main.name')?.firstChild?.textContent ?? null;
    await toRun('unreachable', { call: 'DELETE /v1/account', isUnreachable: false });
    await press('button', 'Delete account…');
    const again = await up(DELETE);
    await type('Type delete to confirm.', 'delete', again);
    await press('button', DELETE, again);
    await down(DELETE);
    await control('button', SIGN_IN);
    const deleted = await waitFor(() => textIn(area(), '.note.line'), SHEET_MS, "the deletion's answer");
    await shot('settings-deleted');
    // The projects this device opened, of the account deleted: Projects' alone.
    const blocks = hasProjects ? [...area().querySelectorAll('section.row.block')].map((each) => ({ name: each.getAttribute('aria-label'), side: textIn(each, '.title .of') })) : null;
    if (hasProjects) await shot('settings-accounts');
    say('ACCOUNT', {
        unrevoked, hidden, words, offShort, onTyped, refused, stays, deleted, blocks, gone: await toRun('accountGone'),
    });
}

// Back on Android: a page under an area closes; a sheet over a page under an area closes, then that page; each opened
// by a script's click, with no touch of its user's, and the app stays in front. At an area's root the app leaves, and
// the run starts it again. Elsewhere no Back is a run's to press.
async function back({ leave }) {
    const { isAndroid } = await toRun('sessions');
    if (!isAndroid) return undefined;
    await go('Settings');
    await press('button', 'Licenses');
    await control('button', '‹ Settings');
    const backs = [await toRun('back')];
    const page = Boolean(await waitFor(() => find('button', 'Licenses', area()), SHEET_MS, 'Settings after Back on Licenses'));
    // The sign-in's sheet over a step, from its bench, signed out, with its C++ edited.
    await openStep(STEP);
    await press('tab', 'native.cpp');
    await type('native.cpp', `${(await control('textbox', 'native.cpp')).value}\n// edited\n`);
    await press('button', SIGN_IN, area().querySelector('.bench .why'));
    await waitFor(() => textIn(sheet(SIGN_IN), '.say'), SHEET_MS, "the sign-in's sheet that waits");
    backs.push(await toRun('back'));
    const closed = Boolean(await waitFor(() => !sheet(SIGN_IN), SHEET_MS, 'the sign-in closed by Back'));
    const under = Boolean(find('button', '‹ Learn', area()));
    backs.push(await toRun('back'));
    const step = Boolean(await waitFor(() => !find('button', '‹ Learn', area()) && find('button', STEP, area()), SHEET_MS, "Learn's list after Back on the step"));
    await openStep(STEP);
    await discardEdits();
    await closePage('Learn');
    say('BACK', {
        page, sheet: closed, under, step, inFront: backs.every(({ inFront }) => inFront),
    });
    const left = leave();
    await toRun('back', { leaves: true });
    return left;
}

// A link at a cold start: the run starts the app anew with the dev session's link, which opens once signed in.
async function coldLink({ leave }) {
    await go('Projects');
    if (find('button', SIGN_IN, area())) await signIn('main');
    const { dev } = await toRun('sessions');
    const left = leave();
    await toRun('coldLink', { session: dev.id });
    return left;
}

async function afterColdLink() {
    await showing('Projects');
    if (await waitFor(() => isOpenSheetUp() || find('button', SIGN_IN, area()), SHEET_MS, 'the cold link or Sign in') && !isOpenSheetUp()) await signIn('main');
    await openSheetUp("the cold link's Open sheet");
    say('COLDLINK', readOpenSheet());
    // It opened with no touch of its user's: on Android Back closes it, the app in front.
    const { isAndroid } = await toRun('sessions');
    if (!isAndroid) {
        await pressOpenSheet('Cancel');
        await openSheetGone();
        return;
    }
    const { inFront } = await toRun('back');
    say('COLDBACK', { closed: Boolean(await openSheetGone()), inFront });
}

// A link that opens no preview, handed as the app comes back to the front with it, on a phone, which hands the link
// before it tells the app is in front: its words stay once the list is read as the app came to the front.
async function linkWhileAway() {
    const { isPhone } = await toRun('sessions');
    if (!isPhone) return;
    await go('Projects');
    await waitFor(() => rows().length > 0, SHEET_MS, 'the list');
    const listReads = async () => (await toRun('calls', { call: 'GET /v1/sessions' })).count;
    const before = await listReads();
    await toRun('linkWhileAway', { session: 'none' });
    const reads = await pollFor(async () => await listReads() - before, AWAY_MS, 300);
    await sleep(LET_GO_MS);
    say('AWAYLINK', { reads, area: area()?.getAttribute('aria-label'), note: textIn(area(), '.note') });
}

// A build without Projects, in their place: its areas; Settings signed out and signed in, with no Project data and no
// preview protocol; a deletion the cloud answers signed out, and one asked signed out, in their own words; and each of
// Projects' functions, called as the app's own page, refused as one the app does not have. It ends signed in, as the
// steps after it begin.
async function withoutProjects() {
    const areas = IS_PHONE ? [...document.querySelectorAll('main.view')].map((each) => each.getAttribute('aria-label'))
        : [...document.querySelectorAll('nav.areas button')].map(nameOf);
    const settingsShown = () => ({ labels: textsIn(area(), '.label'), about: area().querySelector('.about .sub')?.innerText ?? null });
    await go('Settings');
    await control('button', SIGN_IN);
    const signedOutShown = settingsShown();
    await signIn('main');
    await control('button', 'Sign out');
    const signedInShown = settingsShown();
    await shot('settings-in', '6d');
    await toRun('revoke');
    await press('button', 'Delete account…');
    const shown = await up(DELETE);
    await type('Type delete to confirm.', 'delete', shown);
    await press('button', DELETE, shown);
    await down(DELETE);
    await control('button', SIGN_IN);
    const deletion = { answered: await waitFor(() => textIn(area(), '.note.line'), SHEET_MS, "the deletion's words") };
    deletion.signedOut = await invoke('preview.deleteAccount').then(() => 'answered', (error) => error.message);
    const refused = {};
    for (const name of PROJECTS_FUNCTIONS) refused[name] = await invoke(name).then(() => 'answered', (error) => error.message);
    await signIn('main');
    say('WITHOUT', {
        areas, signedOut: signedOutShown, signedIn: signedInShown, deletion, refused,
    });
}

// The steps in their order; a step that leaves the page is the last of its load. A build without Projects runs the
// account's, their parts that are not Projects', and its own step in Projects' place.
export const accountSteps = (hasProjects) => Object.freeze(hasProjects ? [
    ['signedOut', signedOut],
    ['signIns', signIns],
    ['linkSignedOut', linkSignedOut],
    ['linkOpens', linkOpens],
    ['tvApproval', tvApproval],
    ['list', list],
    ['linkWhileAway', linkWhileAway],
    ['failures', failures],
    ['compiling', compiling],
    ['packages', packages],
    ['openDev', openDev],
    ['openSnapshot', openSnapshot],
    ['snapshotChanged', snapshotChanged],
    ['snapshotGone', snapshotGone],
    ['closedFromMenu', closedFromMenu],
    ['afterMenuClose', afterMenuClose],
    ['projectData', projectData],
    ['cleared', cleared],
    ['coldLink', coldLink],
    ['afterColdLink', afterColdLink],
    ['accounts', accounts],
    ['account', account],
    ['back', back],
] : [
    ['signedOut', signedOut],
    ['signIns', signIns],
    ['withoutProjects', withoutProjects],
    ['compiling', compiling],
    ['packages', packages],
    ['accounts', accounts],
    ['account', account],
    ['back', back],
]);
