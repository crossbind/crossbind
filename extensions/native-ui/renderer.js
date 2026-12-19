import { views } from './views.js';
import { imagePart } from './list.js';
import { appearance, sameAppearance } from './appearance.js';
import { accessibility, sameAccessibility } from './accessibility.js';

export const Stack = props => ({ ...props, type: 'stack' });
export const NativeView = Stack;
export const Text = props => ({ ...props, type: 'text' });
export const Image = props => ({ ...props, type: 'image' });
export const Switch = props => ({ ...props, type: 'switch' });
export const Button = props => ({ ...props, type: 'button' });

export const TextInput = props => ({ ...props, type: 'input' });
export const ScrollView = props => ({ ...props, type: 'scroll' });
export const Slider = props => ({ ...props, type: 'slider' });
export const ProgressView = props => ({ ...props, type: 'progress' });
export const Picker = props => ({ ...props, type: 'picker' });
export const DatePicker = props => ({ ...props, type: 'date' });
export const SegmentedControl = props => ({ ...props, type: 'segments' });
export const Stepper = props => ({ ...props, type: 'stepper' });
export const SearchBar = props => ({ ...props, type: 'search' });
export const Menu = props => ({ ...props, type: 'menu' });
export const ContextMenu = props => ({ ...props, type: 'contextMenu' });
export const ActivityIndicator = props => ({ ...props, type: 'activity' });

function stepRange({ min = 0, max = 100, step = 1 }) {
    if (![min, max, step].every(n => Number.isInteger(n) && Math.abs(n) <= 1e9)
        || min >= max || step <= 0 || (max - min) % step)
        throw new TypeError('native-ui: invalid stepper range');
    return { min, max, step };
}

function validValue(type, value, items, range) {
    switch (type) {
        case 'stepper': return Number.isInteger(value) && value >= range.min && value <= range.max
            && (value - range.min) % range.step === 0;
        case 'activity':
        case 'switch': return typeof value === 'boolean';
        case 'slider':
        case 'progress': return Number.isFinite(value) && value >= 0 && value <= 1;
        case 'search':
        case 'input': return typeof value === 'string' && !/[\0\r\n]/.test(value);
        case 'segments':
        case 'picker': return items.includes(value);
        case 'date': {
            if (typeof value !== 'string' || !/^(19\d\d|20\d\d|2100)-\d\d-\d\d$/.test(value)) return false;
            const date = new Date(value + 'T00:00:00Z');
            return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
        }
        default: return false;
    }
}

function label(value) {
    if (typeof value !== 'string' || !value.trim() || value.includes('\0'))
        throw new TypeError('native-ui: invalid renderer label');
    return value;
}

function distance(value = 0) {
    if (!Number.isFinite(value) || value < 0 || value > 128)
        throw new TypeError('native-ui: invalid stack spacing or padding');
    return value;
}

const layoutFields = ['width', 'height', 'flex', 'alignItems', 'justifyContent'];

function layoutOf(node, root) {
    const { width, flex, alignItems, justifyContent } = node;
    // A fixed scroll viewport carries height on the node itself.
    const height = node.type === 'scroll' ? undefined : node.height;
    if (width === undefined && height === undefined && flex === undefined
        && alignItems === undefined && justifyContent === undefined) return;
    const layout = {};
    for (const [key, n] of [['width', width], ['height', height], ['flex', flex]]) {
        if (n === undefined) continue;
        if (root || !Number.isFinite(n) || (key === 'flex' ? n < 0 || n > 1000 : n < 1 || n > 32768))
            throw new TypeError('native-ui: invalid child ' + key);
        layout[key] = n;
    }
    const group = node.type === 'stack' || node.type === 'scroll';
    if (alignItems !== undefined) {
        if (!group || !['start', 'center', 'end', 'stretch'].includes(alignItems))
            throw new TypeError('native-ui: invalid alignItems');
        layout.alignItems = alignItems;
    }
    if (justifyContent !== undefined) {
        if (!group || !['start', 'center', 'end', 'space-between'].includes(justifyContent))
            throw new TypeError('native-ui: invalid justifyContent');
        layout.justifyContent = justifyContent;
    }
    return layout;
}

