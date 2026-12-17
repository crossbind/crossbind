import { invoke, openNativeBuffer, windows } from 'crossbind/app/core';
import { textInput, list } from '@crossbind/extension-native-ui/page';

const inspect = (action = '') => invoke('a11yprobe.desktop', { action });
async function until(label, test) {
    const end = performance.now() + 3000;
    let state;
    do {
        state = await inspect();
        if (test(state)) return state;
        await new Promise(resolve => setTimeout(resolve, 30));
    } while (performance.now() < end);
    throw Error(label + ' ' + JSON.stringify({ state, visibility: document.visibilityState,
        rect: document.querySelector('[data-bench-field]')?.getBoundingClientRect(), viewport: innerWidth }));
}

// Keep the first AppKit resize response pending while the page advances.
// Check both the number of requests and the final native hit target.
async function checkPendingPlacement(input, field, aligned) {
    const host = globalThis.__crossbind_page_api ?? globalThis.Crossbind;
    const original = host.app;
    let resume;
    const gate = new Promise(resolve => { resume = resolve; });
    const moves = [];
    host.app = (name, options, transport) => {
        const result = original(name, options, transport);
        if (name !== 'native-ui.resize' || options.type !== 'text') return result;
        moves.push(options.x);
        return moves.length === 1 ? Promise.resolve(result).then(() => gate) : result;
    };
    try {
        for (let i = 1; i <= 16; i++) {
            field.style.transform = 'translateX(' + i + 'px)';
            input.refresh();
            // WebKit can suspend animation callbacks when another window covers it.
            if (document.hidden) await Promise.resolve();
            else await new Promise((resolve, reject) => {
                const timer = setTimeout(() => reject(Error('Placement frame stalled ' + document.visibilityState)), 2000);
                requestAnimationFrame(() => { clearTimeout(timer); resolve(); });
            });
        }
        if (moves.length !== 1) throw Error('Unexpected pending placements ' + moves.join(','));
        resume();
        await until('final placement', state => aligned(state) && state.hit);
        console.log('Placement ' + JSON.stringify({ visibility: document.visibilityState, moves }));
        if (moves.length !== 2 || Math.abs(moves[1] - moves[0] - 15) > 0.5)
            throw Error('Unexpected final placements ' + moves.join(','));
    } finally {
        resume();
        host.app = original;
        field.style.transform = '';
        input.refresh();
    }
    await until('placement restored', aligned);
}

// Leave the controls mounted in the child. Closing its window has to
// release the native views without touching the parent's controls.
async function checkChild(input, records) {
    await input.setValue('Child');
    await list.mount(records, {
        label: 'Bench rows', items: [{ id: 'child', title: 'Child row' }], onSelect() {},
    });
    await input.focus();
    await until('child controls', s => s.focus && s.value === 'Child' && s.rows === 1 && s.fields === 1);
    const state = await inspect('trackChild');
    if (!state.childField || !state.childTable) throw Error('Missing child views');
    // Deliberately leave both resources with the page. Closing the window
    // must stop the native worker and release the byte reservation.
    await openNativeBuffer('jobprobe.bytes', new Uint8Array(16384));
    let started;
    const ready = new Promise(resolve => { started = resolve; });
    const held = invoke('jobprobe.hold', {}, {
        onMessage(message) { if (message === 'started') started(); },
    });
    await Promise.race([ready, held.then(() => { throw Error('Worker exited early'); })]);
    await windows.set({ title: 'Child mounted' });
}

async function checkEditor(input, events) {
    const before = events.filter(event => event.kind === 'submit').length;
    const expectText = async (action, text, marked = false) => {
        const state = await inspect('edit:' + action);
        if (state.text !== text || state.marked !== marked) throw Error(action + ' editor state ' + JSON.stringify(state));
    };
    await expectText('type', 'İzmir 🧩');
    await expectText('undo', 'İstanbul');
    await expectText('redo', 'İzmir 🧩');
    await expectText('paste', 'İzmir 🧩İzmir');
    await expectText('mark', '仮', true);
    await input.submit();
    await expectText('read', '仮', true);
    await expectText('commit', '確定');
    await until('committed text', s => s.value === '確定' && events.some(e => e.kind === 'change' && e.value === '確定'));
    if (events.filter(event => event.kind === 'submit').length !== before) throw Error('Submitted marked text');
}

