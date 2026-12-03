// Android's Back while the keyboard shows in the app's window takes the keyboard down and does nothing else, no step in
// a history and no end of a preview, and the next Back is what it was. In a preview, by the key and, where the device
// navigates by gestures, by the gesture: with no entry of the project's behind its page and with one it pushed at a
// touch; over a page that brings its keyboard back with no touch of its user's, whose keyboard a Back takes down once
// and the page brings back, the next Back with no touch between being the preview's own, so that the page holds no Back
// by it, as it is after a touch the system cancelled, which the page heard; and once a touch ended on the page, Back
// takes the keyboard down again. On the app's own page with no taker, by the key, the keyboard up before its page's
// first entry came and after it. Where no page brings it back, the keyboard is read up before each such Back and down
// after it, so that none passes with no keyboard. Where the device has keys of its own and shows no keyboard beside
// them, a preview's first Back takes down the keyboard nobody sees, a known issue. A failure says the device's keys and
// whether it shows a keyboard beside them. Elsewhere there is no Back.
import { indicatorsOn } from './indicator.mjs';
import { touchesOn } from './touches.mjs';

// How long after a Back the run waits for a move that must not come, then for what came of it to settle.
const HEARD_MS = 10000;
const SETTLED_MS = 1500;
const LOAD_MS = 180000;
const POLL_MS = 300;
const SHOWN_MS = 15000;
const GESTURES = '2';
const NAVIGATION = { 0: 'threebutton', 1: 'twobutton', 2: 'gestural' };
// The ways a page brings its keyboard back with no touch, as the fixture's keepKeyboard step names them.
const AGAIN = ['refocus', 'virtualKeyboard'];
// The setting that shows the keyboard on the screen beside a hardware keyboard.
const WITH_HARD = 'show_ime_with_hard_keyboard';
const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });
const shown = (value) => JSON.stringify(value);

function expect(isHeld, problem) {
    if (!isHeld) throw new Error(problem);
}