// Callbacks and developer-defined props never enter the native message.
// Keys identify siblings. Event addresses only live for a single render.
function compile(tree, revision) {
    let count = 0;
    const handlers = new Map();
    const dragIds = new Set();
    let focused = false;
    function visit(node, depth, index) {
        const part = compileNode(node, depth, index);
        if (node.accessibility !== undefined) {
            const info = accessibility(node.accessibility, part.type, handlers.get(part.event));
            if (info?.focus) {
                if (focused) throw new TypeError('native-ui: only one accessibility focus target is allowed');
                focused = true;
            }
            if (info) part.accessibility = info;
        }
        const layout = layoutOf(node, depth === 1);
        if (layout) part.layout = layout;
        if (node.nativeStyle !== undefined) {
            const style = appearance(node.nativeStyle, part.type);
            if (style) part.appearance = style;
        }
        return part;
    }
    function compileNode(node, depth, index) {
        if (++count > 256 || depth > 16) throw new RangeError('native-ui: renderer tree too large');
        const type = node?.type;
        const key = node?.key === undefined ? '#' + index : ':' + label(node.key);
        if (type === 'stack' || type === 'scroll') {
            const { direction = 'vertical', spacing, padding, children } = node;
            if (!['vertical', 'horizontal'].includes(direction)) throw new TypeError('native-ui: invalid stack direction');
            const keys = new Set();
            const nodes = [];
            function append(child, nesting) {
                if (nesting > 16) throw new RangeError('native-ui: too many nested child arrays');
                if (Array.isArray(child)) {
                    for (const item of child) append(item, nesting + 1);
                    return;
                }
                if (child == null || child === false) return;
                const part = visit(child, depth + 1, nodes.length);
                if (keys.has(part.key)) throw new TypeError('native-ui: duplicate sibling key');
                keys.add(part.key);
                nodes.push(part);
            }
            append(children, 0);
            const group = { type, key, spacing: distance(spacing), padding: distance(padding), children: nodes };
            if (type === 'stack') return { ...group, direction };
            if (direction === 'vertical' && node.height === undefined && node.flex > 0) return group;
            if (direction !== 'vertical' || !Number.isFinite(node.height) || node.height < 1 || node.height > 32768)
                throw new TypeError('native-ui: invalid scroll view');
            return { ...group, height: node.height };
        }
        if (type === 'text') {
            const { weight = 'regular', children } = node;
            if (!['regular', 'bold'].includes(weight)) throw new TypeError('native-ui: invalid text weight');
            const parts = Array.isArray(children) ? children : [children];
            if (parts.some(value => typeof value !== 'string' && !Number.isFinite(value)))
                throw new TypeError('native-ui: invalid text children');
            return { type, key, text: label(parts.join('')), bold: weight === 'bold' };
        }
        if (type === 'image') return { ...imagePart(node), key, label: node.label === undefined ? '' : label(node.label) };
        const menu = type === 'menu' || type === 'contextMenu';
        if (!menu && !['button', 'switch', 'slider', 'input', 'date', 'picker', 'progress',
            'segments', 'stepper', 'search', 'activity'].includes(type))
            throw new TypeError('native-ui: unknown renderer component');
        const { animating = true } = node;
        const value = type === 'activity' ? animating : node.value;
        const range = type === 'stepper' ? stepRange(node) : undefined;
        let items;
        if (type === 'picker' || type === 'segments' || menu) {
            if (!Array.isArray(node.items) || !node.items.length || node.items.length > 100)
                throw new TypeError('native-ui: expected 1 to 100 ' + type + ' items');
            items = Array.from(node.items, label);
            if (new Set(items).size !== items.length) throw new TypeError('native-ui: duplicate ' + type + ' item');
        }
        if (!menu && type !== 'button' && !validValue(type, value, items, range))
            throw new TypeError('native-ui: invalid ' + type + ' value');
        if (type === 'progress' || type === 'activity') return { type, key, value, label: label(node.label) };
        const { disabled = false } = node;
        const handler = menu ? node.onSelect : type === 'button' ? node.onPress : node.onChange;
        if (typeof disabled !== 'boolean' || typeof handler !== 'function'
            || (type === 'contextMenu' && typeof node.onPress !== 'function')
            || (type === 'search' && node.onSubmit !== undefined && typeof node.onSubmit !== 'function'))
            throw new TypeError('native-ui: invalid renderer control');
        const event = count;
        if (!disabled && type !== 'button') handlers.set(event, {
            type, handler, items, range, onPress: node.onPress, onSubmit: node.onSubmit,
        });
        const control = { type, key, event, disabled, label: label(node.label) };
        if (menu) return { ...control, items };
        if (range) return { ...control, value, ...range };
        if (type === 'button') {
            const { onLongPress, onSwipe, dragId, onDrop } = node;
            for (const [name, fn] of [['longPress', onLongPress], ['swipe', onSwipe], ['drop', onDrop]]) {
                if (fn === undefined) continue;
                if (typeof fn !== 'function') throw new TypeError('native-ui: invalid ' + name + ' handler');
                control[name] = true;
            }
            if (dragId !== undefined) {
                if (onLongPress || typeof dragId !== 'string' || !dragId || dragId.includes('\0') || dragIds.has(dragId))
                    throw new TypeError('native-ui: invalid, duplicate or conflicting dragId');
                dragIds.add(dragId);
                control.dragId = dragId;
            }
            if (!disabled) handlers.set(event, { type, handler, onLongPress, onSwipe, dragId, onDrop });
            return control;
        }
        if (type === 'input' || type === 'search') {
            const { placeholder = '' } = node;
            if (!validValue('input', placeholder)) throw new TypeError('native-ui: invalid placeholder');
            return { ...control, value, placeholder };
        }
        if (items) return { ...control, value, items };
        return { ...control, value };
    }
    if (tree?.type !== 'stack') throw new TypeError('native-ui: expected a root Stack');
    const { animationDuration = 0, animationCurve = 'default' } = tree;
    if (animationCurve !== 'default' && animationCurve !== 'spring')
        throw new TypeError('native-ui: invalid animation curve');
    if (!Number.isInteger(animationDuration) || animationDuration < 0 || animationDuration > 3000)
        throw new TypeError('native-ui: invalid animation duration');
    return { props: { type: 'tree', tree: visit(tree, 1, 0), revision }, handlers, animationDuration, animationCurve };
}

