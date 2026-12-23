export default {
    slug: 'js/native-ui',
    title: '@crossbind/extension-native-ui/page',
    description: "Native lists, forms and views on Android, iOS, Linux, macOS and Windows.",
    lede: "Native lists, forms and views on Android, iOS, Linux, macOS and Windows.",
    blocks: [
        { type: 'h2', id: 'choices', text: "Choices and forms" },
        { type: 'p', text: "Use unique string IDs. A selection returns its ID and cancellation returns `null`. Aborting the signal rejects the promise." },
        { type: 'code', file: 'choices.js', code: `import { actions, list, sheet } from '@crossbind/extension-native-ui/page';

const controller = new AbortController();
const items = [{ id: 'park', title: 'Park' }, { id: 'lake', title: 'Lake' }];
const options = { title: 'Location', items, signal: controller.signal };
await actions.show(options); // 1–10

const places = items.map((item) => ({ ...item, subtitle: 'Open until dusk' }));
await list.open({ ...options, items: places }); // 1–20,000
await sheet.present({ ...options, items: places, searchPlaceholder: 'Filter' }); // 1–20,000` },
        { type: 'p', text: "Use 1–64 parts. A form returns `{ action, values }`. A validation message keeps it open. Hidden fields keep their values and skip required checks." },
        { type: 'code', file: 'form.js', code: `import { sheet } from '@crossbind/extension-native-ui/page';

const result = await sheet.present({
    title: 'Location',
    detents: ['medium', 'large'],
    initialDetent: 'medium',
    content: [
        { type: 'text', text: 'Site details', bold: true },
        { type: 'toggle', id: 'known', label: 'Known site', value: true },
        { type: 'input', id: 'name', label: 'Name', required: true },
        { type: 'button', id: 'save', label: 'Save' },
    ],
    onChange: ({ known }, field, signal) => ({ hidden: known ? [] : ['name'] }),
    validate: ({ action, values }, signal) =>
        values.known && values.name.trim().length < 3 ? 'Enter at least three characters.' : null,
});` },
        { type: 'h2', id: 'views', text: "Mounted views" },
        { type: 'p', text: "Reserve space for the view and call `dispose()` when removing it. Available controls vary by platform. Desktop forms accept text rows without images." },
        { type: 'code', file: 'views.js', code: `import { renderer, Stack, Text, Button, list } from '@crossbind/extension-native-ui/page';

export async function mountCounter(element) {
    let count = 0;
    const tree = () => Stack({ children: [
        Text({ children: String(count) }),
        Button({ label: 'Add', onPress() {
            count++;
            return view.render(tree());
        } }),
    ] });
    const view = await renderer.mount(element, tree());
    return () => view.dispose();
}

export async function mountNotes(element, items, onSelect) {
    const rows = await list.mount(element, { label: 'Notes', items, onSelect });
    return {
        replace: next => rows.reload(next),
        jump: index => rows.scrollTo(index),
        dispose: () => rows.dispose(),
    };
}` },
        { type: 'code', file: 'screen.js', code: `import { screen, Stack, Text } from '@crossbind/extension-native-ui/page';

export async function showNote(title, body) {
    const note = await screen.mount({
        title,
        actions: [{ id: 'close', title: 'Close' }],
        onSelect: ({ id }) => { if (id === 'close') note.dispose(); },
        content: Stack({ children: [Text({ children: body })] }),
    });
    return note;
}` },
        { type: 'h2', id: 'adapters', text: 'React, Vue, Svelte' },
        { type: 'code', file: 'Note.jsx', code: `import { NativeView, Text } from '@crossbind/extension-native-ui/react';

export function Note({ title }) {
    return <NativeView style={{ height: 72 }}><Text>{title}</Text></NativeView>;
}` },
        { type: 'code', file: 'Note.vue', code: `<script setup>
import { NativeView, Text } from '@crossbind/extension-native-ui/vue';
defineProps({ title: String });
</script>
<template>
    <NativeView style="height: 72px"><Text>{{ title }}</Text></NativeView>
</template>` },
        { type: 'code', file: 'Note.svelte', code: `<script>
    import { NativeView, Text } from '@crossbind/extension-native-ui/svelte';
    let { title } = $props();
</script>
<NativeView style="height: 72px"><Text>{title}</Text></NativeView>` },
        { type: 'h2', id: 'mobile', text: "Mobile only" },
        { type: 'code', file: 'mobile.js', code: `import { haptics, keyboard, refresh } from '@crossbind/extension-native-ui/page';

export async function watch(reload, resize) {
    const stop = await refresh.onPull(async () => {
        await keyboard.dismiss();
        await reload();
        await haptics.selection();
    });
    const unsubscribe = await keyboard.onChange(({ height }) => resize(height));
    return () => { stop(); unsubscribe(); };
}` },
        { type: 'code', file: 'tabs.js', code: `import { controls } from '@crossbind/extension-native-ui/page';

export async function mountTabs(show) {
    const unmount = await controls.mount({
        tabs: [
            { id: 'home', title: 'Home', symbol: 'house' }, // symbol: iOS's SF Symbols
            { id: 'settings', title: 'Settings', symbol: 'gearshape' },
        ],
        accentColor: { light: '#166534', dark: '#7afa96' },
        keyboardResize: true, // iOS: the page ends above the keyboard, as on Android
    }, ({ id }) => show(id)); // the selected tab too, pressed again
    await controls.update({ selected: 'settings' }); // calls no listener
    await controls.update({ hidden: true }); // the page takes the tabs' room
    return unmount;
}` },
        { type: 'code', file: 'pages.js', code: `import { screenStack } from '@crossbind/extension-native-ui/page';
import '@crossbind/extension-native-ui/motion.css';

// Pages over one another from your own state, with no entry in the page's history.
const pages = screenStack();
export const open = (show, undo) => pages.push(show, undo);
// iOS's swipe from the edge and Android's Back run the same undo.
export const close = () => pages.back();` },
        { type: 'code', file: 'crossbind.config.js', code: `import app from '@crossbind/extension-app';
import nativeUI from '@crossbind/extension-native-ui';

export default {
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app(), nativeUI({
        historySwipe: false, // iOS: no swipe through the page's history; true by default
    })],
};` },
    ],
};
