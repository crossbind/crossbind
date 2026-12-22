import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { screenStack } from '../page.js';

const KEYS = ['__crossbind_page_api', '__crossbind_device', 'document', 'matchMedia', 'requestAnimationFrame'];
afterEach(() => { for (const key of KEYS) delete globalThis[key]; });

// A page on `platform` whose host answers as `answer(name, options, transport)`, or leaves a call open. `log` holds the
// calls, the motions and what the screens did, in order.
function page(platform, answer = () => undefined, { isReduced = false } = {}) {
    const log = [];
    const calls = [];
    globalThis.__crossbind_device = { platform };
    globalThis.matchMedia = () => ({ matches: isReduced });
    globalThis.requestAnimationFrame = (frame) => setTimeout(frame, 0);
    const root = { dataset: {} };
    globalThis.document = {
        documentElement: root,
        startViewTransition(update) {
            log.push(root.dataset.cbMotion);
            return { finished: Promise.resolve(update()), skipTransition() {} };
        },
    };
    globalThis.__crossbind_page_api = {
        takesMessages: true,
        app(name, options, transport = {}) {
            const { resting } = options;
            log.push(resting === undefined ? name : `${name} ${resting ? 'rests' : 'wakes'}`);
            const call = { name, options, ...transport };
            calls.push(call);
            const answered = answer(name, options, transport);
            if (answered !== undefined) return answered;
            return new Promise((resolve, reject) => { transport.signal?.addEventListener('abort', () => reject(transport.signal.reason)); });
        },
    };
    const screen = (name) => [() => log.push(`show ${name}`), () => log.push(`undo ${name}`)];
    return { log, calls, screen };
}
// A host that has the picture of the page at once, and rests or wakes a gesture.
const ready = (name, { resting }, { onMessage }) => {
    if (resting !== undefined) return null;
    onMessage('ready');
    return undefined;
};
const later = (ms = 20) => new Promise((done) => { setTimeout(done, ms); });

test('a screen opens in the forward motion once the page under it is pictured, with nothing of the page history', async () => {
    const { log, calls, screen } = page('ios', ready);
    assert.equal(globalThis.history, undefined);
    const stack = screenStack();
    await stack.push(...screen('step'));
    assert.deepEqual(log, ['native-ui.predictive', 'ios-forward', 'show step']);
    assert.equal(calls[0].options.own, true);
    assert.equal(stack.depth, 1);
});

test('a swipe that brought the screen under back runs its undo once, with no motion, and lets go once the page painted', async () => {
    const { log, calls, screen } = page('ios', ready);
    const stack = screenStack();
    await stack.push(...screen('step'));
    log.length = 0;
    calls[0].onMessage('commit');
    assert.deepEqual(log, ['undo step']);
    assert.equal(calls[0].signal.aborted, false, 'the picture went before the page showed what is under it');
    await later();
    assert.equal(calls[0].signal.aborted, true);
    calls[0].onMessage('commit');
    assert.deepEqual(log, ['undo step']);
    assert.equal(stack.depth, 0);
});

test('a Back with no gesture and the page itself go back in the motion of the platform', async () => {
    const { log, calls, screen } = page('android', ready);
    const stack = screenStack();
    await stack.push(...screen('step'));
    log.length = 0;
    calls[0].onMessage('back');
    await later();
    await stack.push(...screen('licenses'));
    await stack.back();
    assert.deepEqual(log, ['android-back', 'undo step', 'native-ui.predictive', 'android-forward', 'show licenses', 'android-back', 'undo licenses']);
    assert.ok(calls.every(({ signal }) => signal.aborted));
    await stack.back();
    assert.equal(stack.depth, 0);
});

test('of two screens the newest alone goes back', async () => {
    const { log, calls, screen } = page('ios', ready);
    const stack = screenStack();
    await stack.push(...screen('list'));
    await stack.push(...screen('step'));
    log.length = 0;
    calls[0].onMessage('commit');
    await later();
    assert.deepEqual(log, []);
    calls[1].onMessage('commit');
    await later();
    assert.deepEqual(log, ['undo step']);
    assert.equal(stack.depth, 1);
});

