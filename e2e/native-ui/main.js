import '/crossbind.js';
import { app, device, invoke } from '@crossbind/core-app-page';
import { actions, controls, haptics, keyboard, list, navigationStack, refresh, screens, sheet, textInput } from '@crossbind/extension-native-ui/page';
import '@crossbind/extension-native-ui/motion.css';
import { virtualList } from './virtual-list.js';
import { showRenderer } from './renderer.jsx';
import icon from '../../app/icon.png?url';

const $ = (selector) => document.querySelector(selector);
const status = (message) => {
    $('output').textContent = message;
    console.log(`NATIVE_UI ${message}`);
};
const error = (reason) => status(`Failed: ${reason.message}`);
addEventListener('unhandledrejection', (event) => error(event.reason));
const choices = [{ id: 'inbox', title: 'Inbox', symbol: 'tray' }, { id: 'saved', title: 'Saved', symbol: 'bookmark' }];
const start = performance.now();
const row = (i) => ({ id: String(i), title: `Record ${i + 1}` });
const standalone = import.meta.env.VITE_TASKS === '1';
const taskScreens = [$('#tasks'), $('#task-editor')];
const screensInStack = standalone ? taskScreens : [$('#home'), $('#detail'), $('#review'), ...taskScreens];
if (standalone) $('#home').hidden = true;
// An editor draft only belongs to a live session.
if (location.hash === '#task-editor') history.replaceState(history.state, '', '#tasks');
const route = navigationStack(screensInStack, { predictive: true });
let board;
function loadTasks(storage) {
    return board ??= import('./tasks/board.jsx').then(({ mountBoard }) => mountBoard(route, standalone, storage));
}
$('#open-tasks').onclick = async () => {
    await loadTasks();
    if (route.current === 'home') await route.push('tasks');
};
$('#next').onclick = () => route.push('detail');
$('#back').onclick = $('#edit-note').onclick = () => route.back();
$('#draft').onclick = () => { $('#note').value = 'Draft 42'; };
$('#review-note').onclick = $('#review-bottom').onclick = () => {
    $('#preview').textContent = $('#note').value || 'Empty note';
    return route.push('review');
};
$('#actions').onclick = async () => status(await actions.show({ title: 'Move to', items: choices }) ?? 'Cancelled');
$('#sheet').onclick = async () => status(await sheet.present({ title: 'Choose folder', items: choices }) ?? 'Cancelled');
$('#search-sheet').onclick = async () => status(await sheet.present({
    title: 'Folders', searchPlaceholder: 'Filter folders', detents: ['medium', 'large'],
    items: Array.from({ length: 80 }, (_, i) => ({ id: `folder-${i + 1}`, title: `Folder ${i + 1}` })),
}) ?? 'Cancelled');
function folderSummary(name, count) {
    return {
        type: 'row', children: [
            ...(device.platform === 'macos' ? [] : [{ type: 'image', src: avatar, radius: 12 }]),
            { type: 'column', children: [
                { type: 'text', text: name, bold: true },
                { type: 'text', text: 'Selected documents' },
            ] },
            { type: 'badge', value: count },
        ],
    };
}
$('#form-sheet').onclick = async () => {
    const result = await sheet.present({
        title: 'New folder',
        content: [
            folderSummary('Workspace', 3),
            { type: 'text', text: 'Choose a name for these documents.' },
            { type: 'input', id: 'name', label: 'Folder name', required: true },
            { type: 'toggle', id: 'pinned', label: 'Pin to favorites' },
            { type: 'button', id: 'create', label: 'Create folder' },
        ],
    });
    status(result ? `${result.action} ${result.values.name} ${result.values.pinned}` : 'Cancelled');
};
$('#rules').onclick = async () => {
    const result = await sheet.present({
        title: 'Folder rules',
        content: [
            { type: 'input', id: 'name', label: 'Folder name', required: true },
            { type: 'toggle', id: 'share', label: 'Share folder' },
            { type: 'input', id: 'alias', label: 'Shared name', required: true },
            { type: 'button', id: 'save', label: 'Save folder' },
        ],
        onChange(values, field) {
            return {
                hidden: values.share ? [] : ['alias'],
                values: field === 'share' && values.share && !values.alias ? { alias: values.name } : {},
            };
        },
        async validate({ values }, signal) {
            await new Promise(resolve => {
                const timer = setTimeout(resolve, 1200);
                signal.addEventListener('abort', () => { clearTimeout(timer); resolve(); }, { once: true });
            });
            return values.name === 'Taken' ? 'Name already taken' : null;
        },
    });
    status(result ? `Saved ${result.values.name} ${result.values.share ? result.values.alias : 'private'}` : 'Cancelled');
};
$('#list').onclick = async () => status(await list.open({
    title: 'Records', items: Array.from({ length: 10000 }, (_, i) => row(i)),
}) ?? 'Cancelled');
$('#feedback').onclick = () => haptics.selection();
$('#calendar').onclick = async () => status(await screens.open('calendar') ?? 'Cancelled');
$('#hide').onclick = () => keyboard.dismiss();
let release;
$('#web').onclick = () => {
    if (release) {
        release();
        release = undefined;
        $('#web').textContent = 'Browse 10,000 web rows';
        return;
    }
    const view = document.createElement('section');
    view.id = 'scroll';
    $('header').after(view);
    $('#web').textContent = 'Close web list';
    release = virtualList(view, 10000, 50, (node, i) => { node.textContent = row(i).title; });
};

