import assert from 'node:assert/strict';
import { getEventListeners } from 'node:events';
import { test } from 'node:test';
import { screen as nativeScreen } from '../page.js';
import { views, textInput, navigation, navigationStack, list, renderer, Stack, Text, Image, Switch, Button } from '../page.js';
import { TextInput, ScrollView, Slider, ProgressView, Picker, DatePicker } from '../page.js';
import { SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from '../page.js';

function setup(t, { pendingPreview = false } = {}) {
    const calls = [];
    const events = new EventTarget();
    const frames = new Map();
    let serial = 0;
    const mocks = {
        __crossbind_page_api: {
            takesMessages: true,
            app(name, options, transport) {
                calls.push({ name, options, transport });
                if (name.endsWith('.mount') || name.endsWith('.predictive')) {
                    if (name === 'missing.mount') throw new Error('unsupported component');
                    if (name !== 'pending.mount' && !(pendingPreview && name.endsWith('.predictive'))) transport.onMessage('ready');
                    return new Promise((resolve) => transport.signal.addEventListener('abort', resolve));
                }
                return null;
            },
        },
        ResizeObserver: class { observe() {} disconnect() {} },
        MutationObserver: class { observe() {} disconnect() {} },
        addEventListener: events.addEventListener.bind(events),
        removeEventListener: events.removeEventListener.bind(events),
        requestAnimationFrame(fn) { frames.set(++serial, fn); return serial; },
        cancelAnimationFrame(id) { frames.delete(id); },
        __crossbind_device: { platform: 'android' },
        matchMedia: () => ({ matches: false }),
        document: {},
        location: { href: '/' },
        history: {
            state: null,
            pushState(state, _, url) { this.state = state; location.href = url; },
            back() {
                this.state = null;
                location.href = '/';
                events.dispatchEvent(new Event('popstate'));
            },
        },
    };
    Object.assign(globalThis, mocks);
    t.after(() => { for (const key of Object.keys(mocks)) delete globalThis[key]; });
    const element = {
        isConnected: true, top: 60,
        getBoundingClientRect() { return { left: 15, top: this.top, width: 90, height: 30 }; },
    };
    const tick = () => { for (const fn of frames.values()) fn(); frames.clear(); };
    return { calls, element, events, tick, frames };
}

test('Windows resends fixed CSS anchors when only the WebView2 pixel ratio changes', async t => {
    const { calls, element, events, tick } = setup(t);
    globalThis.__crossbind_device.platform = 'windows';
    globalThis.devicePixelRatio = 1;
    t.after(() => { delete globalThis.devicePixelRatio; });
    const input = await textInput.mount(element, { label: 'A' });
    tick();
    globalThis.devicePixelRatio = 1.5;
    events.dispatchEvent(new Event('resize'));
    tick();
    assert.deepEqual(calls.map(c => [c.options.pixelRatio, c.options.width]), [[1, 90], [1.5, 90]]);
    input.dispose();
});

test('a page samples all anchors in one frame and forgets disposed views and listeners', async t => {
    const { calls, element, events, tick, frames } = setup(t);
    const viewport = new EventTarget();
    globalThis.visualViewport = viewport;
    t.after(() => { delete globalThis.visualViewport; });
    const other = { ...element };
    const a = await textInput.mount(element, { label: 'A' });
    const b = await textInput.mount(other, { label: 'B' });
    assert.equal(frames.size, 1);
    tick();
    for (const target of [events, viewport]) {
        assert.equal(getEventListeners(target, 'scroll').length, 1);
        assert.equal(getEventListeners(target, 'resize').length, 1);
    }
    for (let i = 1; i <= 12; ++i) {
        element.top = i;
        other.top = i + 10;
        events.dispatchEvent(new Event('scroll'));
        viewport.dispatchEvent(new Event('resize'));
    }
    assert.equal(frames.size, 1);
    tick();
    assert.deepEqual(calls.slice(2).map(call => call.options.y), [12, 22]);
    await new Promise(resolve => setImmediate(resolve));
    other.top = 80;
    element.top = 30;
    viewport.dispatchEvent(new Event('scroll'));
    a.dispose();
    tick();
    assert.deepEqual(calls.slice(2).map(call => call.options.y), [12, 22, 80]);
    events.dispatchEvent(new Event('resize'));
    b.dispose();
    assert.equal(frames.size, 0);
    for (const target of [events, viewport]) {
        assert.equal(getEventListeners(target, 'scroll').length, 0);
        assert.equal(getEventListeners(target, 'resize').length, 0);
    }
});

test('one failed geometry read does not suppress other anchors in the same frame', async t => {
    const { calls, element, tick } = setup(t);
    const other = { ...element, top: 10 };
    const a = await textInput.mount(element, { label: 'A' });
    const b = await textInput.mount(other, { label: 'B' });
    const errors = [];
    globalThis.reportError = error => errors.push(error);
    t.after(() => { delete globalThis.reportError; });
    element.getBoundingClientRect = () => { throw Error('invalid geometry'); };
    other.top = 90;
    tick();
    assert.equal(errors[0].message, 'invalid geometry');
    assert.equal(calls.at(-1).options.y, 90);
    a.dispose();
    b.dispose();
});

test('covered windows update native anchors without waiting for a suspended frame', async t => {
    const { calls, element, tick, events } = setup(t);
    const input = await textInput.mount(element, { label: 'Query' });
    document.hidden = true;
    events.dispatchEvent(new Event('visibilitychange'));
    element.top = 75;
    input.refresh();
    element.top = 80;
    await Promise.resolve();
    assert.equal(calls[1].options.y, 80);
    tick();
    assert.equal(calls.length, 2);
    element.top = 85;
    input.refresh();
    input.dispose();
    await Promise.resolve();
    assert.equal(calls.length, 2);
});

test('renderer serializes data, routes current events and keeps callbacks on the page', async t => {
    const { calls, element } = setup(t);
    const events = [];
    const card = (name, enabled) => Stack({ children: [
        Text({ children: ['Hello ', name], weight: 'bold' }),
        enabled && Image({ src: '/img/a.png', radius: 12 }),
        Stack({ direction: 'horizontal', children: [
            Switch({ key: 'share', label: 'Share', value: enabled, onChange: value => events.push(value) }),
            Button({ key: 'done', label: 'Done', onPress: () => events.push(name), secret: 'private' }),
        ] }),
    ] });
    const view = await renderer.mount(element, card('Ada', false), { batch: false });
    const { options, transport } = calls[0];
    assert.equal(options.type, 'tree');
    assert.equal(options.tree.children[0].text, 'Hello Ada');
    assert.equal(options.tree.children.length, 2);
    assert.deepEqual(options, structuredClone(options));
    assert.ok(!JSON.stringify(options).includes('private'));
    transport.onMessage({ kind: 'change', revision: 0, event: 4, value: true });
    transport.onMessage({ kind: 'press', revision: 0, event: 5 });
    const first = view.render(card('Amy', false));
    const second = view.render(card('Max', true));
    await Promise.all([first, second]);
    assert.deepEqual(calls.map(call => call.options.revision), [0, 1, 2]);
    assert.equal(calls[2].options.tree.children[1].src, 'img/a.png');
    assert.equal(calls[2].options.id, options.id);
    transport.onMessage({ kind: 'press', revision: 1, event: 5 });
    transport.onMessage({ kind: 'press', revision: 2, event: 5 });
    transport.onMessage({ kind: 'press', revision: 2, event: 6 });
    view.dispose();
    transport.onMessage({ kind: 'press', revision: 2, event: 6 });
    assert.deepEqual(events, [true, 'Ada', 'Max']);
    assert.ok(transport.signal.aborted);
    await assert.rejects(view.render(card('Amy', false)), /disposed/);
});

test('a burst sends only the last valid frame and uses its callbacks', async t => {
    const { calls, element } = setup(t);
    const pressed = [];
    const tree = n => Stack({ children: Button({ label: String(n), onPress: () => pressed.push(n) }) });
    const view = await renderer.mount(element, tree(0));
    const renders = Array.from({ length: 23 }, (_, i) => view.render(tree(i + 1)));
    const invalid = assert.rejects(view.render(Text({ children: 'bad' })), /root/);
    await Promise.all([...renders, invalid]);
    assert.equal(calls.length, 2);
    assert.deepEqual(calls[1].options.changes, [{ index: 2, type: 'button', label: '23' }]);
    assert.equal(calls[1].options.revision, 23);
    calls[0].transport.onMessage({ kind: 'press', revision: 23, event: 2 });
    assert.deepEqual(pressed, [23]);
    await Promise.all([view.render(tree(99)), view.render(tree(23))]);
    assert.equal(calls.length, 2);
    view.dispose();
});

test('pending batches share a failure while an in-flight update keeps its acknowledgement', async t => {
    const { calls, element } = setup(t);
    const tree = n => Stack({ children: Text({ children: n }) });
    const view = await renderer.mount(element, tree(0));
    const host = globalThis.__crossbind_page_api;
    const app = host.app;
    let release;
    const hold = new Promise(resolve => { release = resolve; });
    host.app = (...args) => {
        app(...args);
        if (calls.length === 2) return hold;
        if (calls.length === 3) throw new Error('rejected batch');
    };
    const first = view.render(tree(1));
    await Promise.resolve();
    const second = assert.rejects(view.render(tree(2)), /rejected batch/);
    const third = assert.rejects(view.render(tree(3)), /rejected batch/);
    assert.equal(calls.length, 2);
    release();
    await Promise.all([first, second, third]);
    await view.render(tree(4));
    assert.deepEqual(calls.map(c => c.options.revision), [0, 1, 3, 4]);
    assert.equal(calls.at(-1).options.base, 1);
    const pending = [view.render(tree(5)), view.render(tree(6))];
    view.dispose();
    await Promise.all(pending.map(p => assert.rejects(p, /disposed/)));
    assert.equal(calls.length, 4);
});

test('accessibility metadata patches independently, with live actions and a single focus request', async t => {
    const { calls, element } = setup(t);
    const events = [];
    const screen = (id, disabled = false, remove = false) => Stack({ children: [
        Text({ children: 'Hikes', accessibility: { role: 'heading', focus: !remove } }),
        Button({ label: 'Map', disabled, onPress() {}, accessibility: remove ? undefined : {
            label: ' Trail map ', hint: 'Opens map', selected: true,
            actions: [{ label: 'Save', onPress: () => events.push(id) }],
        } }),
        TextInput({ label: 'Title', value: '', onChange() {}, accessibility: { focus: remove } }),
    ] });
    const view = await renderer.mount(element, screen(1));
    const { options, transport } = calls[0];
    assert.deepEqual(options, structuredClone(options));
    const [heading, button, input] = options.tree.children;
    assert.deepEqual(heading.accessibility, { role: 'heading', focus: true });
    assert.equal(input.accessibility, undefined);
    assert.deepEqual(button.accessibility, { label: 'Trail map', hint: 'Opens map', selected: true, actions: ['Save'] });
    const send = (revision, value = 'Save') => transport.onMessage({ kind: 'accessibilityAction', event: 3, value, revision });
    send(0);
    await view.render(screen(2));
    assert.equal(calls.length, 1);
    send(0, 'Unknown');
    send(0);
    await view.render(screen(3, true));
    assert.equal(calls[1].options.changes[0].accessibility.actions, undefined);
    send(0);
    send(calls[1].options.revision);
    await view.render(screen(4, false, true));
    assert.deepEqual(calls[2].options.changes, [
        { type: 'text', index: 2, accessibility: { role: 'heading' } },
        { type: 'button', index: 3, disabled: false, accessibility: {} },
        { type: 'input', index: 4, accessibility: { focus: true } },
    ]);
    send(calls[2].options.revision);
    await view.render(screen(5));
    send(calls[3].options.revision);
    view.dispose();
    send(calls[3].options.revision);
    assert.deepEqual(events, [1, 2, 5]);
});

test('invalid accessibility metadata never reaches the host', async t => {
    const { calls, element } = setup(t);
    const view = await renderer.mount(element, Stack({}));
    const action = { label: 'Open', onPress() {} };
    for (const accessibility of [
        [], null, { role: 'heading' }, { role: 'radio' }, { focus: 1 }, { selected: 'yes' },
        { label: ' ' }, { hint: 'a\0b' }, { unknown: 'value' }, { actions: [null] },
        { actions: [{ label: 'No handler' }] }, { actions: [action, { ...action, label: ' Open ' }] },
        { actions: Array.from({ length: 9 }, (_, i) => ({ ...action, label: String(i) })) },
    ]) await assert.rejects(view.render(Stack({ children: Button({ label: 'B', onPress() {}, accessibility }) })), /accessibility/);
    const title = accessibility => Text({ children: 'A', accessibility });
    await assert.rejects(view.render(Stack({ accessibility: { label: 'No grouping' } })), /accessibility/);
    await assert.rejects(view.render(Stack({ children: title({ actions: [action] }) })), /accessibility/);
    await assert.rejects(view.render(Stack({ children: [title({ focus: true }), title({ focus: true })] })), /focus/);
    assert.equal(calls.length, 1);
    view.dispose();
});

test('button gestures use current handlers and reject stale, disabled and invalid drops', async t => {
    const { calls, element } = setup(t);
    const events = [];
    const tree = (name, disabled = false, gestures = true) => Stack({ children: [
        Button({ label: 'Map', dragId: 'map', onPress() {} }),
        Button({ label: 'Other', dragId: 'other', disabled: true, onPress() {} }),
        Button({ label: 'Folder', disabled, onPress: () => events.push('tap'),
            ...(gestures && { onSwipe: dir => events.push([name, dir]), onLongPress: () => events.push('held'),
                onDrop: id => events.push([name, id]) }) }),
    ] });
    const view = await renderer.mount(element, tree('first'));
    const { options, transport } = calls[0];
    const send = (kind, props = {}) => transport.onMessage({ kind, event: 4, revision: 0, ...props });
    assert.deepEqual(options, structuredClone(options));
    send('longPress');
    send('swipe', { value: 'up' });
    send('swipe', { value: 'right', revision: 42 });
    for (const source of [1, 3, 4, 55, '2']) send('drop', { source });
    await view.render(tree('second'));
    assert.equal(calls.length, 1);
    send('swipe', { value: 'right' });
    send('drop', { source: 2 });
    await view.render(tree('second', true));
    send('longPress', { revision: calls[1].options.revision });
    send('drop', { revision: calls[1].options.revision, source: 2 });
    await view.render(tree('third', false, false));
    const frame = calls[2].options;
    assert.ok(frame.tree);
    assert.equal(frame.tree.children[2].swipe, undefined);
    send('longPress', { revision: frame.revision });
    send('press', { revision: frame.revision });
    view.dispose();
    send('press', { revision: frame.revision });
    assert.deepEqual(events, ['held', ['second', 'right'], ['second', 'map'], 'tap']);
});

test('gesture and spring validation runs before sending a frame', async t => {
    const { calls, element } = setup(t);
    const view = await renderer.mount(element, Stack({}));
    const button = props => Button({ label: 'Test', onPress() {}, ...props });
    for (const props of [{ onSwipe: true }, { onLongPress: null }, { onDrop: 'bad' },
        { dragId: '' }, { dragId: 1 }, { dragId: 'bad\0id' }, { dragId: 'map', onLongPress() {} }])
        await assert.rejects(view.render(Stack({ children: button(props) })), /native-ui/);
    const source = button({ dragId: 'a' });
    await assert.rejects(view.render(Stack({ children: [source, source] })), /dragId/);
    await assert.rejects(view.render(Stack({ animationCurve: 'bounce' })), /animation curve/);
    assert.equal(calls.length, 1);
    const spring = padding => Stack({ animationCurve: 'spring', animationDuration: 320, padding });
    await view.render(spring(8));
    assert.equal(calls[1].options.animationCurve, 'spring');
    assert.equal(calls[1].options.animationDuration, 320);
    globalThis.matchMedia = () => ({ matches: true });
    await view.render(spring(16));
    assert.equal(calls[2].options.animationCurve, undefined);
    assert.equal(calls[2].options.animationDuration, undefined);
    view.dispose();
});

test('native styles normalize theme pairs, patch only changed nodes and reset cleanly', async t => {
    const { calls, element } = setup(t);
    const tree = nativeStyle => Stack({
        nativeStyle: { backgroundColor: { light: '#FFFfff', dark: '#01020380' },
            border: { width: 1.5, color: '#204060' }, shadow: 5, borderRadius: 16 },
        children: Text({ weight: 'bold', children: 'Trail', nativeStyle }),
    });
    const style = { color: { light: '#ABCDEF', dark: '#abcdef' }, fontWeight: 'bold', fontSize: 18, opacity: 0 };
    const view = await renderer.mount(element, tree(style));
    assert.deepEqual(calls[0].options.tree.appearance, {
        backgroundColor: '#ffffff', backgroundColorDark: '#01020380',
        borderWidth: 1.5, borderColor: '#204060', shadow: 5, borderRadius: 16,
    });
    const [label] = calls[0].options.tree.children;
    assert.equal(label.bold, true);
    assert.deepEqual(label.appearance, { color: '#abcdef', fontWeight: 700, fontSize: 18, opacity: 0 });
    await view.render(tree({ ...style, fontWeight: 700, color: '#ABCDEF' }));
    assert.equal(calls.length, 1);
    style.color.dark = '#eeeeee';
    await view.render(tree(style));
    assert.deepEqual(calls[1].options.changes, [
        { index: 2, type: 'text', appearance: { ...label.appearance, colorDark: '#eeeeee' } },
    ]);
    await view.render(tree(undefined));
    assert.deepEqual(calls[2].options.changes, [{ index: 2, type: 'text', appearance: {} }]);
    await view.render(tree({}));
    assert.equal(calls.length, 3);
    view.dispose();
});

test('invalid native styles never reach the bridge', async t => {
    const { calls, element } = setup(t);
    const view = await renderer.mount(element, Stack({}));
    for (const nativeStyle of [
        null, [], 'red', { margin: 1 }, { opacity: 1.1 }, { opacity: NaN }, { borderRadius: -1 },
        { border: { width: 1 } }, { border: { width: 65, color: '#abcdef' } }, { shadow: Infinity },
        { backgroundColor: { dark: '#000000' } }, { color: '#123' }, { color: '#ff00gg' },
        { color: { light: '#ffffff', dark: '#000000', auto: true } }, { fontSize: 0 },
        { fontWeight: 'heavy' }, { fontWeight: 550 }, { fontWeight: 1000 },
    ]) await assert.rejects(view.render(Stack({ children: Text({ children: 'Title', nativeStyle }) })), /nativeStyle/);
    await assert.rejects(view.render(Stack({ nativeStyle: { color: '#ffffff' } })), /typography/);
    assert.equal(calls.length, 1);
    view.dispose();
});

test('layout changes patch a stable tree and reduced motion suppresses animation', async t => {
    const { calls, element } = setup(t);
    const tree = expanded => Stack({
        animationDuration: 240, justifyContent: 'center', children: [
            Text({ children: 'Status', ...(expanded ? { width: 100, height: 48 } : {}) }),
            Stack({ alignItems: expanded ? 'end' : 'start', flex: expanded ? 2 : 1 }),
        ],
    });
    const view = await renderer.mount(element, tree(false));
    assert.equal(calls[0].options.animationDuration, undefined);
    assert.deepEqual(calls[0].options.tree.layout, { justifyContent: 'center' });
    await view.render(tree(true));
    assert.equal(calls[1].options.animationDuration, 240);
    assert.deepEqual(calls[1].options.changes, [
        { index: 2, type: 'text', layout: { width: 100, height: 48 } },
        { index: 3, type: 'stack', layout: { flex: 2, alignItems: 'end' } },
    ]);
    globalThis.matchMedia = query => ({ matches: query === '(prefers-reduced-motion: reduce)' });
    await view.render(tree(false));
    assert.equal(calls[2].options.animationDuration, undefined);
    assert.deepEqual(calls[2].options.changes[0].layout, {});
    for (const props of [{ flex: -1 }, { width: NaN }, { height: 0 }, { alignItems: 'baseline' }, { justifyContent: 'stretch' }])
        await assert.rejects(view.render(Stack({ children: Stack(props) })), /native-ui/);
    for (const animationDuration of [1.2, 3001, -10, 'fast'])
        await assert.rejects(view.render(Stack({ animationDuration })), /duration/);
    assert.equal(calls.length, 3);
    view.dispose();
});

test('stable trees send only changed fields, reusing the native revision for new callbacks', async t => {
    const { calls, element } = setup(t);
    const pressed = [];
    const panel = (active, name) => Stack({ padding: active ? 12 : 0, children: [
        Stack({ children: [Text({ children: 'Title' }), Image({ src: 'icon.jpg', radius: active ? 8 : 0 })] }),
        Stack({ direction: active ? 'horizontal' : 'vertical', children: [
            Text({ children: active ? 'Open' : 'Closed', key: 'status' }),
            Button({ label: active ? 'Close' : 'Open', onPress: () => pressed.push(name) }),
            Switch({ label: 'Share', value: active, disabled: !active, onChange() {} }),
        ] }),
    ] });
    const handle = await renderer.mount(element, panel(false, 'old'));
    const { options, transport } = calls[0];
    await handle.render(panel(false, 'new'));
    assert.equal(calls.length, 1);
    transport.onMessage({ kind: 'press', revision: 0, event: 7 });
    await handle.render(panel(true, 'active'));
    assert.deepEqual(calls[1].options, {
        id: options.id, type: 'tree', base: 0, revision: 2,
        changes: [
            { index: 1, type: 'stack', padding: 12 },
            { index: 4, type: 'image', radius: 8 },
            { index: 5, type: 'stack', direction: 'horizontal' },
            { index: 6, type: 'text', text: 'Open' },
            { index: 7, type: 'button', label: 'Close' },
            { index: 8, type: 'switch', disabled: false, value: true },
        ],
    });
    transport.onMessage({ kind: 'press', revision: 0, event: 7 });
    transport.onMessage({ kind: 'press', revision: 2, event: 7 });
    assert.deepEqual(pressed, ['new', 'active']);
    transport.onMessage({ kind: 'change', revision: 2, event: 8, value: false });
    await handle.render(panel(true, 'active'));
    assert.deepEqual(calls[2].options.changes, [{ index: 8, type: 'switch', value: true }]);
    await handle.render(panel(true, 'active'));
    assert.equal(calls.length, 3);
    handle.dispose();
});

test('a controlled switch can revert a tap received while a text update is in flight', async t => {
    const { calls, element } = setup(t);
    const tree = n => Stack({ children: [
        Text({ children: n }),
        Switch({ label: 'Share', value: false, onChange() {} }),
    ] });
    const handle = await renderer.mount(element, tree(0));
    const host = globalThis.__crossbind_page_api;
    const app = host.app;
    host.app = (...args) => {
        app(...args);
        if (calls.length === 2) calls[0].transport.onMessage({ kind: 'change', revision: 0, event: 3, value: true });
    };
    await handle.render(tree(1));
    await handle.render(tree(1));
    assert.deepEqual(calls[2].options.changes, [{ index: 3, type: 'switch', value: false }]);
    handle.dispose();
});

test('one changed leaf at the tree limit sends a single field, and a type change replaces the tree', async t => {
    const { calls, element } = setup(t);
    const controller = new AbortController();
    const rows = Array.from({ length: 254 }, (_, i) => Text({ children: i }));
    const tree = last => Stack({ children: [rows, last] });
    const handle = await renderer.mount(element, tree(Text({ children: 'old' })), { signal: controller.signal });
    await handle.render(tree(Text({ children: 'new' })));
    assert.equal(calls[1].options.tree, undefined);
    assert.deepEqual(calls[1].options.changes, [{ index: 256, type: 'text', text: 'new' }]);
    const changed = tree(Image({ src: 'new.png' }));
    await handle.render(changed);
    assert.equal(calls[2].options.tree.children.at(-1).type, 'image');
    controller.abort();
    await assert.rejects(handle.render(changed), { name: 'AbortError' });
    assert.equal(calls.length, 3);
});

test('a missed native base triggers one full render before the next queued diff', async t => {
    const { calls, element } = setup(t);
    const tree = n => Stack({ children: Text({ children: n }) });
    const handle = await renderer.mount(element, tree(0), { batch: false });
    const host = globalThis.__crossbind_page_api;
    const app = host.app;
    host.app = (...args) => {
        app(...args);
        return calls.length === 2 ? 'resync' : null;
    };
    await Promise.all([handle.render(tree(1)), handle.render(tree(2))]);
    assert.deepEqual(calls.map(call => call.options.revision), [0, 1, 1, 2]);
    assert.equal(calls[1].options.base, 0);
    assert.equal(calls[2].options.tree.children[0].text, '1');
    assert.equal(calls[3].options.base, 1);
    assert.deepEqual(calls[3].options.changes, [{ index: 2, type: 'text', text: '2' }]);
    handle.dispose();
});

test('a scroll viewport can change between fixed height and sharing the remaining space', async t => {
    const { calls, element } = setup(t);
    const tree = size => Stack({ children: [Text({ children: 'Top' }), ScrollView(size)] });
    const handle = await renderer.mount(element, tree({ flex: 1 }));
    const scroll = calls[0].options.tree.children[1];
    assert.equal(scroll.layout.flex, 1);
    assert.ok(!('height' in scroll));
    await handle.render(tree({ flex: 2 }));
    assert.deepEqual(calls[1].options.changes, [{ index: 3, type: 'scroll', layout: { flex: 2 } }]);
    await handle.render(tree({ height: 100 }));
    assert.equal(calls[2].options.tree.children[1].height, 100);
    await handle.render(tree({ flex: 1 }));
    assert.ok(!('height' in calls[3].options.tree.children[1]));
    for (const size of [{}, { flex: 0 }, { flex: -1 }, { flex: 1, height: 0 }])
        await assert.rejects(handle.render(tree(size)), /scroll view/);
    handle.dispose();
});

test('forms route typed events, reject invalid selections and patch a scroll subtree', async t => {
    const { calls, element } = setup(t);
    const edits = [];
    const onChange = value => edits.push(value);
    const form = (title, fraction, items = ['Low', 'High']) => Stack({ children: ScrollView({
        height: 300, children: [
            TextInput({ label: 'Title', value: title, onChange, privateData: 'secret' }),
            Slider({ label: 'Fraction', value: fraction, onChange }),
            ProgressView({ label: 'Progress', value: fraction }),
            Picker({ label: 'Priority', items, value: 'Low', onChange }),
            DatePicker({ label: 'Day', value: '2028-02-29', onChange }),
        ],
    }) });
    const view = await renderer.mount(element, form('', 0), { batch: false });
    const { options, transport } = calls[0];
    assert.deepEqual(options, structuredClone(options));
    assert.ok(!JSON.stringify(options).includes('secret'));
    const send = (event, value) => transport.onMessage({ kind: 'change', event, value, revision: 0 });
    send(3, 'A');
    send(4, 0.5);
    send(5, 0.9);
    send(6, 'Unknown');
    send(7, '2027-02-29');
    send(4, -1);
    send(3, 'line\nbreak');
    const first = view.render(form('A', 0.5));
    send(3, 'AB');
    const second = view.render(form('AB', 0.5));
    await Promise.all([first, second]);
    assert.deepEqual(edits, ['A', 0.5, 'AB']);
    assert.deepEqual(calls[1].options.changes, [
        { index: 3, type: 'input', expected: 'A', value: 'A' },
        { index: 4, type: 'slider', value: 0.5 },
        { index: 5, type: 'progress', value: 0.5 },
    ]);
    assert.deepEqual(calls[2].options.changes[0], { index: 3, type: 'input', expected: 'AB', value: 'AB' });
    for (const [event, value] of [[6, 'High'], [7, '2028-03-01']])
        transport.onMessage({ kind: 'change', event, value, revision: 2 });
    assert.deepEqual(edits.slice(-2), ['High', '2028-03-01']);
    await view.render(form('AB', 0.5, ['Low', 'Normal', 'High']));
    assert.equal(calls[3].options.tree.children[0].children[3].items.length, 3);
    view.dispose();
});

test('extended controls route typed actions, reconcile edits and rebind new choices', async t => {
    const { calls, element } = setup(t);
    const received = [];
    const report = value => received.push(value);
    const screen = (busy, option = 'Saved', max = 6) => Stack({ children: [
        SegmentedControl({ label: 'Type', items: ['All', option], value: 'All', onChange: report }),
        Stepper({ label: 'Seats', min: -2, max, step: 2, value: 2, onChange: report }),
        SearchBar({ label: 'Search', value: '', onChange: report, onSubmit: report }),
        Menu({ label: 'Sort', items: ['Recent'], onSelect: report }),
        ContextMenu({ label: 'Map', items: ['Share'], onSelect: report, onPress: () => report('Tap') }),
        ActivityIndicator({ label: 'Loading', animating: busy }),
        Stepper({ label: 'Disabled', value: 0, onChange: report, disabled: true }),
    ] });
    const view = await renderer.mount(element, screen(true));
    const { options, transport } = calls[0];
    assert.deepEqual(options, structuredClone(options));
    assert.equal(options.tree.children[5].event, undefined);
    const send = (event, kind, value, revision = 0) => transport.onMessage({ revision, event, kind, value });
    send(2, 'change', 'Missing');
    send(2, 'change', 'Saved');
    for (const value of [-4, -1, 0.5, '4', 8, 4]) send(3, 'change', value);
    send(4, 'change', 'Pi');
    send(4, 'submit', 'Pine');
    send(4, 'submit', 'bad\n');
    send(5, 'select', 'Other');
    send(5, 'select', 'Recent');
    send(6, 'press');
    send(6, 'select', 'Share');
    send(8, 'change', 1);
    await view.render(screen(false));
    assert.deepEqual(calls[1].options.changes, [
        { type: 'segments', index: 2, value: 'All' },
        { type: 'stepper', index: 3, value: 2 },
        { type: 'search', index: 4, value: '', expected: 'Pi' },
        { type: 'activity', index: 7, value: false },
    ]);
    await view.render(screen(false, 'New'));
    assert.deepEqual(calls[2].options.tree.children[0].items, ['All', 'New']);
    send(2, 'change', 'Saved');
    await view.render(screen(false, 'New', 8));
    assert.equal(calls[3].options.tree.children[1].max, 8);
    assert.deepEqual(received, ['Saved', 4, 'Pi', 'Pine', 'Recent', 'Tap', 'Share']);
    view.dispose();
});

test('extended control validation rejects invalid values before mounting', async t => {
    const { calls, element } = setup(t);
    const base = { label: 'A', onChange() {}, onSelect() {} };
    for (const control of [
        ...[{ step: 0 }, { max: 1 }, { step: 3 }, { min: 2, max: 2 }, { value: 1.5 }, { value: 3, step: 2 },
            { value: 1e10, max: 1e10 }].map(props => Stepper({ ...base, value: 2, ...props })),
        SegmentedControl({ ...base, items: ['A', 'B'], value: 'C' }),
        SearchBar({ ...base, value: 'bad\n' }), SearchBar({ ...base, value: '', onSubmit: true }),
        ActivityIndicator({ label: 'A', animating: 1 }), Menu({ ...base, items: ['A', 'A'] }),
        Menu({ ...base, items: [] }), ContextMenu({ ...base, items: ['A'] }),
    ]) await assert.rejects(renderer.mount(element, Stack({ children: control })), /native-ui/);
    assert.equal(calls.length, 0);
});

test('invalid form data fails before mount', async t => {
    const { calls, element } = setup(t);
    const props = { label: 'Example', onChange() {} };
    for (const child of [
        ScrollView({ height: 0 }), ScrollView({ height: Infinity }),
        ProgressView({ ...props, value: 1.01 }), Slider({ ...props, value: NaN }),
        TextInput({ ...props, value: 'a\nb' }), TextInput({ ...props, value: '', placeholder: 'a\0b' }),
        Picker({ ...props, value: 'A', items: ['B'] }), Picker({ ...props, value: 'A', items: ['A', 'A'] }),
        ...['1900-02-29', '2100-02-29', '2025-04-31', '2024-2-1', '2026-13-01', '1800-01-01']
            .map(value => DatePicker({ ...props, value })),
    ]) await assert.rejects(renderer.mount(element, Stack({ children: child })), /native-ui/);
    assert.equal(calls.length, 0);
});

test('renderer validates bounds, sibling identity, image paths and controls before native calls', async t => {
    const { calls, element } = setup(t);
    const child = Text({ children: 'x', key: 'a' });
    const cyclic = Stack({});
    cyclic.children = cyclic;
    for (const node of [
        Stack({ children: [child, child] }), Stack({ children: Array(256).fill(Text({ children: 'a' })) }),
        cyclic, Stack({ spacing: Infinity }), Stack({ direction: 'other' }), Stack({ children: { type: 'html' } }),
        Stack({ children: Image({ src: '../secret.jpg' }) }), Stack({ children: Switch({ label: 'S', value: 1, onChange() {} }) }),
        Stack({ children: Button({ label: 'x' }) }), child,
    ]) await assert.rejects(renderer.mount(element, node), /native-ui/);
    assert.equal(calls.length, 0);
    const handle = await renderer.mount(element, Stack({ children: [Stack({ children: child }), Stack({ children: child })] }));
    await assert.rejects(handle.render(cyclic), /large/);
    assert.equal(calls.length, 1);
    handle.dispose();
});

test('JSX function components preserve keys and reject web tags', async t => {
    const { calls, element } = setup(t);
    const { jsx, jsxs, jsxDEV } = await import('../jsx-runtime.js');
    const title = ({ name }) => jsx(Text, { children: ['Hello ', name] });
    const initial = jsxs(Stack, { children: [jsx(title, { name: 'Ada' }, 'first'), jsx(title, { name: 'Max' }, 'last')] });
    const handle = await renderer.mount(element, initial);
    const ordered = calls[0].options.tree.children.map(node => node.key);
    await handle.render(jsxs(Stack, { children: [
        jsxDEV(title, { name: 'Max' }, 'last'), jsxDEV(title, { name: 'Ada' }, 'first'),
    ] }));
    assert.deepEqual(calls[1].options.tree.children.map(node => node.key), ordered.reverse());
    assert.throws(() => jsx('div', {}), /native component/);
    handle.dispose();
});

test('rejected renders preserve the previous callbacks and do not block subsequent updates', async t => {
    const { calls, element } = setup(t);
    const pressed = [];
    const tree = (name, disabled = false) => Stack({ children: Button({
        label: name, disabled, onPress: () => pressed.push(name),
    }) });
    const handle = await renderer.mount(element, tree('initial'));
    const host = globalThis.__crossbind_page_api;
    const app = host.app;
    host.app = (method, options, transport) => {
        if (options.revision === 1) throw new Error('update rejected');
        return app(method, options, transport);
    };
    const press = revision => calls[0].transport.onMessage({ revision, event: 2, kind: 'press' });
    await assert.rejects(handle.render(tree('rejected')), /update rejected/);
    press(0);
    press(1);
    await handle.render(tree('disabled', true));
    assert.equal(calls[1].options.base, 0);
    assert.deepEqual(calls[1].options.changes, [{ index: 2, type: 'button', label: 'disabled', disabled: true }]);
    press(2);
    await handle.render(tree('enabled'));
    press(3);
    const late = handle.render(tree('late'));
    handle.dispose();
    await assert.rejects(late, /disposed/);
    assert.deepEqual(pressed, ['initial', 'enabled']);
    assert.deepEqual(calls.map(call => call.options.revision), [0, 2, 3]);
});

test('inline lists read only a window, preserve global indices and ignore superseded events', async (t) => {
    const { calls, element } = setup(t);
    const reads = [];
    const selected = [];
    const records = await list.mount(element, {
        label: 'Directory',
        items: { length: 10000, at(index) {
            reads.push(index);
            return { id: String(index), title: 'Name ' + index, subtitle: 'Group' };
        } },
        onSelect: (id, index) => selected.push([id, index]),
    });
    const { options, transport } = calls[0];
    assert.equal(options.type, 'list');
    assert.equal(options.rows.length, 150);
    assert.equal(reads.length, 150);
    assert.equal(options.more, false);
    assert.equal(options.newer, true);
    await transport.onMessage({ kind: 'newer', revision: 0 });
    await transport.onMessage({ kind: 'newer', revision: 1 });
    await transport.onMessage({ kind: 'newer', revision: 2 });
    assert.equal(calls[3].options.trim, 150);
    assert.equal(calls[3].options.first, 150);
    await transport.onMessage({ kind: 'older', revision: 3 });
    assert.equal(calls[4].options.first, 0);
    assert.equal(calls[4].options.trim, 150);
    await records.scrollTo(5000);
    const jump = calls[5].options;
    assert.equal(jump.id, options.id);
    assert.equal(jump.first + jump.target, 5000);
    assert.equal(jump.rows[jump.target].id, '5000');
    assert.equal(reads.length, 900);
    await transport.onMessage({ kind: 'select', revision: 5, index: 5000, id: '5000' });
    await records.reload([{ id: 'star', title: 'Starred' }]);
    await transport.onMessage({ kind: 'select', revision: 5, index: 5000, id: '5000' });
    await transport.onMessage({ kind: 'newer', revision: 5 });
    await transport.onMessage({ kind: 'select', revision: 6, index: 0, id: 'unknown' });
    await transport.onMessage({ kind: 'select', revision: 6, index: 0, id: 'star' });
    assert.deepEqual(selected, [['5000', 5000], ['star', 0]]);
    assert.equal(calls.length, 7);
    records.dispose();
    assert.ok(transport.signal.aborted);
});

test('same-turn row edits merge per index and only send changed fields', async t => {
    const { calls, element } = setup(t);
    const items = Array.from({ length: 8 }, (_, i) => ({ id: String(i), title: 'A', subtitle: 'Detail' }));
    const handle = await list.mount(element, { label: 'Tasks', items });
    const edit = index => handle.applyChange(items, { type: 'update', index });
    const pending = items.map((item, i) => {
        item.title = 'B';
        return edit(i);
    });
    items[0].title = 'A';
    delete items[1].subtitle;
    items[1].title = 'A';
    items[2].title = 'C';
    await Promise.all([...pending, edit(0), edit(1), edit(2)]);
    await Promise.all(items.map((_, i) => edit(i)));
    assert.equal(calls.length, 2);
    assert.deepEqual(calls[1].options.rows, [
        { index: 1, id: '1', subtitle: '' },
        { index: 2, id: '2', title: 'C' },
        ...items.slice(3).map(({ id }) => ({ id, index: Number(id), title: 'B' })),
    ]);
    handle.dispose();
});

test('list revisions separate same-turn edits before and after an insertion', async t => {
    const { calls, element } = setup(t);
    const items = [{ id: 'a', title: 'A' }];
    const handle = await list.mount(element, { label: 'Tasks', items });
    items[0].title = 'B';
    const before = handle.applyChange(items, { type: 'update', index: 0 });
    const next = [{ id: 'b', title: 'New' }, ...items];
    const insert = handle.applyChange(next, { type: 'insert', index: 0 });
    next[1].title = 'C';
    const after = handle.applyChange(next, { type: 'update', index: 1 });
    await Promise.all([before, insert, after]);
    assert.deepEqual(calls.slice(1).map(({ options }) => [options.action, options.revision]), [
        ['rows', 0], ['window', 1], ['rows', 1],
    ]);
    assert.deepEqual(calls[1].options.rows, [{ index: 0, id: 'a', title: 'B' }]);
    assert.equal(calls[2].options.rows[1].title, 'B');
    assert.deepEqual(calls[3].options.rows, [{ index: 1, id: 'a', title: 'C' }]);
    handle.dispose();
});

test('rich rows compare rendered output and send the columns and badge together', async t => {
    const { calls, element } = setup(t);
    const items = [{ id: 'a', unread: 1 }];
    const handle = await list.mount(element, { label: 'Chats', items, renderItem: item => ({
        type: 'row', children: [{ type: 'text', text: 'Chat' }, { type: 'badge', value: item.unread }],
    }) });
    const edit = () => handle.applyChange(items, { type: 'update', index: 0 });
    await edit();
    items[0].unread++;
    await edit();
    await edit();
    assert.equal(calls.length, 2);
    assert.deepEqual(calls[1].options.rows, [{ index: 0, id: 'a', parts: [
        { type: 'column', lines: [{ text: 'Chat', bold: false }] }, { type: 'badge', value: '2' },
    ] }]);
    handle.dispose();
});

test('disposal cancels a queued update before dispatch', async t => {
    const { calls, element } = setup(t);
    const items = [{ id: 'a', title: 'A' }];
    const handle = await list.mount(element, { label: 'Tasks', items });
    items[0].title = 'B';
    const pending = handle.applyChange(items, { type: 'update', index: 0 });
    handle.dispose();
    await assert.rejects(pending, { name: 'AbortError' });
    assert.equal(calls.length, 1);
});

test('a failed batch rejects both callers and a repeated edit while awaiting its reply', async t => {
    const { calls, element } = setup(t);
    const items = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }];
    const handle = await list.mount(element, { label: 'Tasks', items });
    const { promise, reject } = Promise.withResolvers();
    let sent = 0;
    globalThis.__crossbind_page_api.app = () => { ++sent; return promise; };
    const edit = index => handle.applyChange(items, { type: 'update', index });
    items[0].title = items[1].title = 'Updated';
    const both = [edit(0), edit(1)];
    await Promise.resolve();
    const repeated = edit(0);
    await Promise.resolve();
    reject(Error('Native failure'));
    await Promise.all([...both, repeated].map(result => assert.rejects(result, /Native failure/)));
    assert.equal(sent, 1);
    assert.ok(calls[0].transport.signal.aborted);
});

