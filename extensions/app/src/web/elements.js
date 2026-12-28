export function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

export function button(text, click, className) {
    const node = element('button', className, text);
    node.type = 'button';
    node.onclick = click;
    return node;
}

export function image(part) {
    const img = element('img');
    img.src = '/' + part.src;
    img.alt = part.label ?? '';
    img.style.borderRadius = part.radius + 'px';
    return img;
}

export function row(item) {
    const group = element('span', 'row');
    if (!item.parts) {
        const column = element('span', 'column', item.title);
        if (item.subtitle) column.append(element('small', '', item.subtitle));
        group.append(column);
    }
    for (const part of item.parts ?? []) {
        if (part.type === 'image') group.append(image(part));
        else if (part.type === 'badge') group.append(element('span', 'badge', part.value));
        else {
            const column = element('span', 'column');
            for (const line of part.lines) column.append(element(line.bold ? 'b' : 'span', '', line.text));
            group.append(column);
        }
    }
    return group;
}

// Common tab symbols. Unknown platform symbols keep their readable title.
const symbols = {
    book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
    'chevron.left.forwardslash.chevron.right': 'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
    'square.stack.3d.up': 'M12 3 2 8l10 5 10-5zM2 12l10 5 10-5M2 16l10 5 10-5',
    gearshape: 'M10.5 1.5h3l.7 2.5 1.9.8 2.3-1.3 2.1 2.1-1.3 2.3.8 1.9 2.5.7v3l-2.5.7-.8 1.9 1.3 2.3-2.1 2.1-2.3-1.3-1.9.8-.7 2.5h-3L9.8 20l-1.9-.8-2.3 1.3-2.1-2.1 1.3-2.3-.8-1.9-2.5-.7v-3L4 9.8l.8-1.9-1.3-2.3 2.1-2.1 2.3 1.3L9.8 4z M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
    house: 'M2 11 12 2l10 9m-3-2v12h-5v-7h-4v7H5V9',
    magnifyingglass: 'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0m-2 5 6 6',
    plus: 'M4 12h16M12 4v16',
};

function icon(name) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', symbols[name]);
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('data-symbol', name);
    svg.append(path);
    return svg;
}

// Track a finger across tab items without sending the app intermediate taps.
// Client rectangles already include the studio's zoom and layout direction.
function slideTabs(nav, select) {
    let start, moved = false;
    const itemAt = x => Array.from(nav.children).findIndex(tab => {
        const rect = tab.getBoundingClientRect();
        return x >= rect.left && x <= rect.right;
    });
    nav.onpointerdown = event => {
        if (event.button !== 0 || !event.isPrimary) return;
        moved = false;
        start = { x: event.clientX, pointer: event.pointerId };
        event.target.closest('button')?.setPointerCapture(event.pointerId);
    };
    nav.onpointermove = event => {
        if (event.pointerId !== start?.pointer || Math.abs(event.clientX - start.x) < 5 && !moved) return;
        moved = true;
        const index = itemAt(event.clientX);
        if (index >= 0) nav.style.setProperty('--drag', index);
    };
    nav.onpointerup = nav.onpointercancel = event => {
        if (event.pointerId !== start?.pointer) return;
        start = null;
        if (!moved) return;
        nav.style.removeProperty('--drag');
        const index = itemAt(event.clientX);
        if (event.type === 'pointerup' && index >= 0) select(index);
    };
    nav.addEventListener('click', event => {
        if (moved && event.detail) event.stopPropagation();
    }, true);
}

// Match Android RadioButton's single-line auto-size range. Measure in layout
// pixels so resizing the studio or zooming the entire device has no effect.
function fitAndroidTabs(nav) {
    const labels = Array.from(nav.querySelectorAll('span'));
    for (const label of labels) label.style.removeProperty('font-size');
    const sizes = labels.map(label => {
        const space = label.parentElement.clientWidth - 8;
        return space > 0 && space < label.scrollWidth ? Math.max(50, Math.floor(100 * space / label.scrollWidth)) : 100;
    });
    labels.forEach((label, i) => {
        if (sizes[i] < 100) label.style.fontSize = sizes[i] + '%';
    });
}

export function bars(parent, options, emit) {
    const top = element('header');
    const bottom = element('nav');
    parent.append(top, bottom);
    const state = { ...options };
    const android = parent.closest('.android');
    const observer = android && window.ResizeObserver ? new window.ResizeObserver(() => fitAndroidTabs(bottom)) : null;
    function select(index) {
        const { id } = state.tabs[index];
        // Native tab controls update their own selection before notifying the
        // app. An explicit update from the app may still change it back.
        paint({ selected: id });
        emit({ kind: 'tab', id });
    }
    if (parent.closest('.ios')) slideTabs(bottom, select);
    const paint = changes => {
        Object.assign(state, changes);
        top.hidden = state.hidden || !state.title;
        bottom.hidden = state.hidden || !state.tabs.length;
        const accent = state.accent;
        if (accent) parent.style.setProperty('--accent', `light-dark(${accent.color}, ${accent.colorDark ?? accent.color})`);
        if ('title' in changes || changes.actions) {
            top.replaceChildren(element('b', '', state.title));
            for (const { id, title } of state.actions) top.append(button(title, () => emit({ kind: 'action', id })));
        }
        if (changes.tabs) {
            bottom.style.setProperty('--tabs', state.tabs.length || 1);
            observer?.disconnect();
            bottom.replaceChildren(...state.tabs.map(({ title, symbol }, index) => {
                const tab = button('', () => select(index));
                if (parent.closest('.ios,.macos') && Object.hasOwn(symbols, symbol)) tab.append(icon(symbol));
                const label = element('span', '', title);
                tab.append(label);
                observer?.observe(label);
                return tab;
            }));
            observer?.observe(bottom);
        }
        const selected = state.tabs.findIndex(item => item.id === state.selected);
        bottom.style.setProperty('--selection', Math.max(0, selected));
        for (const [index, tab] of Array.from(bottom.children).entries()) {
            tab.setAttribute('aria-pressed', index === selected);
        }
        if (android && !bottom.hidden) fitAndroidTabs(bottom);
        if (parent.closest('.windows')) parent.style.setProperty('--columns', 1 + state.actions.length + state.tabs.length);
    };
    paint.dispose = () => observer?.disconnect();
    paint(options);
    return paint;
}
