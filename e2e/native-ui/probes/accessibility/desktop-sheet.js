import { invoke } from '@crossbind/core-app-page';
import { sheet, actions, list } from '@crossbind/extension-native-ui/page';

const probe = (action = '') => invoke('a11yprobe.desktop', { action: 'sheet:' + action });
async function until(label, test, action) {
    const end = performance.now() + 5000;
    let state;
    do {
        state = await probe(action);
        if (test(state)) return;
        await new Promise(resolve => setTimeout(resolve, 30));
    } while (performance.now() < end);
    throw Error(label + ' ' + JSON.stringify(state));
}
const closed = stage => until('sheet released ' + stage, s => !s.open && !s.alive);

async function exercise() {
    await closed('before opening');
    const items = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), title: 'Folder ' + (i + 1) }));
    const chosen = list.open({ title: 'Folders', items });
    await until('choices', s => s.visible && s.rows === items.length);
    await until('filter', s => s.edited, 'filter');
    await until('filtered', s => s.rows === 1);
    await probe('choose');
    if (await chosen !== '9999') throw Error('Wrong filtered choice');
    await closed('after list selection');
    const cancel = actions.show({ title: 'Move', items: items.slice(0, 2) });
    await until('actions', s => s.rows === 2);
    await probe('cancel');
    if (await cancel !== null) throw Error('Cancel returned a value');
    await closed('after action cancellation');

    const numbered = items.map(({ id }, i) => ({ id, title: 'Folder', subtitle: 'Number ' + (i + 1) }));
    const search = sheet.present({ title: 'Folders', items: numbered, searchPlaceholder: 'Search', initialDetent: 'large' });
    await until('sheet choices', s => s.visible && s.rows === items.length);
    await until('sheet search', s => s.edited, 'filter');
    await until('filtered sheet', s => s.rows === 1);
    await probe('choose');
    if (await search !== '9999') throw Error('Wrong filtered sheet choice');
    await closed('after sheet selection');

    const edits = [];
    const result = sheet.present({
        title: 'New folder',
        content: [
            { type: 'input', id: 'name', label: 'Folder name', required: true },
            { type: 'toggle', id: 'share', label: 'Shared' },
            { type: 'input', id: 'alias', label: 'Alias', required: true },
            { type: 'button', id: 'save', label: 'Save' },
        ],
        onChange(values, field) {
            edits.push(field);
            return { hidden: values.share ? [] : ['alias'], values: values.share ? { alias: values.name } : {} };
        },
        validate: ({ values }) => values.name === 'Taken' ? 'Already taken' : null,
    });
    await until('form', s => s.input && s.aliasHidden && !s.enabled);
    await until('taken', s => s.edited, 'taken');
    await until('required', s => s.enabled);
    await probe('save');
    await until('validation', s => s.message === 'Already taken' && s.enabled);
    await until('edit', s => s.edited, 'edit');
    await until('updated', s => !s.message && s.enabled);
    await probe('toggle');
    await until('conditional', s => !s.aliasHidden && s.alias === 'Folder 🧩' && s.enabled);
    await probe('save');
    const saved = await result;
    if (saved?.action !== 'save' || saved.values.name !== 'Folder 🧩' || !saved.values.share ||
        saved.values.alias !== saved.values.name || !edits.includes('share')) throw Error('Wrong submission');
    await closed('after form submission');
    const controller = new AbortController();
    const aborted = sheet.present({ title: 'Abort', items: items.slice(0, 3), signal: controller.signal })
        .then(() => 'resolved', error => error.name);
    await until('abortable', s => s.rows === 3);
    controller.abort();
    if (await aborted !== 'AbortError') throw Error('Missing abort');
    await closed('after abort');
}

export async function checkSheet() {
    try {
        await exercise();
    } finally {
        if ((await probe()).open) {
            await probe('cancel');
            await until('panel closed', s => !s.open);
        }
    }
}
