import assert from 'node:assert/strict';
import { afterEach, test } from 'node:test';
import { actions, controls, haptics, keyboard, list, navigation, refresh, screens, sheet, transition } from '../page.js';

const one = { id: 'one', title: 'One' };
const choices = { title: 'Choose', items: [one] };

function host(app) {
    globalThis.__crossbind_page_api = { app, takesMessages: true };
}

afterEach(() => {
    for (const key of ['__crossbind_page_api', '__crossbind_device', 'document', 'matchMedia', 'history', 'location',
        'addEventListener', 'removeEventListener']) delete globalThis[key];
});

test('validation rejects invalid or ambiguous UI before the call', () => {
    assert.throws(() => controls.mount({ title: 'Tabs', tabs: [one, one] }, () => {}), /duplicate/);
    assert.throws(() => controls.mount({ title: 'Tabs', tabs: [one], selected: 'none' }), /unknown tab/);
    assert.throws(() => sheet.present({ ...choices, items: [] }), /empty/);
    assert.throws(() => actions.show({ ...choices, items: Array(11).fill(one) }), /10/);
    assert.throws(() => list.open({ ...choices, items: Array(20001) }), /20000/);
    assert.throws(() => haptics.impact('strong'), /impact/);
    assert.throws(() => screens.open('app.quit'), /screen/);
});

test('sheet validates ordered heights, forwards search once and preserves the original selection', async () => {
    const seen = [];
    const { signal } = new AbortController();
    host((name, options, transport) => {
        assert.equal(name, 'native-ui.sheet');
        assert.equal(transport.signal, signal);
        seen.push(options);
        return 'one';
    });
    for (const detents of [null, [], ['large', 'medium'], ['large', 'large'], ['tiny'], Array(1)]) {
        assert.throws(() => sheet.present({ ...choices, detents }), /detents/);
    }
    assert.throws(() => sheet.present({ ...choices, detents: ['medium'], initialDetent: 'large' }), /initialDetent/);
    assert.throws(() => sheet.present({ ...choices, searchPlaceholder: '  ' }), /searchPlaceholder/);
    assert.equal(await sheet.present({ ...choices, signal }), 'one');
    await sheet.present({ ...choices, signal, detents: ['large'] });
    await sheet.present({ ...choices, signal, initialDetent: 'large', searchPlaceholder: 'Filter' });
    assert.deepEqual(seen, [
        { ...choices, detents: ['medium', 'large'], initialDetent: 'medium' },
        { ...choices, detents: ['large'], initialDetent: 'large' },
        { ...choices, detents: ['medium', 'large'], initialDetent: 'large', searchPlaceholder: 'Filter' },
    ]);
});

test('a row of a sheet or a list takes a second line', async () => {
    const items = [{ ...one, subtitle: 'The first' }, { id: 'two', title: 'Two' }];
    const seen = [];
    host((name, options) => {
        seen.push([name, options.items]);
        return 'one';
    });
    await sheet.present({ title: 'Choose', items });
    await list.open({ title: 'Choose', items });
    assert.deepEqual(seen, [['native-ui.sheet', items], ['native-ui.list', items]]);
    for (const subtitle of ['  ', 3, null]) {
        assert.throws(() => sheet.present({ title: 'Choose', items: [{ ...one, subtitle }] }), /subtitle/);
    }
});

test('content sheets send plain native parts and return fields only on submission', async () => {
    const { signal } = new AbortController();
    const content = [
        { type: 'row', children: [{ type: 'text', text: 'Workspace' }, { type: 'badge', value: 3 }] },
        { type: 'text', text: 'Details', extra: () => {} },
        { type: 'input', id: 'name', label: 'Name', required: true },
        { type: 'toggle', id: 'pin', label: 'Pin' },
        { type: 'button', id: 'create', label: 'Create' },
    ];
    const result = { action: 'create', values: { name: 'Notes', pin: true } };
    let count = 0;
    host((name, options, transport) => {
        assert.equal(name, 'native-ui.sheet');
        assert.equal(transport.signal, signal);
        assert.equal(options.items, undefined);
        assert.equal(options.initialDetent, 'large');
        assert.deepEqual(options.content, [
            { type: 'row', id: '0', parts: [
                { type: 'column', lines: [{ text: 'Workspace', bold: false }] }, { type: 'badge', value: '3' },
            ] },
            { type: 'text', text: 'Details', bold: false },
            { ...content[2], value: '' }, { ...content[3], value: false }, content[4],
        ]);
        return count++ === 0 ? result : null;
    });
    const open = () => sheet.present({ title: 'New folder', content, initialDetent: 'large', signal });
    assert.deepEqual(await open(), result);
    assert.equal(await open(), null);
    assert.equal(count, 2);
});

