import { spawnSync } from 'node:child_process';
import {
    mkdirSync, readFileSync, rmSync, writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { deviceNow } from './device-log.mjs';
import { previewEnds, STEP_MS } from './endpoint.mjs';
import { questionsOn, storeOn } from './questions.mjs';
import { simctl, tool } from './tools.mjs';

// What shows that a preview is one, and what leaves it, as e2e/run.mjs checks it on each platform: the indicator read as
// its user sees it, through the fixture's hooks or, on Android, uiautomator's dump of the screen, and pressed as its user
// would; the hooks' note of it as each page starts, which gives its order; its words, a project's listed name with each
// mark a name may have among them, and its menu's; Reload and Close preview, with the page's own dialogs up and the
// consent's question; a snapshot's session read again; a desktop's full screen; a phone's pill over a page painted
// whole, and Back on Android; a page that goes back past its first entry; and several ends at once.
const LOAD_MS = 180000;
const POLL_MS = 300;
const SHOWN_MS = 15000;
const PRESS_MS = 300;
const HELD_MS = 4000;
const SETTLED_MS = 3000;
const TOOL_MS = 30000;
const SHOT_MS = 60000;
const DUMP_TRIES = 5;
const TOUCH_TRIES = 3;
const DASH = '–';
const DOT = '·';
const PAINT = [255, 0, 255];
// WCAG's least contrast of a page's text with what shows behind it.
const READABLE = 4.5;
// The app's color while the system is dark, as crossbind.config.mjs gives it, and how far a screen's pixel strays.
const APP_DARK = [34, 38, 46];
const APP_LIGHT = [255, 255, 255];
const PIXEL_SLACK = 3;
// A listed name with each mark the cloud lets one hold: a space, a dot, an underscore, an at, a slash and a dash.
export const MARKED_NAME = 'e2e name.with_marks@a/b-c';
const SNAPSHOT_NAME = 'e2e snapshot project';
const PILL_WORDS = ` ${DASH} crossbind Lab`;
const RENEWED = "The snapshot's key was renewed; it opened again.";
const GONE = "This snapshot is no longer on your account's list.";
const DIALOG = "crossbind e2e: a project's own dialog, up at the preview's menu";
const SECOND_NAME = 'e2e second project';
const ENDED_AS_OPENED = 'crossbind: the preview ended as it opened.';
// Where a preview's end gives the web view back its own full screen, which its hook reads.
const GIVES_FULL_SCREEN_BACK = ['macos', 'linux'];

function expect(isHeld, problem) {
    if (!isHeld) throw new Error(problem);
}

const decoded = (text) => text.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (all, name) => {
    const named = {
        amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
    }[name.toLowerCase()];
    if (named) return named;
    return String.fromCodePoint(name[1].toLowerCase() === 'x' ? parseInt(name.slice(2), 16) : Number(name.slice(1)));
});

function screenOf(adb) {
    let said = '';
    for (let tries = 0; tries < DUMP_TRIES; tries += 1) {
        const {
            stdout = '', stderr = '', status, signal,
        } = spawnSync(adb, ['exec-out', 'uiautomator', 'dump', '/dev/tty'], { encoding: 'utf8', timeout: TOOL_MS });
        const end = stdout.lastIndexOf('</hierarchy>');
        if (end < 0) {
            said = `${`${stdout} ${stderr}`.replace(/\s+/g, ' ').trim() || 'nothing'} (${signal ?? `exit ${status}`})`;
            continue;
        }
        return [...stdout.slice(stdout.indexOf('<hierarchy'), end).matchAll(/<node\b([^>]*?)\/?>/g)].map(([, attributes]) => Object.fromEntries(
            [...attributes.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decoded(value)]),
        ));
    }
    throw new Error(`uiautomator dumped no screen in ${DUMP_TRIES} tries, the last saying ${said}`);
}

const boundsOf = (node) => node.bounds.match(/\d+/g).map(Number);
const centerOf = (node) => {
    const [left, top, right, bottom] = boundsOf(node);
    return [String(Math.round((left + right) / 2)), String(Math.round((top + bottom) / 2))];
};

// A screenshot's pixels, the screenshot kept as a PNG at file: an iOS Simulator's read as a bitmap, an Android device's
// raw from screencap.
async function pixelsOf(platform, adb, file) {
    if (platform === 'android') {
        // A raw screen whole, its header the 12 or 16 bytes before its pixels; one adb cut short is taken again, and
        // what each try gave is in the error once none gave one.
        const gave = [];
        for (let tries = 0; tries < DUMP_TRIES; tries += 1) {
            const capture = spawnSync(adb, ['exec-out', 'screencap'], { timeout: TOOL_MS, maxBuffer: 256 * 1024 * 1024 });
            const raw = capture.stdout;
            const width = raw?.length >= 16 ? raw.readUInt32LE(0) : 0;
            const height = raw?.length >= 16 ? raw.readUInt32LE(4) : 0;
            const header = (raw?.length ?? 0) - width * height * 4;
            if (width === 0 || header < 12 || header > 16) {
                const stderr = String(capture.stderr ?? '').trim().slice(0, 200);
                gave.push(`${raw?.length ?? 0} bytes from ${raw?.subarray(0, 16).toString('hex') || 'none'}, exit ${capture.status ?? capture.signal ?? capture.error?.code}${stderr ? `, ${stderr}` : ''}`);
                continue;
            }
            writeFileSync(file, spawnSync(adb, ['exec-out', 'screencap', '-p'], { timeout: TOOL_MS, maxBuffer: 256 * 1024 * 1024 }).stdout);
            return { width, height, at: (x, y) => [...raw.subarray(header + (y * width + x) * 4, header + (y * width + x) * 4 + 3)] };
        }
        throw new Error(`screencap gave no whole screen: ${gave.join('; ')}`);
    }
    const shot = join(tmpdir(), `crossbind-e2e-pill-${process.pid}.bmp`);
    const take = () => tool('xcrun', ['simctl', 'io', 'booted', 'screenshot', '--type=bmp', shot], SHOT_MS);
    // simctl has hung over one on CI, and took the next.
    await take().catch((error) => {
        console.log(`note: ${error.message}; the screenshot is taken again`);
        return take();
    });
    const bitmap = readFileSync(shot);
    await tool('sips', ['-s', 'format', 'png', shot, '--out', file]);
    rmSync(shot, { force: true });
    const offset = bitmap.readUInt32LE(10);
    const width = bitmap.readInt32LE(18);
    const height = bitmap.readInt32LE(22);
    const bytes = bitmap.readUInt16LE(28) / 8;
    const row = Math.ceil((width * bytes) / 4) * 4;
    return {
        width,
        height: Math.abs(height),
        at: (x, y) => {
            const line = height > 0 ? height - 1 - y : y;
            const at = offset + line * row + x * bytes;
            return [bitmap[at + 2], bitmap[at + 1], bitmap[at]];
        },
    };
}

