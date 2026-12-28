// A normal web build uses the page's own forms. Escape and Cancel both
// return an empty string, even when a previous opening saved a note.
function show(dialog) {
    dialog.returnValue = '';
    dialog.showModal();
    return new Promise(resolve => {
        dialog.addEventListener('close', () => resolve(dialog.returnValue || null), { once: true });
    });
}

export async function editInBrowser(note, title, validate) {
    const dialog = document.querySelector('#editor');
    const field = dialog.querySelector('#observation');
    const pin = dialog.querySelector('#pin');
    dialog.querySelector('button[type=button]').onclick = () => dialog.close();
    dialog.querySelector('h2').textContent = title;
    field.value = note?.title ?? '';
    pin.checked = note?.pinned ?? false;
    const values = () => ({ title: field.value, pinned: pin.checked });
    field.oninput = () => field.setCustomValidity(validate({ values: values() }) ?? '');
    field.oninput();
    return await show(dialog) === 'save' ? { values: values() } : null;
}

export function pickInBrowser({ title, items }, searchable) {
    const dialog = document.querySelector('#picker');
    const search = dialog.querySelector('input');
    dialog.querySelector('h2').textContent = title;
    search.hidden = !searchable;
    search.value = '';
    search.oninput = () => {
        const match = search.value.toLowerCase();
        const choices = items.filter(item => item.title.toLowerCase().includes(match));
        dialog.querySelector('div').replaceChildren(...choices.map(item => {
            const button = document.createElement('button');
            button.value = item.id;
            button.textContent = item.title;
            return button;
        }));
    };
    search.oninput();
    return show(dialog);
}
