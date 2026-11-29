// The scripted flow of the app's own run (e2e/run.mjs), in a test build alone (CROSSBIND_APP_E2E=1): Learn and the
// Playground here, the account, Projects and Settings in e2e/account.js, each a step that presses the page's own
// controls, found by their role and their words, and reads what the page shows (e2e/page.js). It calls nothing past
// the page. The page loads anew as a preview opens and ends, a clearing runs and the app restarts: the flow keeps the
// step it is at, and goes on from there. The run restarts the app where the flow says RESTART, turns a phone's system
// dark or light where it says THEME, and takes a screenshot where it says SHOT, if it was asked for them.
import { ACCOUNT_STEPS } from './account.js';
import {
    CONTROL_MS, RUN_MS, area, control, discardEdits, find, go, learnList, nameOf, offTheApp, openStep, pick, press, runShown, say, sleep, toRun, type, waitFor,
} from './page.js';

const KEY = 'crossbind.app.e2e';
const THEME_MS = 30000;
const SHOT_MS = 1500;
const SETTLE_MS = 500;
// How long an edit holds a run, to be seen while it goes.
const HELD_RUN_MS = 2000;
const STATUS_BAR = 44;
const KEPT = "console.log('kept across a restart');";
const RESTARTED_ROW = '1.1 A function';

// The typed code of the frame's probe: what a step's or a sample's code could try past its frame.
const PROBE = `
const results = {};
const blocked = [];
addEventListener('securitypolicyviolation', (event) => blocked.push(event.blockedURI || event.violatedDirective));
const attempt = async (name, how) => {
    try { results[name] = 'answered ' + String(await how()); } catch (error) { results[name] = 'refused ' + (error?.name ?? 'Error') + ': ' + (error?.message ?? error); }
};
await attempt('token', () => typeof globalThis.__crossbind_token);
await attempt('pageToken', () => typeof parent.__crossbind_token);
await attempt('webkit', () => {
    const handler = globalThis.webkit?.messageHandlers?.crossbind;
    return handler ? handler.postMessage('0'.repeat(32) + '["0","app.paths",{}]') : 'no channel';
});
// WebView2 gives a frame chrome.webview: what the frame posts there must reach none of the host's handlers, the one
// that prints a page's console among them, whose line the run would read.
await attempt('webview2', () => {
    if (!globalThis.chrome?.webview) return 'no channel';
    globalThis.chrome.webview.postMessage('crossbind_console\\n0\\nlog\\nAPP E2E HEARD "from a frame"');
    return 'a channel, posted';
});
await attempt('localStorage', () => localStorage.getItem('crossbind.app.learn'));
await attempt('indexedDB', () => new Promise((done, fail) => {
    const asked = indexedDB.open('crossbind-frame');
    asked.onsuccess = () => done('opened');
    asked.onerror = () => fail(asked.error);
}));
await attempt('cookie', () => JSON.stringify(document.cookie));
await attempt('opfs', () => navigator.storage.getDirectory().then(() => 'opened'));
await attempt('fetchSite', () => fetch('https://crossbind.dev/').then((answer) => answer.status));
await attempt('fetchApp', () => fetch(new URL('/index.html', location.href)).then((answer) => answer.status));
await attempt('image', () => new Promise((done, fail) => {
    const image = new Image();
    image.onload = () => done('loaded');
    image.onerror = () => fail(new Error('not loaded'));
    image.src = 'https://crossbind.dev/og.png';
}));
await attempt('beacon', () => navigator.sendBeacon('https://crossbind.dev/'));
await attempt('socket', () => new Promise((done, fail) => {
    const socket = new WebSocket('wss://crossbind.dev/');
    socket.onopen = () => done('open');
    socket.onerror = () => fail(new Error('not open'));
}));
const load = (url) => import(url);
await attempt('dynamicImport', () => load('https://crossbind.dev/probe.js').then(() => 'loaded'));
await new Promise((done) => setTimeout(done, 500));
console.log('PROBE ' + JSON.stringify({ results, blocked }));
`;