test('a matching row waits for the new window to be acknowledged', async t => {
    const { element } = setup(t);
    const items = [{ id: 'a', title: 'A' }];
    const handle = await list.mount(element, { label: 'Tasks', items });
    const { promise, reject } = Promise.withResolvers();
    let sent = 0;
    globalThis.__crossbind_page_api.app = () => { ++sent; return promise; };
    const reload = handle.reload(items);
    const repeated = handle.applyChange(items, { type: 'update', index: 0 });
    await Promise.resolve();
    reject(Error('Window failed'));
    await Promise.all([reload, repeated].map(result => assert.rejects(result, /Window failed/)));
    assert.equal(sent, 1);
});

test('row updates keep the window, revision and lazy source when the changed row is outside it', async t => {
    const { calls, element } = setup(t);
    const reads = [];
    const data = (title, offset = 0) => ({ length: 10000, at(index) {
        reads.push(index);
        return { id: String(index + offset), title };
    } });
    const handle = await list.mount(element, { label: 'Tasks', items: data('Original'), initialIndex: 5000 });
    const change = { type: 'update', index: 5000 };
    reads.length = 0;
    await handle.applyChange(data('Edited'), change);
    assert.deepEqual(reads, [5000]);
    const { options, transport } = calls[0];
    assert.deepEqual(calls[1].options, { type: 'list', id: options.id, action: 'rows', revision: 0,
        rows: [{ index: 5000, id: '5000', title: 'Edited' }] });
    await assert.rejects(handle.applyChange(data('Wrong', 1), change), /preserve row id/);
    await assert.rejects(handle.applyChange([], change), /invalid list change/);
    await assert.rejects(handle.applyChange(data('Bad'), { ...change, index: 10000 }), /invalid list change/);
    reads.length = 0;
    await handle.applyChange(data('Later'), { ...change, index: 5100 });
    assert.deepEqual(reads, []);
    assert.equal(calls.length, 2);
    await transport.onMessage({ kind: 'newer', revision: 0 });
    assert.equal(calls[2].options.rows.find(row => row.id === '5100').title, 'Later');
    assert.equal(calls[2].options.first, 4925);
    handle.dispose();
});

