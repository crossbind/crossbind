// Android's Back taken by the app's own page with back.take (@crossbind/extension-back), from a page started anew: each
// Back reaches the newest taker alone, the app staying in front and the page's history where it is; one let go hears no
// more, and with none Back is the host's own, back in the page's history and then out of the app. Over an entry the
// page pushed, which has the host register its own callback anew, the taker still hears Back. While the keyboard shows,
// Back is the keyboard's: it goes, and no taker hears it. A page that goes lets go of what it took, by a reload and as a
// preview opens, whose project's page is refused in the role's words. Elsewhere back.take resolves with a function that
// does nothing: the host, which has no back.take there, was asked nothing.
import { spawnSync } from 'node:child_process';

const TOOL_MS = 30000;
const HEARD_MS = 10000;
// How long after a Back the run waits for a call or a move that must not come.
const SETTLED_MS = 1500;
const LEFT_MS = 15000;
const LOAD_MS = 180000;
const POLL_MS = 300;
const TAP_MS = 3000;
const TAPS = 5;
const KEYBOARD_MS = 10000;
const TAKES = 20;
const ODD = 'crossbind: back.take takes a function to call at each Back.';
const REFUSED = 'Error: crossbind: a page of the role project does not reach back.take, which pages of the role app call';
const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });
const shown = (value) => JSON.stringify(value);

function expect(isHeld, problem) {
    if (!isHeld) throw new Error(problem);
}