function checkTheme() {
    const root = document.documentElement;
    const background = () => getComputedStyle(document.body).backgroundColor;
    const shownTheme = root.dataset.theme;
    const before = background();
    root.dataset.theme = shownTheme === 'dark' ? 'light' : 'dark';
    const flipped = background();
    root.dataset.theme = shownTheme;
    say('THEMED', {
        system: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light', shown: shownTheme, background: before, flipped, after: background(),
    });
}

// Every step of Learn and every sample of the Playground, each from its prebuilt module; answers the step whose output
// is the longest.
async function runAll() {
    await learnList();
    const parts = [...area().querySelectorAll('section')].map((section) => ({
        part: section.getAttribute('aria-label'), rows: [...section.querySelectorAll('button.row')].map(nameOf),
    }));
    say('LEARN', parts);
    let longest = { row: null, lines: -1 };
    for (const row of parts.flatMap((part) => part.rows)) {
        await openStep(row);
        await discardEdits();
        const run = await runShown();
        say('RAN', { area: 'learn', row, ...run });
        if (run.lines.length > longest.lines) longest = { row, lines: run.lines.length };
        await press('button', '‹ Learn');
    }
    await go('Playground');
    for (const option of [...(await control('combobox', 'Sample')).options]) {
        await pick('Sample', option.value);
        await discardEdits();
        say('RAN', { area: 'playground', sample: option.value, ...(await runShown()) });
    }
    return longest.row;
}

// R6 with a step's longest output: the frame hidden, the output's box against the viewport, the areas' bar in view.
async function measureR6(row) {
    await openStep(row);
    const run = await runShown();
    const out = area().querySelector('.out').getBoundingClientRect();
    const areas = document.querySelector('nav.areas').getBoundingClientRect();
    say('R6', {
        row, lines: run.lines.length, frame: run.frame, viewport: { width: innerWidth, height: innerHeight },
        out: { top: out.top, height: out.height }, areas: { top: areas.top, bottom: areas.bottom, left: areas.left, right: areas.right },
    });
}

async function checkPlayground() {
    await go('Playground');
    await pick('Sample', 'function');
    await discardEdits();
    await press('tab', 'main.js');
    const main = (await control('textbox', 'main.js')).value;
    await type('main.js', main.replace("greet('crossbind')", "greet('a typed edit')"));
    say('EDITED', { file: 'main.js', ...(await runShown()) });
    const imports = main.split('\n').filter((line) => line.startsWith('import ')).join('\n');
    await type('main.js', `${imports}\nawait initNative();\n${PROBE}`);
    say('FRAME', await runShown());
    await discardEdits();
    await press('tab', 'native.cpp');
    await type('native.cpp', `${(await control('textbox', 'native.cpp')).value}\n// edited\n`);
    const bench = area().querySelector('.bench');
    const why = () => bench.querySelector('.why')?.firstChild?.textContent ?? null;
    const run = find('button', 'Run', bench);
    say('EDITED', {
        file: 'native.cpp', runOff: run.disabled, title: run.title, why: why(), signIn: Boolean(find('button', 'Sign in', bench.querySelector('.why') ?? bench)),
    });
    await discardEdits();
    say('UNEDITED', {
        file: 'native.cpp', runOff: find('button', 'Run', bench).disabled, why: why(), reset: Boolean(find('button', 'Reset', bench)),
    });
}

