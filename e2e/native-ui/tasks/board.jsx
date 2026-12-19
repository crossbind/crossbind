/** @jsxImportSource @crossbind/extension-native-ui */
import { back, device } from '@crossbind/extension-app/page';
import {
    Button, DatePicker, Menu, NativeView, ScrollView, SearchBar, SegmentedControl, Stack, Switch, Text, TextInput,
    ProgressView, haptics, keyboard, screen,
} from '@crossbind/extension-native-ui/page';
import { localDay, priorities, readTasks, saveTasks, sorts, upsert, validTitle, visibleTasks } from './model.js';

const $ = id => document.getElementById(id);
const ink = { light: '#123840', dark: '#d5fa81' };
const paper = { light: '#ffffff', dark: '#182629' };
const primary = { backgroundColor: ink, color: paper, borderRadius: 14, fontWeight: 'bold' };
const inactive = { ...primary, backgroundColor: { light: '#e3eaec', dark: '#27373b' }, color: ink };
const danger = { color: { light: '#a62836', dark: '#ff9b9b' } };

function row(task) {
    return { type: 'row', children: [
        { type: 'column', children: [
            { type: 'text', text: task.title, bold: !task.done },
            { type: 'text', text: task.priority + '  ·  ' + task.due },
        ] },
        ...(task.done ? [{ type: 'badge', value: 'Done' }] : []),
    ] };
}