test('only current actions on the expected record reach the handler, even across undo and disposal', async (t) => {
    const { calls, element } = setup(t);
    const items = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }];
    const archive = { id: 'archive', title: 'Archive' };
    const events = [];
    const options = { label: 'Inbox', items, actions: [archive] };
    await assert.rejects(list.mount(element, options), /onAction/);
    await assert.rejects(list.mount(element, { ...options, onAction() {}, actions: [archive, archive] }), /duplicate/);
    await assert.rejects(list.mount(element, { ...options, onAction() {}, actions: Array(4).fill(archive) }), /three/);
    const handle = await list.mount(element, { ...options, onAction: (...args) => events.push(args) });
    const { transport } = calls[0];
    const event = { kind: 'action', action: 'archive', id: 'a', index: 0, revision: 0 };
    await transport.onMessage({ ...event, action: 'unknown' });
    await transport.onMessage({ ...event, index: 1 });
    await transport.onMessage(event);
    await handle.applyChange(items.slice(1), { type: 'remove', index: 0 });
    await handle.applyChange(items, { type: 'insert', index: 0 });
    await transport.onMessage(event);
    await transport.onMessage({ ...event, revision: 2 });
    const pending = transport.onMessage({ ...event, revision: 2 });
    handle.dispose();
    await pending;
    assert.deepEqual(events, [['archive', 'a', 0], ['archive', 'a', 0]]);
});