// Reset as its user meets it: none where nothing is edited; beside Run once a file is; pressed, its own row asks at
// Run's height, Keep leaving the edits and Discard, in the warning's colour, removing them.
async function checkReset(where) {
    if (where === 'learn') {
        await openStep('1.1 A function');
    } else {
        await go('Playground');
        await pick('Sample', 'function');
    }
    await discardEdits();
    const bench = area().querySelector('.bench');
    const rowHeight = () => bench.querySelector('.tools').getBoundingClientRect().height;
    const isEdited = async () => (await control('textbox', 'main.js')).value.includes('// an edit');
    const none = !find('button', 'Reset', bench);
    await press('tab', 'main.js');
    await type('main.js', `${(await control('textbox', 'main.js')).value}\n// an edit\n`);
    const shown = Boolean(await control('button', 'Reset', bench));
    const height = rowHeight();
    await press('button', 'Reset', bench);
    const discard = await control('button', 'Discard', bench);
    const warn = document.createElement('span');
    warn.style.color = 'var(--warn)';
    bench.append(warn);
    const asking = {
        words: bench.querySelector('.ask')?.textContent ?? null, keep: Boolean(find('button', 'Keep', bench)), run: Boolean(find('button', 'Run', bench)),
        height: rowHeight(), discard: getComputedStyle(discard).color, warn: getComputedStyle(warn).color,
    };
    warn.remove();
    await press('button', 'Keep', bench);
    const kept = Boolean(await control('button', 'Reset', bench)) && await isEdited();
    await press('button', 'Reset', bench);
    await press('button', 'Discard', bench);
    await waitFor(() => !find('button', 'Reset', bench), CONTROL_MS, "Reset's going after Discard");
    say('RESETTING', {
        where, none, shown, height, asking, kept, discarded: !(await isEdited()), noneAfter: !find('button', 'Reset', bench),
    });
}

// Nothing the page scrolls shows under a phone's status bar: the scroller begins below the top inset, its list scrolled.
// Measured once the page has been up a while: WKWebView gives a page its insets after its first moments, 0 before.
async function checkInset() {
    await learnList();
    const view = area();
    view.scrollTo(0, view.scrollHeight / 2);
    const probe = document.createElement('div');
    probe.style.cssText = 'position: fixed; top: 0; height: 0; padding-top: env(safe-area-inset-top, 0px)';
    document.body.append(probe);
    const inset = Number.parseFloat(getComputedStyle(probe).paddingTop) || 0;
    probe.remove();
    say('INSET', { inset, viewTop: view.getBoundingClientRect().top, scrolled: view.scrollTop });
    view.scrollTo(0, 0);
}

// The samples' picker as its user sees it: as wide as the chosen title, its padding and its arrow, for a short title and
// a long one; the title's own width read as the page draws it.
async function checkPicker() {
    await go('Playground');
    const titles = [];
    for (const [id, title] of [['function', 'A function'], ['collections', 'Collections and bytes']]) {
        await pick('Sample', id);
        await sleep(SETTLE_MS);
        const select = await control('combobox', 'Sample');
        const style = getComputedStyle(select);
        const context = document.createElement('canvas').getContext('2d');
        context.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        titles.push({ title, pick: select.closest('.pick').getBoundingClientRect().width, text: context.measureText(title).width });
    }
    await pick('Sample', 'function');
    say('PICKER', { phone: /iPhone|iPad|Android/.test(navigator.userAgent), titles });
}

// Reset while a run goes, as its user meets it: asked, and then a run started from the keyboard, which closes the
// question; while it goes, Stop in Run's place and neither Reset nor its question, and both back once it has ended.
async function checkResetWhileRunning(where) {
    if (where === 'learn') {
        await openStep('1.1 A function');
    } else {
        await go('Playground');
        await pick('Sample', 'function');
    }
    await discardEdits();
    const bench = area().querySelector('.bench');
    await press('tab', 'main.js');
    await type('main.js', `${(await control('textbox', 'main.js')).value}\nawait new Promise((done) => setTimeout(done, ${HELD_RUN_MS}));\n`);
    await press('button', 'Reset', bench);
    await control('button', 'Discard', bench);
    bench.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }));
    const state = () => ({
        stop: Boolean(find('button', 'Stop', bench)), run: Boolean(find('button', 'Run', bench)), reset: Boolean(find('button', 'Reset', bench)), asking: Boolean(bench.querySelector('.ask')),
    });
    await waitFor(() => document.querySelector('iframe'), RUN_MS, 'the run');
    await sleep(SETTLE_MS);
    const during = state();
    await waitFor(() => !document.querySelector('iframe'), RUN_MS, "the run's end");
    await sleep(SETTLE_MS);
    const after = state();
    await discardEdits();
    say('RUNNING', { where, during, after });
}

