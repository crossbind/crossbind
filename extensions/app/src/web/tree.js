import { button, element, image } from './elements.js';

const pixels = n => n === undefined ? '' : n + 'px';
const color = (style, name) => style[name] ? `light-dark(${style[name]}, ${style[name + 'Dark'] ?? style[name]})` : '';

function decorate(node, part, duration, curve) {
    const { appearance: style = {}, layout = {}, accessibility: a = {} } = part;
    const css = node.style;
    Object.assign(css, {
        width: pixels(layout.width), height: pixels(layout.height ?? part.height),
        flex: layout.flex ?? '', alignItems: layout.alignItems ?? '', justifyContent: layout.justifyContent ?? '',
        gap: pixels(part.spacing), padding: pixels(part.padding),
        backgroundColor: color(style, 'backgroundColor'), color: color(style, 'color'),
        border: style.borderWidth === undefined ? '' : `${style.borderWidth}px solid ${color(style, 'borderColor')}`,
        borderRadius: pixels(style.borderRadius ?? part.radius),
        opacity: style.opacity ?? '', fontSize: pixels(style.fontSize), fontWeight: style.fontWeight ?? (part.bold ? 700 : ''),
        boxShadow: style.shadow ? `0 2px ${style.shadow}px #0003` : '',
        transition: duration ? `all ${duration}ms ${curve === 'spring' ? 'cubic-bezier(.2,.9,.3,1.2)' : 'ease'}` : '',
    });
    for (const [attr, value] of Object.entries({
        'aria-label': a.label ?? part.label, 'aria-description': a.hint, role: a.role,
        'aria-pressed': a.selected, 'aria-level': a.role === 'heading' ? 2 : undefined,
    })) {
        if (value === undefined) node.removeAttribute(attr);
        else node.setAttribute(attr, value);
    }
    if (a.focus) queueMicrotask(() => node.focus());
}

function gestures(node, part, emit) {
    let from, handled;
    node.onclick = e => { if (!handled || !e.detail) emit('press'); };
    node.onpointerdown = e => {
        handled = false;
        from = { x: e.clientX, y: e.clientY, time: e.timeStamp };
        if (part.swipe) node.setPointerCapture(e.pointerId);
    };
    node.onpointerup = e => {
        if (!from) return;
        const dx = e.clientX - from.x;
        if (part.swipe && Math.abs(dx) > Math.max(32, Math.abs(e.clientY - from.y))) {
            handled = true;
            emit('swipe', dx < 0 ? 'left' : 'right');
        } else if (part.longPress && e.timeStamp - from.time > 450) {
            handled = true;
            emit('longPress');
        }
        from = null;
    };
    if (part.dragId) {
        node.draggable = true;
        node.ondragstart = e => e.dataTransfer.setData('application/x-crossbind', String(part.event));
    }
    if (part.drop) {
        node.ondragover = e => e.preventDefault();
        node.ondrop = e => {
            e.preventDefault();
            emit('drop', undefined, Number(e.dataTransfer.getData('application/x-crossbind')));
        };
    }
}

function counter(model, emit) {
    const group = element('div', 'stepper');
    group.setAttribute('role', 'group');
    const value = element('output');
    const minus = button('−', () => step(-1));
    const plus = button('+', () => step(1));
    minus.setAttribute('aria-label', 'Decrease');
    plus.setAttribute('aria-label', 'Increase');
    group.append(minus, value, plus);
    function step(direction) {
        if (model.disabled) return;
        const next = model.value + model.step * direction;
        if (next < model.min || next > model.max) return;
        model.value = next;
        update();
        emit('change', next);
    }
    function update() {
        value.textContent = String(model.value);
        minus.disabled = model.disabled || model.value === model.min;
        plus.disabled = model.disabled || model.value === model.max;
    }
    return { group, update };
}