test('one edit validates the active range, rerenders global indices and preserves the 450 row limit', async (t) => {
    const { calls, element } = setup(t);
    const items = Array.from({ length: 10000 }, (_, index) => ({ id: String(index) }));
    const handle = await list.mount(element, {
        label: 'Inbox', items, initialIndex: 5000,
        renderItem: (item, index) => ({ type: 'row', children: [{ type: 'text', text: item.id + '/' + index }] }),
    });
    const { transport } = calls[0];
    await transport.onMessage({ kind: 'newer', revision: 0 });
    await transport.onMessage({ kind: 'older', revision: 1 });
    const inserted = items.toSpliced(5100, 0, { id: 'new' });
    await assert.rejects(handle.applyChange(inserted, { type: 'insert', index: 5000 }), /single/);
    await assert.rejects(handle.applyChange(items, { type: 'insert', index: 5100 }), /change/);
    await assert.rejects(handle.applyChange(inserted, { type: 'insert', index: -1 }), /change/);
    assert.equal(calls.length, 3);
    await handle.applyChange(inserted, { type: 'insert', index: 5100 });
    const update = calls[3].options;
    assert.deepEqual(update.edit, { type: 'insert', index: 5100 });
    assert.equal(update.rows.length, 450);
    assert.equal(update.rows[5100 - update.first].id, 'new');
    assert.equal(update.rows[5101 - update.first].parts[0].lines[0].text, '5100/5101');
    await handle.applyChange(items, { type: 'remove', index: 5100 });
    await handle.applyChange(items.slice(1), { type: 'remove', index: 0 });
    const last = calls[5].options;
    assert.equal(last.first, update.first - 1);
    assert.equal(last.rows[0].id, String(update.first));
    await transport.onMessage({ kind: 'newer', revision: 5 });
    assert.equal(calls[6].options.rows[0].id, String(update.first + 450));
    handle.dispose();
});