export async function checkTaken(run) {
    const {
        platform, endpoint, openSession, stepsProject, closePreview, relaunch, adb, applicationId,
    } = run;
    const answer = (role, what) => endpoint.step(role, what);
    const step = async (role, what) => {
        const answered = await answer(role, what);
        expect(answered.error === undefined, `the ${role}'s page's ${what.do}: ${answered.error}`);
        return answered.value;
    };
    const odd = async () => {
        const refused = (await answer('app', { do: 'takeOdd' })).error;
        expect(refused === ODD, `back.take with a listener that is no function gave ${refused}`);
        return refused;
    };
    const report = { odd: await odd() };
    if (platform !== 'android') {
        const taken = await step('app', { do: 'take' });
        const letGo = await step('app', { do: 'letGo', id: taken.id });
        expect(taken.release === 'function' && shown(letGo) === '["undefined","undefined"]', `back.take with no Back to take gave ${shown({ taken, letGo })}`);
        return { ...report, taken, letGo };
    }

    const adbShell = (...args) => spawnSync(adb(), ['shell', ...args], { encoding: 'utf8', timeout: TOOL_MS });
    const resumed = () => /topResumedActivity=\S+ \S+ (\S+)\//.exec(adbShell('dumpsys', 'activity', 'activities').stdout ?? '')?.[1] ?? null;
    const history = () => step('app', { do: 'history' });
    const take = async () => (await step('app', { do: 'take' })).id;
    const letGo = (id) => step('app', { do: 'letGo', id });
    // One Back as its user presses it, and what the page heard of it once it settled: the takers that heard it, and a
    // move of its history; the app's activity resumed still or not.
    async function oneBack() {
        const from = endpoint.notes.length;
        const isHeard = (note) => note.role === 'app' && (note.event === 'back' || note.event === 'popstate');
        const first = endpoint.waitForNote(isHeard, HEARD_MS, 'a call of a listener or a move of the page at Back').catch(() => null);
        adbShell('input', 'keyevent', 'KEYCODE_BACK');
        await first;
        await sleep(SETTLED_MS);
        const heard = endpoint.notes.slice(from).filter(isHeard).map((note) => (note.event === 'back' ? note.taker : note.event));
        return { heard, inFront: resumed() === applicationId() };
    }
    const heardAlone = (got, heard, what) => expect(shown(got.heard) === shown(heard) && got.inFront, `${what}: Back reached ${shown(got)}, not ${shown(heard)} with the app in front`);
    // Back that leaves the app, another activity resumed, as back.mjs reads it; then the app started anew.
    async function leaves(what) {
        adbShell('input', 'keyevent', 'KEYCODE_BACK');
        const deadline = Date.now() + LEFT_MS;
        let left = resumed();
        while (left === null || left === applicationId()) {
            expect(Date.now() < deadline, `Back ${what} did not leave the app: ${left ?? 'no activity'} is resumed`);
            await sleep(POLL_MS);
            left = resumed();
        }
        await relaunch();
        return left;
    }
    // A tap of its user's in the middle of the screen, and the page's note of what it did. A tap in the app's first
    // moments after a start may reach no page, as the WebView takes no input yet, so the tap comes again until the page
    // noted it, which it does at the first that reaches it alone.
    async function tapped(event, what) {
        const from = endpoint.notes.length;
        const found = () => endpoint.notes.slice(from).find((note) => note.role === 'app' && note.event === event);
        const [width, height] = /(\d+)x(\d+)/.exec(adbShell('wm', 'size').stdout).slice(1).map(Number);
        for (let taps = 0; !found(); taps += 1) {
            expect(taps < TAPS, `${TAPS} taps in the middle of the screen ${what}`);
            adbShell('input', 'tap', String(Math.round(width / 2)), String(Math.round(height / 2)));
            for (const until = Date.now() + TAP_MS; !found() && Date.now() < until;) await sleep(POLL_MS);
        }
        return found();
    }
    // An entry the page pushes at a tap.
    async function pushed() {
        await step('app', { do: 'armPush' });
        return (await tapped('pushed', "pushed no entry of the page's")).length;
    }
    // Whether the system shows the keyboard, as its input method service tells, or the keyboard's own window.
    const isKeyboardUp = () => /\b(mInputShown|mWindowVisible)=true\b/.test(adbShell('dumpsys', 'input_method').stdout ?? '');
    // A field over the page, focused by a tap, and the keyboard up over it.
    async function typing() {
        await step('app', { do: 'field' });
        await tapped('focused', "focused no field of the page's");
        for (const until = Date.now() + KEYBOARD_MS; !isKeyboardUp();) {
            expect(Date.now() < until, "the keyboard did not come up over the page's field a tap focused: a device with a hardware keyboard shows it only with show_ime_with_hard_keyboard on");
            await sleep(POLL_MS);
        }
    }

    // One taker: one Back, one call, the app in front and the history as it was.
    const before = await history();
    const first = await take();
    report.taken = await oneBack();
    heardAlone(report.taken, [first], 'one taker');
    const after = await history();
    expect(shown(after) === shown(before), `Back while taken moved the page's history from ${shown(before)} to ${shown(after)}`);
    // Two: the newest hears; once it let go, the older; once both did, Back goes back in an entry the page pushed, then
    // leaves the app.
    const second = await take();
    report.newest = await oneBack();
    heardAlone(report.newest, [second], 'two takers');
    report.letGo = await letGo(second);
    expect(shown(report.letGo) === '["undefined","undefined"]', `letting go returned ${shown(report.letGo)}, not nothing twice`);
    report.older = await oneBack();
    heardAlone(report.older, [first], 'the older taker once the newest let go');
    await letGo(first);
    report.pushed = await pushed();
    report.untaken = await oneBack();
    heardAlone(report.untaken, ['popstate'], 'no taker, over an entry the page pushed');
    report.leftUntaken = await leaves('with no taker and no entry behind the page');

    // A reload while taken: the page that went let go, so Back is the host's own, and the page that came has no history.
    await take();
    const reloaded = endpoint.waitForNote((note) => note.role === 'app' && note.loaded, LOAD_MS, "the app's page reloaded");
    await step('app', { do: 'reload' });
    await reloaded;
    report.reloaded = await history();
    expect(report.reloaded.length === 1, `the page that came by the reload has the history ${shown(report.reloaded)}`);
    report.leftReloaded = await leaves('after a reload while taken');

    // Twenty takes, each let go at once, then one: one Back, one call of the last. Let go, and with a listener that is no
    // function refused, Back leaves the app: nothing of them holds it.
    await step('app', { do: 'takeMany', count: TAKES });
    const last = await take();
    report.afterTwenty = await oneBack();
    heardAlone(report.afterTwenty, [last], `one take after ${TAKES} let go`);
    await letGo(last);
    await odd();
    report.leftAfterTwenty = await leaves(`once the ${TAKES} and the last let go`);

    // Taken, then an entry the page pushes, which has the host register its callback anew: the taker still hears Back
    // and the history stays. Let go: Back goes back in the entry, then leaves the app.
    const holder = await take();
    const length = await pushed();
    report.overPushed = await oneBack();
    heardAlone(report.overPushed, [holder], 'a taker over an entry the page pushed');
    const stays = await history();
    expect(stays.length === length && stays.hash === '#pushed', `Back while taken over the page's entry moved its history to ${shown(stays)}`);
    await letGo(holder);
    report.backInEntry = await oneBack();
    heardAlone(report.backInEntry, ['popstate'], 'the taker let go, over the entry');
    report.leftPushed = await leaves('once the taker let go and the entry was gone back over');

    // Taken, the keyboard up over a field a tap focused: Back is the keyboard's, which goes, no listener hearing it, the
    // app in front and the history as it was; the next Back is the taker's alone.
    const typist = await take();
    await typing();
    const typed = await history();
    report.keyboard = { ...(await oneBack()), keyboardUp: isKeyboardUp() };
    expect(shown(report.keyboard.heard) === '[]' && report.keyboard.inFront && !report.keyboard.keyboardUp, `a taker with the keyboard up: Back gave ${shown(report.keyboard)}, not the keyboard down, no listener called and the app in front`);
    const kept = await history();
    expect(shown(kept) === shown(typed), `Back with the keyboard up moved the page's history from ${shown(typed)} to ${shown(kept)}`);
    report.afterKeyboard = await oneBack();
    heardAlone(report.afterKeyboard, [typist], 'the taker once the keyboard went');
    await letGo(typist);
    report.leftTyping = await leaves('once the taker the keyboard came over let go');

    // As a preview opens, the app's page goes and lets go of what it took; the project's page is refused; once the
    // preview ends, Back on the app's page leaves the app.
    await take();
    const project = await stepsProject('e2e back taken');
    await openSession(project.session, project.origin);
    report.project = (await answer('project', { do: 'takeBack' })).error;
    expect(report.project === REFUSED, `a project's page took Back: ${report.project}`);
    await closePreview();
    report.leftAfterPreview = await leaves('on the app\'s page after a preview opened over a taker');
    return report;
}