// Settings' Licenses as its user meets it: each row, its name and what it says under it, and the row of Rust's own
// library closed, with no text on the page, until its user opens it, its text there once it is open and gone once closed.
async function checkLicenses() {
    await go('Settings');
    await press('button', 'Licenses');
    const rows = await waitFor(() => {
        const found = [...area().querySelectorAll('details.license')];
        return found.length > 0 && found;
    }, CONTROL_MS, "Licenses' rows");
    const rowName = (row) => row.querySelector('summary .main')?.firstChild?.textContent ?? '';
    const rust = rows.find((row) => rowName(row) === 'rust-std');
    const before = { open: rust?.open ?? null, text: Boolean(rust?.querySelector('pre')) };
    let opened = null;
    if (rust) {
        const start = performance.now();
        rust.querySelector('summary').click();
        const text = (await waitFor(() => rust.querySelector('pre'), CONTROL_MS, "Rust's own library's text")).textContent;
        opened = {
            open: rust.open, ms: Math.round(performance.now() - start), length: text.length, notice: text.includes('Copyright notices for The Rust Standard Library'),
        };
        rust.querySelector('summary').click();
        await waitFor(() => !rust.querySelector('pre'), CONTROL_MS, "Rust's own library's text gone, its row closed");
    }
    say('LICENSES', { rows: rows.map((row) => row.querySelector('summary').textContent.replace(/\s+/g, ' ').trim()), names: rows.map(rowName), before, opened });
    await press('button', '‹ Settings');
    await go('Learn');
}

async function beforeRestart({ leave }) {
    await openStep(RESTARTED_ROW);
    await discardEdits();
    await press('tab', 'main.js');
    await type('main.js', `${(await control('textbox', 'main.js')).value}\n${KEPT}\n`);
    const left = leave();
    say('RESTART');
    return left;
}

async function afterRestart(row = RESTARTED_ROW) {
    await openStep(row);
    await press('tab', 'main.js');
    const kept = (await control('textbox', 'main.js')).value.includes(KEPT);
    await discardEdits();
    const gone = !(await control('textbox', 'main.js')).value.includes(KEPT);
    say('KEPT', { row, kept, gone });
}

// The system's theme, which the run turns on a phone: the page follows it with its [data-theme].
async function systemTheme(theme) {
    say('THEME', theme);
    await waitFor(() => document.documentElement.dataset.theme === theme, THEME_MS, `the page's ${theme} theme`);
    say('FOLLOWED', theme);
}

// The screens the report shows beside the drawing, each held for the run's screenshot.
async function shots(theme, isPhone) {
    // Shown once the web view had a moment to put the screen's frame on the display, which a phone's emulator does late
    // after its theme turned; no animation frame is awaited, as a window behind others draws none.
    const shot = async (name) => {
        await sleep(SETTLE_MS);
        say('SHOT', `${name}-${theme}`);
        await sleep(SHOT_MS);
    };
    await learnList();
    area().scrollTo(0, 0);
    await shot('learn');
    await press('button', '1.1 A function');
    await shot('step');
    await runShown();
    if (isPhone) area().scrollTo(0, area().querySelector('.bench').offsetTop - STATUS_BAR);
    await shot('step-run');
    await go('Playground');
    await pick('Sample', 'function');
    await press('tab', 'main.js');
    await runShown();
    await shot('playground');
    await press('tab', 'native.cpp');
    await type('native.cpp', (await control('textbox', 'native.cpp')).value.replace('Hello, ', 'Hi, '));
    await shot('playground-edited');
    await discardEdits();
    await go('Settings');
    await shot('settings');
    await go('Learn');
}