// A colour's relative luminance, as WCAG reckons it, and the contrast of two colours.
const luminanceOf = (rgb) => {
    const [red, green, blue] = rgb.map((value) => {
        const share = value / 255;
        return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
};
const contrastOf = (one, other) => {
    const [light, dark] = [luminanceOf(one), luminanceOf(other)].sort((a, b) => b - a);
    return (light + 0.05) / (dark + 0.05);
};

const isPaint = ([red, green, blue]) => Math.abs(red - PAINT[0]) < 24 && Math.abs(green - PAINT[1]) < 24 && Math.abs(blue - PAINT[2]) < 24;

// The indicator's reader and presser on a platform: read() gives { up, ... } as its user sees it; press() presses an
// item of its menu after a moment, so that a page the press ends or reloads has reported the step first; menu() its
// items' words without pressing one.
export function indicatorsOn({
    platform, endpoint, adb, applicationId,
}) {
    async function byPage(role, what) {
        const answered = await endpoint.step(role, what);
        if (answered.error !== undefined) throw new Error(`the ${role}'s page's ${what.do}: ${answered.error}`);
        return answered.value;
    }
    const adbShell = (...args) => spawnSync(adb(), ['shell', ...args], { encoding: 'utf8', timeout: TOOL_MS });
    // Android's pill, by the words its view is named with, and the menu it opens: the dialog's texts and its items.
    function androidIndicator() {
        const own = screenOf(adb()).filter((node) => node.package === applicationId());
        const pill = own.find((node) => node['content-desc']?.endsWith(PILL_WORDS));
        const list = own.filter((node) => node['resource-id'] === 'android:id/text1');
        const texts = own.filter((node) => node.class === 'android.widget.TextView' && node.text && node['resource-id'] !== 'android:id/text1').map((node) => node.text);
        return {
            up: Boolean(pill), label: pill?.['content-desc'] ?? null, pill, menu: list.length > 0 ? { texts, items: list.map((node) => node.text), nodes: list } : null,
        };
    }
    return {
        async read(role) {
            if (platform === 'android') return androidIndicator();
            return byPage(role, { do: 'indicator' });
        },
        async press(role, item, ms = PRESS_MS, isStopped = false) {
            if (platform !== 'android') {
                await byPage(role, { do: 'pressIndicator', item, ms });
                await sleep(ms);
                return;
            }
            // The page takes no next step first, as the press will reload or end it.
            if (!isStopped) await byPage(role, { do: 'stop' });
            const shown = androidIndicator();
            expect(shown.pill, `no pill is up to press ${item}: ${JSON.stringify(shown)}`);
            adbShell('input', 'tap', ...centerOf(shown.pill));
            const deadline = Date.now() + SHOWN_MS;
            for (;;) {
                const node = androidIndicator().menu?.nodes.find((each) => each.text === item);
                if (node) {
                    adbShell('input', 'tap', ...centerOf(node));
                    return;
                }
                expect(Date.now() < deadline, `the pill opened no menu with ${item}`);
                await sleep(POLL_MS);
            }
        },
        // On Android, the pill's menu opened and left up.
        async openMenu() {
            adbShell('input', 'tap', ...centerOf(androidIndicator().pill));
            for (const until = Date.now() + SHOWN_MS; !androidIndicator().menu;) {
                expect(Date.now() < until, 'the pill opened no menu');
                await sleep(POLL_MS);
            }
        },
        async menu(role) {
            if (platform === 'android') {
                adbShell('input', 'tap', ...centerOf(androidIndicator().pill));
                await sleep(SHOWN_MS / 10);
                const { menu } = androidIndicator();
                adbShell('input', 'keyevent', 'KEYCODE_BACK');
                await sleep(POLL_MS * 2);
                return menu;
            }
            if (platform === 'ios') {
                await byPage(role, { do: 'pressIndicator', item: 'menu' });
                await sleep(SHOWN_MS / 15);
                const { menu } = await byPage(role, { do: 'indicator' });
                await byPage(role, { do: 'pressIndicator', item: 'Cancel' }).catch(() => {});
                await sleep(POLL_MS * 2);
                return menu;
            }
            return (await byPage(role, { do: 'indicator' })).items;
        },
        // Several presses at once, armed natively where a page arms them, as the first may end the page, or in turn where
        // extra says so, each once the one before it is done (items, buttons and notes alone, no session opened after
        // them); on Android one after the other, as its user taps them. A session the app's own code opens after them,
        // where given.
        async presses(role, presses, extra = {}) {
            if (platform === 'android') {
                await byPage(role, extra.open ? { do: 'presses', presses: [], ...extra } : { do: 'stop' });
                for (const { item } of presses) await this.press(role, item, 0, true).catch(() => {});
                return;
            }
            await byPage(role, { do: 'presses', presses, ...extra });
            await sleep(Math.max(...presses.map(({ ms }) => ms ?? 0)));
        },
        // Back as its user presses it, as many times at once as given; a page it will move takes no next step first.
        async back(role, times = 1) {
            if (role) await byPage(role, { do: 'stop' });
            adbShell('input', 'keyevent', ...Array(times).fill('KEYCODE_BACK'));
        },
        tap: (x, y) => adbShell('input', 'tap', String(x), String(y)),
        key: (name) => adbShell('input', 'keyevent', name),
    };
}

// A phone's appearance as its user's setting gives it, kept to put back; none on a desktop, where the hooks set the
// app's.
async function appearanceOn(platform, adb) {
    if (platform === 'ios') {
        const was = await simctl('ui', 'booted', 'appearance');
        const set = (name) => simctl('ui', 'booted', 'appearance', name);
        return { set, restore: () => set(['light', 'dark'].includes(was) ? was : 'light') };
    }
    if (platform === 'android') {
        const was = /yes/.test(spawnSync(adb(), ['shell', 'cmd', 'uimode', 'night'], { encoding: 'utf8', timeout: TOOL_MS }).stdout) ? 'yes' : 'no';
        const set = (night) => spawnSync(adb(), ['shell', 'cmd', 'uimode', 'night', night], { timeout: TOOL_MS });
        return { set: async (name) => set(name === 'dark' ? 'yes' : 'no'), restore: async () => set(was) };
    }
    return null;
}

// The project's name over the menu's line, and the items, as each platform draws them: two lines of one item on macOS
// and Linux, two items on Windows, a sheet's title and message on iOS, a dialog's title and line on Android.
export function menuWords(platform, menu) {
    if (platform === 'ios') return { name: menu?.title, line: menu?.message, items: menu?.items.filter((item) => item !== 'Cancel') };
    if (platform === 'android') return { name: menu?.texts[0], line: menu?.texts[1], items: menu?.items };
    const items = (menu ?? []).filter((item) => !item.separator);
    if (platform === 'windows') {
        const [reload, name, line, permissions, clear, close] = items;
        return { name: name?.words, line: line?.words, items: [reload?.words, permissions?.words, clear?.words, close?.words] };
    }
    const [reload, both, permissions, clear, close] = items;
    const [name, line] = (both?.words ?? '').split('\n');
    return { name, line, items: [reload?.words, permissions?.words, clear?.words, close?.words] };
}

// The menu's items, in 7.3's order: Permissions is a submenu on a desktop, and opens a surface of its own on a phone.
export const itemsOn = (platform) => ['Reload', ['macos', 'windows', 'linux'].includes(platform) ? 'Permissions' : 'Permissions…', "Clear this project's data…", 'Close preview'];

export async function checkIndicator(run) {
    const {
        platform, endpoint, app, openSession, stepsProject, stepsSnapshot, second, cloud, heardOf, appTitle, accountName, signedOutWords,
    } = run;
    const isDesktop = ['macos', 'windows', 'linux'].includes(platform);
    const isApple = platform === 'macos' || platform === 'ios';
    const indicators = indicatorsOn(run);
    const questions = questionsOn(run);
    const report = {};
    const titleOf = (name) => `${name}${PILL_WORDS}`;
    const step = async (role, what) => {
        const answered = await endpoint.step(role, what);
        expect(answered.error === undefined, `the ${role}'s page's ${what.do}: ${answered.error}`);
        return answered.value;
    };
    const pagesSince = (from) => endpoint.notes.slice(from).filter((note) => note.event === 'page');
    // The start note of the first page of this role since that note: the hook posts it once it has read the indicator on
    // the main thread, so the page's own report of its load may come first.
    const startedSince = (from, role, what) => {
        const found = pagesSince(from).find((note) => note.role === role);
        return found ? Promise.resolve(found) : endpoint.waitForNote((note) => note.event === 'page' && note.role === role, SHOWN_MS, what);
    };
    const isUp = (shown, name) => shown.up && (isDesktop ? shown.title === titleOf(name) : shown.label === titleOf(name));
    const isDown = (shown) => !shown.up && (!isDesktop || shown.title === appTitle);
    async function until(read, test, what, ms = SHOWN_MS) {
        const deadline = Date.now() + ms;
        for (;;) {
            const shown = await read();
            if (test(shown)) return shown;
            expect(Date.now() < deadline, `${what}: ${JSON.stringify(shown)}`);
            await sleep(POLL_MS);
        }
    }
    const appLoaded = (what) => endpoint.waitForNote((note) => note.role === 'app' && note.loaded, LOAD_MS, what);
    const projectLoaded = (what) => endpoint.waitForNote((note) => note.role === 'project' && note.loaded, LOAD_MS, what);
    const down = (what) => until(() => indicators.read('app'), isDown, what);
    // An end that brings the app's page back: the indicator up as that page starts and down after it, and what the page
    // found held of preview.ended.
    async function ended(what, end, { expectEvent = false } = {}) {
        const from = endpoint.notes.length;
        const back = appLoaded(`the app's page after ${what}`);
        await end();
        const home = await back;
        const page = await startedSince(from, 'app', `the app's page's start after ${what}`);
        expect(page?.indicator?.up === true, `the indicator was down as the app's page started after ${what}: ${JSON.stringify(pagesSince(from))}`);
        await down(`the indicator after ${what}`);
        return expectEvent ? previewEnds(endpoint, from, home.ended, SHOWN_MS, `preview.ended after ${what}`) : home.ended;
    }
    const readingsOf = (session) => cloud.calls.filter((call) => call.host === 'api' && call.call === `GET /v1/sessions/${session.id}`).length;
    const served = async (origin) => step('app', { do: 'served', origin }).catch(() => null);
    // An open by the app's own code, once the hook noted its end: what its check and its open answered, how long each
    // took, and when the stand-in cloud and the session's source heard the check.
    const opened = (session, what) => endpoint.waitForNote((note) => note.event === 'opened' && note.session === session.id, STEP_MS, what)
        .then(({ at, check, open }) => ({ check, open, heard: heardOf(session, at) }));

    // None before a preview.
    expect(isDown(await indicators.read('app')), 'the indicator was up before a preview');

    // 1: a project whose listed name has each mark: its indicator up as its first page starts, its words and its menu's.
    const marked = await stepsProject(MARKED_NAME);
    let from = endpoint.notes.length;
    await openSession(marked.session, marked.origin);
    const shown = await indicators.read('project');
    expect(isUp(shown, MARKED_NAME), `the indicator of "${MARKED_NAME}" read ${JSON.stringify(shown)}`);
    const firstPage = await startedSince(from, 'project', "the project's first page's start");
    expect(firstPage?.indicator?.up === true, `the indicator was not up as the project's first page started: ${JSON.stringify(pagesSince(from))}`);
    const devLine = `${accountName} ${DOT} on ${marked.session.addresses[0]}`;
    const words = menuWords(platform, await indicators.menu('project'));
    expect(words.name === MARKED_NAME && words.line === devLine && JSON.stringify(words.items) === JSON.stringify(itemsOn(platform)),
        `the preview's menu read ${JSON.stringify(words)}, not "${MARKED_NAME}" over "${devLine}" before ${itemsOn(platform).join(', ')}`);
    report.menu = words;
    if (isDesktop) {
        await step('project', { do: 'title', text: 'crossbind e2e: a title of the page' });
        await sleep(POLL_MS * 2);
        expect((await indicators.read('project')).title === titleOf(MARKED_NAME), "the page's document.title changed the window's title");
    }

    // Reload: the project's page starts anew at the same origin, the indicator up.
    from = endpoint.notes.length;
    const reloaded = projectLoaded("the project's page after Reload");
    await indicators.press('project', 'Reload');
    expect((await reloaded).loaded === marked.url.replace(/\/$/, ''), 'Reload loaded another page');
    await startedSince(from, 'project', "the project's page's start after Reload");
    const reloadPages = pagesSince(from);
    expect(reloadPages.length === 1 && reloadPages[0].role === 'project' && reloadPages[0].indicator?.up === true, `Reload started ${JSON.stringify(reloadPages)}`);

    // Close preview: the event held with no words, the origin refusing a request after it.
    const closedEnd = await ended('Close preview', () => indicators.press('project', 'Close preview'));
    expect(closedEnd.length === 1 && Object.keys(closedEnd[0]).length === 0, `the app's page found preview.ended held as ${JSON.stringify(closedEnd)}, not once with no words`);
    const refused = await step('app', { do: 'fetched', url: marked.url });
    expect(refused !== '200', `a request of the origin after Close preview answered ${refused}`);
    report.order = { first: firstPage.indicator.up, reload: reloadPages[0].indicator.up, close: true };

    // The app's own code's preview.close: down after the app's page, nothing held.
    await openSession(marked.session, marked.origin);
    const closedByApp = await ended("the app's own preview.close", () => step('project', { do: 'close' }).catch(() => {}));
    expect(closedByApp.length === 0, `preview.close held ${JSON.stringify(closedByApp)}`);

    // The event the menu's end holds reaches the app's page alone: the project's page, which listened, heard nothing.
    await openSession(marked.session, marked.origin);
    await step('project', { do: 'listenEnded' });
    await ended('Close preview with a listener', () => indicators.press('project', 'Close preview'));
    await openSession(marked.session, marked.origin);
    expect(await step('project', { do: 'listenEnded' }) === null, "the project's page heard preview.ended");
    await ended('Close preview after the listener', () => indicators.press('project', 'Close preview'));

    report.dialogs = await checkDialogs();
    if (isDesktop) report.fullScreen = await checkFullScreen();
    if (!isDesktop) report.phone = await checkPhone();
    report.background = await checkBackground();
    report.pastFirst = await checkPastFirst();
    report.readings = await checkReadings();
    report.together = await checkTogether();
    if (platform === 'android') report.rendererEnd = await checkRendererEnd();
    return report;

    // Rule 8 and 7.4's table: what the page's own dialogs do with the menu's Reload and Close preview where the menu is
    // reached with one up (macOS's menu bar, iOS's pill above the page's alerts), and what holds the menu elsewhere.
    async function checkDialogs() {
        const out = {};
        if (isApple) {
            // Reload with the page's alert() up waits: no page starts until the alert is answered, one starts once it is.
            // The opened page's own start note, which may come after its report of its load, is waited for first.
            const opening = endpoint.notes.length;
            await openSession(marked.session, marked.origin);
            await startedSince(opening, 'project', "the project's page's start before Reload with its alert up");
            from = endpoint.notes.length;
            const after = projectLoaded("the project's page after Reload with its alert up");
            // In turn, as on iOS the menu Reload is pressed in covers the alert until it is gone, which the note waits for.
            await step('project', {
                do: 'held',
                dialog: 'alert',
                text: DIALOG,
                inTurn: true,
                presses: [{ item: 'Reload', ms: 1500 }, ...(platform === 'ios' ? [{ note: 'reload-over-alert', alerts: [MARKED_NAME] }] : []),
                    { button: 'OK', words: MARKED_NAME, ms: 1500 + HELD_MS }],
            });
            await after;
            await startedSince(from, 'project', "the project's page's start after Reload with its alert up");
            const notes = endpoint.notes.slice(from);
            const answeredAt = notes.findIndex((note) => note.event === 'answered');
            const startedAt = notes.findIndex((note) => note.event === 'page' && note.role === 'project');
            expect(answeredAt >= 0 && startedAt > answeredAt, `Reload with the page's alert up started a page before its answer: ${JSON.stringify(notes.map((note) => note.event ?? note.loaded))}`);
            out.alertAtReload = 'waited for its answer';
            // dialog.message up: Reload reloads at once, the dialog going with its page.
            const afterMessage = projectLoaded("the project's page after Reload with its message dialog up");
            await step('project', { do: 'held', dialog: 'message', text: DIALOG, presses: [{ item: 'Reload', ms: 1500 }] });
            await afterMessage;
            await sleep(SETTLED_MS / 3);
            expect(await questions.read('project') === null, 'a message dialog stayed up over the page Reload brought');
            out.messageAtReload = 'closed with its page';
            // Close preview with dialog.message up, reached in the menu bar or above the page's alert: the dialog goes.
            await ended('Close preview with a message dialog up', () => step('project', { do: 'held', dialog: 'message', text: DIALOG, presses: [{ item: 'Close preview', ms: 1500 }] }));
            expect(await questions.read('app') === null, 'the message dialog stayed up after Close preview');
            out.messageAtClose = 'closed with the preview';
        }
        if (platform === 'ios') {
            // Close preview from the pill above the page's own alert: the preview ends, the alert going with it.
            await openSession(marked.session, marked.origin);
            await ended('Close preview with the page\'s alert up', () => step('project', { do: 'held', dialog: 'alert', text: DIALOG, presses: [{ item: 'Close preview', ms: 1500 }] }));
            expect(await questions.read('app') === null, "the page's alert stayed up after Close preview");
            out.alertAtClose = 'closed with the preview';
            // A message dialog whose call is cancelled leaves the pill's menu up.
            await openSession(marked.session, marked.origin);
            await step('project', { do: 'dialogUp', text: DIALOG });
            await step('project', { do: 'pressIndicator', item: 'menu' });
            await sleep(SETTLED_MS / 3);
            await step('project', { do: 'cancelDialog' });
            await sleep(SETTLED_MS / 3);
            const menu = (await indicators.read('project')).menu;
            expect(menu?.title === MARKED_NAME, `the pill's menu went with a cancelled message dialog: ${JSON.stringify(menu)}`);
            await step('project', { do: 'pressIndicator', item: 'Cancel' });
            out.menuOverCancelledDialog = 'stays';
            await ended('Close preview after the cancelled dialog', () => indicators.press('project', 'Close preview'));
        }
        if (platform === 'android') {
            // The page's alert covers the pill, and Back closes the alert, the preview staying.
            await openSession(marked.session, marked.origin);
            const answered = endpoint.waitForNote((note) => note.event === 'answered', LOAD_MS, "the page's alert's answer");
            await step('project', {
                do: 'held', dialog: 'alert', text: DIALOG, presses: [], resume: true,
            });
            await sleep(SETTLED_MS);
            out.pillUnderAlert = (await indicators.read('project').catch(() => ({ up: 'not read' }))).up;
            await indicators.back();
            await answered;
            await sleep(SETTLED_MS / 3);
            expect((await indicators.read('project')).up === true, 'Back closed the preview with the page\'s alert up, not the alert');
            out.backAtAlert = 'closed the alert';
            await ended('Close preview after the alert', () => indicators.press('project', 'Close preview'));
        }
        if (platform === 'linux') {
            // The menu waits with its window: a message dialog of the window takes its input while it is up.
            await openSession(marked.session, marked.origin);
            await step('project', { do: 'dialogUp', text: DIALOG });
            out.inputWithDialog = (await indicators.read('project')).takesInput;
            expect(out.inputWithDialog === false, `the window took its user's input with a message dialog up: ${out.inputWithDialog}`);
            await ended('Close preview with a message dialog up', () => indicators.press('project', 'Close preview'));
        }
        if (platform === 'windows') {
            // The same, read from outside, as the dialog holds the page's answers; the end sent as the item's own command.
            await openSession(marked.session, marked.origin);
            endpoint.step('project', { do: 'dialogUp', text: DIALOG }).catch(() => {});
            await until(() => questions.windowTakesInput(), (takes) => takes === false, 'the window took its user\'s input with a message dialog up');
            out.inputWithDialog = false;
            await ended('Close preview with a message dialog up', () => questions.pressMenu('Close preview'));
        }
        out.consent = await checkConsentWithIndicator();
        return out;
    }

    // The consent's question with the indicator: on macOS Close preview closes it and nothing is kept, and Reload leaves
    // it up, answered once and kept; on iOS it is the pill's window's, above the page's own alert.
    async function checkConsentWithIndicator() {
        if (platform !== 'macos' && platform !== 'ios') return 'not this platform';
        const { data } = await step('app', { do: 'paths' });
        const store = storeOn({ ...run, data });
        store.remove();
        const out = {};
        const ask = (tag) => step('project', { do: 'request', requests: [{ tag, kinds: ['camera'], via: 'hook' }] });
        const question = () => until(() => questions.read('project'), (up) => up !== null, 'no question came');
        await openSession(marked.session, marked.origin);
        await ask(9001);
        const up = await question();
        if (platform === 'ios') {
            expect(up.window === 'pill', `the question came in the ${up.window}'s window, not the pill's`);
            out.questionWindow = up.window;
        }
        if (platform === 'macos') {
            await ended('Close preview with the question up', () => indicators.press('project', 'Close preview'));
            expect(await questions.read('app') === null && store.read() === null, `Close preview left the question or kept ${JSON.stringify(store.read())}`);
            out.closeWithQuestion = 'closed, nothing kept';
            await openSession(marked.session, marked.origin);
            await ask(9002);
            await question();
            const reloaded = projectLoaded("the project's page after Reload with the question up");
            await indicators.press('project', 'Reload');
            await reloaded;
        } else {
            // On iOS the question is above the pill, in its window: no menu opens until it is answered.
            await sleep(SETTLED_MS / 3);
            const tried = await endpoint.step('project', { do: 'pressIndicator', item: 'menu' });
            await sleep(SETTLED_MS / 3);
            const menu = (await indicators.read('project')).menu;
            expect(!menu, `the pill opened its menu with the question up: ${JSON.stringify({ tried, menu })}`);
            out.menuWithQuestion = tried.error ?? 'none until it is answered';
        }
        const still = await questions.read('project');
        expect(still !== null, 'Reload closed the question');
        await questions.press('project', "Don't Allow", still.texts[0]);
        await sleep(SETTLED_MS / 3);
        expect(await questions.read('project') === null, 'the question was asked again after its answer');
        expect(store.read()?.[marked.origin]?.camera === false, `the answer was not kept: ${JSON.stringify(store.read())}`);
        if (platform === 'macos') out.reloadWithQuestion = 'still up, answered once, kept';
        if (platform === 'ios') {
            // Above the page's own alert: the question asked, then the page's alert, noted once both are up whole, in turn
            // before Don't Allow and the alert's OK.
            store.remove();
            await ended('Close preview before the question over an alert', () => indicators.press('project', 'Close preview'));
            await openSession(marked.session, marked.origin);
            await ask(9003);
            await question();
            const asked = `Allow “${MARKED_NAME}” to use the camera?`;
            const noted = endpoint.waitForNote((note) => note.event === 'later' && note.tag === 'over-alert', LOAD_MS, 'the note over the alert');
            await step('project', {
                do: 'held',
                dialog: 'alert',
                text: DIALOG,
                inTurn: true,
                presses: [{ note: 'over-alert', alerts: [asked, MARKED_NAME], ms: 1000 }, { button: "Don't Allow", words: asked }, { button: 'OK', words: MARKED_NAME }],
                resume: true,
            });
            const { alerts } = await noted;
            expect(JSON.stringify(alerts) === JSON.stringify([{ window: 'pill', title: asked }, { window: 'app', title: MARKED_NAME }]),
                `with the page's alert up the alerts were ${JSON.stringify(alerts)}`);
            out.questionOverAlert = 'the pill\'s window, above the page\'s alert';
            await sleep(SETTLED_MS * 2);
        }
        await ended('Close preview after the question', () => indicators.press('project', 'Close preview'));
        store.remove();
        return out;
    }

    // Rule 4: while a preview shows, its window fills no screen: the page's requestFullscreen() and a video's own full
    // screen as its user's click asks them, refused, or on Windows the element filling the window under its title; the
    // app's own page's as before; and on macOS the window's own full screen while a preview shows and after it.
    async function checkFullScreen() {
        const out = {};
        // A click's request, as the page's own listener makes it, and whether the page's document has full screen at all.
        const click = async (role, way) => {
            const noted = endpoint.waitForNote((note) => note.event === 'fullScreen' && note.way === way && note.role === role, SHOWN_MS, `the ${role}'s ${way} full screen`);
            const { enabled } = await step(role, { do: 'fullScreen', way });
            await run.clickPage(role);
            const answer = await noted.catch((error) => ({ outcome: `no answer: ${error.message}` }));
            await step(role, { do: 'exitFullScreen' }).catch(() => {});
            await sleep(SETTLED_MS / 3);
            return { enabled, outcome: answer.outcome };
        };
        const isGranted = ({ outcome }) => outcome === 'full' || outcome === 'asked';
        await openSession(marked.session, marked.origin);
        const ways = platform === 'macos' ? ['page', 'video', 'element'] : ['page'];
        out.project = {};
        for (const way of ways) out.project[way] = await click('project', way);
        if (platform === 'windows') {
            // WebView2 leaves the window to the host, which does not follow a project's page: the element fills the window.
            const state = await indicators.read('project');
            expect(state.framed !== false && state.title === titleOf(MARKED_NAME), `a project's full screen took the window's title or frame: ${JSON.stringify(state)}`);
            out.projectWindow = { framed: state.framed, title: state.title };
        } else {
            expect(Object.values(out.project).every((asked) => !isGranted(asked) && asked.enabled !== true),
                `a project's page had full screen while its preview showed: ${JSON.stringify(out.project)}`);
        }
        if (platform === 'macos') {
            await step('project', { do: 'fillScreen' });
            await sleep(SETTLED_MS);
            const state = await indicators.read('project');
            expect(!state.fullScreen && !state.windowTakesFullScreen, `the window took its user's full screen while its preview showed: ${JSON.stringify(state)}`);
        }
        await ended('Close preview after full screen', () => indicators.press('project', 'Close preview'));
        // The app's own page as before: its document has full screen, and takes it where its window is in front.
        out.app = await click('app', 'page');
        expect(out.app.enabled === true, `the app's own page had no full screen after the preview: ${JSON.stringify(out.app)}`);
        if (!isGranted(out.app)) console.log(`note: the app's own page's full screen not taken here: ${out.app.outcome}`);
        if (platform === 'macos') {
            const state = await indicators.read('app');
            expect(state.windowTakesFullScreen && state.webTakesFullScreen, `the app's window did not take full screen again after the preview: ${JSON.stringify(state)}`);
            await step('app', { do: 'fillScreen' });
            await sleep(SETTLED_MS);
            out.appWindow = (await indicators.read('app')).fullScreen;
            if (out.appWindow) {
                await step('app', { do: 'fillScreen' });
                await sleep(SETTLED_MS);
            } else {
                console.log("note: the app's window did not fill the screen here, its app not in front");
            }
        }
        return out;
    }

    // On a phone the pill is above a page that paints its whole viewport, its own pixels at its place; where a run touches
    // the screen, a touch beside the pill reaches the page; and on Android, Back within the project's history, from a
    // page that would hold it, twice at the project's first entry, and on the app's own page.
    async function checkPhone() {
        const out = {};
        await openSession(marked.session, marked.origin);
        await step('project', { do: 'paint', color: `rgb(${PAINT.join(', ')})` });
        await sleep(SETTLED_MS / 2);
        const pill = platform === 'android' ? await step('project', { do: 'indicator' }) : await indicators.read('project');
        const [x, y, width, height] = pill.frame.map(Math.round);
        // Kept beside the app the run built, which CI keeps of the run.
        const folder = join(import.meta.dirname, '..', 'release', 'indicator');
        mkdirSync(folder, { recursive: true });
        const shot = join(folder, `pill-${platform}.png`);
        const pixels = await pixelsOf(platform, run.adb(), shot);
        const inside = pixels.at(x + Math.round(width / 2), y + Math.round(height / 2));
        const beside = pixels.at(Math.max(0, x - 40), y + Math.round(height / 2));
        expect(!isPaint(inside) && isPaint(beside), `the screenshot has ${inside} at the pill and ${beside} beside it, not the pill above the page's paint`);
        out.screenshot = { inside, beside };
        console.log(`PREVIEW SCREENSHOT ${platform} ${shot}`);
        if (platform === 'android') {
            // Back within the project's own history is the WebView's own, which skips each entry a page made without its
            // user's activation: a touch beside the pill gives each page its user's activation before it goes on, as its
            // user's tap would. A path no other entry has tells the entries apart, as each preview of the run is of the
            // same origin.
            const origin = marked.url.replace(/\/$/, '');
            // A page just come may not take a touch until it has drawn: one given its user's activation is touched again
            // until a touch reaches it, the first page once, as a touch beside the pill must reach it.
            const touchBeside = async (what, tries = TOUCH_TRIES) => {
                await step('project', { do: 'paint', color: `rgb(${PAINT.join(', ')})` });
                for (let tried = 1; ; tried += 1) {
                    if (tries > 1) await sleep(SETTLED_MS / 3);
                    const touched = endpoint.waitForNote((note) => note.event === 'touched', tries > 1 ? SETTLED_MS : SHOWN_MS, `a touch beside the pill ${what}`);
                    indicators.tap(Math.max(0, x - 60), y + Math.round(height / 2));
                    const note = await touched.catch((error) => {
                        if (tried >= tries) throw error;
                        return null;
                    });
                    if (note) return { ...note, tried };
                }
            };
            const goTo = async (path) => {
                const shownAt = projectLoaded(`the project's ${path}`);
                await step('project', { do: 'navigate', path });
                return shownAt;
            };
            const backTo = async (what, takesSteps = true) => {
                const before = endpoint.waitForNote((note) => note.role === 'project' && note.loaded, SHOWN_MS, what);
                await indicators.back(takesSteps && 'project');
                return before;
            };
            out.touchBeside = await touchBeside('on the first page', 1);
            await goTo('/first.html');
            const touches = [(await touchBeside('on /first.html')).tried];
            await goTo('/second.html');
            const back = await backTo("the project's page before, after Back");
            expect(back.loaded === origin && back.path === '/first.html', `Back within the project went to ${back.loaded}${back.path}, not to the page before`);
            expect((await indicators.read('project')).up, 'Back within the project brought the indicator down');
            expect((await backTo("the project's first page after Back")).path === '/', 'Back within the project did not reach its first page');
            // A page that pushes a state of its own as it loads and replaces history.back() does not hold Back. A newer
            // WebView, as 143, hands its user's activation on to the next page of the origin: Back then stops once at the
            // page's own entry, and the next one leaves it.
            touches.push((await touchBeside('before the page that would hold Back')).tried);
            const holder = await goTo('/holds-back.html');
            if (holder.isActive) {
                await indicators.back('project');
                await sleep(SETTLED_MS);
            }
            const past = await backTo('the project\'s page before the one that would hold Back', !holder.isActive);
            expect(past.path === '/', `Back from the page that would hold it went to ${past.path}`);
            out.backPastHolder = holder.isActive ? 'held once' : 'not held';
            out.touchesTried = touches;
            // Back twice at its first entry: one end, one event, the app's page.
            from = endpoint.notes.length;
            const backEnd = await ended('Back twice at the first entry', () => indicators.back('project', 2));
            expect(backEnd.length === 1 && Object.keys(backEnd[0]).length === 0, `Back's end held ${JSON.stringify(backEnd)}`);
            await sleep(SETTLED_MS);
            const after = pagesSince(from);
            const appPages = endpoint.notes.slice(from).filter((note) => note.role === 'app' && note.loaded);
            expect(appPages.length === 1 && after.at(-1)?.role === 'app' && await served(marked.origin) === false,
                `Back twice at the first entry left ${JSON.stringify({ pages: after.map((note) => note.role), appPages: appPages.length })}`);
            out.backTwice = 'one end, one event, the app\'s page';
            // A page that opens another of its own at each Back: where its user's activation came along, two Backs in a row
            // stay with it, two more after a key of its user's, and the next closes the preview.
            await openSession(marked.session, marked.origin);
            await touchBeside('before the page that opens another at each Back');
            const isHeld = (await goTo('/opens-another.html')).isActive;
            for (const key of isHeld ? [null, 'KEYCODE_DPAD_DOWN'] : []) {
                if (key) indicators.key(key);
                for (let times = 0; times < 2; times += 1) {
                    const another = await backTo('the page another opened at Back');
                    expect(another.path === '/opens-another.html', `Back on the page that opens another went to ${another.path}`);
                }
            }
            if (!isHeld) expect((await backTo('the page before the one that opens another')).path === '/', 'a page that opens another at each Back held it');
            const anotherEnd = await ended('Back after those a page may hold', () => indicators.back('project'));
            expect(anotherEnd.length === 1, `that Back's end held ${JSON.stringify(anotherEnd)}`);
            out.backFromAnother = isHeld ? 'two held, two after a key, then closed' : 'not held';
            // Back on the app's own page after the end leaves the app, which e2e/back.mjs checks after each way an end
            // comes.
            out.back = 'within, then closed at the first entry';
        } else {
            await ended('Close preview after the paint', () => indicators.press('project', 'Close preview'));
        }
        return out;
    }

    // A project's page on the background a browser gives it, with the system dark: a page of both schemes on a dark one
    // and a page of the light scheme alone on a light one, its text readable on what shows behind it either way,
    // whatever the app's own background. A phone's appearance is the device's, which the run sets and puts back; what
    // shows behind the page is a screenshot's pixel on a phone, and on a desktop the web view's own over its window's.
    async function checkBackground() {
        const out = {};
        let shows = 'project';
        const appearance = await appearanceOn(platform, run.adb) ?? {
            set: (name) => step(shows, { do: 'appearance', appearance: name }),
            restore: () => step(shows, { do: 'appearance', appearance: null }),
        };
        await openSession(marked.session, marked.origin);
        await appearance.set('dark');
        try {
            for (const scheme of ['light dark', 'light']) {
                await sleep(SETTLED_MS);
                // The Simulator can switch before WebKit sees its new appearance. Sample the
                // page and the screenshot in the same theme, including for light-only pages.
                const readScheme = () => step('project', { do: 'scheme', scheme });
                const page = platform === 'ios'
                    ? await until(readScheme, value => value.dark, 'the preview did not receive the dark appearance')
                    : await readScheme();
                await sleep(SETTLED_MS / 3);
                const text = page.text.match(/\d+/g).slice(0, 3).map(Number);
                let seen;
                let detail = {};
                if (isDesktop) {
                    // The hook reads the screen's pixel on Windows, which another window over the app's would give.
                    const cleared = platform === 'windows' ? { front: await questions.front() } : {};
                    ({ seen, ...detail } = await step('project', { do: 'behind', x: page.x, y: page.y }));
                    detail = { ...detail, ...cleared };
                } else {
                    const folder = join(import.meta.dirname, '..', 'release', 'indicator');
                    mkdirSync(folder, { recursive: true });
                    const shot = join(folder, `background-${platform}-${scheme.replace(' ', '-')}.png`);
                    const pixels = await pixelsOf(platform, run.adb(), shot);
                    seen = pixels.at(Math.round(pixels.width / 2), Math.round(pixels.height * 0.75));
                    detail = { shot };
                    if (platform === 'ios') {
                        // The status bar over the page: its text white for light content, black for dark, and the
                        // system's default the appearance's own.
                        const bar = await step('project', { do: 'statusBar' });
                        const top = pixels.at(4, 4);
                        const words = bar.style === 'default' ? (bar.dark ? [255, 255, 255] : [0, 0, 0]) : (bar.style === 'light' ? [255, 255, 255] : [0, 0, 0]);
                        const barContrast = Math.round(contrastOf(words, top) * 10) / 10;
                        out[`${scheme}, the status bar`] = { ...bar, top, contrast: barContrast };
                        expect(barContrast >= READABLE, `the status bar over a project's page of color-scheme ${scheme}, the system dark, is ${bar.style} on ${top} (${JSON.stringify(bar)})`);
                    }
                }
                const contrast = Math.round(contrastOf(text, seen) * 10) / 10;
                out[scheme] = { text, seen, contrast };
                expect(contrast >= READABLE, `a project's page of color-scheme ${scheme}, the system dark, has its text ${text} on ${seen} behind it (${JSON.stringify(detail)})`);
            }
            await ended('Close preview after the background', () => indicators.press('project', 'Close preview'));
            shows = 'app';
            await sleep(SETTLED_MS);
            out.app = await appBackground();
        } finally {
            await appearance.restore().catch(() => {});
        }
        return out;
    }

    // The app's own page, which paints no background, on the app's color again once the preview ended: on macOS the web
    // view draws none of its own, on Linux and Windows it draws the app's color, a desktop's light one, and on a phone the
    // app's dark color shows, under iOS's light status bar.
    async function appBackground() {
        if (isDesktop) {
            const read = () => step('app', { do: 'behind' });
            // GetPixel reads the desktop, including anything covering this point of the app.
            if (platform === 'windows') await questions.front();
            const behind = platform === 'windows'
                ? await until(read, value => value.visible && APP_LIGHT.every((channel, at) => Math.abs(channel - value.seen[at]) <= PIXEL_SLACK),
                    "the app's background after closing the preview")
                : await read();
            const isAppColor = platform !== 'macos'
                ? behind.drawn[3] === 1 && APP_LIGHT.every((channel, at) => Math.abs(channel - behind.drawn[at]) <= PIXEL_SLACK)
                : behind.drawn[3] === 0;
            expect(isAppColor, `the app's page after a preview has the wrong web view background: ${JSON.stringify(behind)}`);
            return behind;
        }
        const folder = join(import.meta.dirname, '..', 'release', 'indicator');
        const shot = join(folder, `background-${platform}-app.png`);
        const pixels = await pixelsOf(platform, run.adb(), shot);
        const seen = pixels.at(Math.round(pixels.width / 2), Math.round(pixels.height * 0.75));
        const isAppColor = seen.every((channel, at) => Math.abs(channel - APP_DARK[at]) <= PIXEL_SLACK);
        expect(isAppColor, `the app's page after a preview shows on ${seen}, not the app's dark color ${APP_DARK} (${shot})`);
        if (platform !== 'ios') return { seen };
        const bar = await step('app', { do: 'statusBar' });
        expect(bar.style === 'light', `the status bar over the app's page after a preview, on its dark color, is ${bar.style}`);
        return { seen, bar };
    }

    // A project's page that goes back past its first entry: the app's page shows with the preview ended, or the host
    // refuses the move and the project's page stays with its preview, never the app's page beside a preview served.
    async function checkPastFirst() {
        await openSession(marked.session, marked.origin);
        from = endpoint.notes.length;
        await step('project', { do: 'navigate', n: -1 });
        await sleep(SETTLED_MS * 2);
        const appPage = endpoint.notes.slice(from).find((note) => note.role === 'app' && note.loaded);
        if (appPage) {
            await down('the indicator after the page went back past its first entry');
            expect(await served(marked.origin) === false, 'the app\'s page came back with the preview still served');
            return 'the app\'s page, the preview ended';
        }
        expect((await indicators.read('project')).up, 'the project\'s page stayed without its indicator');
        await ended('Close preview after the page stayed', () => indicators.press('project', 'Close preview'));
        return 'refused, the project\'s page stayed';
    }

    // Rule 9: a snapshot's session read again at Reload and at the app's return to the front, none while nothing asks.
    async function checkReadings() {
        const out = {};
        const snapshot = stepsSnapshot(SNAPSHOT_NAME);
        const another = stepsSnapshot(`${SNAPSHOT_NAME} two`);
        const lineOf = async () => menuWords(platform, await indicators.menu('project')).line;
        const versions = storeOn({ ...run, data: (await step('app', { do: 'paths' })).data }, 'versions.json');
        await openSession(snapshot.session, snapshot.origin);
        expect(await lineOf() === `${accountName} ${DOT} a snapshot, version 1`, 'the snapshot\'s line named no version 1');
        const opened = readingsOf(snapshot.session);
        await sleep(SETTLED_MS);
        expect(readingsOf(snapshot.session) === opened, 'the session was read again while nothing asked');
        if (await run.returnToFront()) {
            await sleep(SETTLED_MS);
            expect(readingsOf(snapshot.session) === opened + 1, `the return to the front read the session ${readingsOf(snapshot.session) - opened} times`);
            out.atFront = 'one reading';
        } else {
            out.atFront = 'no return to the front made here: the app was not in front, or no run makes one';
        }
        // A higher version, served at Reload, the line naming both; the version opened stays as it was.
        cloud.raise(snapshot.session.id);
        let reloaded = projectLoaded('the snapshot after Reload');
        const raised = endpoint.notes.length;
        await indicators.press('project', 'Reload');
        await reloaded;
        // Its start note, which may come after its load, before the next Reload's start is looked for.
        await startedSince(raised, 'project', "the snapshot's start after Reload");
        expect(await lineOf() === `${accountName} ${DOT} a snapshot, version 2, changed since you opened version 1`, 'the line named no higher version');
        expect(versions.read()?.[snapshot.session.id] === 1, `the version opened was noted as ${JSON.stringify(versions.read())} once version 2 was served`);
        // A key made anew, taken at Reload, with 3.4's words.
        cloud.rekey(snapshot.session.id);
        reloaded = projectLoaded('the snapshot after Reload with a new key');
        const rekeyed = endpoint.notes.length;
        await indicators.press('project', 'Reload');
        await reloaded;
        await startedSince(rekeyed, 'project', "the snapshot's start after Reload with a new key");
        expect(await lineOf() === RENEWED, 'the line did not say the key was renewed');
        // Reload while a reading waits: one reading, one reload.
        let release = cloud.hold(snapshot.session.id);
        const before = readingsOf(snapshot.session);
        from = endpoint.notes.length;
        await indicators.presses('project', [{ item: 'Reload', ms: PRESS_MS }, { item: 'Reload', ms: PRESS_MS * 2 }]);
        await sleep(SETTLED_MS / 3);
        release();
        await projectLoaded('the snapshot after two Reloads');
        await startedSince(from, 'project', "the snapshot's start after two Reloads");
        await sleep(SETTLED_MS);
        expect(readingsOf(snapshot.session) - before === 1 && pagesSince(from).filter((note) => note.role === 'project').length === 1,
            `two Reloads while a reading waited read ${readingsOf(snapshot.session) - before} times and started ${pagesSince(from).length} pages`);
        // An answer held until Close preview, pressed once Reload's press is done, and the second project's open passed
        // changes nothing of the second, though it brings a higher version.
        release = cloud.hold(snapshot.session.id);
        await ended('Close preview with a reading held', () => indicators.presses('project', [{ item: 'Reload', ms: PRESS_MS }, { item: 'Close preview' }], { inTurn: true }));
        // Another snapshot's Reload while that reading still waits: read and reloaded all the same.
        await openSession(another.session, another.origin);
        reloaded = endpoint.waitForNote((note) => note.role === 'project' && note.loaded, SHOWN_MS, 'another snapshot after its Reload, as a reading of the one before waited');
        await indicators.press('project', 'Reload');
        await reloaded;
        out.reloadBesideHeld = 'reloaded';
        await ended('Close preview of another snapshot', () => indicators.press('project', 'Close preview'));
        const opening = endpoint.notes.length;
        await openSession(second.session, second.origin);
        await startedSince(opening, 'project', "the second project's start");
        const secondLine = await lineOf();
        from = endpoint.notes.length;
        cloud.raise(snapshot.session.id);
        release();
        await sleep(SETTLED_MS);
        // Read before the second's page is asked anything, which a reload of it would leave unanswered.
        const started = pagesSince(from).length;
        expect(started === 0, `an answer after its preview ended started ${started} pages in the second project's window`);
        const after = { shown: await indicators.read('project'), line: await lineOf() };
        expect(isUp(after.shown, 'e2e second project') && after.line === secondLine, `an answer after its preview ended changed the second project's: ${JSON.stringify(after)}`);
        out.heldAnswer = 'changed nothing of the second';
        await ended('Close preview of the second project', () => indicators.press('project', 'Close preview'));
        // 401 signs the app out, the preview ending with its words.
        await openSession(snapshot.session, snapshot.origin);
        cloud.revokeApps();
        const signedOut = await ended('Reload as the app was signed out', () => indicators.press('project', 'Reload'), { expectEvent: true });
        expect(signedOut.length === 1 && signedOut[0].message === signedOutWords, `a 401 at Reload delivered ${JSON.stringify(signedOut)}`);
        await run.signIn();
        // The session gone: Reload ends the preview with its words.
        await openSession(snapshot.session, snapshot.origin);
        cloud.remove(snapshot.session.id);
        const gone = await ended('Reload of a snapshot gone', () => indicators.press('project', 'Reload'), { expectEvent: true });
        expect(gone.length === 1 && gone[0].message === GONE, `a snapshot gone held ${JSON.stringify(gone)}`);
        out.gone = gone[0].message;
        // Rule 12: Close preview as an end of the extension's own comes, another snapshot's gone: one end, with its
        // words or none.
        await openSession(another.session, another.origin);
        cloud.remove(another.session.id);
        const both = await ended('Reload of a snapshot gone, and Close preview at once',
            () => indicators.presses('project', [{ item: 'Reload', ms: PRESS_MS }, { item: 'Close preview', ms: PRESS_MS + 20 }]));
        expect(both.length === 1 && (both[0].message === GONE || Object.keys(both[0]).length === 0), `a snapshot gone as Close preview came held ${JSON.stringify(both)}`);
        out.goneAndClosed = both[0].message ?? 'Close preview\'s';
        return out;
    }

    // Rule 12: several ends at once leave one preview or none, one indicator or none, no question up.
    async function checkTogether() {
        const out = {};
        await openSession(marked.session, marked.origin);
        const twice = await ended('Close preview twice',
            () => indicators.presses('project', [{ item: 'Close preview', ms: PRESS_MS }, { item: 'Close preview', ms: PRESS_MS + 30 }]));
        expect(twice.length <= 1, `Close preview twice held ${JSON.stringify(twice)}`);
        out.closeTwice = twice.length;
        // A second project opened as the first one's end is on its way, read once that open ended.
        await openSession(marked.session, marked.origin);
        from = endpoint.notes.length;
        const back = appLoaded("the app's page as a second project opened");
        const secondOpened = opened(second.session, "the second project's open as the first one's end came");
        await indicators.presses('project', [{ item: 'Close preview', ms: PRESS_MS }], { open: second.session.id, openMs: PRESS_MS });
        await back;
        out.opens = { secondAsFirstEnds: await secondOpened };
        await sleep(SETTLED_MS);
        const isServed = await served(second.origin);
        const state = await indicators.read('app');
        expect(isServed === state.up && await questions.read('app') === null, `a second project opened as the first one's end came left ${JSON.stringify({ isServed, state })}`);
        // The first one's end gave the web view its full screen back before the second's mark took it, in that order.
        expect(!isServed || !GIVES_FULL_SCREEN_BACK.includes(platform) || state.webTakesFullScreen === false, `the second project's web view took full screen: ${JSON.stringify(state)}`);
        out.secondAsFirstEnds = isServed ? 'the second open, its indicator up' : 'none, its indicator down';
        if (isServed) await step('app', { do: 'close' });
        await down('the indicator after the second project');
        // Close preview pressed as the app's own code opens another session, both armed at once, the first opened by the
        // app's own code too: the window shows the app's page throughout, and no page starts after the two to tidy what
        // they leave, which is the order their platform's calls ran in. A second served has its indicator up, and on
        // macOS and Linux its web view takes no full screen. Each open is read once it ended.
        const markedOpened = opened(marked.session, "the session the app's own code opened");
        await step('app', { do: 'openPreview', session: marked.session.id });
        out.opens.marked = await markedOpened;
        const isMarked = await served(marked.origin);
        expect(isMarked === true, `the session the app's own code opened: ${JSON.stringify({ ...out.opens.marked, isMarked })}`);
        const lastOpened = opened(second.session, "the second session's open as Close preview came");
        await step('app', { do: 'openPreview', session: second.session.id, ms: PRESS_MS });
        await indicators.press('app', 'Close preview', PRESS_MS, true);
        out.opens.closeAsAppOpens = await lastOpened;
        await sleep(SETTLED_MS);
        const isSecond = await served(second.origin);
        const after = await indicators.read('app');
        expect(isSecond === after.up && (!isSecond || !GIVES_FULL_SCREEN_BACK.includes(platform) || after.webTakesFullScreen === false),
            `Close preview as the app's own code opened a second session left ${JSON.stringify({ isSecond, after })}`);
        out.closeAsAppOpens = isSecond ? 'the second open, its indicator up' : 'none, its indicator down';
        if (isSecond) await step('app', { do: 'close' });
        await down('the indicator after Close preview as the app opened a second');
        out.twoOpens = await twoOpens();
        // The armed presses a hook refused, in its words.
        out.refusedPresses = endpoint.notes.filter((note) => note.event === 'press').map(({ item, failure }) => ({ item, failure }));
        return out;
    }

    // Android: the WebView's renderer ended with a project's page showing, the preview's menu up and the consent's
    // question over it, as the system ends one to reclaim its memory, by the fixture's hook. The activity made anew shows
    // the app's first page, whose start ends the preview: preview.ended held once with no words, the indicator down, the
    // origin refusing a request, the input focus on the activity, which Android 12 left on a dialog gone with the one
    // before, and no dialog up, with no window of the activity before left behind: the device's log since says so, or the
    // stage ends with why it could not be read.
    async function checkRendererEnd() {
        // The window Android gives the keys to, by its name, or null where none has them.
        const inputFocus = () => /FocusedWindows:\s+displayId=0, name='([^']*)'/
            .exec(spawnSync(run.adb(), ['shell', 'dumpsys', 'input'], { encoding: 'utf8', timeout: TOOL_MS }).stdout ?? '')?.[1] ?? null;
        await openSession(marked.session, marked.origin);
        const since = deviceNow({ platform, adb: run.adb() });
        expect(Number.isFinite(since), `the device's time, from which its log is read, could not be read: ${since}`);
        await indicators.openMenu();
        await step('project', { do: 'request', requests: [{ tag: 9101, kinds: ['microphone'], via: 'page' }] });
        const asked = await until(() => questions.read('project'), (up) => up?.texts?.some((text) => text.includes('to use the microphone')),
            'no question came over the menu before the renderer ended');
        const back = appLoaded("the app's page after the renderer ended");
        endpoint.step('project', { do: 'endRenderer' }).catch(() => {});
        const home = await back;
        const own = await step('app', { do: 'history' });
        expect(own.length === 1, `the app's page after the renderer ended had ${own.length} entries of history, not the one of a WebView of its own`);
        expect(home.ended.length === 1 && Object.keys(home.ended[0]).length === 0,
            `after the renderer ended the app's page found preview.ended held as ${JSON.stringify(home.ended)}, not once with no words`);
        await until(inputFocus, (focused) => focused?.includes('/dev.crossbind.app.CrossbindActivity'),
            'the input focus, without which no key reaches the app, after the renderer ended');
        await down('the indicator after the renderer ended');
        const refused = await step('app', { do: 'fetched', url: marked.url });
        expect(refused !== '200', `a request of the origin after the renderer ended answered ${refused}`);
        const left = await questions.read('app');
        expect(left === null, `the question ${JSON.stringify(asked.texts)} was up after the renderer ended: ${JSON.stringify(left)}`);
        const logged = spawnSync(run.adb(), ['logcat', '-d', '-b', 'all', '-T', `${since}.000`, '-s', 'WindowManager:E'], { encoding: 'utf8', timeout: TOOL_MS });
        expect(logged.status === 0, `the device's log since the renderer's end could not be read: ${logged.error?.message ?? logged.stderr?.trim()}`);
        const leaked = logged.stdout.split('\n').find((line) => line.includes('has leaked window'));
        expect(!leaked, `the activity before the renderer's end left a window behind: ${leaked}`);
        return { page: 'the first, of a WebView of its own', ended: 'once, no words', indicator: 'down', origin: refused, question: 'gone' };
    }

    // Rule 1 with two sessions the app's own code opens, the second's open on its way while the first one's indicator
    // waits for the main thread, which the hook holds where the second's check needs none of it: the second served, its
    // indicator up with its name as its first page starts and after a Reload, down after Close preview, the first one's
    // open refused.
    async function twoOpens() {
        from = endpoint.notes.length;
        const shownAt = projectLoaded('the second of two sessions opened at once');
        const two = await step('app', { do: 'openTwo', first: marked.session.id, second: second.session.id });
        const firstPage = await shownAt;
        const started = await startedSince(from, 'project', 'the start of the second of two sessions opened at once');
        expect(two.url && firstPage.loaded === two.url.replace(/\/$/, '') && isUp(started?.indicator ?? {}, SECOND_NAME),
            `the second of two opened at once showed ${firstPage.loaded} with ${JSON.stringify({ two, indicator: started?.indicator })}`);
        if (two.held) expect(two.first.error === ENDED_AS_OPENED, `the first of two opened at once answered ${JSON.stringify(two.first)}, the second's open past it`);
        from = endpoint.notes.length;
        const reloaded = projectLoaded('the second of two after Reload');
        await indicators.press('project', 'Reload');
        await reloaded;
        const again = await startedSince(from, 'project', 'the start of the second of two after Reload');
        expect(isUp(again?.indicator ?? {}, SECOND_NAME) && isUp(await indicators.read('project'), SECOND_NAME),
            `the second of two after Reload: ${JSON.stringify(again?.indicator)}`);
        await ended('Close preview of the second of two', () => indicators.press('project', 'Close preview'));
        return two.held ? 'the second served, the first refused' : `one after the other here: the first ${two.first.error ? 'refused' : 'served, then ended'}`;
    }
}