export async function mountBoard(route, standalone, storage) {
    const start = performance.now();
    const options = { filter: 'All', query: '', sort: sorts[0] };
    let tasks = [], warning = '', unavailable = false;
    let board, rows, editor, draft, confirming, saving, failure;
    let opening = false;
    try {
        tasks = readTasks(storage ?? localStorage);
    } catch {
        unavailable = true;
        warning = 'Could not open saved tasks. Your data is unchanged.';
    }
    let visible = visibleTasks(tasks, options);
    function update(id) {
        const before = performance.now();
        const previous = visible;
        visible = visibleTasks(tasks, options);
        const index = id ? visible.findIndex(t => t.id === id) : -1;
        const oldIndex = id ? previous.findIndex(t => t.id === id) : -1;
        let result;
        if (index >= 0 && index === oldIndex && previous.length === visible.length)
            result = rows.applyChange(visible, { type: 'update', index });
        else if (oldIndex >= 0 && index < 0 && previous.length === visible.length + 1)
            result = rows.applyChange(visible, { type: 'remove', index: oldIndex });
        else if (oldIndex < 0 && index >= 0 && previous.length + 1 === visible.length)
            result = rows.applyChange(visible, { type: 'insert', index });
        else result = rows.reload(visible);
        return Promise.all([result, board.render(overview())]).then(() => {
            console.log('TASKS list acknowledgement ms', performance.now() - before);
        });
    }
    function change(field, value) {
        options[field] = value;
        return update();
    }
    function overview() {
        const done = tasks.filter(t => t.done).length;
        const empty = tasks.length ? 'No matching tasks' : 'Add your first task';
        return {
            title: 'Tasks',
            actions: unavailable ? [] : [{ id: 'add', title: '+ New task' }],
            tabs: [
                { id: 'All', title: 'All', symbol: 'tray.full' },
                { id: 'Open', title: 'Open', symbol: 'circle' },
                { id: 'Done', title: 'Done', symbol: 'checkmark.circle.fill' },
            ],
            selected: options.filter,
            onSelect: ({ kind, id }) => kind === 'tab' ? change('filter', id) : open(),
            content: <NativeView padding={12} spacing={8}>
                <Stack spacing={6} padding={14} nativeStyle={{ backgroundColor: '#123840', borderRadius: 18 }}>
                    <Stack direction="horizontal" alignItems="center">
                        <Text flex={1} nativeStyle={{ fontSize: 17, color: '#ffffff', fontWeight: 'semibold' }}>
                            {done} of {tasks.length} complete
                        </Text>
                        {!standalone && <Button label="Close tasks" width={112} nativeStyle={{
                            backgroundColor: '#d5fa81', color: '#123840', fontSize: 14, borderRadius: 18,
                        }} onPress={() => route.back()} />}
                    </Stack>
                    <ProgressView label="Tasks completed" value={tasks.length ? done / tasks.length : 0} />
                </Stack>
                <Stack direction="horizontal" spacing={6} height={48}>
                    <SearchBar flex={1} label="Find tasks" placeholder="Find tasks" value={options.query}
                        onChange={value => change('query', value)} onSubmit={() => keyboard.dismiss()} />
                    <Menu width={80} label="Sort" items={sorts} onSelect={value => change('sort', value)} />
                </Stack>
                <Text nativeStyle={warning ? danger : { color: ink, fontSize: 14, fontWeight: 'medium' }}>
                    {warning || (visible.length ? 'Sort by ' + options.sort.toLowerCase() : empty)}
                </Text>
            </NativeView>,
        };
    }
    function store(next) {
        try {
            tasks = saveTasks(storage ?? localStorage, next);
            warning = '';
            return true;
        } catch {
            warning = 'Could not save changes. Check device storage.';
            return false;
        }
    }
    async function toggle(id) {
        const task = tasks.find(t => t.id === id);
        if (!task) return;
        if (!store(upsert(tasks, { ...task, done: !task.done }))) return board.render(overview());
        await update(id);
        if (device.platform === 'ios' || device.platform === 'android') await haptics.selection();
    }

    const edit = field => value => {
        draft[field] = value;
        confirming = false;
        failure = '';
        return redraw();
    };
    function redraw() {
        return editor.render(form());
    }
    async function submit(remove) {
        if (saving || route.current !== 'task-editor') return;
        if (remove && !confirming) {
            confirming = true;
            return redraw();
        }
        if (!remove && !validTitle(draft.title)) return;
        const next = remove ? tasks.filter(t => t.id !== draft.id) : upsert(tasks, draft);
        if (!store(next)) {
            failure = warning;
            return redraw();
        }
        saving = true;
        const resetFilter = !remove && !visibleTasks([{ ...draft, title: draft.title.trim() }], options).length;
        if (resetFilter) {
            options.query = '';
            options.filter = 'All';
        }
        try {
            await Promise.all([keyboard.dismiss(), update(resetFilter ? undefined : draft.id)]);
        } finally {
            if (route.current === 'task-editor') route.back();
        }
    }

    function form() {
        const existing = tasks.some(t => t.id === draft.id);
        const tooLong = draft.title.trim().length > 120;
        const valid = validTitle(draft.title);
        return {
            title: existing ? 'Edit task' : 'New task',
            actions: [{ id: 'cancel', title: 'Cancel' }],
            onSelect: () => route.back(),
            content: <NativeView padding={12} spacing={8}>
                <Button label="Save task" height={48} nativeStyle={valid ? primary : inactive} disabled={!valid}
                    onPress={() => submit(false)} />
                <ScrollView key={draft.id} flex={1} spacing={12} padding={4}>
                    <TextInput label="Task title" placeholder="What needs doing?" value={draft.title} onChange={edit('title')} />
                    {tooLong && <Text nativeStyle={danger}>Use up to 120 characters</Text>}
                    <Text>Priority</Text>
                    <SegmentedControl label="Priority" items={priorities} value={draft.priority} onChange={edit('priority')} />
                    <Stack direction="horizontal" alignItems="center">
                        <Text flex={1}>Due date</Text>
                        <DatePicker label="Due date" width={166} value={draft.due} onChange={edit('due')} />
                    </Stack>
                    <Switch label="Completed" value={draft.done} onChange={edit('done')} />
                    {existing && <Button label={confirming ? 'Confirm deletion' : 'Delete task'}
                        nativeStyle={danger} onPress={() => submit(true)} />}
                    {!!failure && <Text nativeStyle={danger}>{failure}</Text>}
                </ScrollView>
            </NativeView>,
        };
    }

    async function open(id) {
        if (opening || route.current !== 'tasks') return;
        const task = tasks.find(t => t.id === id);
        if (id && !task) return;
        draft = task ? { ...task } : {
            id: 'task-' + Date.now(), title: '', priority: 'Normal', due: localDay(), done: false,
        };
        confirming = saving = false;
        failure = '';
        opening = true;
        try {
            await keyboard.dismiss();
            // Prepare the hidden editor before the route reveals its native screen.
            if (editor) await redraw();
            else editor = await screen.mount(form(), { route: $('task-editor') });
            if (route.current === 'tasks') await route.push('task-editor');
            // A native row can open the first history entry without a WebView tap.
            // In that case Android may offer Back to the launcher instead of the page.
            if (standalone && device.platform === 'android' && route.current === 'task-editor') {
                const release = await back.take(() => route.back());
                if (route.current === 'task-editor') addEventListener('popstate', release, { once: true });
                else release();
            }
        } finally {
            opening = false;
        }
    }

    board = await screen.mount({
        ...overview(),
        list: {
            label: 'Task list', items: visible, renderItem: row,
            actions: [{ id: 'toggle', title: 'Toggle done' }],
            onAction: (_, id) => toggle(id),
            onSelect: open,
        },
    }, { route: $('tasks') });
    rows = board.list;
    console.log('TASKS mount acknowledgement ms', performance.now() - start);
}