const fields = {
    stack: ['direction', 'spacing', 'padding'],
    text: ['text', 'bold'],
    image: ['src', 'radius', 'label'],
    button: ['label', 'disabled'],
    switch: ['label', 'disabled', 'value'],
    input: ['label', 'disabled', 'value', 'placeholder'],
    scroll: ['height', 'spacing', 'padding'],
    slider: ['label', 'disabled', 'value'],
    progress: ['label', 'value'],
    picker: ['label', 'disabled', 'value'],
    date: ['label', 'disabled', 'value'],
    segments: ['label', 'disabled', 'value'],
    stepper: ['label', 'disabled', 'value'],
    search: ['label', 'disabled', 'value', 'placeholder'],
    menu: ['label', 'disabled'],
    contextMenu: ['label', 'disabled'],
    activity: ['label', 'value'],
};

// Preorder addresses (including stacks) match the event numbers from compile.
// A changed sibling order, key or type invalidates them for the whole tree.
function diff(previous, next, edited) {
    let index = 0;
    const changes = [];
    function visit(before, after) {
        if (before.type !== after.type || before.key !== after.key) return false;
        // Switching sizing modes also replaces the native height constraint.
        if (after.type === 'scroll' && ('height' in before) !== ('height' in after)) return false;
        // A change of recognizers needs a fresh native binding.
        if (after.type === 'button' && (before.swipe !== after.swipe || before.longPress !== after.longPress
            || before.dragId !== after.dragId || before.drop !== after.drop)) return false;
        ++index;
        let change;
        if ((before.layout || after.layout) && layoutFields.some(k => before.layout?.[k] !== after.layout?.[k]))
            change = { index, type: after.type, layout: after.layout ?? {} };
        if (!sameAccessibility(before.accessibility, after.accessibility)) {
            change ??= { index, type: after.type };
            change.accessibility = after.accessibility ?? {};
        }
        if (!sameAppearance(before.appearance, after.appearance)) {
            change ??= { index, type: after.type };
            change.appearance = after.appearance ?? {};
        }
        // Unchanged labels are common in long stacks. Avoid dynamic property lookups.
        if (!change && after.type === 'text' && before.text === after.text && before.bold === after.bold) return true;
        if (after.type === 'stepper' && (before.min !== after.min || before.max !== after.max || before.step !== after.step)) return false;
        if (after.items && (before.items.length !== after.items.length
            || before.items.some((item, i) => item !== after.items[i]))) return false;
        for (const field of fields[after.type]) {
            if (before[field] === after[field] && !(field === 'value' && edited?.has(index))) continue;
            change ??= { index, type: after.type };
            change[field] = after[field];
        }
        if (change && (after.type === 'input' || after.type === 'search') && 'value' in change) {
            // Do not overwrite a newer keystroke while an earlier update is in flight.
            change.expected = edited?.get(index) ?? before.value;
        }
        if (change) changes.push(change);
        if (after.type === 'stack' || after.type === 'scroll') {
            if (before.children.length !== after.children.length) return false;
            for (let i = 0; i < after.children.length; ++i) {
                if (!visit(before.children[i], after.children[i])) return false;
            }
        }
        return true;
    }
    if (!visit(previous.tree, next.tree)) return next;
    return changes.length ? { base: previous.revision, revision: next.revision, changes } : null;
}