test('content sheets reject mixed modes, unsafe parts and ambiguous fields before opening', () => {
    const submit = { type: 'button', id: 'save', label: 'Save' };
    const input = { type: 'input', id: 'name', label: 'Name' };
    const show = (content, other) => sheet.present({ title: 'Edit', content, ...other });
    for (const content of [null, [], Array(65).fill({ type: 'text', text: 'a' }), [input], [input, input, submit],
        [submit, { ...input, id: '__proto__' }], [submit, { ...input, required: 'yes' }],
        [submit, { ...input, value: 42 }], [submit, { ...input, type: 'toggle', value: 'false' }],
        [{ type: 'html' }], [{ type: 'row', children: [{ type: 'image', src: '../x.png' }] }]]) {
        assert.throws(() => show(content), TypeError);
    }
    assert.throws(() => show([submit], { items: [one] }), /mix/);
    assert.throws(() => show([submit], { searchPlaceholder: 'Find' }), /mix/);
});

function openReactive(callbacks) {
    const updates = [];
    let notify, finish, id;
    host((name, options, { onMessage, signal }) => {
        if (name === 'native-ui.update') {
            assert.equal(options.id, id);
            updates.push(options);
            return true;
        }
        assert.equal(name, 'native-ui.sheet');
        assert.equal(options.observe, !!callbacks.onChange);
        assert.equal(options.validate, !!callbacks.validate);
        assert.equal(options.onChange, undefined);
        id = options.id;
        notify = onMessage;
        return new Promise((resolve, reject) => {
            finish = resolve;
            signal.addEventListener('abort', () => reject(signal.reason), { once: true });
        });
    });
    const result = sheet.present({
        title: 'Rules',
        content: [
            { type: 'input', id: 'name', label: 'Name' },
            { type: 'toggle', id: 'pin', label: 'Pin' },
            { type: 'button', id: 'save', label: 'Save' },
        ],
        ...callbacks,
    });
    return { result, notify, finish, updates, id };
}

test('reactive sheets discard delayed edits, match the active form and retry invalid submissions', async () => {
    let release, first;
    const { result, notify, finish, updates, id } = openReactive({
        onChange(values, field, signal) {
            if (field === null) {
                first = signal;
                return new Promise(resolve => { release = resolve; });
            }
            return { hidden: values.pin ? [] : ['name'], values: { name: 'Notes' } };
        },
        async validate({ values }) { return values.name === 'Taken' ? 'In use' : null; },
    });
    const opening = notify({ kind: 'change', revision: 1, values: {}, field: null });
    await notify({ kind: 'change', revision: 2, values: { pin: false }, field: 'pin' });
    assert.equal(first.aborted, true);
    release({ hidden: [] });
    await opening;
    await notify({ kind: 'validate', revision: 3, action: 'save', values: { name: 'Taken' } });
    await notify({ kind: 'validate', revision: 4, action: 'save', values: { name: 'Notes' } });
    assert.deepEqual(updates, [
        { type: 'sheet', id, kind: 'change', revision: 2, hidden: ['name'], edits: [{ id: 'name', value: 'Notes' }] },
        { type: 'sheet', id, kind: 'validate', revision: 3, error: 'In use' },
        { type: 'sheet', id, kind: 'validate', revision: 4 },
    ]);
    finish(null);
    assert.equal(await result, null);
});

test('closing or aborting during validation cancels work and suppresses late replies', async () => {
    for (const cancel of [false, true]) {
        const controller = new AbortController();
        let release, active;
        const form = openReactive({ signal: controller.signal, validate(result, signal) {
            active = signal;
            return new Promise(resolve => { release = resolve; });
        } });
        const pending = form.notify({ kind: 'validate', revision: 1, action: 'save', values: {} });
        if (cancel) {
            controller.abort(new Error('Closed'));
            await assert.rejects(form.result, /Closed/);
        } else {
            form.finish(null);
            assert.equal(await form.result, null);
        }
        assert.equal(active.aborted, true);
        release(null);
        await pending;
        assert.deepEqual(form.updates, []);
    }
});