test('a single insert followed by removing the last row returns to an empty list', async (t) => {
    const { calls, element } = setup(t);
    const handle = await list.mount(element, { label: 'Inbox', items: [] });
    await handle.applyChange([{ id: 'a', title: 'A' }], { type: 'insert', index: 0 });
    await handle.applyChange([], { type: 'remove', index: 0 });
    assert.deepEqual(calls[2].options.rows, []);
    assert.equal(calls[2].options.target, 0);
    handle.dispose();
});

test('renderItem compiles only the loaded records, keeping custom data and callbacks in JS', async (t) => {
    const { calls, element } = setup(t);
    const rendered = [];
    const selected = [];
    const records = await list.mount(element, {
        label: 'Inbox',
        initialIndex: 5000,
        items: { length: 10000, at: index => ({ id: String(index), name: 'Ada', secret: 'private' }) },
        renderItem(item, index) {
            rendered.push(index);
            return { type: 'row', children: [
                { type: 'image', src: '/assets/ada.png', radius: 24 },
                { type: 'column', children: [
                    { type: 'text', text: item.name, bold: true },
                    { type: 'text', text: String(index) },
                ] },
                { type: 'badge', value: 7 },
            ] };
        },
        onSelect: (id, index) => selected.push([id, index]),
    });
    const { options, transport } = calls[0];
    assert.equal(rendered.length, 150);
    assert.equal(rendered[0], 4925);
    assert.deepEqual(options.rows[75], { id: '5000', parts: [
        { type: 'image', src: 'assets/ada.png', radius: 24 },
        { type: 'column', lines: [{ text: 'Ada', bold: true }, { text: '5000', bold: false }] },
        { type: 'badge', value: '7' },
    ] });
    assert.equal('renderItem' in options, false);
    await transport.onMessage({ kind: 'newer', revision: 0 });
    assert.equal(rendered.length, 300);
    assert.equal(rendered[150], 5075);
    await transport.onMessage({ kind: 'select', revision: 1, index: 5075, id: '5075' });
    assert.deepEqual(selected, [['5075', 5075]]);
    await assert.rejects(records.reload([{ id: 'bad', name: '' }]), /text/);
    await records.reload([{ id: 'star', name: 'Grace' }]);
    assert.equal(calls[2].options.rows[0].parts[1].lines[0].text, 'Grace');
    records.dispose();
});

test('unsupported row layouts and paths fail before crossing the bridge', async (t) => {
    const { calls, element } = setup(t);
    const line = { type: 'text', text: 'Hello' };
    const image = { type: 'image', src: 'avatar.jpg' };
    const badge = { type: 'badge', value: 3 };
    const options = { label: 'Inbox', items: [{ id: 'a' }] };
    await assert.rejects(list.mount(element, { ...options, renderItem: true }), /renderItem/);
    for (const children of [
        [], [badge], [line, line, line], [line, image, image], [line, badge, badge],
        [{ type: 'column', children: [line, line, line] }], [{ type: 'row', children: [line] }],
        [{ ...line, bold: 1 }], [line, { ...badge, value: -1 }], [line, { ...image, radius: 25 }],
        ...['../a.jpg', '/assets/../a.jpg', '//host/a.jpg', 'https://host/a.png', 'a.svg',
            'assets/%2e%2e/a.png', 'data:image/png;base64,abc'].map(src => [line, { ...image, src }]),
    ]) {
        await assert.rejects(list.mount(element, { ...options, renderItem: () => ({ type: 'row', children }) }), /native-ui/);
    }
    assert.equal(calls.length, 0);
});

test('non-aligned list windows stay contiguous at page edges and the largest supported index', () => {
    let seed = 47;
    for (const length of [0, 1, 149, 150, 151, 299, 300, 301, 449, 450, 451, 10000, 0x7fffffff]) {
        const source = { length, rows: (from, to) => Array.from({ length: to - from }, (_, i) => from + i) };
        for (const index of new Set([0, Math.floor(length / 2), Math.max(0, length - 1)])) {
            const { initial, change } = list.createWindow(source, index);
            assert.equal(initial.first + initial.target, index);
            let rows = initial.rows;
            for (let step = 0; step < 300; step++) {
                seed = (seed * 16807) % 2147483647;
                const delta = change(seed % 2 ? 'older' : 'newer');
                rows = delta.older ? delta.rows.concat(rows.slice(0, rows.length - delta.trim))
                    : rows.slice(delta.trim).concat(delta.rows);
                assert.ok(rows.length <= 450 && rows.every((id, i) => id === delta.first + i && id < length));
                assert.equal(delta.more, delta.first > 0);
                assert.equal(delta.newer, delta.first + rows.length < length);
            }
        }
    }
});

test('an aborted list ignores a selection already queued by the host', async (t) => {
    const { calls, element } = setup(t);
    const controller = new AbortController();
    const selected = [];
    await list.mount(element, {
        label: 'Records', items: [{ id: 'one', title: 'First' }], signal: controller.signal,
        onSelect: id => selected.push(id),
    });
    const pending = calls[0].transport.onMessage({ kind: 'select', index: 0, id: 'one', revision: 0 });
    controller.abort();
    await pending;
    assert.deepEqual(selected, []);
    assert.ok(calls[0].transport.signal.aborted);
});

test('duplicate keys spanning two pages close the list before the ambiguous batch is sent', async (t) => {
    const { calls, element } = setup(t);
    const errors = [];
    const previous = globalThis.reportError;
    globalThis.reportError = error => errors.push(error);
    t.after(() => {
        if (previous) globalThis.reportError = previous;
        else delete globalThis.reportError;
    });
    await list.mount(element, {
        label: 'Records', items: { length: 151, at: i => ({ id: String(i % 150), title: String(i) }) },
    });
    await calls[0].transport.onMessage({ kind: 'newer', revision: 0 });
    assert.match(errors[0].message, /duplicate/);
    assert.ok(calls[0].transport.signal.aborted);
    assert.equal(calls.length, 1);
});

test('empty lists can reload, invalid data and out-of-range jumps do not replace a list', async (t) => {
    const { calls, element } = setup(t);
    const item = { id: 'a', title: 'Title' };
    await assert.rejects(list.mount(element, { label: 'Rows', items: [item, item] }), /duplicate/);
    await assert.rejects(list.mount(element, { label: 'Rows', items: [{ ...item, title: '' }] }), /text/);
    await assert.rejects(list.mount(element, { label: 'Rows', items: { length: Infinity } }), /length/);
    assert.throws(() => list.createWindow({ length: 10, rows: () => [] }), /batch/);
    const records = await list.mount(element, { label: 'Rows', items: [] });
    assert.deepEqual(calls[0].options.rows, []);
    await records.reload([item]);
    await assert.rejects(records.scrollTo(1), /index/);
    await assert.rejects(records.reload([item, item]), /duplicate/);
    await records.scrollTo(0);
    assert.equal(calls.length, 3);
    assert.equal(calls[2].options.rows[0].id, 'a');
    records.dispose();
});

test('native anchors retain only the newest position while a placement is pending', async t => {
    const { calls, element, tick, events } = setup(t);
    const input = await textInput.mount(element, { label: 'Query' });
    const gate = Promise.withResolvers();
    const original = globalThis.__crossbind_page_api.app;
    globalThis.__crossbind_page_api.app = (...args) => {
        original(...args);
        return gate.promise;
    };
    for (let i = 1; i <= 30; i++) {
        element.top = 60 + i;
        events.dispatchEvent(new Event('scroll'));
        tick();
    }
    const positions = () => calls.slice(1).map(call => call.options.y);
    assert.deepEqual(positions(), [61]);
    gate.resolve();
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(positions(), [61, 90]);
    input.dispose();
});

test('a pending frame supersedes an older deferred placement before the reply', async t => {
    const { calls, element, tick } = setup(t);
    const input = await textInput.mount(element, { label: 'Query' });
    const gate = Promise.withResolvers();
    const original = globalThis.__crossbind_page_api.app;
    globalThis.__crossbind_page_api.app = (...args) => {
        original(...args);
        return gate.promise;
    };
    element.top = 80;
    tick();
    element.top = 90;
    input.refresh();
    tick();
    element.top = 80;
    input.refresh();
    gate.resolve();
    await new Promise(resolve => setImmediate(resolve));
    tick();
    assert.deepEqual(calls.slice(1).map(call => call.options.y), [80]);
    input.dispose();
});

test('errors release native anchors without draining queued positions', async t => {
    const { calls, element, tick } = setup(t);
    const input = await textInput.mount(element, { label: 'Query' });
    const errors = [];
    const previous = globalThis.reportError;
    globalThis.reportError = error => errors.push(error);
    t.after(() => { globalThis.reportError = previous; });
    const gate = Promise.withResolvers();
    let count = 0;
    globalThis.__crossbind_page_api.app = () => { ++count; return gate.promise; };
    element.top = 70;
    tick();
    element.top = 80;
    input.refresh();
    tick();
    const failure = Error('Host closed');
    gate.reject(failure);
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(errors, [failure]);
    assert.ok(calls[0].transport.signal.aborted);
    assert.equal(count, 1);
});

