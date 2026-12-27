// The scripted flow of the app's own run (e2e/run.mjs), in a test build alone (CROSSBIND_APP_E2E=1): Learn and the
// Playground here, the account, Projects and Settings in e2e/account.js, each a step that presses the page's own
// controls, found by their role and their words, and reads what the page shows (e2e/page.js). It calls nothing past
// the page. The page loads anew as a preview opens and ends, a clearing runs and the app restarts: the flow keeps the
// step it is at, and goes on from there. The run restarts the app where the flow says RESTART, turns a phone's system
// dark or light where it says THEME, and takes a screenshot where the flow asks it for one, if it was asked for them,
// answering once it is taken. Which build the app is, with Projects or without, the run says, never the page.
import { language } from '@crossbind/extension-app/page';
import { accountSteps, browseByRun } from './account.js';
import { DEVICE_PART } from '../src/device.js';
import { DEVICE_FLOW, deviceShots } from './device.js';
import { IS_PHONE, areTabsUp } from '../src/phone.js';
import {
    NAVIGATIONS, navigationCode, pageTries, probeCode,
} from './probe.mjs';
import {
    CONTROL_MS, RUN_MS, STATUS_BAR, area, closePage, control, discardEdits, find, go, learnList, nameOf, offTheApp, openStep, pick, press, runOnce, runShown, say, sleep, toRun, type, waitFor,
} from './page.js';

const KEY = 'crossbind.app.e2e';
const THEME_MS = 30000;
const SETTLE_MS = 500;
// How long an edit holds a run, to be seen while it goes.
const HELD_RUN_MS = 2000;
const KEPT = "console.log('kept across a restart');";
const RESTARTED_ROW = '1.1 A function';
// Where a peer connection's servers of the run's listener are: on Android's emulator, 10.0.2.2 is this machine's loopback.
const PEER_HOST = /Android/.test(navigator.userAgent) ? '10.0.2.2' : '127.0.0.1';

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
    // The device part's steps ask before they run, which e2e/device.js answers.
    for (const row of parts.filter(({ part }) => part !== DEVICE_PART).flatMap((part) => part.rows)) {
        await openStep(row);
        await discardEdits();
        const run = await runShown();
        say('RAN', { area: 'learn', row, ...run });
        if (run.lines.length > longest.lines) longest = { row, lines: run.lines.length };
        await closePage('Learn');
    }
    await go('Playground');
    for (const option of [...(await control('combobox', 'Sample')).options]) {
        await pick('Sample', option.value);
        await discardEdits();
        say('RAN', { area: 'playground', sample: option.value, ...(await runShown()) });
    }
    return longest.row;
}

// R6 with a step's longest output: the frame hidden, the output's box against the viewport, the areas in view: a
// desktop's sidebar, or a phone's tabs, the system's own, which the run reads off the screen where it can.
async function measureR6(row) {
    await openStep(row);
    const run = await runShown();
    const out = await waitFor(() => {
        const box = area().querySelector('.out').getBoundingClientRect();
        return box.bottom < area().getBoundingClientRect().bottom + 1 && box;
    }, CONTROL_MS, 'the whole output, scrolled into view,');
    const areas = document.querySelector('nav.areas')?.getBoundingClientRect();
    say('R6', {
        row, lines: run.lines.length, frame: run.frame, viewport: { width: innerWidth, height: innerHeight },
        out: { top: out.top, height: out.height }, areas: areas ? { top: areas.top, bottom: areas.bottom, left: areas.left, right: areas.right } : null,
        tabs: IS_PHONE ? (await toRun('tabs')).tabs : null,
    });
}

// The place a page is opened from, kept: Learn's list scrolled, a step opened at its own top and closed again.
async function checkPlace() {
    await learnList();
    const view = area();
    view.scrollTo(0, view.scrollHeight / 2);
    const left = view.scrollTop;
    const row = [...view.querySelectorAll('button.row')].find((each) => each.getBoundingClientRect().top > view.getBoundingClientRect().top);
    await openStep(nameOf(row));
    const opened = area().scrollTop;
    await closePage('Learn');
    say('PLACE', { left, opened, back: area().scrollTop });
    area().scrollTo(0, 0);
}

