import { button, element, row } from './elements.js';

function fields(form, options, emit, finish, root) {
    const mobile = root.classList.contains('mobile');
    const windows = root.classList.contains('windows');
    const inputs = new Map();
    const buttons = [];
    function validateFields(waiting = false) {
        const incomplete = [...inputs.values()].some(input =>
            !input.parentElement.hidden && input.required && !input.value.trim());
        for (const button of buttons) button.disabled = waiting || incomplete;
    }
    const error = element('small', 'error');
    error.setAttribute('role', 'alert');
    let revision = 0;
    const values = () => Object.fromEntries(Array.from(inputs, ([id, input]) =>
        [id, input.type === 'checkbox' ? input.checked : input.value]));
    let action;
    const submit = id => {
        for (const input of inputs.values()) {
            if (!input.parentElement.hidden && input.required && !input.value.trim()) {
                error.textContent = input.getAttribute('aria-label') + ' is required.';
                input.focus();
                return;
            }
        }
        action = id;
        if (options.validate) {
            validateFields(true);
            emit({ kind: 'validate', action, revision: ++revision, values: values() });
        } else finish({ action, values: values() });
    };
    for (const part of options.content) {
        if (part.type === 'row') form.append(row(part));
        else if (part.type === 'text') form.append(element(part.bold ? 'b' : 'span', '', part.text));
        else if (part.type === 'button') {
            const control = button(part.label, () => submit(part.id), buttons.length ? 'secondary' : 'primary');
            buttons.push(control);
            form.append(control);
        } else {
            const placeholder = part.type === 'input';
            const label = element('label', 'field', placeholder ? '' : part.label);
            if (windows && placeholder) label.append(element('span', 'caption', part.label));
            const input = element('input');
            input.setAttribute('aria-label', part.label);
            if (part.type === 'toggle') {
                input.type = 'checkbox';
                input.checked = part.value;
            } else {
                if (placeholder && !windows) input.placeholder = part.label;
                input.value = part.value;
                input.required = part.required;
            }
            input.oninput = () => {
                validateFields();
                error.textContent = '';
                ++revision;
                if (options.observe) emit({ kind: 'change', field: part.id, revision, values: values() });
            };
            inputs.set(part.id, input);
            label.append(input);
            form.append(label);
        }
    }
    form.append(error);
    validateFields();
    if (options.observe) emit({ kind: 'change', field: null, revision: ++revision, values: values() });
    form.onkeydown = event => {
        if (event.key === 'Enter' && !event.isComposing && event.target.tagName === 'INPUT') {
            event.preventDefault();
            if (mobile) event.target.blur();
            else form.querySelector('.primary')?.click();
        }
    };
    return reply => {
        if (reply.revision !== revision) return;
        if (reply.kind === 'validate') {
            validateFields();
            if (reply.error) error.textContent = reply.error;
            else finish({ action, values: values() });
            return;
        }
        for (const { id, value } of reply.edits) {
            const input = inputs.get(id);
            if (typeof value === 'boolean') input.checked = value;
            else input.value = value;
        }
        if (reply.hidden) {
            for (const [id, input] of inputs) input.parentElement.hidden = reply.hidden.includes(id);
        }
        validateFields();
    };
}

function choices(form, options, finish, accept) {
    const list = element('div', 'choices');
    // A desktop chooser first selects a row. Mobile pickers act on the first tap.
    let items = options.items;
    let index = 0, selected = -1;
    function highlight(next) {
        list.children[selected]?.setAttribute('aria-selected', 'false');
        selected = next;
        accept.disabled = next < 0;
        const row = list.children[next];
        if (row) {
            row.setAttribute('aria-selected', 'true');
            row.scrollIntoView?.({ block: 'nearest' });
        }
    }
    function more() {
        const end = Math.min(index + 100, items.length);
        for (; index < end; ++index) {
            const item = items[index];
            const at = index;
            const pick = button('', () => accept ? highlight(at) : finish(item.id), 'choice');
            if (accept) {
                pick.setAttribute('role', 'option');
                pick.setAttribute('aria-selected', 'false');
                pick.tabIndex = -1;
                pick.ondblclick = () => finish(item.id);
            }
            pick.append(row(item));
            list.append(pick);
        }
        if (index < items.length) {
            const next = button('Show more', () => { next.remove(); more(); }, 'more');
            list.append(next);
        }
    }
    if (accept) {
        list.setAttribute('role', 'listbox');
        list.setAttribute('aria-label', options.title);
        list.tabIndex = 0;
        accept.onclick = () => { if (selected !== -1) finish(items[selected].id); };
        form.onkeydown = event => {
            if (event.isComposing || !items.length) return;
            if (event.key === 'Enter' && !event.target.classList.contains('more')) {
                event.preventDefault();
                accept.onclick();
            }
            if (!['ArrowUp', 'ArrowDown'].includes(event.key)) return;
            event.preventDefault();
            const next = Math.max(0, Math.min(items.length - 1, selected + (event.key === 'ArrowUp' ? -1 : 1)));
            if (next >= index) list.querySelector('.more')?.click();
            highlight(next);
        };
    }
    if (accept || options.searchPlaceholder !== undefined) {
        const search = element('input');
        search.type = 'search';
        search.placeholder = options.searchPlaceholder ?? 'Search';
        search.setAttribute('aria-label', search.placeholder);
        search.autofocus = !!accept;
        search.oninput = () => {
            const query = search.value.toLocaleLowerCase();
            items = options.items.filter(item => (item.title + ' ' + (item.subtitle ?? '')).toLocaleLowerCase().includes(query));
            index = 0;
            list.replaceChildren();
            list.scrollTop = 0;
            more();
            if (accept) highlight(items.length === 1 ? 0 : -1);
        };
        form.append(search);
    }
    form.append(list);
    more();
    if (accept) highlight(items.length === 1 ? 0 : -1);
}