test('callback errors and invalid updates reject and release the presentation', async () => {
    for (const patch of [{ hidden: ['unknown'] }, { hidden: ['pin', 'pin'] }, { values: { pin: 1 } }, { values: { save: 'x' } }]) {
        const form = openReactive({ onChange: () => patch });
        await form.notify({ kind: 'change', revision: 1 });
        await assert.rejects(form.result, /invalid/);
        assert.deepEqual(form.updates, []);
    }
    const form = openReactive({ validate: async () => { throw new Error('Offline'); } });
    await form.notify({ kind: 'validate', revision: 1 });
    await assert.rejects(form.result, /Offline/);
    assert.throws(() => sheet.present({ ...choices, validate: () => null }), /invalid/);
});

test('one call per list, cancellation reaches the presenter, dismissal returns null', async () => {
    const abort = new AbortController();
    const rows = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), title: 'Title' }));
    const seen = [];
    host((name, options, { signal }) => {
        seen.push(name);
        if (name === 'native-ui.list') {
            assert.deepEqual(options.items, rows);
            assert.equal(signal, abort.signal);
            return '2999';
        }
        return null;
    });
    assert.equal(await list.open({ title: 'Records', items: rows, signal: abort.signal }), '2999');
    assert.equal(await sheet.present(choices), null);
    assert.equal(await actions.show(choices), null);
    assert.equal(await screens.open('photo-editor', {}), null);
    assert.deepEqual(seen, ['native-ui.list', 'native-ui.sheet', 'native-ui.actions', 'photo-editor.open']);
});

test('subscriptions deliver messages and release only their own call', async () => {
    const open = [];
    host((name, options, transport) => {
        open.push(transport);
        transport.onMessage(null);
        return new Promise((resolve) => transport.signal.addEventListener('abort', resolve));
    });
    const log = [];
    const stop = await controls.mount({ title: 'Tabs', tabs: [one] }, (item) => log.push(item.id));
    const release = await keyboard.onChange((state) => log.push(state.height));
    open[0].onMessage({ kind: 'tab', id: 'one' });
    open[1].onMessage({ visible: true, height: 210 });
    stop();
    stop();
    assert.equal(open[0].signal.aborted, true);
    assert.equal(open[1].signal.aborted, false);
    release();
    assert.deepEqual(log, ['one', 210]);
});

test('tabs need no top bar, actions need its title, and the page selects a tab or hides the bars', async (context) => {
    globalThis.__crossbind_device = { platform: 'android' };
    context.after(() => { delete globalThis.__crossbind_device; });
    const seen = [];
    host((name, options, transport) => {
        seen.push([name, options]);
        if (name === 'native-ui.bars') return null;
        transport.onMessage(null);
        return new Promise((resolve) => transport.signal.addEventListener('abort', resolve));
    });
    assert.throws(() => controls.mount({ tabs: [one], actions: [one] }, () => {}), /title/);
    assert.throws(() => controls.mount({}, () => {}), /title/);
    assert.throws(() => controls.mount({ title: ' ', tabs: [one] }, () => {}), /title/);
    assert.throws(() => controls.mount({ tabs: [one], keyboardResize: 'yes' }, () => {}), /keyboardResize/);
    const stop = await controls.mount({ tabs: [one], keyboardResize: true }, () => {});
    await controls.update({ selected: 'one' });
    await controls.update({ hidden: true });
    assert.throws(() => controls.update({ selected: '' }), /tab/);
    assert.throws(() => controls.update({ hidden: 'yes' }), /hidden/);
    assert.deepEqual(seen, [
        ['native-ui.controls', { title: '', tabs: [one], selected: 'one', actions: [], keyboardResize: true }],
        ['native-ui.bars', { selected: 'one' }],
        ['native-ui.bars', { hidden: true }],
    ]);
    stop();
});

test('on iOS a page that ends above the keyboard shows the field typed in, until its bars go', async (context) => {
    host((name, options, transport) => {
        transport.onMessage(null);
        return new Promise((resolve) => transport.signal.addEventListener('abort', resolve));
    });
    const page = new EventTarget();
    const kept = Object.fromEntries(['__crossbind_device', 'document', 'addEventListener', 'removeEventListener', 'requestAnimationFrame', 'innerHeight'].map((key) => [key, globalThis[key]]));
    context.after(() => Object.assign(globalThis, kept));
    let shown = 0;
    let top = 600;
    const field = { matches: () => true, getBoundingClientRect: () => ({ top }), scrollIntoView: () => { shown += 1; } };
    Object.assign(globalThis, {
        __crossbind_device: { platform: 'ios' }, document: { activeElement: field },
        innerHeight: 478, requestAnimationFrame: (frame) => frame(),
        addEventListener: page.addEventListener.bind(page), removeEventListener: page.removeEventListener.bind(page),
    });
    const stop = await controls.mount({ tabs: [one], keyboardResize: true }, () => {});
    page.dispatchEvent(new Event('resize'));
    assert.equal(shown, 1);
    top = 100;
    page.dispatchEvent(new Event('resize'));
    assert.equal(shown, 1, 'a field in view was moved');
    top = 600;
    stop();
    page.dispatchEvent(new Event('resize'));
    assert.equal(shown, 1);
});