async function checkWindows(input, aligned, last, gtk) {
    const parent = await windows.current();
    const initial = await windows.list();
    const stopped = await invoke('jobprobe.stopped');
    const used = await invoke('jobprobe.used');
    const opened = await windows.open({ name: 'bench-child', path: '/?bench=child', width: 620, height: 420 });
    if (opened.id === parent.id) throw Error('Child reused parent');
    const child = async () => (await windows.list()).find(item => item.id === opened.id);
    try {
        const end = performance.now() + 12000;
        while ((await child())?.title !== 'Child mounted') {
            if (performance.now() > end) throw Error('Child mount timeout');
            await new Promise(resolve => setTimeout(resolve, 40));
        }
        if ((await windows.open({ name: 'bench-child' })).id !== opened.id ||
            (await windows.list()).length !== initial.length + 1) throw Error('Named child duplicated');
        if (await invoke('jobprobe.used') !== used + 16384 || await invoke('jobprobe.stopped') !== stopped)
            throw Error('Missing child resources');
        await until('parent isolation', s => s.childField && s.childTable && s.fields === 1 && s.tables === 1 &&
            s.value === 'İstanbul' && s.rows === 150 && aligned(s));
    } finally {
        await windows.close(opened.id);
        await windows.focus(parent.id);
    }
    const deadline = performance.now() + 3000;
    while (await invoke('jobprobe.stopped') !== stopped + 1 || await invoke('jobprobe.used') !== used) {
        if (performance.now() > deadline) throw Error('Worker or bytes outlived child window');
        await new Promise(resolve => setTimeout(resolve, 30));
    }
    if (await invoke('jobprobe.sum', { numbers: [21, 21] }) !== 42) throw Error('Parent worker unavailable');
    if (gtk) {
        await until('GTK child released', s => !s.childField && !s.childTable && s.fields === 1 &&
            s.tables === 1 && s.mapped && s.value === 'İstanbul' && aligned(s));
        await input.focus();
        await until('GTK parent focus', s => s.focus);
        await input.blur();
        await until('GTK parent blur', s => !s.focus);
        if (await child() || (await windows.list()).length !== initial.length) throw Error('Child is still open');
        return;
    }
    await until('child disconnected', s => !s.childAnchor && !s.childAttached && !s.childDelegate &&
        !s.editing && !s.childTable && s.fields === 1 && s.tables === 1 && s.hit);
    // Transfer text input to the remaining window and verify both the old
    // editor's lifetime and the new editor's independent value.
    await input.focus();
    await until('independent editor', s => s.focus && s.value === 'İstanbul');
    await inspect('type');
    // The system AutoFill observer can hold the first disabled control until
    // the next edit session. Check disconnection immediately on every close,
    // a strict bound between sessions and zero live fields at the end.
    const state = await until('released child data', s => !s.childEnabled && !s.childLength &&
        !s.childTable && s.focus && s.value === 'Edited name');
    console.log('AppKit remaining fields ' + state.trackedFields);
    if (state.trackedFields > 1) throw Error('Accumulating fields');
    if (last) await until('child released', s => !s.childField && !s.trackedFields);
    await input.setValue('İstanbul');
    await input.blur();
    await until('parent blur', s => !s.focus && s.hit);
    if (await child() || (await windows.list()).length !== initial.length) throw Error('Child is still open');
    const dx = parent.x > 32 ? -16 : 16;
    try {
        await windows.set({ x: parent.x + dx, y: parent.y });
        const moved = await windows.current();
        if (moved.x === parent.x) throw Error('Window did not move');
        await until('moved window', s => s.hit && aligned(s));
        console.log('AppKit windows ' + JSON.stringify({ scale: (await inspect()).scale, dx: moved.x - parent.x }));
    } finally {
        await windows.set({ x: parent.x, y: parent.y });
    }
}

async function checkClipping(box, field, aligned, gtk) {
    const scroller = document.createElement('div');
    scroller.style.cssText = 'position:fixed;inset:0;overflow:scroll';
    const spacer = document.createElement('div');
    spacer.style.height = '200vh';
    const previous = box.style.cssText;
    box.replaceWith(scroller);
    box.style.cssText = 'margin:50px 32px 0';
    scroller.append(box, spacer);
    try {
        scroller.scrollTop = 65;
        await until('clipped field', s => aligned(s) && s.y < 0 && s.visibleHeight > 0 &&
            Math.abs(s.visibleHeight - (s.height + s.y)) < 1);
        scroller.scrollTop = 100;
        await until('offscreen field', s => (gtk || aligned(s)) && s.visibleHeight === 0 && !s.hit);
        scroller.scrollTop = 0;
        await until('scroll restored', s => aligned(s) && (gtk ? s.mapped : s.hit) && s.visibleHeight === s.height);
        if (gtk) return;
        const cover = document.createElement('div');
        cover.style.cssText = 'position:absolute;inset:0';
        field.style.position = 'relative';
        field.append(cover);
        const top = await textInput.mount(cover, { label: 'Bench cover', value: 'Top' });
        try {
            await until('overlap', s => !s.hit && s.coverHit);
        } finally {
            top.dispose();
            cover.remove();
            field.style.position = '';
        }
        await until('uncovered', s => s.hit && !s.coverHit);
    } finally {
        box.style.cssText = previous;
        scroller.replaceWith(box);
    }
}