test('a stack that rests keeps its screens and their pictures, and hears the system again once it wakes', async () => {
    const { log, calls, screen } = page('ios', ready);
    const stack = screenStack();
    await stack.push(...screen('step'));
    log.length = 0;
    stack.rest(true);
    stack.rest(true);
    stack.rest(false);
    assert.deepEqual(log, ['native-ui.predictive rests', 'native-ui.predictive wakes']);
    assert.equal(calls[1].options.id, calls[0].options.id);
    assert.equal(calls[0].signal.aborted, false);
    assert.equal(stack.depth, 1);
});

test('where Android gives no picture of the page its Back is taken alone, let go of at rest and taken again', async () => {
    const { log, calls, screen } = page('android', (name, options, { onMessage }) => {
        if (name === 'native-ui.predictive') return null;
        onMessage('taken');
        return undefined;
    });
    const stack = screenStack();
    await stack.push(...screen('step'));
    assert.deepEqual(log, ['native-ui.predictive', 'back.take', 'android-forward', 'show step']);
    stack.rest(true);
    assert.equal(calls[1].signal.aborted, true);
    stack.rest(false);
    calls[2].onMessage('back');
    await later();
    assert.deepEqual(log.slice(4), ['back.take', 'android-back', 'undo step']);
    assert.equal(calls[2].signal.aborted, true);
});

test('a picture that does not come holds no screen back, and comes too late to be used', async () => {
    const { log, calls, screen } = page('ios');
    const stack = screenStack();
    const started = performance.now();
    await stack.push(...screen('step'));
    assert.ok(performance.now() - started < 1000);
    assert.equal(calls[0].signal.aborted, true);
    calls[0].onMessage('ready');
    calls[0].onMessage('commit');
    await later();
    assert.deepEqual(log, ['native-ui.predictive', 'ios-forward', 'show step']);
    assert.equal(stack.depth, 1);
});

test('a second press while a screen is on its way opens nothing', async () => {
    const { log, screen } = page('ios', ready);
    const stack = screenStack();
    await Promise.all([stack.push(...screen('one')), stack.push(...screen('two'))]);
    assert.deepEqual(log.filter((each) => each.startsWith('show')), ['show one']);
    assert.equal(stack.depth, 1);
});

test('a desktop asks its host nothing, and reduced motion none of the page', async () => {
    const desktop = page('macos');
    const stack = screenStack();
    await stack.push(...desktop.screen('step'));
    stack.rest(true);
    stack.rest(false);
    await stack.back();
    assert.deepEqual(desktop.log, ['show step', 'undo step']);
    const phone = page('ios', ready, { isReduced: true });
    const still = screenStack();
    await still.push(...phone.screen('step'));
    await still.back();
    assert.deepEqual(phone.log, ['native-ui.predictive', 'show step', 'undo step']);
});

test('a stack disposed of lets go of every gesture and opens nothing more', async () => {
    const { log, calls, screen } = page('ios', ready);
    const stack = screenStack();
    await stack.push(...screen('step'));
    log.length = 0;
    stack.dispose();
    assert.equal(calls[0].signal.aborted, true);
    calls[0].onMessage('commit');
    await stack.push(...screen('late'));
    await stack.back();
    await later();
    assert.deepEqual(log, []);
});

test('a screen closed while it still moves in ends that motion, and its skip is no error', async () => {
    const { log, screen } = page('ios', ready);
    // As a browser's: skipped, a transition was never ready, a rejection the test fails on if none hears it.
    globalThis.document.startViewTransition = (update) => {
        update();
        const pictures = Promise.withResolvers();
        const end = Promise.withResolvers();
        const skipTransition = () => { pictures.reject(new Error('Transition was skipped')); end.resolve(); };
        if (log.at(-1).startsWith('undo')) end.resolve();
        return { ready: pictures.promise, finished: end.promise, skipTransition };
    };
    const stack = screenStack();
    const moving = stack.push(...screen('step'));
    await later();
    await stack.back();
    await moving;
    await later();
    assert.deepEqual(log, ['native-ui.predictive', 'show step', 'undo step']);
});
