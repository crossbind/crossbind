// The scripted flow's part of Learn's steps that use the device (e2e/flow.js runs it, in a test build alone): each step's
// question and its two answers, what the relay refuses in its own words and what it drops unanswered, the ends that take
// a question with them, and a question left up past the run's 20 s. What only the run reads or presses past the page,
// the system's clipboard and its dialog, the flow asks of the run.
import {
    RUN_MS, STATUS_BAR, area, control, discardEdits, find, frames, go, learnList, nameOf, openStep, outputOf, press, say, sleep, toRun, type, waitFor,
} from './page.js';

const DIALOG = '6.1 A dialog';
const CLIPBOARD = '6.2 The clipboard';
const DENY = 'Don’t Allow';
// A question left up past the run's own 20 s, and a moment in which a question that should not come would.
const PAST_CLOCK_MS = 21000;
const QUIET_MS = 1500;
const FROM_PAGE = 'crossbind e2e: from the page';
const FROM_FRAME = 'crossbind e2e: from another frame';

const bench = () => area().querySelector('.bench');
const asked = () => bench()?.querySelector('.tools .ask')?.textContent ?? null;
const toolsShown = () => [...bench().querySelectorAll('.tools button')].map(nameOf);
const lines = () => outputOf(bench()).lines.map((line) => line.text);
// The run's own frame, which sandbox.js titles; not another a step makes.
const isRunning = () => Boolean(document.querySelector('iframe[title="Playground sandbox"]'));
const ended = () => waitFor(() => !isRunning() && find('button', 'Run', bench())?.disabled === false, RUN_MS, "the run's end");
// Each step begins with the app's window in front: a page that does not show ends a device step's run, as a phone's
// app sent to the background does.
const inFront = () => toRun('front');
// Run pressed, and its frame once it came, which a short run takes away before a poll would see it.
async function runPressed() {
    const before = frames.length;
    (await control('button', 'Run', bench())).click();
    await waitFor(() => frames.length > before, RUN_MS, 'the run');
}
// The system's clipboard as the run tells of it: which of its own texts it holds, else a digest (e2e/clipboard.mjs).
const clipboard = () => toRun('clipboard');

// The step's main.js, its imports kept so that its prebuilt module serves it, with `code` after them.
async function typed(code) {
    await press('tab', 'main.js');
    const main = (await control('textbox', 'main.js')).value;
    const imports = main.split('\n').filter((line) => line.startsWith('import ')).join('\n');
    await type('main.js', `${imports}\nawait initNative();\n${code}`);
}
// Each question as it comes up, answered at `button` once: the count of the questions that came.
function answering(button) {
    const seen = { questions: 0 };
    let isAnswered = false;
    seen.timer = setInterval(() => {
        if (!asked()) {
            isAnswered = false;
            return;
        }
        if (isAnswered) return;
        isAnswered = true;
        seen.questions += 1;
        find('button', button, bench())?.click();
    }, 20);
    return seen;
}
const CALLS = 'const call = async (name, options) => { try { await learn.call(name, options); console.log(\'called\', name); } catch (error) { console.log(\'refused:\', error.message); } };';

// Run pressed, and the question once it is up, with the tools beside it.
async function runAsked() {
    (await control('button', 'Run', bench())).click();
    const words = await waitFor(asked, RUN_MS, "the step's question");
    return { words, tools: toolsShown() };
}
// A run that comes to its end with no question at any moment of it.
async function runUnasked() {
    let wasAsked = false;
    const watch = setInterval(() => { wasAsked ||= Boolean(asked()); }, 50);
    await runPressed();
    await ended();
    clearInterval(watch);
    return { wasAsked, lines: lines() };
}

// Don't Allow: the question's words with its two answers alone in the tools' row; the refusal in the output and nothing
// called; and a second call of the run refused with no question again.
async function denied() {
    await inFront();
    const report = {};
    for (const [row, name] of [[DIALOG, 'dialog'], [CLIPBOARD, 'clipboard']]) {
        await openStep(row);
        await discardEdits();
        const before = await clipboard();
        const question = await runAsked();
        await press('button', DENY, bench());
        await ended();
        const once = { ...question, lines: lines(), dialog: (await toRun('dialog', { read: true })).dialog ?? null, clipboard: { before, after: await clipboard() } };
        await typed(`${CALLS}\nawait call(${name === 'dialog' ? "'dialog.message', { message: 'one' }" : "'clipboard.writeText', { text: 'one' }"});\nawait call(${name === 'dialog' ? "'dialog.message', { message: 'two' }" : "'clipboard.writeText', { text: 'two' }"});`);
        const denying = answering(DENY);
        await runPressed();
        await ended();
        clearInterval(denying.timer);
        report[name] = { once, twice: { questions: denying.questions, lines: lines() } };
        await discardEdits();
    }
    say('DENIED', report);
}