async function checkPictures(records, empty) {
    const photos = [{ id: 'a', name: 'Alpha', file: '0' }, { id: 'b', name: 'Beta', file: '1' }];
    const gallery = await list.mount(records, {
        label: 'Bench rows', items: photos, onSelect() {},
        renderItem: item => ({ type: 'row', children: [
            { type: 'image', src: '/tiles/' + item.file + '.png', radius: 5 },
            { type: 'text', text: item.name },
        ] }),
    });
    try {
        await until('thumbnail', s => s.row === 'Beta' && Math.abs(s.tile - 53) <= 2);
        const replace = file => {
            photos[1] = { ...photos[1], name: 'image ' + file, file };
            return gallery.applyChange(photos, { type: 'update', index: 1 });
        };
        await replace('missing');
        await until('no stale image', s => s.row === 'image missing' && s.tile === -1);
        await replace('1');
        await replace('0');
        await until('reused thumbnail', s => s.row === 'image 0' && s.tile >= 0 && s.tile <= 2);
    } finally { gallery.dispose(); }
    await until('gallery release', empty);
}

// AppKit updates its style mask before the transition finishes. Wait for
// stable geometry and verify the native hit target in both directions.
async function checkFullscreen(aligned) {
    const initial = await windows.current();
    const before = await inspect('select');
    if (initial.isFullscreen || before.selected !== 1) throw Error('Unexpected initial window or selection');
    const settled = async fullscreen => {
        const deadline = performance.now() + 8000;
        let stable, state, current;
        do {
            current = await windows.current();
            state = await inspect();
            const resized = fullscreen ? state.webWidth > before.webWidth : state.webWidth === before.webWidth;
            if (current.isFullscreen === fullscreen && resized && state.webWidth === innerWidth &&
                state.fields === 1 && state.tables === 1 && state.rows === before.rows &&
                state.selected === 1 && state.value === before.value && state.scale === before.scale &&
                state.hit && aligned(state)) {
                stable ??= performance.now();
                if (performance.now() - stable > 600) return state.webWidth;
            } else stable = undefined;
            await new Promise(resolve => setTimeout(resolve, 50));
        } while (performance.now() < deadline);
        throw Error('Fullscreen transition ' + JSON.stringify({ fullscreen, current, state, innerWidth }));
    };
    let width;
    try {
        await windows.set({ fullscreen: true });
        width = await settled(true);
    } finally {
        await windows.set({ fullscreen: false });
    }
    const restored = await settled(false);
    console.log('AppKit fullscreen ' + JSON.stringify({ width, restored, scale: before.scale }));
}

