import '/crossbind.js';
import { actions, list, sheet } from '@crossbind/extension-native-ui/page';
import { editInBrowser, pickInBrowser } from './browser.js';

const inApp = Boolean(process.env.CROSSBIND_PLATFORM);

const notes = [
    { id: '2', title: 'Heron by the north jetty', pinned: true },
    { id: '1', title: 'First wild iris in the marsh', pinned: false },
];
let order = 'recent';

function render() {
    document.querySelector('#count').textContent = notes.length + ' entries';
    const rows = [...notes];
    if (order === 'title') rows.sort((a, b) => a.title.localeCompare(b.title));
    rows.sort((a, b) => Number(b.pinned) - Number(a.pinned));
    document.querySelector('ol').replaceChildren(...rows.map(note => {
        const row = document.createElement('li');
        const button = document.createElement('button');
        button.textContent = note.title;
        if (note.pinned) {
            const pin = document.createElement('small');
            pin.textContent = 'Pinned';
            button.append(pin);
        }
        button.onclick = () => run(() => edit(note));
        row.append(button);
        return row;
    }));
}

async function edit(note) {
    const title = note ? 'Edit note' : 'New note';
    const validate = ({ values }) => values.title.trim().length < 3 ? 'Enter at least three characters.' : null;
    const result = inApp ? await sheet.present({
        title,
        content: [
            { type: 'input', id: 'title', label: 'Observation', value: note?.title, required: true },
            { type: 'toggle', id: 'pinned', label: 'Pin to top', value: note?.pinned },
            { type: 'button', id: 'save', label: 'Save note' },
        ],
        validate,
    }) : await editInBrowser(note, title, validate);
    if (!result) return;
    const values = { title: result.values.title.trim(), pinned: result.values.pinned };
    if (note) Object.assign(note, values);
    else notes.unshift({ id: String(notes.length + 1), ...values });
    render();
}

async function run(task) {
    const status = document.querySelector('[role=status]');
    status.textContent = '';
    try {
        await task();
    } catch (error) {
        status.textContent = error.message;
    }
}

document.querySelector('#new').onclick = () => run(() => edit());
document.querySelector('#find').onclick = () => run(async () => {
    const options = { title: 'Find a note', items: notes };
    const id = inApp ? await list.open(options) : await pickInBrowser(options, true);
    if (id !== null) await edit(notes.find(note => note.id === id));
});
document.querySelector('#sort').onclick = () => run(async () => {
    const options = {
        title: 'Sort notes',
        items: [{ id: 'recent', title: 'Newest first' }, { id: 'title', title: 'Alphabetical' }],
    };
    order = (inApp ? await actions.show(options) : await pickInBrowser(options, false)) ?? order;
    render();
});

run(async () => {
    if (!process.env.CROSSBIND_SITE_DEMO) {
        await globalThis.Crossbind.initNative(inApp ? undefined : { paths: { wasm: '/crossbind.wasm' } });
    }
    render();
    for (const button of document.querySelectorAll('nav button')) button.disabled = false;
});