// A phone's tabs as its user touches them, where the run can: each shows its area, and the one that shows goes back to
// its root.
async function checkTabs() {
    const { isAndroid } = await toRun('sessions');
    if (!isAndroid) return;
    await openStep('1.1 A function');
    const touched = async (words, isThere) => {
        await toRun('touch', { words });
        return waitFor(isThere, CONTROL_MS, `${words} after a touch`).then(() => true, () => false);
    };
    const showing = (name) => area()?.getAttribute('aria-label') === name;
    say('TABS', {
        playground: await touched('Playground', () => showing('Playground')),
        learn: await touched('Learn', () => showing('Learn') && find('button', '‹ Learn', area())),
        root: await touched('Learn', () => showing('Learn') && !find('button', '‹ Learn', area())),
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
    await type('main.js', `${imports}\nawait initNative();\n${probeCode({ peerHost: PEER_HOST })}`);
    // WebKit holds what a page asks of a device while its window does not show, until it does.
    await toRun('front');
    say('FRAME', await runShown());
    const navigations = {};
    // A frame that goes leaves its run to be stopped at its 20 s, which says no more a second time.
    for (const navigation of NAVIGATIONS) {
        await type('main.js', `${imports}\nawait initNative();\n${navigationCode(navigation)}`);
        navigations[navigation.name] = (await runOnce()).lines.map((line) => line.text);
    }
    say('NAVIGATIONS', navigations);
    say('TRIES', await pageTries({ peerHost: PEER_HOST }));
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
    // Settings chosen again right before: the page opened after it stays.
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
    await closePage('Settings');
    await go('Learn');
}

// The flow finds each control by its English words, so a page that starts in another of the app's languages, as its
// system's, takes English first; the page's own controls change it in checkLanguages.
async function englishFirst() {
    await waitFor(() => area(), CONTROL_MS, 'the page');
    if (document.documentElement.lang === 'en') return;
    await language.choose('en');
    location.reload();
    await new Promise(() => {});
}

// Settings › Language as its user meets it: each language by its own name under the system's choice, and a press that
// changes the page at once, its words, its direction and its areas, and the choice kept as it was before.
async function checkLanguages() {
    const { chosen } = await language.read();
    await go('Settings');
    await go('Settings');
    const openRow = () => [...area().querySelectorAll('.label')].find((label) => label.textContent === 'Language')?.nextElementSibling.querySelector('button.row');
    await waitFor(openRow, CONTROL_MS, "Settings' language").then((row) => row.click());
    await control('button', '‹ Settings');
    const rows = [...area().querySelectorAll('.rows button.row .main')].map((main) => main.textContent);
    const shown = {};
    for (const [code, name] of [['tr', 'Türkçe'], ['ar', 'العربية'], ['en', 'English']]) {
        const title = area().querySelector('h1').textContent;
        [...area().querySelectorAll('.rows button.row')].find((each) => each.querySelector('.main').textContent === name).click();
        await waitFor(() => document.documentElement.lang === code && area().querySelector('h1').textContent !== title, CONTROL_MS, `the page in ${code}`);
        await waitFor(() => !IS_PHONE || areTabsUp(), CONTROL_MS, `the tabs in ${code}`);
        // The system's tabs change after the page, so the old ones may still be up here.
        const names = [...document.querySelectorAll('main.view')].map((view) => view.getAttribute('aria-label')).join();
        const { tabs } = IS_PHONE ? await waitFor(async () => {
            const up = await toRun('tabs');
            return (!up.tabs || up.tabs.map(({ text }) => text).join() === names) && up;
        }, CONTROL_MS, `the tabs' words in ${code}`) : { tabs: null };
        // Settings is the last tab, which a right-to-left language has on the left.
        const lastSide = document.documentElement.dir === 'rtl' ? 'left' : 'right';
        if (IS_PHONE) await waitFor(async () => (await toRun('chosenSide')).side === lastSide, CONTROL_MS, `Settings' tab on the ${lastSide} in ${code}`);
        const row = [...area().querySelectorAll('.rows button.row')].find((each) => each.querySelector('.main').textContent === name);
        const box = area().querySelector('.crumb button').getBoundingClientRect();
        shown[code] = {
            dir: document.documentElement.dir, area: area().getAttribute('aria-label'), crumb: area().querySelector('.crumb button').textContent, title: area().querySelector('h1').textContent,
            areas: [...document.querySelectorAll('nav.areas button')].map(nameOf), isMarked: row.getAttribute('aria-current') === 'true', crumbAtStart: box.left < innerWidth / 2, tabs,
        };
    }
    await language.choose(chosen);
    say('LANGUAGES', { rows, shown });
    await closePage('Settings');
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
    // after its theme turned; no animation frame is awaited, as a window behind others draws none. The screen stays until
    // the run answers that its shot is taken.
    const shot = async (name) => {
        await sleep(SETTLE_MS);
        await toRun('shot', { name: `${name}-${theme}` });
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
    await deviceShots(shot, isPhone);
}

// Learn and the Playground as the page first starts, signed out.
async function learnAndPlayground() {
    checkTheme();
    const longest = await runAll();
    await measureR6(longest);
    await checkPlace();
    await checkTabs();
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

// Android's Back right after Learn and the Playground, with no start of the app between: a step's page that a script's
// click opened closes, the app in front. At Learn's root, the entries the Playground's typed code left in the history by
// navigating its frames, and the Backs that leave the app, which the run presses and counts, then starts the app again.
// Elsewhere no Back is a run's to press.
async function learnBack({ leave }) {
    const { isAndroid } = await toRun('sessions');
    if (!isAndroid) return undefined;
    await openStep(RESTARTED_ROW);
    await control('button', '‹ Learn');
    const { inFront } = await toRun('back');
    const closed = Boolean(await waitFor(() => !find('button', '‹ Learn', area()) && find('button', RESTARTED_ROW, area()), CONTROL_MS, "Learn's list after Back on a step"));
    say('LEARNBACK', { closed, inFront, entries: history.length });
    const left = leave();
    await toRun('backsToLeave');
    return left;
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

const stepsOf = (projects) => Object.freeze([
    ['learnAndPlayground', learnAndPlayground],
    ['learnBack', learnBack],
    ['languages', checkLanguages],
    ...DEVICE_FLOW,
    ...accountSteps(projects),
    ['restart', beforeRestart],
    ['restarted', restarted],
]);

// The steps from the one the page was at as it went in this run; each kept as it begins, the next once a step leaves the
// page. A step another run kept, as one that failed or was stopped, is none of this run's. The run's --persistence takes
// the restart alone, again and again: a start that read the note says so and holds.
async function flow() {
    // Said before the page's first ask of the run, so that a start whose ask goes unanswered is told from one whose page
    // never ran.
    say('LOADED');
    const isPhone = /iPhone|iPad|Android/.test(navigator.userAgent);
    await englishFirst();
    await waitFor(() => area() && (IS_PHONE ? areTabsUp() : find('button', 'Learn', document.querySelector('nav.areas'))), CONTROL_MS, "the page's areas");
    const {
        only, run: runId, projects, opensSignIn,
    } = await toRun('plan');
    if (opensSignIn) browseByRun();
    const kept = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    const at = kept.run === runId ? kept.at : 0;
    const keep = (step) => localStorage.setItem(KEY, JSON.stringify({ run: runId, at: step }));
    const all = stepsOf(projects);
    const steps = only ? all.filter(([name]) => name === only || name === 'restarted') : all;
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
            projects,
        });
        // No sheet stays open in an area that does not show: a modal one there leaves the page taking no press.
        const hidden = document.querySelectorAll('main.view[hidden] dialog[open]').length;
        if (hidden) say('HIDDEN', { step: name, sheets: hidden });
    }
    localStorage.removeItem(KEY);
    if (!only) say('END');
}

flow().catch((error) => say('FAIL', `${error?.message ?? error}`));