export async function checkDesktop(openDirectory, gtk = false, stress = false, fullscreen = false) {
    const present = state => gtk ? state.mapped : state.hit;
    const box = document.createElement('section');
    box.style.cssText = 'position:fixed;left:32px;top:50px;right:32px';
    const field = document.createElement('div');
    field.dataset.benchField = '';
    const records = document.createElement('div');
    field.style.height = gtk ? '40px' : '30px';
    records.style.height = '156px';
    box.append(field, records);
    document.body.append(box);
    const empty = state => !state.fields && !state.tables;
    const aligned = state => {
        const rect = field.getBoundingClientRect();
        return ['x', 'y', 'width', 'height'].every(key => Math.abs(rect[key] - state[key]) < 1);
    };
    const events = [];
    const mount = () => textInput.mount(field, {
        label: 'Bench input', value: 'İstanbul', onMessage: event => events.push(event),
    });
    await until('stale views', empty);
    const input = await mount();
    if (new URLSearchParams(location.search).get('bench') === 'child' && (await windows.current()).name === 'bench-child') {
        await checkChild(input, records);
        return false;
    }
    if (!sessionStorage.getItem('desktop-ui-reload')) {
        sessionStorage.setItem('desktop-ui-reload', '1');
        location.reload();
        return false;
    }
    sessionStorage.removeItem('desktop-ui-reload');
    const items = Array.from({ length: 620 }, (_, index) => ({ id: String(index), title: 'Row ' + index }));
    let selected;
    let selections = 0;
    const actions = [];
    const rows = await list.mount(records, { label: 'Bench rows', items,
        onSelect(id, index) { selected = [id, index]; selections++; },
        actions: [{ id: 'edit', title: 'Edit row' }],
        onAction(action, id, index) { actions.push([action, id, index]); },
    });
    await until('mount', s => s.fields === 1 && s.tables === 1 && s.rows === 150
        && s.value === 'İstanbul' && present(s) && aligned(s));
    if (fullscreen) {
        await checkFullscreen(aligned);
        rows.dispose();
        input.dispose();
        await until('fullscreen cleanup', empty);
        return true;
    }
    const sessions = stress ? 8 : 2;
    for (let i = 0; i < sessions; i++) await checkWindows(input, aligned, i === sessions - 1, gtk);
    await checkClipping(box, field, aligned, gtk);
    if (!gtk) await checkPendingPlacement(input, field, aligned);
    const width = field.offsetWidth;
    await inspect('resize');
    await until('window resize', s => field.offsetWidth > width && aligned(s));
    box.style.left = '60px';
    input.refresh();
    await until('move', aligned);
    await input.focus();
    await until('focus', s => s.focus && events.some(e => e.kind === 'focus'));
    if (!gtk) await checkEditor(input, events);
    const result = await invoke('jobprobe.sum', { numbers: [17, 25] });
    await input.setValue('Result ' + result);
    await until('C++ result', s => s.value === 'Result 42' && s.focus);
    await input.submit();
    await until('submit', s => !s.value && events.some(e => e.kind === 'submit' && e.value === 'Result 42'));
    await input.blur();
    await until('blur', s => !s.focus && events.some(e => e.kind === 'blur'));
    field.hidden = true;
    input.refresh();
    await until('hide', s => gtk ? !s.fields : s.hidden && !s.hit);
    field.hidden = false;
    input.refresh();
    await until('show', s => !s.hidden && aligned(s));
    items[1].title = 'Updated';
    await rows.applyChange(items, { type: 'update', index: 1 });
    await until('row update', s => s.row === 'Updated');
    await inspect('select');
    await until('selection', () => selected?.[0] === '1' && selected[1] === 1);
    if (!gtk) {
        await inspect('up');
        await until('keyboard up', s => s.selected === 0 && selected[0] === '0');
        await inspect('down');
        await until('keyboard down', s => s.selected === 1 && selected[0] === '1');
    }
    await inspect('rowMenu');
    await inspect('rowAction');
    await until('row action', () => JSON.stringify(actions) === '[["edit","1",1]]');
    await inspect('rowMenu');
    // A larger GTK model is observable before its scrollbar has a new
    // range. Drive the next gesture only when there are rows to scroll to.
    const more = s => !gtk || (s.visibleLast >= 0 && s.visibleLast + 8 < s.rows && s.extent >= s.rows * 32);
    await inspect('end');
    await until('next page', s => s.rows === 300 && more(s) && s.selected === 1);
    await inspect('rowAction');
    await inspect('end');
    await until('third page', s => s.rows === 450 && more(s));
    if (actions.length !== 1) throw Error('Action applied to a stale list');
    await inspect('end');
    await until('trim front', s => s.rows === 450 && s.selected === -1 && s.row === 'Row 151' && more(s));
    await inspect('start');
    await until('restore front', s => s.rows === 450 && s.row === 'Updated');
    await rows.scrollTo(500);
    await until('jump', s => s.rows === 150 && s.row === 'Row 426');
    await rows.reload(items.slice(0, 2));
    await until('reload', s => s.rows === 2);
    const previous = selections;
    await inspect('select');
    await until('select before insert', s => s.selected === 1 && selections === previous + 1);
    const inserted = [items[0], { id: 'added', title: 'Inserted' }, items[1]];
    await rows.applyChange(inserted, { type: 'insert', index: 1 });
    await until('insert', s => s.rows === 3 && s.row === 'Inserted' && s.selected === 2);
    await rows.applyChange(items.slice(0, 2), { type: 'remove', index: 1 });
    await until('remove', s => s.rows === 2 && s.row === 'Updated' && s.selected === 1);
    await rows.reload([items[1], items[0]]);
    await until('sort', s => s.row === 'Row 0' && s.selected === 0);
    await rows.reload([items[0]]);
    await until('filter', s => s.rows === 1 && s.selected === -1);
    if (selections !== previous + 1) throw Error('Reconciliation emitted a user selection');
    input.dispose();
    rows.dispose();
    await until('dispose', empty);
    await checkPictures(records, empty);
    const again = await mount();
    await until('remount', s => s.fields === 1 && present(s));
    again.dispose();
    await until('release', empty);
    box.remove();
    await openDirectory(false);
    await until('directory', s => s.row.startsWith('Record 2 '));
    await inspect('select');
    await until('edit', s => s.value === 'Record 2' && s.focus);
    await inspect('type');
    document.getElementById('rename').click();
    await until('save', s => s.row.startsWith('Edited name '));
    document.getElementById('jump').click();
    await until('jump to 5001', s => s.row.startsWith('Record 4927 '));
    document.getElementById('close').click();
    await until('close directory', empty);
    return true;
}