test('focus and visibility skip the placement queue, old replies never restore a position', async t => {
    const { calls, element, tick } = setup(t);
    const input = await textInput.mount(element, { label: 'Query' });
    const gates = [];
    const original = globalThis.__crossbind_page_api.app;
    globalThis.__crossbind_page_api.app = (...args) => {
        const result = original(...args);
        if (args[0] !== 'native-ui.resize') return result;
        const gate = Promise.withResolvers();
        gates.push(gate);
        return gate.promise;
    };
    function scroll(top) {
        element.top = top;
        input.refresh();
        tick();
    }
    scroll(80);
    scroll(81);
    scroll(82);
    await input.focus();
    assert.deepEqual(calls.slice(1).map(call => call.options.action ?? call.options.y), [80, 82, 'focus']);
    scroll(83);
    element.checkVisibility = () => false;
    scroll(84);
    assert.equal(calls.at(-1).options.height, 0);
    element.checkVisibility = () => true;
    scroll(85);
    scroll(86);
    assert.equal(calls.at(-1).options.y, 85);
    for (const gate of gates.slice(0, -1).reverse()) gate.resolve();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(calls.at(-1).options.y, 85);
    input.dispose();
    gates.at(-1).resolve();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(calls.length, 6);
});

test('mount controls geometry and identity, coalesces layout changes and detaches on removal', async (t) => {
    const { calls, element, events, tick } = setup(t);
    const view = await views.mount('sample', element, { props: { id: 'other', width: 9000 } });
    await assert.rejects(views.mount('sample', element), /in use/);
    assert.equal(calls[0].options.width, 90);
    const id = calls[0].options.id;
    assert.notEqual(id, 'other');
    tick();
    assert.equal(calls.length, 1);
    element.top = 30;
    events.dispatchEvent(new Event('scroll'));
    element.top = 20;
    view.refresh();
    tick();
    assert.equal(calls.length, 2);
    assert.equal(calls[1].options.y, 20);
    assert.equal(calls[1].options.id, id);
    element.checkVisibility = () => false;
    view.refresh();
    tick();
    assert.equal(calls[2].options.height, 0);
    element.isConnected = false;
    view.refresh();
    assert.ok(calls[0].transport.signal.aborted);
    view.dispose();
    assert.throws(() => view.update({}), /abort/i);
});

test('field events preserve native text, commands target the correct instance, pagehide releases both', async (t) => {
    const { calls, element, events } = setup(t);
    const changes = [];
    const first = await textInput.mount(element, { label: 'First', onMessage: (event) => changes.push(event) });
    const other = await textInput.mount({ ...element }, { label: 'Second' });
    calls[0].transport.onMessage({ kind: 'change', value: 'İstanbul 🌙' });
    assert.deepEqual(changes, [{ kind: 'change', value: 'İstanbul 🌙' }]);
    assert.equal(calls.length, 2);
    await other.setValue('two');
    await first.submit();
    assert.equal(calls[2].options.id, calls[1].options.id);
    assert.equal(calls[3].options.id, calls[0].options.id);
    assert.notEqual(calls[2].options.id, calls[3].options.id);
    events.dispatchEvent(new Event('pagehide'));
    assert.ok(calls.slice(0, 2).every((call) => call.transport.signal.aborted));
});

test('setup failure and cancellation before ready free the anchor', async (t) => {
    const { element } = setup(t);
    await assert.rejects(views.mount('missing', element), /unsupported/);
    const abort = new AbortController();
    const pending = views.mount('pending', element, { signal: abort.signal });
    abort.abort();
    await assert.rejects(pending, /abort/i);
    (await views.mount('sample', element)).dispose();
});

test('screens share one native layout and retain their virtual list across bar and tree updates', async t => {
    const { calls } = setup(t);
    const abort = new AbortController();
    const selected = [];
    const options = {
        title: 'Tasks', content: Stack({ children: Text({ children: 'Count' }) }),
        tabs: [{ id: 'all', title: 'All' }, { id: 'done', title: 'Done' }],
        actions: [{ id: 'add', title: 'New' }], onSelect: event => selected.push(event.id),
    };
    const handle = await nativeScreen.mount({ ...options, list: { items: [], label: 'Rows' } }, { signal: abort.signal });
    const [root, tree, list, shown] = calls;
    assert.deepEqual(calls.map(call => call.options.type), ['screen', 'tree', 'list', 'screen']);
    assert.equal(shown.options.visible, true);
    assert.equal(root.options.hasList, true);
    assert.equal(new Set([root.options.id, tree.options.id, list.options.id]).size, 3);
    for (const child of [tree, list]) assert.equal(child.options.screenId, root.options.id);
    root.transport.onMessage({ kind: 'tab', id: 'add' });
    root.transport.onMessage({ kind: 'action', id: 'add' });
    await handle.render({ ...options, selected: 'done', title: 'Finished', content: Stack({ children: [] }),
        onSelect: event => selected.push('next:' + event.id) });
    root.transport.onMessage({ kind: 'tab', id: 'done' });
    assert.deepEqual(selected, ['add', 'next:done']);
    assert.equal(calls.at(-1).options.selected, 'done');
    await handle.list.applyChange([{ id: '1', title: 'Task' }], { type: 'insert', index: 0 });
    assert.equal(calls.at(-1).options.id, list.options.id);
    assert.equal(calls.at(-1).options.screenId, root.options.id);
    assert.equal(calls.filter(c => c.name.endsWith('.mount')).length, 3);
    assert.ok(calls.every(c => !('x' in c.options) && !('height' in c.options)));
    abort.abort();
    assert.ok([root, tree, list].every(c => c.transport.signal.aborted));
    await assert.rejects(handle.render(options), { name: 'AbortError' });
});

test('rapid screen edits never use a later keystroke as the expected value of an older render', async t => {
    const { calls } = setup(t);
    const renders = [];
    const form = value => ({
        title: 'New',
        content: Stack({ children: TextInput({
            label: 'Task', value, onChange: text => renders.push(handle.render(form(text))),
        }) }),
    });
    const handle = await nativeScreen.mount(form(''));
    const input = calls[1].transport;
    for (const value of ['1', '12', '123']) input.onMessage({ kind: 'change', event: 2, value, revision: 0 });
    await Promise.all(renders);
    const changes = calls.flatMap(c => c.options.changes ?? []);
    assert.equal(changes.at(-1).value, '123');
    for (const edit of changes) assert.equal(edit.expected, edit.value);
    handle.dispose();
});

test('screen setup rejects invalid selections and unwinds partial mounts', async t => {
    const { calls } = setup(t);
    const options = { title: 'New', content: Stack({ children: [] }) };
    const tab = { id: 'all', title: 'All' };
    await assert.rejects(nativeScreen.mount({ ...options, tabs: [tab, tab] }), /duplicate/);
    await assert.rejects(nativeScreen.mount({ ...options, tabs: [tab], selected: 'x' }), /unknown tab/);
    await assert.rejects(nativeScreen.mount({ ...options, tabs: [tab] }), /selection handler/);
    assert.equal(calls.length, 0);
    await assert.rejects(nativeScreen.mount({ ...options, list: { label: '', items: [] } }));
    assert.equal(calls.length, 2);
    assert.ok(calls.every(c => c.transport.signal.aborted));
});

test('a hidden screen follows the stack without an anchor measurement', async t => {
    const { stack, screens, calls, events } = stackFixture(t);
    const route = screens[1];
    route.contains = node => node === route;
    await nativeScreen.mount({
        title: 'Draft', content: Stack({ children: [] }),
        list: { label: 'Rows', items: [{ id: '1', title: 'First' }] },
    }, { route });
    assert.equal(calls.length, 3);
    await stack.push('draft');
    assert.equal(calls.at(-1).options.visible, true);
    await stack.push('review');
    assert.equal(calls.at(-1).options.visible, false);
    stack.back();
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(calls.at(-1).options.visible, true);
    assert.equal(calls.filter(c => c.options.type === 'list').length, 1);
    assert.equal(calls[2].transport.signal.aborted, false);
    await stack.replace('home');
    assert.equal(calls.at(-1).options.visible, false);
    events.dispatchEvent(new Event('pagehide'));
    assert.ok(calls.slice(0, 3).every(c => c.transport.signal.aborted));
    stack.dispose();
});

function stackFixture(t, options) {
    const { calls, events, element, tick } = setup(t, options);
    const screens = ['home', 'draft', 'review', 'more', 'last'].map(id => ({
        id, isConnected: true, scrollTop: 0, scrollLeft: 0, hidden: true,
    }));
    const trail = [{ state: { external: 42 }, hash: '' }];
    location.hash = '';
    history.state = trail[0].state;
    history.replaceState = (state, _, hash) => {
        trail[trail.length - 1] = { state, hash };
        history.state = state;
        location.hash = hash;
    };
    history.pushState = (state, _, hash) => {
        trail.push({});
        history.replaceState(state, '', hash);
    };
    history.back = () => {
        assert.ok(trail.length > 1);
        trail.pop();
        location.hash = trail.at(-1).hash;
        history.state = trail.at(-1).state;
        events.dispatchEvent(new Event('popstate'));
    };
    const stack = navigationStack(screens, { predictive: true });
    return { calls, stack, screens, trail, events, element, tick };
}

async function checkNativeCover(t, platform) {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, screens, events, tick } = stackFixture(t);
    globalThis.__crossbind_device.platform = platform;
    const [home, draft] = screens;
    for (const route of [home, draft]) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    const original = globalThis.__crossbind_page_api.app;
    const show = Promise.withResolvers();
    const hide = Promise.withResolvers();
    const covers = [];
    globalThis.__crossbind_page_api.app = (method, options, transport) => {
        if (method === 'native-ui.cover') {
            covers.push(transport.signal);
            if (covers.length === 1) setTimeout(() => transport.onMessage('ready'), 250);
            else transport.onMessage('ready');
            return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
        }
        if (method === 'native-ui.update' && options.type === 'screen')
            return options.visible ? show.promise : hide.promise;
        return original(method, options, transport);
    };
    const turn = () => new Promise(resolve => setImmediate(resolve));
    const moving = stack.push('draft');
    await turn();
    assert.equal(stack.current, 'home');
    t.mock.timers.tick(250);
    await turn();
    assert.equal(stack.current, 'draft');
    assert.equal(covers[0].aborted, false);
    show.resolve();
    await turn();
    // The capture used most of its budget. The second visibility update
    // can still be in flight when the original deadline passes.
    t.mock.timers.tick(100);
    await turn();
    assert.equal(covers[0].aborted, false);
    hide.resolve();
    await turn();
    assert.equal(covers[0].aborted, true);
    await moving;

    // The next route is HTML. Its pixels still have to land before the fade.
    const mixed = stack.push('review');
    await turn();
    assert.equal(covers[1].aborted, false);
    tick();
    await mixed;
    assert.equal(covers[1].aborted, true);
    events.dispatchEvent(new Event('pagehide'));
    stack.dispose();
}

for (const platform of ['ios', 'android']) {
    test(`${platform} releases the cover after both native roots acknowledge visibility, without a web frame`,
        t => checkNativeCover(t, platform));
}

test('a stalled cover, visibility update or web paint cannot keep navigation busy', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, screens, events } = stackFixture(t);
    const [home] = screens;
    home.contains = node => node === home;
    await nativeScreen.mount({ title: home.id, content: Stack({ children: [] }) }, { route: home });
    const original = globalThis.__crossbind_page_api.app;
    const turn = () => new Promise(resolve => setImmediate(resolve));
    let cover;
    let blocked = false;
    globalThis.__crossbind_page_api.app = (method, options, transport) => {
        if (method === 'native-ui.cover') {
            cover = transport;
            return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
        }
        if (blocked && method === 'native-ui.update') return new Promise(() => {});
        return original(method, options, transport);
    };
    const missed = stack.push('draft');
    await turn();
    t.mock.timers.tick(300);
    await missed;
    assert.equal(cover.signal.aborted, true);
    assert.equal(stack.current, 'draft');
    cover.onMessage('ready');

    // A late cover gets a separate but bounded wait, including when rAF stops.
    for (const id of ['home', 'draft']) {
        blocked = id === 'home';
        const moving = stack.replace(id);
        await turn();
        t.mock.timers.tick(240);
        cover.onMessage('ready');
        await turn();
        t.mock.timers.tick(299);
        assert.equal(cover.signal.aborted, false);
        t.mock.timers.tick(1);
        await moving;
        assert.equal(cover.signal.aborted, true);
        assert.equal(stack.current, id);
    }
    const leaving = stack.replace('home');
    await turn();
    cover.onMessage('ready');
    await turn();
    events.dispatchEvent(new Event('pagehide'));
    await leaving;
    assert.equal(cover.signal.aborted, true);
    stack.dispose();
});