async function mount(element, tree, { signal, origin, batch = true } = {}) {
    if (typeof batch !== 'boolean') throw new TypeError('native-ui: invalid batch option');
    let revision = 0;
    let current = compile(tree, revision);
    // Native controls can move before JS accepts their value.
    const edited = new Map();
    let editVersion = 0;
    let queue = Promise.resolve();
    let pending;
    const view = await views.mount('native-ui', element, {
        signal, origin, props: current.props,
        onMessage(message) {
            if (!current || message?.revision !== current.props.revision || signal?.aborted) return;
            const target = current.handlers.get(message.event);
            if (target?.type === 'button') {
                if (message.kind === 'accessibilityAction') target.actions?.get(message.value)?.();
                if (message.kind === 'press') target.handler();
                if (message.kind === 'longPress') target.onLongPress?.();
                if (message.kind === 'swipe' && (message.value === 'left' || message.value === 'right'))
                    target.onSwipe?.(message.value);
                if (message.kind === 'drop' && message.source !== message.event) {
                    const source = current.handlers.get(message.source);
                    if (source?.dragId) target.onDrop?.(source.dragId);
                }
                return;
            }
            if (target?.type === 'menu' || target?.type === 'contextMenu') {
                if (message.kind === 'select' && target.items.includes(message.value)) target.handler(message.value);
                if (message.kind === 'press' && target.type === 'contextMenu') target.onPress();
                return;
            }
            if (target?.type === 'search' && message.kind === 'submit' && validValue('search', message.value))
                target.onSubmit?.(message.value);
            if (target && message.kind === 'change' && validValue(target.type, message.value, target.items, target.range)) {
                edited.set(message.event, message.value);
                ++editVersion;
                target.handler(message.value);
            }
        },
    });
    return {
        refresh: view.refresh,
        dispose() { current = null; view.dispose(); },
        async render(next) {
            if (!current) throw new Error('native-ui: renderer disposed');
            // Validate every request before replacing a waiting frame. Once sent,
            // a frame owns its acknowledgement and can no longer be superseded.
            const request = {
                frame: compile(next, ++revision), sent: editVersion,
                observed: edited.size ? new Map(edited) : null,
            };
            if (pending) {
                pending.latest = request;
                return pending.result;
            }
            const group = { latest: request };
            const apply = queue.then(async () => {
                pending = undefined;
                const { frame, sent, observed } = group.latest;
                if (!current) throw new Error('native-ui: renderer disposed');
                signal?.throwIfAborted();
                const update = diff(current.props, frame.props, observed);
                if (!update) {
                    current.handlers = frame.handlers;
                    return;
                }
                const animate = frame.animationDuration && !globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
                const send = props => view.update(animate ? {
                    ...props, animationDuration: frame.animationDuration,
                    ...(frame.animationCurve === 'spring' && { animationCurve: 'spring' }),
                } : props);
                const result = await send(update);
                if (current && update.changes && result === 'resync') await send(frame.props);
                // A user interaction during the native call still needs reconciliation.
                if (sent === editVersion) edited.clear();
                if (current) current = frame;
            });
            queue = apply.catch(() => {});
            if (batch) {
                group.result = apply;
                pending = group;
            }
            return apply;
        },
    };
}

export const renderer = { mount };
