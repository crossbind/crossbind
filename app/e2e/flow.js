// The scripted flow of the app's own run (e2e/run.mjs), in a test build alone (CROSSBIND_APP_E2E=1). It presses the
// page's own controls, found by their role and their words, reads what the page shows, and says what it found on the
// console, which the app's output carries to the run: each line `APP E2E <what> <json>`. It calls nothing past the page.
// The run restarts the app where the flow says RESTART, turns a phone's system dark or light where it says THEME, and
// takes a screenshot where it says SHOT, if it was asked for them.

const KEY = 'crossbind.app.e2e';
const POLL_MS = 50;
const CONTROL_MS = 10000;
const RUN_MS = 60000;
const THEME_MS = 30000;
const SHOT_MS = 1500;
const SETTLE_MS = 500;
// How long an edit holds a run, to be seen while it goes.
const HELD_RUN_MS = 2000;
const STATUS_BAR = 44;
const KEPT = "console.log('kept across a restart');";
// Android's log cuts a line past about 4 KB, so a longer report goes as parts the run joins.
const PART = 1500;
let reports = 0;
function say(what, value) {
    const json = value === undefined ? '' : JSON.stringify(value);
    if (json.length <= PART) {
        console.log(`APP E2E ${what}${json ? ` ${json}` : ''}`);
        return;
    }
    reports += 1;
    const count = Math.ceil(json.length / PART);
    for (let at = 0; at < count; at += 1) {
        console.log(`APP E2E PART ${JSON.stringify({ report: reports, what, at, count, text: json.slice(at * PART, (at + 1) * PART) })}`);
    }
}
// The resources the page asked for that are not the app's own: none, as the page runs from the app's files alone.
const offTheApp = () => performance.getEntriesByType('resource').map((entry) => entry.name)
    .filter((url) => !url.startsWith('blob:') && !url.startsWith('data:') && new URL(url).origin !== location.origin);

const sleep = (ms) => new Promise((done) => {
    setTimeout(done, ms);
});
async function waitFor(test, ms, what) {
    const until = performance.now() + ms;
    for (;;) {
        const found = test();
        if (found) return found;
        if (performance.now() > until) throw new Error(`${what} did not come in ${ms / 1000} s`);
        await sleep(POLL_MS);
    }
}

// What a control says, as its user reads it: its label, else its words.
const nameOf = (node) => (node.getAttribute('aria-label') ?? node.innerText ?? '').replace(/\s+/g, ' ').trim();
const shown = (node) => !node.closest('[hidden]') && node.getClientRects().length > 0;
const area = () => document.querySelector('main.view:not([hidden])');
const ROLES = { button: 'button', tab: '[role="tab"]', textbox: 'textarea', combobox: 'select' };
const find = (role, name, within = document) => [...within.querySelectorAll(ROLES[role])].find((node) => shown(node) && nameOf(node) === name);
const control = (role, name, within) => waitFor(() => find(role, name, within ?? area()), CONTROL_MS, `the ${role} "${name}"`);
const press = async (role, name, within) => (await control(role, name, within)).click();
const go = (name) => press('button', name, document.querySelector('nav.areas'));

async function type(name, text) {
    const box = await control('textbox', name);
    box.value = text;
    box.dispatchEvent(new Event('input', { bubbles: true }));
}
async function pick(name, value) {
    const box = await control('combobox', name);
    box.value = value;
    box.dispatchEvent(new Event('change', { bubbles: true }));
}

// The sandboxed frames the runs make, as each is added: how it is framed and how much of the page it takes.
const frames = [];
new MutationObserver((changes) => changes.forEach((change) => change.addedNodes.forEach((node) => {
    if (node.nodeName !== 'IFRAME') return;
    const box = node.getBoundingClientRect();
    frames.push({
        hidden: node.hidden, sandbox: node.getAttribute('sandbox'), src: node.getAttribute('src'), width: box.width, height: box.height,
    });
}))).observe(document.body, { childList: true });

function outputOf(bench) {
    const lines = [...bench.querySelectorAll('.out .lines > div > div')].map((line) => ({ text: line.textContent, isError: line.style.color.includes('--warn') }));
    return { lines, notice: bench.querySelector('.out .warn')?.textContent ?? null };
}

// Run pressed and its end awaited: the frame the run made gone, or a notice in its place, and Run back.
async function runShown() {
    const bench = area().querySelector('.bench');
    const before = frames.length;
    const run = await control('button', 'Run', bench);
    if (run.disabled) throw new Error(`Run is off: ${bench.querySelector('.why')?.textContent ?? 'no reason shown'}`);
    run.click();
    await waitFor(() => frames.length > before || bench.querySelector('.out .warn'), RUN_MS, 'the run');
    await waitFor(() => !document.querySelector('iframe') && find('button', 'Run', bench)?.disabled === false, RUN_MS, "the run's end");
    return { ...outputOf(bench), frame: frames[before] ?? null };
}

async function learnList() {
    await go('Learn');
    if (find('button', '‹ Learn', area())) await press('button', '‹ Learn');
}
async function openStep(row) {
    await learnList();
    await press('button', row);
}

// A step's or a sample's edits discarded as its user discards them, Reset and then Discard; none where none were made.
async function discardEdits() {
    const bench = area().querySelector('.bench');
    if (!find('button', 'Reset', bench)) return;
    await press('button', 'Reset', bench);
    await press('button', 'Discard', bench);
    await waitFor(() => !find('button', 'Reset', bench), CONTROL_MS, "Reset's going after Discard");
}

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
    const why = () => bench.querySelector('.why')?.textContent ?? null;
    const run = find('button', 'Run', bench);
    say('EDITED', {
        file: 'native.cpp', runOff: run.disabled, title: run.title, why: why(),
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

async function beforeRestart(row) {
    await openStep(row);
    await discardEdits();
    await press('tab', 'main.js');
    await type('main.js', `${(await control('textbox', 'main.js')).value}\n${KEPT}\n`);
    localStorage.setItem(KEY, JSON.stringify({ restarting: true, row }));
    say('RESTART');
}

async function afterRestart(row) {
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

async function flow() {
    const stored = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    localStorage.removeItem(KEY);
    const isPhone = /iPhone|iPad|Android/.test(navigator.userAgent);
    await waitFor(() => find('button', 'Learn', document.querySelector('nav.areas')), CONTROL_MS, "the page's areas");
    say('START', {
        restarted: Boolean(stored.restarting), phone: isPhone, origin: location.origin, viewport: { width: innerWidth, height: innerHeight }, agent: navigator.userAgent,
    });
    if (!stored.restarting) {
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
        await beforeRestart('1.1 A function');
        return;
    }
    await afterRestart(stored.row);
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
    say('END');
}

flow().catch((error) => say('FAIL', `${error?.message ?? error}`));
