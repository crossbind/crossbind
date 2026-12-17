import { invoke } from 'crossbind/app/core';
import { events as appEvents, menu } from 'crossbind/app';
import {
    renderer, Stack, ScrollView, Image, Text, TextInput, Button, Switch, Slider,
    DatePicker, Picker, SegmentedControl, Stepper, SearchBar, ProgressView, ActivityIndicator, Menu, ContextMenu,
} from '@crossbind/extension-native-ui/page';

const probe = (action = 'tree') => invoke('a11yprobe.desktop', { action });
async function until(label, test) {
    const end = performance.now() + 4000;
    let state;
    do {
        state = await probe();
        if (test(state)) return state;
        await new Promise(resolve => setTimeout(resolve, 30));
    } while (performance.now() < end);
    throw Error(label + ' ' + JSON.stringify(state));
}

async function checkCommands(tree, create, events) {
    const commands = [];
    const stop = appEvents.on('menu', ({ id }) => commands.push(id));
    try {
        await menu.set([{ role: 'editMenu' }, { label: 'View', items: [
            { label: 'Refresh results', id: 'refresh-results', accelerator: 'CmdOrCtrl+R' },
        ] }]);
        await probe('treePopover');
        await probe('treeContext');
        await until('context item', () => events.at(-1) === 'One');
        await probe('treeAccessibilityPress');
        await until('accessible button', () => events.at(-1) === 'press 44');
        if (events.slice(3).join(',') !== 'One,press 44') throw Error('Repeated accessibility action');
        const { syntheticFocus } = await probe('treeRefresh');
        console.log('AppKit refresh key event, synthetic focus', syntheticFocus);
        await until('refresh shortcut', () => commands.length > 0);
        if (commands.length !== 1 || commands[0] !== 'refresh-results') throw Error('Incorrect menu event');
        await tree.render(create('Edit 🧩', 45, true));
        await until('refresh results', s => s.text === 'Result 45' && s.same);
    } finally {
        stop();
        await menu.set([]);
    }
}