test('Android sends native visibility with a reuse-only cover and holds it until both roots settle', async t => {
    const { stack, screens, events } = stackFixture(t);
    for (const route of screens.slice(0, 2)) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    const original = globalThis.__crossbind_page_api.app;
    const updates = [];
    const shown = Promise.withResolvers();
    const hidden = Promise.withResolvers();
    let cover, preview;
    globalThis.__crossbind_page_api.app = (name, options, transport) => {
        if (name === 'native-ui.predictive') {
            preview = options;
            transport.onMessage(options.reuseOnly ? 'reusable' : 'ready');
        } else if (name === 'native-ui.cover') {
            cover = { options, ...transport };
        } else if (name === 'native-ui.update' && options.type === 'screen') {
            updates.push(options.visible);
            return options.visible ? shown.promise : hidden.promise;
        } else return original(name, options, transport);
        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
    };
    const turn = () => new Promise(resolve => setImmediate(resolve));
    const moving = stack.push('draft');
    await turn();
    assert.deepEqual(updates, [false, true]);
    assert.ok(preview.captureId);
    assert.deepEqual(cover.options, { captureId: preview.captureId, reuseOnly: true });
    cover.onMessage('ready');
    shown.resolve();
    await turn();
    assert.equal(cover.signal.aborted, false);
    hidden.resolve();
    await moving;
    assert.equal(cover.signal.aborted, true);

    // A WebView destination still needs the composed frame before its DOM changes.
    const mixed = stack.push('review');
    await turn();
    assert.equal(stack.current, 'draft');
    assert.deepEqual(cover.options, { captureId: preview.captureId });
    stack.dispose();
    await mixed;
    assert.equal(cover.signal.aborted, true);
    events.dispatchEvent(new Event('pagehide'));
});

test('a pending reuse-only cover stays bounded when the roots update first', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, screens, events } = stackFixture(t);
    for (const route of screens.slice(0, 2)) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    const original = globalThis.__crossbind_page_api.app;
    let cover;
    globalThis.__crossbind_page_api.app = (name, options, transport) => {
        if (name === 'native-ui.predictive') transport.onMessage('reusable');
        else if (name === 'native-ui.cover') cover = transport;
        else return original(name, options, transport);
        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
    };
    const moving = stack.push('draft');
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(stack.current, 'draft');
    assert.equal(cover.signal.aborted, false);
    t.mock.timers.tick(300);
    await moving;
    assert.equal(cover.signal.aborted, true);
    cover.onMessage('ready');
    assert.equal(stack.current, 'draft');
    events.dispatchEvent(new Event('pagehide'));
    stack.dispose();
});

test('Android pairs the cover only with the preview prepared for the same push', async t => {
    const { stack, screens, calls, events } = stackFixture(t);
    for (const route of screens.slice(0, 3)) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    const original = globalThis.__crossbind_page_api.app;
    const covers = [];
    let unavailable = false;
    globalThis.__crossbind_page_api.app = (method, options, transport) => {
        if (method === 'native-ui.cover') covers.push(options.captureId);
        if (unavailable && method === 'native-ui.predictive') return null;
        return original(method, options, transport);
    };
    await stack.push('draft');
    await stack.push('review');
    const previews = calls.filter(c => c.name === 'native-ui.predictive');
    assert.ok(covers[0] && covers[1] && covers[0] !== covers[1]);
    assert.deepEqual(covers, previews.map(c => c.options.captureId));
    stack.back();
    await new Promise(resolve => setImmediate(resolve));
    await stack.replace('home');
    unavailable = true;
    await stack.push('review');
    assert.deepEqual(covers.slice(2), [undefined, undefined, undefined]);
    events.dispatchEvent(new Event('pagehide'));
    stack.dispose();
});

test('mixed navigation waits for native placement before releasing a single page cover', async t => {
    const { stack, screens, calls, element, tick } = stackFixture(t);
    screens[0].contains = node => node === element;
    element.checkVisibility = () => !screens[0].hidden;
    const handle = await views.mount('native-ui', element, { props: { type: 'text' } });
    const original = globalThis.__crossbind_page_api.app;
    const resize = Promise.withResolvers();
    let cover;
    globalThis.__crossbind_page_api.app = (method, options, transport) => {
        if (method === 'native-ui.cover') {
            cover = transport;
            return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
        }
        const result = original(method, options, transport);
        return method === 'native-ui.resize' ? resize.promise : result;
    };
    document.startViewTransition = () => assert.fail('the DOM must not animate separately');
    const turn = () => new Promise(resolve => setImmediate(resolve));
    const moving = stack.push('draft');
    await turn();
    assert.equal(stack.current, 'home');
    cover.onMessage('ready');
    await turn();
    assert.equal(stack.current, 'draft');
    assert.equal(calls.at(-1).options.height, 0);
    assert.equal(cover.signal.aborted, false);
    resize.resolve();
    await turn();
    tick();
    await moving;
    assert.equal(cover.signal.aborted, true);
    globalThis.matchMedia = () => ({ matches: true });
    globalThis.__crossbind_page_api.app = original;
    stack.back();
    assert.equal(stack.current, 'home');
    assert.equal(calls.at(-1).options.height, 30);
    assert.equal(calls.filter(c => c.name === 'native-ui.cover').length, 0);
    handle.dispose();
    stack.dispose();
});

test('unavailable page capture uses the same placement without interrupting navigation', async t => {
    const { stack, screens, calls, element } = stackFixture(t);
    screens[1].contains = node => node === element;
    element.checkVisibility = () => !screens[1].hidden;
    const handle = await views.mount('native-ui', element, { props: { type: 'text' } });
    await stack.push('draft');
    assert.equal(stack.current, 'draft');
    assert.ok(calls.find(c => c.name === 'native-ui.cover').transport.signal.aborted);
    assert.equal(calls.at(-1).options.height, 30);
    handle.dispose();
    stack.dispose();
});

test('nested previews commit once, preserve a covered screen and do not leave the root', async t => {
    const { calls, stack, screens } = stackFixture(t);
    globalThis.__crossbind_device.platform = 'ios';
    assert.equal(stack.current, 'home');
    await stack.push('draft');
    screens[1].scrollTop = 380;
    await stack.push('review');
    screens[1].scrollTop = 0;
    assert.equal(stack.depth, 2);
    assert.equal(history.state.external, 42);
    assert.equal(calls[0].transport.signal.aborted, false);
    calls[0].transport.onMessage('commit');
    calls[1].transport.onMessage('cancel');
    assert.equal(stack.current, 'review');
    calls[1].transport.onMessage('commit');
    calls[1].transport.onMessage('commit');
    assert.equal(stack.current, 'draft');
    assert.equal(screens[1].scrollTop, 380);
    assert.equal(calls[1].transport.signal.aborted, true);
    calls[0].transport.onMessage('commit');
    assert.equal(stack.current, 'home');
    assert.equal(stack.depth, 0);
    stack.back();
    stack.dispose();
});

test('the preview budget is bounded and replacing a screen keeps its parent', async t => {
    const { stack, calls, trail, events } = stackFixture(t);
    for (const id of ['draft', 'review', 'more', 'last']) await stack.push(id);
    assert.deepEqual(calls.map(call => call.transport.signal.aborted), [true, false, false, false]);
    await stack.replace('home');
    assert.equal(trail.length, 5);
    stack.back();
    assert.equal(stack.current, 'more');
    await assert.rejects(stack.push('invalid'), /unknown screen/);
    events.dispatchEvent(new Event('pagehide'));
    assert.ok(calls.every(call => call.transport.signal.aborted));
    stack.dispose();
});

test('an interrupted Android preview gets one capture deadline after frame commit', async t => {
    t.mock.timers.enable({ apis: ['setTimeout', 'Date'], now: 1_800_000_000_000 });
    const { stack, calls } = stackFixture(t, { pendingPreview: true });
    const push = stack.push('draft');
    const preview = calls[0].transport;
    assert.equal(calls[0].options.notifyAt, Date.now() + 150);
    t.mock.timers.tick(210);
    // Queueing on the way to Android counts, even when native setup was quick.
    assert.ok(Date.now() > calls[0].options.notifyAt);
    preview.onMessage('capturing');
    preview.onMessage('commit');
    assert.equal(stack.depth, 1);
    t.mock.timers.tick(170);
    assert.equal(preview.signal.aborted, false);
    preview.onMessage('reusable');
    await push;
    assert.equal(stack.current, 'draft');
    t.mock.timers.tick(500);
    assert.equal(preview.signal.aborted, false);
    preview.onMessage('commit');
    assert.equal(stack.current, 'home');
    stack.dispose();
});

test('a timed out Android preview cannot restart capture or extend its deadline twice', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, calls, events, screens } = stackFixture(t, { pendingPreview: true });
    // Each transition includes web content and still has the extended budget.
    const route = screens[1];
    route.contains = node => node === route;
    await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    const previews = () => calls.filter(c => c.name === 'native-ui.predictive');
    const first = stack.push('draft');
    t.mock.timers.tick(300);
    await first;
    assert.equal(previews()[0].transport.signal.aborted, true);
    assert.equal(stack.current, 'draft');
    const next = stack.push('review');
    const preview = previews()[1].transport;
    t.mock.timers.tick(200);
    preview.onMessage('capturing');
    t.mock.timers.tick(200);
    assert.equal(preview.signal.aborted, false);
    preview.onMessage('capturing');
    t.mock.timers.tick(100);
    assert.equal(preview.signal.aborted, true);
    await next;
    assert.equal(calls.some(c => c.name === 'native-ui.cover'), false);
    preview.onMessage('reusable');
    preview.onMessage('commit');
    assert.equal(stack.current, 'review');
    assert.equal(stack.depth, 2);
    events.dispatchEvent(new Event('pagehide'));
    stack.dispose();
});

async function pendingNativeStack(t, count = 2) {
    const { stack, screens, calls } = stackFixture(t, { pendingPreview: true });
    for (const route of screens.slice(0, count)) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    return { stack, calls };
}

test('Android opens the next native screen after one fade even when capture reports progress', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, calls } = await pendingNativeStack(t, 3);
    const previews = () => calls.filter(c => c.name === 'native-ui.predictive');
    const first = stack.push('draft');
    const parent = previews()[0];
    assert.equal(parent.options.notifyAt, 0);
    t.mock.timers.tick(179);
    parent.transport.onMessage('reusable');
    await first;
    assert.equal(stack.current, 'draft');
    assert.equal(calls.find(c => c.name === 'native-ui.cover').options.captureId, parent.options.captureId);

    const next = stack.push('review');
    const preview = previews()[1].transport;
    t.mock.timers.tick(140);
    preview.onMessage('capturing');
    t.mock.timers.tick(39);
    assert.equal(preview.signal.aborted, false);
    assert.equal(stack.current, 'draft');
    t.mock.timers.tick(1);
    await next;
    assert.equal(preview.signal.aborted, true);
    assert.equal(parent.transport.signal.aborted, true);
    const covers = calls.filter(c => c.name === 'native-ui.cover');
    assert.equal(covers.length, 2);
    assert.deepEqual(covers[1].options, { captureId: previews()[1].options.captureId, reuseOnly: true });
    preview.onMessage('reusable');
    preview.onMessage('commit');
    parent.transport.onMessage('commit');
    assert.equal(stack.current, 'review');
    assert.equal(stack.depth, 2);
    stack.dispose();
});