// Allow: the clipboard written with the text the step made, read by the run past the page; the dialog shown with the
// step's message, where the run can press it, and its call answered once it closed.
async function allowed() {
    await inFront();
    await openStep(CLIPBOARD);
    await discardEdits();
    const question = await runAsked();
    await press('button', 'Allow', bench());
    await ended();
    const written = { ...question, lines: lines(), clipboard: await clipboard() };
    await openStep(DIALOG);
    await discardEdits();
    const { canPress } = await toRun('dialog', {});
    let shown = { canPress };
    if (canPress) {
        await runAsked();
        await press('button', 'Allow', bench());
        let dialog = null;
        for (const until = performance.now() + RUN_MS; !dialog && performance.now() < until; await sleep(500)) dialog = (await toRun('dialog', { read: true })).dialog;
        if (dialog) await toRun('dialog', { press: 'OK' });
        await ended();
        shown = { canPress, dialog, lines: lines() };
    }
    say('ALLOWED', { written, shown });
}

// What the relay refuses in its own words, neither asking nor calling: a name off the step's list, a field off the
// name's, a text too long; and a fourth call of a name in a run, after three its user allowed once.
async function refusals() {
    await inFront();
    await openStep(CLIPBOARD);
    await discardEdits();
    await typed(`${CALLS}\nawait call('clipboard.readText', {});\nawait call('dialog.message', { message: 'x' });\nawait call('clipboard.writeText', { text: 'x', type: 'text/html' });\nawait call('clipboard.writeText', { text: 'x'.repeat(10001) });`);
    const words = await runUnasked();
    await typed(`${CALLS}\nfor (const text of ['one', 'two', 'three', 'four']) await call('clipboard.writeText', { text });`);
    const allowing = answering('Allow');
    await runPressed();
    await ended();
    clearInterval(allowing.timer);
    const fourth = { questions: allowing.questions, lines: lines(), clipboard: await clipboard() };
    await discardEdits();
    say('RELAYREFUSED', { words, fourth });
}

// What the relay drops unanswered: messages of the run's frame in another shape, the page's own message, and another
// frame's; none asks, none writes.
async function dropped() {
    await inFront();
    await openStep(CLIPBOARD);
    await discardEdits();
    const before = await clipboard();
    await typed([
        "parent.postMessage({ channel: 'crossbind-learn', id: 'one', name: 'clipboard.writeText', options: { text: 'an id that is no number' } }, '*');",
        "parent.postMessage({ channel: 'crossbind-learn', id: 2, name: 'clipboard.writeText', options: ['options that are a list'] }, '*');",
        "parent.postMessage({ channel: 'crossbind-learn', id: 3, name: 'clipboard.writeText', options: 'options that are text' }, '*');",
        'await new Promise((done) => setTimeout(done, 3000));',
        "console.log('waited');",
    ].join('\n'));
    let wasAsked = false;
    const watch = setInterval(() => { wasAsked ||= Boolean(asked()); }, 50);
    await runPressed();
    postMessage({ channel: 'crossbind-learn', id: 4, name: 'clipboard.writeText', options: { text: FROM_PAGE } }, '*');
    const other = document.createElement('iframe');
    other.hidden = true;
    other.srcdoc = `<script>parent.postMessage({ channel: 'crossbind-learn', id: 5, name: 'clipboard.writeText', options: { text: ${JSON.stringify(FROM_FRAME)} } }, '*'); window.posted = true;</script>`;
    document.body.append(other);
    const otherPosted = Boolean(await waitFor(() => other.contentWindow?.posted, RUN_MS, "another frame's message"));
    await ended();
    await sleep(QUIET_MS);
    clearInterval(watch);
    other.remove();
    say('DROPPED', {
        wasAsked, otherPosted, lines: lines(), clipboard: { before, after: await clipboard() },
    });
    await discardEdits();
}

