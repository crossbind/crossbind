import { element, button, bars, row } from './elements.js';
import { treeView } from './tree.js';

function textView(root, options, emit) {
    const input = element('input');
    input.value = options.value;
    input.placeholder = options.placeholder;
    input.setAttribute('aria-label', options.label);
    const send = kind => emit({ kind, value: input.value });
    input.oninput = () => send('change');
    input.onfocus = () => send('focus');
    input.onblur = () => send('blur');
    input.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) send('submit'); };
    root.append(input);
    return ({ action, text }) => {
        if (action === 'set') input.value = text;
        if (action === 'submit') send('submit');
        if (action === 'focus') input.focus();
        if (action === 'blur') input.blur();
    };
}

function listView(root, options, emit) {
    let rows = [], first = 0, revision;
    root.setAttribute('aria-label', options.label);
    function entry(item, local) {
        const line = element('div', 'entry');
        const address = { revision, id: item.id, index: first + local };
        const select = button('', () => emit({ ...address, kind: 'select' }), 'choice');
        select.append(row(item));
        line.append(select);
        for (const action of options.actions) line.append(button(action.title,
            () => emit({ ...address, kind: 'action', action: action.id })));
        return line;
    }
    function update(command) {
        if (command.action === 'rows') {
            for (const patch of command.rows) {
                const local = patch.index - first;
                Object.assign(rows[local], patch);
                root.children[local].replaceWith(entry(rows[local], local));
            }
            return;
        }
        const top = root.scrollTop;
        const previous = first;
        revision = command.revision;
        first = command.first;
        if (command.replace) rows = command.rows.map(item => ({ ...item }));
        else if (command.older) rows = command.rows.concat(rows.slice(0, rows.length - command.trim));
        else rows = rows.slice(command.trim).concat(command.rows);
        root.replaceChildren(...rows.map(entry));
        const height = root.firstElementChild?.offsetHeight || 52;
        root.scrollTop = command.replace && !command.edit ? command.target * height : top + (previous - first) * height;
        let requested = false;
        root.onscroll = () => {
            if (requested || !root.clientHeight) return;
            const kind = command.more && root.scrollTop < height ? 'older'
                : command.newer && root.scrollHeight - root.scrollTop - root.clientHeight < height ? 'newer' : null;
            if (kind) {
                requested = true;
                emit({ revision, kind });
            }
        };
    }
    update({ ...options, replace: true });
    return update;
}

function screenView(node, options, emit) {
    node.hidden = true;
    node.classList.toggle('with-list', options.hasList);
    const paint = bars(node, options, emit);
    const update = changes => {
        if ('visible' in changes) {
            const field = node.getRootNode().activeElement;
            if (!changes.visible && field && node.contains(field)) field.blur();
            node.hidden = !changes.visible;
        }
        if (changes.title) paint(changes);
    };
    update.dispose = paint.dispose;
    return update;
}

const views = { tree: treeView, list: listView, text: textView, screen: screenView };
export function mount(root, options, emit) {
    const { type } = options;
    if (!Object.hasOwn(views, type)) throw new Error('crossbind: unknown web view ' + type);
    const node = element('div', 'surface ' + type);
    function resize({ x, y, width, height }) {
        if (width === undefined) return;
        node.classList.add('anchor');
        Object.assign(node.style, { left: x + 'px', top: y + 'px', width: width + 'px', height: height + 'px' });
        node.hidden = !width || !height;
    }
    resize(options);
    root.append(node);
    const update = views[type](node, options, emit);
    return { node, update, resize, dispose() {
        update.dispose?.();
        node.remove();
    } };
}