test('Android can claim a prepared preview while switching roots after the JS deadline', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, calls } = await pendingNativeStack(t);
    const original = globalThis.__crossbind_page_api.app;
    const visibility = Promise.withResolvers();
    const updates = [];
    let cover;
    globalThis.__crossbind_page_api.app = (name, options, transport) => {
        if (name === 'native-ui.cover') {
            cover = { options, ...transport };
            return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
        }
        if (name === 'native-ui.update') {
            updates.push(options.visible);
            return visibility.promise;
        }
        return original(name, options, transport);
    };
    const moving = stack.push('draft');
    const preview = calls.find(c => c.name === 'native-ui.predictive');
    t.mock.timers.tick(180);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(stack.current, 'draft');
    assert.deepEqual(updates, [false, true]);
    assert.deepEqual(cover.options, { captureId: preview.options.captureId, reuseOnly: true });
    preview.transport.onMessage('reusable');
    preview.transport.onMessage('commit');
    assert.equal(stack.current, 'draft');
    cover.onMessage('ready');
    visibility.resolve();
    await moving;
    assert.equal(cover.signal.aborted, true);
    assert.equal(preview.transport.signal.aborted, false);
    preview.transport.onMessage('commit');
    assert.equal(stack.current, 'home');
    stack.dispose();
});

test('a missing Android claim response cannot delay a switch or revive a stale callback', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, calls } = await pendingNativeStack(t);
    const original = globalThis.__crossbind_page_api.app;
    let cover;
    globalThis.__crossbind_page_api.app = (name, options, transport) => {
        if (name !== 'native-ui.cover') return original(name, options, transport);
        cover = transport;
        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
    };
    const moving = stack.push('draft');
    const preview = calls.find(c => c.name === 'native-ui.predictive').transport;
    t.mock.timers.tick(180);
    await moving;
    assert.equal(cover.signal.aborted, true);
    assert.equal(preview.signal.aborted, true);
    cover.onMessage('ready');
    preview.onMessage('reusable');
    preview.onMessage('commit');
    assert.equal(stack.current, 'draft');
    stack.dispose();
});

test('a second push abandons an unconfirmed Android cover without cancelling its successor', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, calls } = await pendingNativeStack(t, 3);
    const original = globalThis.__crossbind_page_api.app;
    let cover;
    globalThis.__crossbind_page_api.app = (name, options, transport) => {
        if (name === 'native-ui.cover' && !cover) {
            cover = transport;
            return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
        }
        if (name === 'native-ui.update' && cover && !cover.signal.aborted) return new Promise(() => {});
        return original(name, options, transport);
    };
    const first = stack.push('draft');
    t.mock.timers.tick(180);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(stack.current, 'draft');
    const second = stack.push('review');
    const [previous, next] = calls.filter(c => c.name === 'native-ui.predictive');
    assert.equal(previous.transport.signal.aborted, true);
    assert.equal(cover.signal.aborted, true);
    cover.onMessage('ready');
    next.transport.onMessage('reusable');
    await Promise.all([first, second]);
    previous.transport.onMessage('commit');
    assert.equal(stack.current, 'review');
    assert.equal(next.transport.signal.aborted, false);
    stack.dispose();
});

test('a frame commit message cannot extend the iOS preview deadline', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, calls, screens } = stackFixture(t, { pendingPreview: true });
    globalThis.__crossbind_device.platform = 'ios';
    for (const route of screens.slice(0, 2)) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    const push = stack.push('draft');
    const request = calls.find(c => c.name === 'native-ui.predictive');
    const preview = request.transport;
    assert.equal(request.options.notifyAt, undefined);
    t.mock.timers.tick(240);
    assert.equal(preview.signal.aborted, false);
    preview.onMessage('capturing');
    t.mock.timers.tick(60);
    assert.equal(preview.signal.aborted, true);
    await push;
    assert.equal(stack.current, 'draft');
    stack.dispose();
});

test('a failed second capture cannot expose an obsolete back callback', async t => {
    const { stack, calls } = stackFixture(t);
    await stack.push('draft');
    globalThis.__crossbind_page_api.app = () => null;
    await stack.push('review');
    assert.equal(calls[0].transport.signal.aborted, true);
    calls[0].transport.onMessage('commit');
    assert.equal(stack.current, 'review');
    stack.back();
    assert.equal(stack.current, 'draft');
    stack.dispose();
});

test('stack registration rejects duplicate, detached and nested screens before hiding content', t => {
    const { element } = setup(t);
    element.id = 'home';
    assert.throws(() => navigationStack([]), /root/);
    assert.throws(() => navigationStack([element, element]), /unique/);
    assert.throws(() => navigationStack([element, { ...element, id: 'two', isConnected: false }]), /sibling/);
    assert.throws(() => navigationStack([element, { ...element, id: 'two', parentElement: element }]), /sibling/);
    assert.equal(element.hidden, undefined);
});

test('a second tap during preparation cannot push twice or show a screen after disposal', async t => {
    const { stack, calls, trail } = stackFixture(t, { pendingPreview: true });
    const pending = stack.push('draft');
    await stack.push('review');
    assert.equal(trail.length, 2);
    stack.dispose();
    calls[0].transport.onMessage('ready');
    await pending;
    assert.equal(stack.current, 'home');
    await assert.rejects(stack.push('draft'), /disposed/);
});

test('a back during capture releases the cover and lets the same route reopen', async t => {
    const { stack, screens, events, trail } = stackFixture(t);
    const [home, draft] = screens;
    for (const route of [home, draft]) {
        route.contains = node => node === route;
        await nativeScreen.mount({ title: route.id, content: Stack({ children: [] }) }, { route });
    }
    const original = globalThis.__crossbind_page_api.app;
    const covers = [];
    globalThis.__crossbind_page_api.app = (method, options, transport) => {
        if (method !== 'native-ui.cover') return original(method, options, transport);
        covers.push(transport);
        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
    };
    const turn = () => new Promise(resolve => setImmediate(resolve));
    const first = stack.push('draft');
    await turn();
    stack.back();
    assert.equal(covers[0].signal.aborted, true);
    assert.equal(covers.length, 1);
    const reopened = stack.push('draft');
    await turn();
    await first;
    assert.equal(covers.length, 2);
    covers[0].onMessage('ready');
    await turn();
    assert.equal(stack.current, 'home');
    assert.equal(covers[1].signal.aborted, false);
    covers[1].onMessage('ready');
    await reopened;
    assert.equal(stack.current, 'draft');
    assert.equal(trail.length, 2);
    stack.back();
    await turn();
    stack.dispose();
    assert.equal(covers[2].signal.aborted, true);
    events.dispatchEvent(new Event('pagehide'));
    await turn();
});

test('a stack waits for the browser back update even when the app did not request it', async t => {
    const { stack, trail } = stackFixture(t);
    await stack.push('draft');
    const ready = Promise.withResolvers();
    document.documentElement = { dataset: {} };
    document.startViewTransition = update => ({ finished: ready.promise.then(update) });
    history.back();
    const reopen = stack.push('draft');
    assert.equal(stack.current, 'draft');
    assert.equal(trail.length, 1);
    ready.resolve();
    await reopen;
    assert.equal(stack.current, 'draft');
    assert.equal(trail.length, 2);
    stack.dispose();
});

test('a stack drops queued opens on a missed back, pagehide or disposal', async t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const { stack, events, trail } = stackFixture(t);
    await stack.push('draft');
    history.back = () => { throw new Error('blocked'); };
    assert.throws(() => stack.back(), /blocked/);
    let requests = 0;
    history.back = () => { requests++; };
    stack.back();
    stack.back();
    const ignored = stack.push('review');
    assert.equal(requests, 1);
    t.mock.timers.tick(1000);
    await ignored;
    assert.equal(stack.current, 'draft');
    stack.back();
    const hidden = stack.push('review');
    events.dispatchEvent(new Event('pagehide'));
    await hidden;
    assert.equal(requests, 2);
    assert.equal(trail.length, 2);
    await stack.push('review');
    assert.equal(stack.current, 'review');
    stack.back();
    const stale = stack.push('more');
    stack.dispose();
    await stale;
    assert.equal(requests, 3);
    assert.equal(trail.length, 3);
});

test('a visible screen accepts the next push before the previous transition finishes', async t => {
    const { stack, trail } = stackFixture(t);
    const animations = [];
    document.documentElement = { dataset: {} };
    document.startViewTransition = update => {
        const pending = Promise.withResolvers();
        animations.push(pending);
        update();
        return { finished: pending.promise, skipTransition: pending.resolve };
    };
    const turn = () => new Promise(resolve => setImmediate(resolve));
    const first = stack.push('draft');
    await turn();
    assert.equal(stack.current, 'draft');
    const second = stack.push('review');
    await turn();
    assert.equal(stack.current, 'review');
    assert.equal(trail.length, 3);
    animations[0].resolve();
    await first;
    assert.equal(document.documentElement.dataset.cbMotion, 'android-forward');
    animations[1].resolve();
    await second;
    assert.equal(document.documentElement.dataset.cbMotion, undefined);
    stack.dispose();
});

test('an interactive back releases the preview and renders once without replaying the transition', async (t) => {
    const { calls } = setup(t);
    const pages = [];
    const route = navigation((url) => pages.push(url), { predictive: true });
    await route.push('/chat');
    assert.equal(calls[0].name, 'native-ui.predictive');
    document.startViewTransition = () => assert.fail('already animated');
    calls[0].transport.onMessage('commit');
    assert.deepEqual(pages, ['/chat', '/']);
    assert.equal(calls[0].transport.signal.aborted, true);
    route.dispose();
});

test('a stalled preview falls back to normal navigation and ignores late commits', async (t) => {
    const { calls } = setup(t, { pendingPreview: true });
    const pages = [];
    const route = navigation((url) => pages.push(url), { predictive: true });
    await route.push('/chat');
    assert.ok(calls[0].transport.signal.aborted);
    calls[0].transport.onMessage('commit');
    assert.deepEqual(pages, ['/chat']);
    route.dispose();
});

test('leaving while the preview is being prepared cannot render a stale route', async (t) => {
    const { calls } = setup(t, { pendingPreview: true });
    const pages = [];
    const route = navigation((url) => pages.push(url), { predictive: true });
    const preparing = route.push('/chat');
    route.back();
    await preparing;
    assert.ok(calls[0].transport.signal.aborted);
    assert.deepEqual(pages, ['/']);
    route.dispose();
});

test('reduced motion skips the native preview', async (t) => {
    const { calls } = setup(t);
    globalThis.matchMedia = () => ({ matches: true });
    const pages = [];
    const route = navigation((url) => pages.push(url), { predictive: true });
    await route.push('/chat');
    assert.equal(calls.length, 0);
    assert.deepEqual(pages, ['/chat']);
    route.dispose();
});