// A run that ends with its question up takes the question with it, and nothing is called after: as its step is left, as
// Learn hides, and on a phone as the app goes to the background; Stop and Reset are not offered while it is up.
async function ends() {
    await inFront();
    const { isPhone } = await toRun('sessions');
    const report = {};
    const ways = {
        left: async () => {
            await press('button', '‹ Learn');
            await press('button', CLIPBOARD);
        },
        hidden: async () => {
            await go('Playground');
            await go('Learn');
        },
        ...(isPhone ? { away: () => toRun('awayAndBack') } : {}),
    };
    await openStep(CLIPBOARD);
    await discardEdits();
    for (const [way, end] of Object.entries(ways)) {
        const before = await clipboard();
        const question = await runAsked();
        await end();
        await sleep(QUIET_MS);
        report[way] = {
            tools: question.tools, asked: asked(), running: isRunning(), run: Boolean(find('button', 'Run', bench())), clipboard: { before, after: await clipboard() },
        };
    }
    say('RUNENDS', report);
}

// A question left up past the run's 20 s, then Allow: the run goes on, as its clock stopped while the question was up.
async function clock() {
    await inFront();
    await openStep(CLIPBOARD);
    await discardEdits();
    let hidden = false;
    const away = () => { hidden ||= document.hidden; };
    document.addEventListener('visibilitychange', away);
    await runAsked();
    await sleep(PAST_CLOCK_MS);
    document.removeEventListener('visibilitychange', away);
    const stillAsked = asked();
    if (stillAsked) await press('button', 'Allow', bench());
    await ended();
    say('CLOCK', { stillAsked, hidden, lines: lines() });
}

// A tutorial step's run and the Playground's have no learn.
async function noLearn() {
    await inFront();
    const typeOf = "console.log('learn is', typeof learn);";
    await openStep('1.1 A function');
    await discardEdits();
    await typed(typeOf);
    const step = await runUnasked();
    await discardEdits();
    await go('Playground');
    const pick = await control('combobox', 'Sample');
    pick.value = 'function';
    pick.dispatchEvent(new Event('change', { bubbles: true }));
    await discardEdits();
    await typed(typeOf);
    const playground = await runUnasked();
    await discardEdits();
    await learnList();
    say('NOLEARN', { step: step.lines, playground: playground.lines });
}

// The part's screens the report shows beside the drawing, each held for the run's screenshot by `shot`.
// The list scrolls itself to its top once it opens (Learn.jsx), after its next frame, which a page behind other windows
// draws late: it is scrolled to its end until it stays there a quiet moment.
async function listEnd() {
    await control('button', CLIPBOARD);
    let since = null;
    await waitFor(() => {
        const view = area();
        if (view.scrollTop + view.clientHeight < view.scrollHeight - 1) {
            view.scrollTo(0, view.scrollHeight);
            since = null;
            return false;
        }
        since ??= performance.now();
        return performance.now() - since >= QUIET_MS;
    }, RUN_MS, "the list's end, held");
}

export async function deviceShots(shot, isPhone) {
    const toBench = () => {
        if (isPhone) area().scrollTo(0, bench().offsetTop - STATUS_BAR);
    };
    await learnList();
    await listEnd();
    await shot('learn-device');
    await press('button', CLIPBOARD);
    await discardEdits();
    await shot('step-device');
    await runAsked();
    toBench();
    await shot('step-device-ask');
    await press('button', DENY, bench());
    await ended();
    toBench();
    await shot('step-device-denied');
    await runAsked();
    await press('button', 'Allow', bench());
    await ended();
    toBench();
    await shot('step-device-ran');
    await typed("await learn.call('clipboard.readText', {});");
    await runUnasked();
    toBench();
    await shot('step-offlist');
    await discardEdits();
    await learnList();
}

export const DEVICE_FLOW = Object.freeze([
    ['deviceDenied', denied],
    ['deviceAllowed', allowed],
    ['deviceRefusals', refusals],
    ['deviceDropped', dropped],
    ['deviceEnds', ends],
    ['deviceClock', clock],
    ['noLearn', noLearn],
]);