const directoryNames = new Map();
let directory;
let session;
function closeDirectory() {
    session?.abort();
    session = undefined;
    directory = undefined;
    $('#directory').hidden = true;
    $('main').hidden = false;
}
const avatar = new URL(icon, location.href).pathname;
const adapters = {
    react: async () => (await import('./react.jsx')).showReact,
    vue: async () => (await import('./vue.js')).showVue,
    svelte: async () => (await import('./svelte.js')).showSvelte,
};
const examples = {
    widgets: async () => (await import('./widgets.jsx')).showWidgets,
    accessibility: async () => (await import('./accessibility.jsx')).showAccessibility,
    controls: async () => (await import('./controls.jsx')).showControls,
    layout: async () => (await import('./layout.jsx')).showLayout,
    styles: async () => (await import('./styles.jsx')).showStyles,
    gestures: async () => (await import('./gestures.jsx')).showGestures,
};
async function openComponents(event) {
    const { id, textContent } = event.currentTarget;
    $('#home').hidden = true;
    $('#components').hidden = false;
    const close = () => {
        $('#components').hidden = true;
        $('#home').hidden = false;
    };
    try {
        if (examples[id]) {
            const show = await examples[id]();
            await show($('#renderer'), message => {
                close();
                status(message);
            });
            return;
        }
        if (adapters[id]) {
            const show = await adapters[id]();
            show($('#renderer'), avatar, reason => {
                close();
                if (reason) error(reason);
                else status(textContent + ' closed');
            });
            return;
        }
        await showRenderer($('#renderer'), avatar, enabled => {
            close();
            status(enabled ? 'Shared' : 'Private');
        });
    } catch (reason) {
        close();
        error(reason);
    }
}
for (const id of ['render', ...Object.keys(examples), ...Object.keys(adapters)]) $('#' + id).onclick = openComponents;
const favorite = { id: 'favorite', title: 'Starred record' };
function conversations(order) {
    return {
        length: order.length,
        at(index) {
            const i = order[index];
            return i === 'favorite' ? favorite : {
                id: 'chat-' + i, title: 'Conversation ' + (i + 1), unread: i % 3 ? 0 : 7,
                preview: ['See you tomorrow', 'Photo received', 'Thanks for the update'][i % 3],
            };
        },
    };
}
function renderChat(chat) {
    if (!chat.preview) return { type: 'row', children: [
        { type: 'text', text: chat.title, bold: true },
        { type: 'text', text: 'Pinned' },
    ] };
    return { type: 'row', children: [
        { type: 'image', src: chat.image ?? avatar, radius: 24 },
        { type: 'column', children: [
            { type: 'text', text: chat.title, bold: true },
            { type: 'text', text: chat.preview },
        ] },
        ...(chat.unread ? [{ type: 'badge', value: chat.unread }] : []),
    ] };
}
async function openDirectory(inbox) {
    session?.abort();
    directory = undefined;
    const current = session = new AbortController();
    let order = inbox ? Array.from({ length: 10000 }, (_, i) => i) : null;
    let serial = 10000;
    let undo;
    const desktop = ['macos', 'linux', 'windows'].includes(device.platform);
    let editor, selected;
    const records = renamed => ({
        length: 10000,
        at: i => ({ ...row(i), title: directoryNames.get(i) ?? row(i).title, subtitle: renamed && i === 5000 ? 'Renamed' : 'Group ' + (1 + Math.floor(i / 100)) }),
    });
    $('#record-editor').hidden = !desktop;
    $('#rename').hidden = inbox || desktop;
    if (desktop) {
        $('#rename').textContent = 'Save';
        $('#rename').onclick = () => editor?.submit();
    } else $('#rename').onclick = () => directory?.applyChange(records(true), { type: 'update', index: 5000 });
    $('#undo').hidden = true;
    function change(type, index, value) {
        const next = order.slice();
        if (type === 'remove') next.splice(index, 1);
        else next.splice(index, 0, value);
        const result = directory.applyChange(conversations(next), { type, index });
        order = next;
        return result;
    }
    $('#undo').onclick = () => {
        if (!undo) return;
        const { type, index, value } = undo;
        undo = undefined;
        $('#undo').hidden = true;
        return change(type, index, value);
    };
    $('#reload').onclick = () => {
        $('#rename').hidden = true;
        selected = undefined;
        if (desktop) {
            editor?.blur();
            $('#record-editor').hidden = true;
        }
        $('#jump').disabled = true;
        $('#undo').hidden = true;
        undo = undefined;
        if (inbox) order = ['favorite'];
        return directory?.reload([favorite]);
    };
    $('#jump').disabled = false;
    $('#directory h1').textContent = inbox ? 'Inbox' : 'Directory';
    $('#inbox').hidden = inbox || desktop;
    $('main').hidden = true;
    $('#directory').hidden = false;
    try {
        if (desktop) {
            editor = await textInput.mount($('#record-editor'), {
                signal: current.signal, label: 'Record name', placeholder: 'Select a record to rename it',
                onMessage(event) {
                    if (event.kind !== 'submit' || selected === undefined || session !== current) return;
                    const index = selected;
                    directoryNames.set(index, event.value.trim());
                    selected = undefined;
                    $('#rename').hidden = true;
                    editor.blur().catch(error);
                    directory.applyChange(records(false), { type: 'update', index }).catch(error);
                },
            });
        }
        const handle = await list.mount($('#records'), {
            signal: current.signal,
            label: inbox ? 'Conversations' : 'Directory entries',
            renderItem: inbox ? renderChat : undefined,
            items: inbox ? conversations(order) : records(false),
            actions: inbox ? [{ id: 'archive', title: 'Archive' }, { id: 'new', title: 'New above' }] : [],
            onAction(action, id, index) {
                if (session !== current || !directory) return;
                const remove = action === 'archive';
                undo = { type: remove ? 'insert' : 'remove', index, value: order[index] };
                $('#undo').hidden = false;
                return change(remove ? 'remove' : 'insert', index, remove ? undefined : serial++);
            },
            onSelect(id, index) {
                if (desktop && id !== 'favorite') {
                    selected = index;
                    $('#rename').hidden = false;
                    editor.setValue(records(false).at(index).title).then(() => editor.focus()).catch(error);
                    return;
                }
                closeDirectory();
                status(`Selected ${id} at ${index}`);
            },
        });
        if (session === current) directory = handle;
    } catch (reason) {
        if (current.signal.aborted) return;
        closeDirectory();
        error(reason);
    }
}
$('#inline').onclick = () => openDirectory(false);
$('#inbox').onclick = () => openDirectory(true);
$('#jump').onclick = () => directory?.scrollTo(5000);
$('#close').onclick = closeDirectory;