export async function checkKeyboard(run) {
    const {
        platform, endpoint, openSession, stepsProject, relaunch, applicationId,
    } = run;
    if (platform !== 'android') return 'no Back';
    const touches = touchesOn(run);
    const indicators = indicatorsOn(run);
    const { step } = touches;
    const history = (role) => step(role, { do: 'history' });
    // One Back, and what came of it once it settled: each move of the history of the page of this role, and in a preview
    // its end, which brings the app's page; the keyboard; the app in front; and in a preview its pill.
    async function oneBack(role, how = 'key') {
        const from = endpoint.notes.length;
        const isMove = (note) => (note.role === role && note.event === 'popstate') || (role === 'project' && note.role === 'app' && note.loaded);
        const first = endpoint.waitForNote(isMove, HEARD_MS, 'a move at Back').catch(() => null);
        touches.back(how);
        await first;
        await sleep(SETTLED_MS);
        const heard = endpoint.notes.slice(from).filter(isMove).map((note) => (note.loaded ? 'ended' : 'popstate'));
        const inFront = touches.resumed() === applicationId();
        return {
            heard, keyboardUp: touches.isKeyboardUp(), inFront, ...(role === 'project' ? { pill: inFront && (await indicators.read(role)).up } : {}),
        };
    }
    // The page of this role sees the keyboard up, its viewport below its height with none, as it notes each change: the
    // app's window, whose Back reads the keyboard, hears it shown only then, and the system's input method says so up to
    // tens of ms before, when a Back is the preview's own.
    async function keyboardOnPage(role, what) {
        const latest = () => endpoint.notes.filter((note) => note.role === role && note.event === 'viewport').at(-1);
        for (const until = Date.now() + SHOWN_MS; !(latest()?.height < latest()?.tall);) {
            expect(Date.now() < until, `the ${role}'s page did not see the keyboard up before Back ${what}: ${shown(latest())}`);
            await sleep(POLL_MS);
        }
    }
    // A Back while the keyboard shows that does nothing else: the app in front, a preview's pill up and, where no page
    // brings it back, the keyboard down. Where the keyboard is off the screen, the page never sees it.
    async function keyboardBack(role, what, how = 'key', isComingBack = false, isOnScreen = true) {
        expect(touches.isKeyboardUp(), `the keyboard was not up before Back ${what}`);
        if (isOnScreen) await keyboardOnPage(role, what);
        const got = await oneBack(role, how);
        expect(shown(got.heard) === '[]' && (isComingBack || !got.keyboardUp) && got.inFront && got.pill !== false,
            `Back ${what} gave ${shown(got)}, not the keyboard down and nothing else`);
        return got;
    }
    // The preview's end a Back brings: the app's page, which found one end of no words held, and the pill gone.
    async function ends(what, how = 'key', isStopped = false) {
        const back = endpoint.waitForNote((note) => note.role === 'app' && note.loaded, LOAD_MS, `the app's page after ${what}`);
        if (!isStopped) await step('project', { do: 'stop' });
        touches.back(how);
        const { ended } = await back;
        expect(shown(ended) === '[{}]', `${what} ended the preview with ${shown(ended)}, not one end of no words`);
        for (const until = Date.now() + SHOWN_MS; (await indicators.read('app')).up;) {
            expect(Date.now() < until, `the preview's pill stayed up after ${what}`);
            await sleep(POLL_MS);
        }
        return ended;
    }
    const opened = async (name) => {
        const project = await stepsProject(name);
        await openSession(project.session, project.origin);
    };
    // A touch the system cancels is none: over a page that brings its keyboard back, Back takes the keyboard down and
    // the page brings it back; a touch begins on the page and is cancelled, which the page hears; the next Back is the
    // preview's own.
    async function afterCancelledTouch(how, by) {
        const [way] = AGAIN;
        await opened(`e2e keyboard after a cancelled touch ${by}`);
        await touches.typing('project');
        const kept = await step('project', { do: 'keepKeyboard', way });
        await step('project', { do: 'noteTouches' });
        await step('project', { do: 'stop' });
        const first = await keyboardBack('project', `over a page that brings its keyboard back by ${way} ${by}, before a cancelled touch`, how, true);
        expect(first.keyboardUp, `the page that brings its keyboard back by ${way} did not have it up again after the first Back ${by}, before a cancelled touch: ${shown(first)}`);
        const touched = await touches.cancelled('project');
        expect(shown(touched) === '["touchstart","touchcancel"]', `a touch begun and cancelled on the project's page ${by} reached it as ${shown(touched)}`);
        return {
            kept, first, touched, ended: await ends(`the Back after a cancelled touch ${by}, over a page that brings its keyboard back by ${way}`, how, true),
        };
    }

    async function inPreview(how) {
        const out = {};
        const by = `by the ${how}`;
        // The keyboard up over the project's field, no entry of its own behind the page: Back takes the keyboard down, the
        // preview and the project's history staying; the next ends the preview.
        await opened(`e2e keyboard over a project ${by}`);
        await touches.typing('project');
        const alone = await history('project');
        out.alone = await keyboardBack('project', `over a project's field ${by}`, how);
        const aloneAfter = await history('project');
        expect(shown(aloneAfter) === shown(alone), `Back ${by} with the keyboard up moved the project's history from ${shown(alone)} to ${shown(aloneAfter)}`);
        out.aloneEnded = await ends(`the next Back over the project ${by}`, how);

        // The same over an entry the project pushed at a touch: Back takes the keyboard down, the entry staying; the next
        // goes back in the entry, the next ends the preview.
        await opened(`e2e keyboard over an entry ${by}`);
        const length = await touches.pushed('project');
        await touches.typing('project');
        const pushed = await history('project');
        expect(pushed.length === length && pushed.hash === '#pushed', `the project's page pushed no entry: ${shown(pushed)}`);
        out.overEntry = await keyboardBack('project', `over a project's entry ${by}`, how);
        const kept = await history('project');
        expect(shown(kept) === shown(pushed), `Back ${by} with the keyboard up moved the project's history from ${shown(pushed)} to ${shown(kept)}`);
        out.backInEntry = await oneBack('project', how);
        expect(shown(out.backInEntry.heard) === '["popstate"]' && out.backInEntry.pill, `the next Back over the project's entry ${by} gave ${shown(out.backInEntry)}, not a step back in it`);
        out.entryEnded = await ends(`the Back after the project's entry ${by}`, how);

        // A page that brings its keyboard back with no touch of its user's, once its own viewport shows it up: the first
        // Back takes it down and the page brings it back; the next, with no touch between, is the preview's own, which
        // ends it.
        for (const way of AGAIN) {
            await opened(`e2e keyboard brought back by ${way} ${by}`);
            await touches.typing('project');
            const kept = await step('project', { do: 'keepKeyboard', way });
            await step('project', { do: 'stop' });
            const first = await keyboardBack('project', `over a page that brings its keyboard back by ${way} ${by}`, how, true);
            expect(first.keyboardUp, `the page that brings its keyboard back by ${way} did not have it up again after the first Back ${by}: ${shown(first)}`);
            out[way] = { kept, first, ended: await ends(`the second of two Backs ${by} with no touch between, over a page that brings its keyboard back by ${way}`, how, true) };
        }
        out.cancelledTouch = await afterCancelledTouch(how, by);

        // Once a touch ended on the page, Back takes the keyboard down again: Back, a tap on the project's field, which
        // brings the keyboard up, Back, and the next ends the preview.
        await opened(`e2e keyboard after a touch ${by}`);
        await touches.typing('project');
        await step('project', { do: 'stop' });
        out.beforeTouch = await keyboardBack('project', `over a project's field ${by}, before a touch`, how);
        touches.tap();
        await touches.keyboardShown('at a tap on the project\'s field');
        out.afterTouch = await keyboardBack('project', `over a project's field ${by}, once a touch ended on the page`, how);
        out.touchEnded = await ends(`the Back after the touch's ${by}`, how, true);
        return out;
    }

    // The gesture is a swipe in from the screen's edge, which navigation by gestures alone takes as Back. A device that
    // navigates by buttons is not set to gestures: CI's image, so set, takes no Back gesture, as its system's handler of
    // the gesture never attaches. There the gesture's checks do not run, and the report says so.
    function byGestures(work) {
        const mode = touches.shell('settings', 'get', 'secure', 'navigation_mode').stdout?.trim();
        if (mode === GESTURES) return work();
        return `not run: the device navigates by ${NAVIGATION[mode] ?? `a mode of number ${mode}`}, where no gesture is Back`;
    }

    // Where the device has keys of its own and the setting is off, as found on CI's emulator, the system says the
    // keyboard is up over a field a tap focused while none is on the screen, the page's viewport as tall as with none:
    // a preview's first Back takes down the keyboard nobody sees, which changes nothing on the screen, and the next is
    // the preview's own. A known issue (docs/known-issues.md), whose check reads the line this prints.
    async function keyboardOffScreen(keys, withHard) {
        if (keys !== 'qwerty') return `not run: the device has no keys of its own (${keys})`;
        if (withHard === '1') return `not run: ${WITH_HARD} is on`;
        await opened('e2e keyboard off the screen');
        await touches.typing('project');
        await sleep(SETTLED_MS);
        const viewport = await step('project', { do: 'viewport' });
        expect(viewport.height >= viewport.tall, `the keyboard showed on the screen beside the device's keys with ${WITH_HARD} off: the page's viewport ${shown(viewport)}`);
        const first = await keyboardBack('project', 'over a project\'s field, the keyboard off the screen', 'key', false, false);
        const ended = await ends('the next Back over a project\'s field, the keyboard off the screen');
        console.log(`PREVIEW KNOWN keyboard-off-screen ${shown(first)}`);
        return { viewport, first, ended };
    }

    // A device with keys of its own, as CI's emulator, shows no keyboard on its screen beside them unless the setting
    // is on: its input method says it shows while the page's viewport never changes. Where it is off, the keyboard
    // nobody sees comes first; then the check turns the setting on for its own time, puts it back after, and reports
    // the device's keys and the setting as it found them, which a failure says too.
    const keys = /-(nokeys|qwerty|12key)-/.exec(touches.shell('cmd', 'activity', 'get-config').stdout ?? '')?.[1] ?? 'unread';
    const withHard = touches.shell('settings', 'get', 'secure', WITH_HARD).stdout?.trim();
    const device = { keys, [WITH_HARD]: withHard };
    try {
        const offScreen = await keyboardOffScreen(keys, withHard);
        touches.shell('settings', 'put', 'secure', WITH_HARD, '1');
        const report = {
            device, offScreen, key: await inPreview('key'), gesture: await byGestures(() => inPreview('gesture')),
        };

        // The app's own page with no taker, the keyboard up and then its first entry pushed at a touch above the
        // keyboard: Back takes the keyboard down, the entry staying; the next goes back in the entry; the next leaves the
        // app. And the other order, the entry first, the same.
        for (const order of ['the keyboard first', 'the entry first']) {
            await relaunch();
            let entries;
            if (order === 'the keyboard first') {
                await touches.typing('app');
                entries = await touches.pushed('app', 1 / 4);
            } else {
                entries = await touches.pushed('app');
                await touches.typing('app');
            }
            const typed = await history('app');
            expect(typed.length === entries && typed.hash === '#pushed', `the app's page pushed no entry, ${order}: ${shown(typed)}`);
            const keyboard = await keyboardBack('app', `over the app's own page, ${order}`);
            const after = await history('app');
            expect(shown(after) === shown(typed), `Back with the keyboard up, ${order}, moved the app's history from ${shown(typed)} to ${shown(after)}`);
            const backInEntry = await oneBack('app');
            expect(shown(backInEntry.heard) === '["popstate"]' && backInEntry.inFront, `the next Back, ${order}, gave ${shown(backInEntry)}, not a step back in the entry`);
            report[order] = { keyboard, backInEntry, left: await touches.leaves(`once the entry was gone back over, ${order}`) };
        }
        return report;
    } catch (error) {
        throw new Error(`${error.message}, on a device ${shown(device)}`, { cause: error });
    } finally {
        if (withHard === 'null') touches.shell('settings', 'delete', 'secure', WITH_HARD);
        else touches.shell('settings', 'put', 'secure', WITH_HARD, withHard);
    }
}