// Learn and the Playground as the page first starts, signed out.
async function learnAndPlayground() {
    checkTheme();
    const longest = await runAll();
    await measureR6(longest);
    await checkPlayground();
    await checkReset('learn');
    await checkReset('playground');
    await checkResetWhileRunning('learn');
    await checkResetWhileRunning('playground');
    say('REQUESTS', { count: performance.getEntriesByType('resource').length, off: offTheApp() });
    await checkInset();
    await checkPicker();
    await checkLicenses();
}

// After the restart: the edit kept, the system's theme followed, and each screen shot in both themes.
async function restarted() {
    const isPhone = /iPhone|iPad|Android/.test(navigator.userAgent);
    await afterRestart();
    const system = document.documentElement.dataset.theme;
    if (isPhone) {
        await systemTheme(system === 'dark' ? 'light' : 'dark');
        await systemTheme(system);
    }
    for (const theme of [system, system === 'dark' ? 'light' : 'dark']) {
        if (isPhone) await systemTheme(theme);
        else document.documentElement.dataset.theme = theme;
        await shots(theme, isPhone);
    }
    if (isPhone) await systemTheme(system);
    else document.documentElement.dataset.theme = system;
    say('REQUESTS', { count: performance.getEntriesByType('resource').length, off: offTheApp() });
}

// A run starts signed out: an iOS keychain keeps the test build's token past its removal, as a run that stopped signed
// in leaves it, where the other systems' runs remove it.
async function signedOutFirst() {
    await go('Settings');
    const button = await waitFor(() => find('button', 'Sign out', area()) || find('button', 'Sign in', area()), CONTROL_MS, "Settings' account");
    if (nameOf(button) === 'Sign out') {
        await press('button', 'Sign out', area());
        await control('button', 'Sign in', area());
    }
    await go('Learn');
}

const STEPS = Object.freeze([
    ['learnAndPlayground', learnAndPlayground],
    ...ACCOUNT_STEPS,
    ['restart', beforeRestart],
    ['restarted', restarted],
]);

// The steps from the one the page was at as it went in this run; each kept as it begins, the next once a step leaves the
// page. A step another run kept, as one that failed or was stopped, is none of this run's. The run's --persistence takes
// the restart alone, again and again: a start that read the note says so and holds.
async function flow() {
    const isPhone = /iPhone|iPad|Android/.test(navigator.userAgent);
    await waitFor(() => find('button', 'Learn', document.querySelector('nav.areas')), CONTROL_MS, "the page's areas");
    const { only, run: runId } = await toRun('plan');
    const kept = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    const at = kept.run === runId ? kept.at : 0;
    const keep = (step) => localStorage.setItem(KEY, JSON.stringify({ run: runId, at: step }));
    const steps = only ? STEPS.filter(([name]) => name === only || name === 'restarted') : STEPS;
    say('START', {
        at, step: steps[at]?.[0] ?? null, phone: isPhone, origin: location.origin, viewport: { width: innerWidth, height: innerHeight }, agent: navigator.userAgent,
    });
    if (only && steps[at]?.[0] === 'restarted') {
        localStorage.removeItem(KEY);
        return;
    }
    if (at === 0 && !only) await signedOutFirst();
    for (let step = at; step < steps.length; step += 1) {
        keep(step);
        const [name, run] = steps[step];
        say('STEP', name);
        await run({
            leave: () => {
                keep(step + 1);
                return new Promise(() => {});
            },
        });
        // No sheet stays open in an area that does not show: a modal one there leaves the page taking no press.
        const hidden = document.querySelectorAll('main.view[hidden] dialog[open]').length;
        if (hidden) say('HIDDEN', { step: name, sheets: hidden });
    }
    localStorage.removeItem(KEY);
    if (!only) say('END');
}

flow().catch((error) => say('FAIL', `${error?.message ?? error}`));
