// What the checks of Android's Back do as its user would, on the device adb reaches: the activity in front, a tap, one a
// page notes, a touch the system cancels, an entry a page pushes at a tap, a field a tap focuses with the keyboard up
// over it, the keyboard as the system tells it, Back by the key or by the gesture, and Back that leaves the app.
import { spawnSync } from 'node:child_process';

const TOOL_MS = 30000;
const LEFT_MS = 15000;
const POLL_MS = 300;
const TAP_MS = 3000;
const TAPS = 5;
const KEYBOARD_MS = 10000;
const TOUCH_MS = 10000;
const SWIPE_MS = 300;
const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });

function expect(isHeld, problem) {
    if (!isHeld) throw new Error(problem);
}

export function touchesOn({
    endpoint, adb, applicationId, relaunch,
}) {
    const shell = (...args) => spawnSync(adb(), ['shell', ...args], { encoding: 'utf8', timeout: TOOL_MS });
    const step = async (role, what) => {
        const answered = await endpoint.step(role, what);
        expect(answered.error === undefined, `the ${role}'s page's ${what.do}: ${answered.error}`);
        return answered.value;
    };
    const resumed = () => /topResumedActivity=\S+ \S+ (\S+)\//.exec(shell('dumpsys', 'activity', 'activities').stdout ?? '')?.[1] ?? null;
    const screen = () => /(\d+)x(\d+)/.exec(shell('wm', 'size').stdout).slice(1).map(Number);
    // A tap of its user's across the middle of the screen, at a height that is this share of it.
    const tap = (height = 1 / 2) => {
        const [width, tall] = screen();
        shell('input', 'tap', String(Math.round(width / 2)), String(Math.round(tall * height)));
    };
    // A tap and the note of what it did of the page of this role. A tap in the app's first moments after a start may
    // reach no page, as the WebView takes no input yet, so the tap comes again until the page noted it, which it does
    // at the first that reaches it alone.
    async function tapped(role, event, what, height = 1 / 2) {
        const from = endpoint.notes.length;
        const found = () => endpoint.notes.slice(from).find((note) => note.role === role && note.event === event);
        for (let taps = 0; !found(); taps += 1) {
            expect(taps < TAPS, `${TAPS} taps across the screen ${what}`);
            tap(height);
            for (const until = Date.now() + TAP_MS; !found() && Date.now() < until;) await sleep(POLL_MS);
        }
        return found();
    }
    // Until the system shows the keyboard.
    async function keyboardShown(what) {
        for (const until = Date.now() + KEYBOARD_MS; !isKeyboardUp();) {
            expect(Date.now() < until, `the keyboard did not come up ${what}: a device with a hardware keyboard shows it only with show_ime_with_hard_keyboard on`);
            await sleep(POLL_MS);
        }
    }
    // Until the page of this role that shows sees the keyboard up, its viewport below its height with none, as it notes
    // each change: the app's window, whose Back reads the keyboard, hears it shown only then, and the system's input
    // method says so up to tens of ms before. The notes since that page loaded alone count, as a page before may have
    // gone with its keyboard up. A keyboard beside the device's own keys, with the setting that shows it there off, is on
    // no screen, and no page sees it.
    async function keyboardOnPage(role, what) {
        const isOffScreen = /-qwerty-/.test(shell('cmd', 'activity', 'get-config').stdout ?? '')
            && shell('settings', 'get', 'secure', 'show_ime_with_hard_keyboard').stdout?.trim() !== '1';
        if (isOffScreen) return;
        const loaded = endpoint.notes.findLastIndex((note) => note.role === role && note.loaded);
        const latest = () => endpoint.notes.slice(loaded + 1).filter((note) => note.role === role && note.event === 'viewport').at(-1);
        for (const until = Date.now() + KEYBOARD_MS; !(latest()?.height < latest()?.tall);) {
            expect(Date.now() < until, `the ${role}'s page did not see the keyboard up ${what}: ${JSON.stringify(latest())}`);
            await sleep(POLL_MS);
        }
    }
    // Whether the system shows the keyboard, as its input method service tells, or the keyboard's own window.
    const isKeyboardUp = () => /\b(mInputShown|mWindowVisible)=true\b/.test(shell('dumpsys', 'input_method').stdout ?? '');
    return {
        shell,
        step,
        resumed,
        tap,
        tapped,
        isKeyboardUp,
        keyboardShown,
        keyboardOnPage,
        // The history's length once an entry the page pushes at a tap came, the tap at a height above the keyboard.
        async pushed(role, height) {
            await step(role, { do: 'armPush' });
            return (await tapped(role, 'pushed', `pushed no entry of the ${role}'s page`, height)).length;
        },
        // A touch of its user's that begins across the middle of the screen, a quarter of its height down, above the
        // keyboard, and that the system cancels, as it cancels one a Back gesture began on the page: what the page of
        // this role, noting its touches, heard of it.
        async cancelled(role) {
            const from = endpoint.notes.length;
            const isTouch = (note) => note.role === role && note.event === 'touch';
            const heard = endpoint.waitForNote((note) => isTouch(note) && note.type === 'touchcancel', TOUCH_MS, `a touch begun and cancelled on the ${role}'s page`);
            const [width, tall] = screen();
            const at = [String(Math.round(width / 2)), String(Math.round(tall / 4))];
            shell('input', 'motionevent', 'DOWN', ...at);
            shell('input', 'motionevent', 'CANCEL', ...at);
            await heard;
            return endpoint.notes.slice(from).filter(isTouch).map((note) => note.type);
        },
        // A field over the page, focused by a tap, and the keyboard up over it.
        async typing(role) {
            await step(role, { do: 'field' });
            await tapped(role, 'focused', `focused no field of the ${role}'s page`);
            await keyboardShown(`over the ${role}'s field a tap focused`);
        },
        // Back by the key, or by the gesture: a swipe in from the screen's left edge, as navigation by gestures takes it.
        back(how = 'key') {
            if (how === 'key') {
                shell('input', 'keyevent', 'KEYCODE_BACK');
                return;
            }
            const [width, tall] = screen();
            shell('input', 'swipe', '2', String(Math.round(tall / 2)), String(Math.round(width / 2)), String(Math.round(tall / 2)), String(SWIPE_MS));
        },
        // Back that leaves the app, another activity resumed; then the app started anew.
        async leaves(what) {
            shell('input', 'keyevent', 'KEYCODE_BACK');
            const deadline = Date.now() + LEFT_MS;
            let left = resumed();
            while (left === null || left === applicationId()) {
                expect(Date.now() < deadline, `Back ${what} did not leave the app: ${left ?? 'no activity'} is resumed`);
                await sleep(POLL_MS);
                left = resumed();
            }
            await relaunch();
            return left;
        },
    };
}