async function run() {
    if (route.current === 'tasks') await loadTasks();
    if (standalone) return;
    const desktop = ['macos', 'linux', 'windows'].includes(device.platform);
    if (desktop) {
        $('#inline').hidden = false;
        $('#accessibility').parentElement.hidden = true;
        for (const item of document.querySelectorAll('#open-tasks, #actions-row, #sheet, #sheets, #list, #tools, #examples, input, #hide')) item.hidden = true;
        $('#open-tasks').hidden = false;
        $('#list').hidden = false;
        if (device.platform === 'macos') {
            $('#sheet').hidden = false;
            $('#sheets').hidden = false;
        }
    }
    // Start the app channel and the module together. The first frame doesn't need the module.
    const connected = globalThis.Crossbind.initNative().then(() => performance.now());
    if (import.meta.env.VITE_PROFILE_JOBS === 'updates') {
        await connected;
        try {
            const { checkMobileUpdates } = await import('./probes/accessibility/updates.js');
            await checkMobileUpdates(avatar);
            await invoke('jobprobe.record', { text: 'MOBILE_ROWS_OK' });
        } catch (reason) {
            await invoke('jobprobe.record', { text: 'MOBILE_ROWS_ERROR ' + String(reason) });
            throw reason;
        }
        return;
    }
    if (import.meta.env.VITE_PROFILE_JOBS === 'lists') {
        await connected;
        const { profileLists } = await import('./probes/jobs/lists.js');
        await profileLists(avatar, renderChat);
        return;
    }
    const bar = { title: 'Native UI', tabs: choices, actions: [{ id: 'edit', title: 'Edit' }] };
    let edit;
    const stop = [await controls.mount(bar, ({ kind, id }) => {
        status(`${kind} ${id}`);
        if (kind === 'action' && id === 'edit') edit?.();
    })];
    if (!desktop) stop.push(...await Promise.all([
        keyboard.onChange(({ visible, height }) => {
            $('#keyboard').textContent = visible ? `Keyboard: ${height}` : 'Keyboard hidden';
        }),
        refresh.onPull(() => { status('Refreshed'); }),
    ]));
    addEventListener('pagehide', () => stop.forEach((dispose) => dispose()), { once: true });
    // Exercise validation even when a caller skips the page helpers.
    const transport = globalThis.Crossbind;
    const rejected = await transport.app('native-ui.feedback', { kind: 'not-a-kind' }).then(() => false, () => true);
    if (!rejected) throw new Error('invalid impact accepted');
    if (!desktop) {
        const invalidImage = await transport.app('native-ui.mount', {
            type: 'list', id: 'bad-image', label: 'Invalid', x: 0, y: 0, width: 100, height: 100,
            more: false, newer: false, first: 0, target: 0, revision: 0,
            rows: [{ id: 'one', parts: [
                { type: 'column', lines: [{ text: 'Test', bold: false }] },
                { type: 'image', src: '../private.png', radius: 0 },
            ] }],
        }).then(() => false, error => String(error).includes('invalid image path'));
        if (!invalidImage) throw new Error('invalid image path accepted');
        const invalidChange = await transport.app('native-ui.update', {
            type: 'tree', id: 'bad-update', base: 0, revision: 1,
            changes: [{ index: 2, type: 'button', event: 3 }],
        }).then(() => false, error => String(error).includes('invalid tree field'));
        if (!invalidChange) throw new Error('invalid tree update reached host');
        const invalidDate = await transport.app('native-ui.update', {
            type: 'tree', id: 'bad-date', base: 0, revision: 1,
            changes: [{ index: 2, type: 'date', value: '2026-02-29' }],
        }).then(() => false, error => String(error).includes('invalid date'));
        if (!invalidDate) throw new Error('invalid date reached host');
        const invalidLayout = await transport.app('native-ui.update', {
            type: 'tree', id: 'bad-layout', base: 0, revision: 1,
            changes: [{ index: 2, type: 'stack', layout: { flex: -1 } }],
        }).then(() => false, error => String(error).includes('invalid layout field'));
        if (!invalidLayout) throw new Error('invalid layout reached host');
        const invalidStyle = await transport.app('native-ui.update', {
            type: 'tree', id: 'bad-style', base: 0, revision: 1,
            changes: [{ index: 2, type: 'text', appearance: { color: '#12zz34' } }],
        }).then(() => false, error => String(error).includes('invalid color'));
        if (!invalidStyle) throw new Error('invalid color reached host');
    }
    const connectionTime = await connected;
    status('Ready');
    $('#timing').textContent = `Page start ${Math.round(start)} ms · connected ${Math.round(connectionTime)} ms · ready ${Math.round(performance.now())} ms`;
    const args = desktop ? (await app.launchArgs()).args : [];
    if (args.includes('--test-uia')) {
        await new Promise(resolve => {
            edit = () => { status('UIA passed'); resolve(); };
            invoke('a11yprobe.toolbar', { automation: true }).then(handle => console.log('UIA_HANDLE ' + handle), error);
            setTimeout(resolve, 45000);
        });
        await app.quit();
    } else if (args.includes('--test-toolbar')) {
        try {
            const { checkToolbar } = await import('./probes/accessibility/toolbar.js');
            await checkToolbar(stop[0], bar);
            status('Toolbar passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-reload')) {
        try {
            const { checkWindows } = await import('./probes/accessibility/windows.js');
            await checkWindows();
            if (!sessionStorage.getItem('native-ui-reloading')) {
                sessionStorage.setItem('native-ui-reloading', '1');
                location.reload();
                return;
            }
            sessionStorage.removeItem('native-ui-reloading');
            status('Reload passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-windows')) {
        try {
            const { checkWindows } = await import('./probes/accessibility/windows.js');
            await checkWindows();
            status('Windows passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-mac-lists') || args.includes('--test-gtk-lists')) {
        try {
            const { checkLists } = await import('./probes/accessibility/desktop-lists.js');
            await checkLists(args.includes('--short'), args.filter(arg => arg.startsWith('--list-order=')));
            status('Desktop lists passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-mac-updates')) {
        try {
            const { checkUpdates } = await import('./probes/accessibility/updates.js');
            console.log('LIST_RESULT ' + JSON.stringify(await checkUpdates()));
        } catch (reason) {
            console.error('LIST_FAILURE ' + String(reason));
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-tasks') || args.includes('--test-tasks-restore')) {
        try {
            const { checkTasks } = await import('./probes/accessibility/desktop-tasks.js');
            await checkTasks(route, loadTasks, args.includes('--test-tasks-restore'));
            status('Tasks passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-adapters')) {
        try {
            const { checkAdapters } = await import('./probes/accessibility/desktop-adapters.js');
            await checkAdapters();
            status('Adapters passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-mac-sheet')) {
        try {
            const { checkSheet } = await import('./probes/accessibility/desktop-sheet.js');
            await checkSheet();
            status('AppKit sheet passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-mac-tree') || args.includes('--test-gtk-tree')) {
        try {
            const { checkTree } = await import('./probes/accessibility/desktop-tree.js');
            const gtk = device.platform === 'linux';
            await checkTree(gtk);
            status(gtk ? 'GTK tree passed' : 'AppKit tree passed');
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (args.includes('--test-mac-ui') || args.includes('--test-gtk-ui')) {
        try {
            const { checkDesktop } = await import('./probes/accessibility/desktop.js');
            const gtk = device.platform === 'linux';
            const fullscreen = !gtk && args.includes('--fullscreen');
            if (await checkDesktop(openDirectory, gtk, args.includes('--stress-windows'), fullscreen))
                status(gtk ? 'GTK passed' : 'AppKit passed');
            else return;
        } catch (reason) {
            error(reason);
        }
        await app.quit();
    } else if (import.meta.env.VITE_PROFILE_JOBS === 'motion') {
        const { profileMotion } = await import('./probes/jobs/motion.js');
        await profileMotion(device.platform);
        status('Motion profile passed');
    } else if (import.meta.env.VITE_PROFILE_JOBS === 'bridge') {
        const { profileBridge } = await import('./probes/jobs/profile.js');
        await profileBridge();
        status('Bridge profile passed');
    } else if (import.meta.env.VITE_PROFILE_JOBS === 'direct') {
        const { profileDirect } = await import('./probes/jobs/profile.js');
        await profileDirect();
        status('Direct profile passed');
    } else if (import.meta.env.VITE_PROFILE_JOBS === '1') {
        const { profileJobs } = await import('./probes/jobs/profile.js');
        await profileJobs();
        status('Job profile passed');
    } else if (args.includes('--test-jobs') || import.meta.env.VITE_TEST_JOBS === '1') {
        // Leave a live buffer behind. The next page must not inherit its key or its reservation.
        const last = sessionStorage.getItem('job-reload-key');
        if (!last) {
            const key = await invoke('jobprobe.bytes.open', { input: new Uint8Array([1, 2]) });
            sessionStorage.setItem('job-reload-key', key);
            location.reload();
            return;
        }
        sessionStorage.removeItem('job-reload-key');
        try {
            if (await invoke('jobprobe.used') !== 0) throw new Error('Old page retained its buffer');
            const stale = await invoke('jobprobe.bytes.copy', { key: last }).then(() => true, () => false);
            if (stale) throw new Error('Old key still works');
            const { checkJobs } = await import('./probes/jobs/check.js');
            await checkJobs(invoke, Number(import.meta.env.VITE_TEST_JOB_WORKERS ?? 2),
                Number(import.meta.env.VITE_TEST_JOB_MIB ?? 32) * 1024 * 1024);
            status('Jobs passed');
        } catch (reason) {
            error(reason);
        } finally {
            if (desktop) await app.quit();
        }
    } else if (args.includes('--test-sidebar')) {
        const width = innerWidth;
        stop[0]();
        // WebKit suspends animation frames for a covered test window.
        const deadline = performance.now() + 3000;
        while (innerWidth <= width && performance.now() < deadline) await new Promise(resolve => setTimeout(resolve, 30));
        status(innerWidth > width ? 'Sidebar released' : 'Failed to restore viewport');
        await app.quit();
    }
}
run().catch(error);
