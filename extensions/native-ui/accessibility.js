const fields = new Set(['label', 'hint', 'role', 'focus', 'selected', 'actions']);

function invalid(field) {
    throw new TypeError('native-ui: invalid accessibility.' + field);
}

function text(value, field) {
    if (typeof value !== 'string' || !value.trim() || value.includes('\0')) invalid(field);
    return value.trim();
}

// Only action names cross the bridge. Native events look up the latest handler
// by label within the current button, never by an array index from an old menu.
export function accessibility(options, type, target) {
    if (!options || typeof options !== 'object' || Array.isArray(options) || type === 'stack' || type === 'scroll')
        invalid('object');
    const out = {};
    for (const key of Object.keys(options)) if (!fields.has(key)) invalid(key);
    const { label, hint, role, focus, selected, actions } = options;
    if (label !== undefined) out.label = text(label, 'label');
    if (hint !== undefined) out.hint = text(hint, 'hint');
    if (role !== undefined) {
        if (type !== 'text' || role !== 'heading') invalid('role');
        out.role = role;
    }
    if (focus !== undefined && typeof focus !== 'boolean') invalid('focus');
    if (focus) out.focus = true;
    if (selected !== undefined && (type !== 'button' || typeof selected !== 'boolean')) invalid('selected');
    if (selected) out.selected = true;
    if (actions !== undefined) {
        if (type !== 'button' || !Array.isArray(actions) || actions.length > 8) invalid('actions');
        const callbacks = new Map();
        for (const action of actions) {
            const name = text(action?.label, 'actions');
            if (callbacks.has(name) || typeof action.onPress !== 'function') invalid('actions');
            callbacks.set(name, action.onPress);
        }
        if (callbacks.size && target) {
            out.actions = [...callbacks.keys()];
            target.actions = callbacks;
        }
    }
    if (Object.keys(out).length) return out;
}

export function sameAccessibility(a, b) {
    if (!a || !b) return a === b;
    return a.label === b.label && a.hint === b.hint && a.role === b.role && a.focus === b.focus
        && a.selected === b.selected && a.actions?.length === b.actions?.length
        && (!a.actions || a.actions.every((name, index) => name === b.actions[index]));
}