// A drag on the grabber or title snaps to the next allowed detent. Dragging
// down from the lowest one dismisses, just like tapping the backdrop.
function dragSheet(dialog, heading, handle, detents, cancel) {
    let start, dragged = false;
    const toggle = handle.onclick;
    handle.onclick = event => { if (!event.detail || !dragged) toggle(); };
    const drag = event => {
        if (event.target.closest('.close') || event.button !== 0) return;
        dragged = false;
        start = { y: event.clientY, pointer: event.pointerId, height: dialog.offsetHeight };
        event.currentTarget.setPointerCapture(event.pointerId);
    };
    handle.onpointerdown = heading.onpointerdown = drag;
    dialog.onpointermove = event => {
        if (start?.pointer !== event.pointerId) return;
        dialog.style.height = Math.max(80, start.height + start.y - event.clientY) + 'px';
        dialog.style.transition = 'none';
    };
    dialog.onpointercancel = dialog.onpointerup = event => {
        if (start?.pointer !== event.pointerId) return;
        const travel = event.clientY - start.y;
        start = null;
        dialog.style.transition = '';
        dialog.style.height = '';
        if (event.type === 'pointercancel' || Math.abs(travel) < 10) return;
        dragged = true;
        if (travel < -36 && detents.includes('large')) dialog.dataset.size = 'large';
        if (travel > 48) {
            if (dialog.dataset.size === 'large' && detents.includes('medium')) dialog.dataset.size = 'medium';
            else cancel();
        }
    };
}

export function present(root, kind, options, emit, finish) {
    const ios = root.classList.contains('ios');
    const mobile = root.classList.contains('mobile');
    const mac = root.classList.contains('macos');
    const dialog = element('dialog', kind);
    const heading = element('header');
    const form = element('div', 'form');
    const labels = options.buttons ?? ['OK'];
    const cancel = () => finish(kind === 'message' ? labels.length - 1 : null);
    const close = button('×', cancel, 'close');
    close.setAttribute('aria-label', ios ? 'Cancel' : 'Close');
    const title = options.title ?? options.message;
    dialog.setAttribute('aria-label', title);
    heading.append(element('b', '', title));
    if (!mobile || kind !== 'message') heading.append(close);
    if (options.initialDetent) {
        dialog.dataset.size = options.initialDetent;
        const adjustable = options.detents.length > 1;
        if (mobile) {
            const handle = button('', () => {
                if (adjustable) dialog.dataset.size = dialog.dataset.size === 'large' ? 'medium' : 'large';
                else cancel();
            }, 'handle');
            handle.setAttribute('aria-label', adjustable ? 'Change sheet height' : 'Dismiss');
            dragSheet(dialog, heading, handle, options.detents, cancel);
            dialog.append(handle);
        }
    }
    dialog.append(heading, form);
    let update;
    if (kind === 'message') {
        if (ios && labels.length === 2) form.classList.add('pair');
        if (options.detail) form.append(element('span', '', options.detail));
        labels.forEach((label, index) => form.append(button(label, () => finish(index), index === 0 ? 'primary' : '')));
        close.tabIndex = -1;
        form.querySelector('.primary').autofocus = true;
    } else if (mobile && kind === 'actions') {
        const list = element('div', 'choices');
        if (ios) list.append(heading.firstElementChild);
        for (const item of options.items) {
            list.append(button(item.title, () => finish(item.id), 'choice'));
        }
        close.textContent = 'Cancel';
        if (ios) heading.remove();
        form.append(list);
        dialog.append(close);
    } else {
        const footer = element('footer');
        if (!mobile) footer.append(button('Cancel', cancel, 'cancel'));
        if (options.content) {
            update = fields(form, options, emit, finish, root);
        } else {
            const accept = mobile ? null : button(mac ? 'Choose' : 'Select', null, 'primary');
            if (accept) footer.append(accept);
            choices(form, options, finish, accept);
        }
        if (!mobile) dialog.append(footer);
    }
    dialog.oncancel = event => { event.preventDefault(); cancel(); };
    dialog.onclick = event => {
        if (!mobile || event.target !== dialog || (ios && kind === 'message')) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) cancel();
    };
    root.append(dialog);
    dialog.showModal();
    return { node: dialog, update, cancel, dispose() { dialog.close(); dialog.remove(); } };
}