function control(part, emit) {
    const { type, items } = part;
    if (type === 'text') return element('span', 'text');
    if (type === 'image') return image(part);
    if (type === 'activity') {
        const spinner = element('span', 'spinner');
        spinner.setAttribute('role', 'progressbar');
        return spinner;
    }
    if (type === 'button') {
        const node = button('', null, 'primary');
        gestures(node, part, emit);
        return node;
    }
    if (type === 'segments') {
        const group = element('div', 'segments');
        for (const item of items) group.append(button(item, () => {
            for (const segment of group.children) segment.setAttribute('aria-pressed', segment.textContent === item);
            emit('change', item);
        }));
        return group;
    }
    const menu = ['menu', 'contextMenu'].includes(type);
    const label = element('label', 'field ' + type);
    if (type === 'contextMenu') label.append(button('', () => emit('press')));
    else label.append(element('span'));
    let field;
    if (menu || type === 'picker') {
        field = element('select');
        if (menu) field.append(element('option', '', 'Choose…'));
        for (const item of items) field.append(element('option', '', item));
        field.onchange = () => {
            emit(menu ? 'select' : 'change', field.value);
            if (menu) field.selectedIndex = 0;
        };
    } else if (type === 'progress') field = element('progress');
    else {
        field = element('input');
        field.type = { switch: 'checkbox', slider: 'range', search: 'search', date: 'date' }[type] ?? 'text';
        // UISlider is non-continuous and SeekBar commits on release. Native
        // date pickers also emit complete dates, never a partial edit.
        if (type === 'slider') {
            Object.assign(field, { min: '0', max: '1', step: 'any' });
            field.oninput = () => field.style.setProperty('--progress', Number(field.value) * 100 + '%');
            field.onchange = () => emit('change', field.valueAsNumber);
        } else if (type === 'date') {
            field.min = '1900-01-01';
            field.max = '2100-12-31';
            field.onchange = () => {
                if (field.value >= field.min && field.value <= field.max) emit('change', field.value);
            };
        } else field.oninput = () => emit('change', type === 'switch' ? field.checked : field.value);
        if (type === 'search') field.onkeydown = e => {
            if (e.key === 'Enter' && !e.isComposing) emit('submit', field.value);
        };
    }
    label.append(field);
    return label;
}

// Use the renderer's preorder addresses. Retaining the real input on a patch keeps
// selection, scroll and focus. Only a replacement tree creates new controls.
export function treeView(root, initial, send) {
    let revision;
    const nodes = [];
    function build(part) {
        const index = nodes.length;
        const { type } = part;
        const emit = (kind, value, source) => send({ revision, event: part.event, kind, value, source });
        const model = { ...part };
        const stepper = type === 'stepper' ? counter(model, emit) : null;
        const node = part.children ? element('div', type) : stepper?.group ?? control(part, emit);
        nodes.push((change, duration, curve) => {
            Object.assign(model, change);
            decorate(node, model, duration, curve);
            if (part.children) node.style.flexDirection = model.direction === 'horizontal' ? 'row' : 'column';
            else if (stepper) stepper.update();
            else if (type === 'activity') node.style.visibility = model.value ? '' : 'hidden';
            else if (type === 'text') node.textContent = model.text;
            else if (type === 'image') {
                node.src = '/' + model.src;
                node.alt = model.label;
            } else if (type === 'button') {
                node.textContent = model.label;
                node.disabled = model.disabled;
            } else if (type === 'segments') {
                for (const item of node.children) {
                    item.disabled = model.disabled;
                    item.setAttribute('aria-pressed', item.textContent === model.value);
                }
            } else {
                const field = node.lastElementChild;
                node.firstElementChild.textContent = model.label;
                if (type === 'contextMenu') node.firstElementChild.disabled = model.disabled;
                field.disabled = !!model.disabled;
                field.setAttribute('aria-label', model.accessibility?.label ?? model.label);
                if ('placeholder' in model) field.placeholder = model.placeholder;
                if ('value' in change) {
                    if (type === 'switch') field.checked = model.value;
                    else if (change.expected === undefined || field.value === change.expected) {
                        if (field.value !== String(model.value)) field.value = model.value;
                        if (type === 'slider') field.oninput();
                    }
                }
            }
        });
        nodes[index](part);
        if (part.children) node.append(...part.children.map(build));
        return node;
    }
    function update(command) {
        if (command.tree) {
            nodes.length = 0;
            root.replaceChildren(build(command.tree));
        } else {
            if (command.base !== revision) return 'resync';
            for (const change of command.changes) nodes[change.index - 1](change, command.animationDuration, command.animationCurve);
        }
        revision = command.revision;
    }
    update(initial);
    return update;
}