export async function checkTree(gtk = false) {
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:0';
    document.body.append(host);
    const events = [];
    const onChange = value => events.push(value);
    const choices = { items: ['One', 'Two'], value: 'Two', onChange };
    const create = (value, result, reversed = false, disabled = false) => {
        const input = TextInput({ label: 'Tree input', key: 'field', value, onChange, flex: 1,
            placeholder: 'Name', accessibility: { hint: 'Edit name' } });
        const button = Button({ label: 'Tree add', key: 'add', width: 110, disabled,
            onPress: () => events.push('press ' + result) });
        return Stack({ padding: 16, spacing: 8, children: [
            Text({ children: 'Result ' + result, accessibility: { label: 'Tree heading', role: 'heading' },
                nativeStyle: { fontSize: 19, fontWeight: 'bold', backgroundColor: { light: '#ffffff', dark: '#182629' },
                    color: { light: '#245479', dark: '#fbfbff' } } }),
            Stack({ direction: 'horizontal', spacing: 6, height: 30, children: reversed ? [button, input] : [input, button] }),
            Switch({ label: 'Tree switch', value: false, onChange }),
            ScrollView({ flex: 1, spacing: 6, children: [
                Image({ label: 'Tree image', src: '/tiles/' + (result === 1 ? 'missing' : result % 2) + '.png',
                    width: 48, height: 48, radius: 6 }),
                SearchBar({ label: 'Tree search', value: '', onChange }),
                Slider({ label: 'Tree slider', value: 0.5, onChange }),
                Stepper({ label: 'Tree stepper', value: 2, min: 0, max: 4, step: 2, onChange }),
                DatePicker({ label: 'Tree date', value: '2024-02-29', onChange }),
                Picker({ label: 'Tree picker', ...choices }),
                SegmentedControl({ label: 'Tree segments', ...choices }),
                Menu({ label: 'Tree menu', items: choices.items, onSelect: onChange }),
                ContextMenu({ label: 'Tree context', items: choices.items, onPress: () => {}, onSelect: onChange }),
                ProgressView({ label: 'Tree progress', value: 0.3 }),
                ActivityIndicator({ label: 'Tree activity', value: true }),
                ...Array.from({ length: 30 }, (_, i) => Text({ children: 'Scrollable ' + i })),
            ] }),
        ] });
    };
    await until('clean', s => !s.count);
    const tree = await renderer.mount(host, create('Start', 0));
    try {
        const first = await until('native controls', s => s.count === 15 && s.image === 0 && s.text === 'Result 0'
            && s.input === 'Start' && (gtk || s.size === 19) && s.before && s.hint === 'Edit name' && s.scrolling
            && Math.abs(s.width - innerWidth + 148) <= 1);
        await tree.render(create('Start', 1));
        await until('clear image', s => s.image === -1 && s.text === 'Result 1');
        await tree.render(create('Start', 2));
        await tree.render(create('Start', 3));
        await until('replace image', s => s.image === 53 && s.text === 'Result 3');
        await probe('treeType');
        await until('input event', s => s.focus && events.includes('Edit 🧩'));
        if (!gtk) {
            const editing = s => s.same && s.focus && s.selection === 2 && s.input === 'Edit 🧩';
            await probe('treeLight');
            await until('light', s => editing(s) && s.opaque && s.background === 0xffffff && s.rgb === 0x245479);
            await probe('treeDark');
            await until('dark', s => editing(s) && s.opaque && s.background === 0x182629 && s.rgb === 0xfbfbff);
            // A named appearance and the global accessibility preference are
            // independent. Check the actual resolved color pair in either case.
            const contrast = await probe('treeContrast');
            const { increaseContrast, motionReduced, voiceOver, displayCount, effective } = contrast;
            console.log('AppKit accessibility', JSON.stringify({ increaseContrast, motionReduced, voiceOver, displayCount, effective }));
            if (!contrast.contrast && !contrast.increaseContrast && contrast.effective === 'NSAppearanceNameDarkAqua') {
                console.log('AppKit high contrast unavailable, effective appearance ' + contrast.effective);
            } else await until('high contrast', s => editing(s) && (s.contrast || s.increaseContrast) &&
                s.opaque && s.background === 0x182629 && s.rgb === 0xfbfbff);
            await probe('treeRTL');
            await tree.render(create('Edit 🧩', 1));
            await until('right to left', s => s.rtl && !s.before && editing(s) && (!s.motionReduced || !s.animated));
            await probe('treeLTR');
            await tree.render(create('Edit 🧩', 2));
            await until('left to right', s => !s.rtl && s.before && editing(s) && (!s.motionReduced || !s.animated));
        }
        const result = await invoke('jobprobe.sum', { numbers: [17, 25] });
        await tree.render(create('Edit 🧩', result));
        await until('patch', s => s.text === 'Result 42' && s.same && s.focus && s.selection === 2);
        await tree.render(create('Edit 🧩', result, true));
        await until('keyed reorder', s => s.same && !s.before && s.focus && s.selection === 2);
        await probe('treePress');
        await until('button event', () => events.includes('press 42'));
        await tree.render(create('Edit 🧩', 43, true, true));
        await until('disable', s => !s.enabled && s.text === 'Result 43');
        host.style.inset = '40px';
        tree.refresh();
        await until('inline', s => Math.abs(s.width - first.width + 80) < 1 && s.same);
        await tree.render(create('Edit 🧩', 44, true));
        await probe('treePress');
        await until('new handler', () => events.includes('press 44'));
        if (JSON.stringify(events) !== JSON.stringify(['Edit 🧩', 'press 42', 'press 44']))
            throw Error('Unexpected native events ' + JSON.stringify(events));
        if (gtk) {
            await probe('treeContext');
            await until('context item', () => events.at(-1) === 'One');
        } else await checkCommands(tree, create, events);
    } finally {
        tree.dispose();
        host.remove();
    }
    await until('release', s => !s.count && !s.alive);
}