test('late keyboard events and a released pull never reach a replacement subscription', async () => {
    const streams = [];
    host((name, options, transport) => {
        streams.push(transport);
        transport.onMessage(null);
        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
    });
    const seen = [];
    const release = await keyboard.onChange(event => {
        seen.push(event.height);
        release();
    });
    streams[0].onMessage({ height: 330 });
    const next = await keyboard.onChange(event => seen.push(event.height));
    streams[0].onMessage({ height: 0 });
    streams[1].onMessage({ height: 322 });
    const stop = await refresh.onPull(() => seen.push('pull'));
    stop();
    await streams[2].onMessage('pull');
    next();
    assert.deepEqual(seen, [330, 322]);
});

test('host failure rejects setup and refresh ends even when loading fails', async () => {
    host(() => { throw new Error('unavailable'); });
    await assert.rejects(keyboard.onChange(() => {}), /unavailable/);
    let pull;
    let ended = 0;
    host((name, options, { onMessage }) => {
        if (name === 'native-ui.refreshed') return ++ended;
        onMessage(null);
        pull = onMessage;
        return new Promise(() => {});
    });
    const stop = await refresh.onPull(async () => { throw new Error('offline'); });
    await assert.rejects(pull('pull'), /offline/);
    assert.equal(ended, 1);
    stop();
});

test('native swipe, reduced motion and unsupported views render exactly once', async () => {
    let animations = 0;
    let renders = 0;
    globalThis.__crossbind_device = { platform: 'ios' };
    globalThis.document = {
        documentElement: { dataset: {} },
        startViewTransition(fn) { animations += 1; return { finished: Promise.resolve(fn()) }; },
    };
    const render = () => { renders += 1; };
    globalThis.matchMedia = () => ({ matches: false });
    await transition(render, 'back', { hasUAVisualTransition: true });
    await transition(render);
    globalThis.matchMedia = () => ({ matches: true });
    await transition(render);
    delete document.startViewTransition;
    await transition(render);
    assert.equal(animations, 1);
    assert.equal(renders, 4);
});

test('an earlier transition finishing cannot remove the next motion in the same direction', async () => {
    const root = { dataset: {} };
    const pending = [];
    globalThis.__crossbind_device = { platform: 'ios' };
    globalThis.matchMedia = () => ({ matches: false });
    globalThis.document = {
        documentElement: root,
        startViewTransition(update) {
            update();
            const animation = Promise.withResolvers();
            pending.push(animation);
            return { finished: animation.promise };
        },
    };
    const first = transition(() => {});
    const second = transition(() => {});
    pending[0].resolve();
    await first;
    assert.equal(root.dataset.cbMotion, 'ios-forward');
    pending[1].resolve();
    await second;
    assert.equal(root.dataset.cbMotion, undefined);
});

test('history preserves other state, updates direction and detaches', async () => {
    const events = new EventTarget();
    globalThis.addEventListener = events.addEventListener.bind(events);
    globalThis.removeEventListener = events.removeEventListener.bind(events);
    globalThis.location = { href: '/root' };
    globalThis.history = {
        state: { unrelated: 4 },
        pushState(state, _, url) { this.state = state; location.href = url; },
        replaceState(state, _, url) { this.pushState(state, _, url); },
        back() { this.state = { unrelated: 4 }; location.href = '/root'; events.dispatchEvent(new Event('popstate')); },
    };
    globalThis.document = { documentElement: {} };
    const log = [];
    const router = navigation((url) => { log.push(url); });
    await router.push('/a');
    await router.replace('/b');
    assert.deepEqual(history.state, { unrelated: 4, cbDepth: 1 });
    router.back();
    router.dispose();
    router.back();
    assert.deepEqual(log, ['/a', '/b', '/root']);
});
