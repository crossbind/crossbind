// Only controls with an insertion point summon a keyboard. Ignore the search
// and form controls the browser implements as buttons or dedicated pickers.
export function editorFor(node) {
    if (node?.isContentEditable) {
        while (node.parentElement?.isContentEditable) node = node.parentElement;
    } else if (node?.localName === 'input') {
        if (!['text', 'password', 'search', 'tel', 'url', 'email', 'number'].includes(node.type || 'text')) return;
    } else if (node?.localName !== 'textarea') return;
    if (node.disabled || node.readOnly || node.matches(':disabled') || node.closest('[inert],[hidden]')) return;
    if ((node.inputMode || node.getAttribute('inputmode')) === 'none') return;
    return node;
}

export function keyboardMode(node) {
    const hint = node?.inputMode || node?.getAttribute('inputmode') || node?.type;
    if (hint === 'number') return 'decimal';
    return ['numeric', 'decimal', 'tel', 'email', 'url', 'search'].includes(hint) ? hint : 'text';
}

const multiline = node => node.localName === 'textarea' || node.isContentEditable;
export function returnKey(node) {
    if (!node) return 'return';
    const hint = node.enterKeyHint || node.getAttribute('enterkeyhint');
    if (hint) return hint === 'enter' ? 'return' : hint;
    if (multiline(node)) return 'return';
    return keyboardMode(node) === 'search' ? 'search' : 'done';
}

function moveFocus(field, direction) {
    const scope = field.closest('dialog') ?? field.getRootNode();
    const fields = field.form ? Array.from(field.form.elements) : Array.from(scope.querySelectorAll('input,textarea,[contenteditable]'));
    for (let i = fields.indexOf(field) + direction; fields[i]; i += direction) {
        const next = fields[i];
        if (!editorFor(next) || next.tabIndex < 0 && next.hasAttribute('tabindex')) continue;
        if (next.getClientRects && !next.getClientRects().length) continue;
        next.focus();
        return true;
    }
    return false;
}

function submit(field) {
    const form = field.form;
    if (form) {
        // A dialog form needs the default submit button's value. A plain
        // requestSubmit() loses it and a Save can turn into Cancel.
        const button = Array.from(form.elements).find(control => control.type === 'submit');
        if (button) button.click();
        else form.requestSubmit();
        if (!form.noValidate && !button?.formNoValidate && field.validity?.valid === false) return;
    }
    field.blur();
}

// setRangeText addresses UTF-16 offsets. Delete an entire grapheme even
// when the previous character contains a combining mark or emoji sequence.
const segments = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
function replace(field, text, erase) {
    const value = field.value;
    const from = field.selectionStart ?? value.length;
    const end = field.selectionEnd ?? from;
    const start = erase && from === end && from ? segments.segment(value).containing(from - 1).index : from;
    if (erase && start === end) return false;
    if (field.maxLength >= 0 && text.length + value.length - (end - start) > field.maxLength) return false;
    if (field.selectionStart != null) field.setRangeText(text, start, end, 'end');
    else {
        // Email and number inputs expose no selection API.
        const next = value.slice(0, start) + text + value.slice(end);
        if (field.type === 'number' && next && !Number.isFinite(Number(next))) return false;
        field.value = next;
    }
    return true;
}

export function typeKey(field, key) {
    const erase = key === 'Backspace';
    const enter = key === 'Enter';
    const keyboard = type => new KeyboardEvent(type, { key, bubbles: true, composed: true, cancelable: true });
    const allowed = field.dispatchEvent(keyboard('keydown'));
    try {
        if (!allowed || !field.isConnected || editorFor(field) !== field) return;
        if (enter) {
            const action = returnKey(field);
            if (action === 'next' && moveFocus(field, 1)) return;
            if (action === 'previous' && moveFocus(field, -1)) return;
            if (!multiline(field) || action !== 'return') return submit(field);
        }
        const text = erase ? '' : enter ? '\n' : key;
        const inputType = erase ? 'deleteContentBackward' : enter ? 'insertLineBreak' : 'insertText';
        const input = type => new InputEvent(type, {
            inputType, data: erase || enter ? null : text, bubbles: true, composed: true, cancelable: type === 'beforeinput',
        });
        if (!field.dispatchEvent(input('beforeinput'))) return;
        // Use the editing host's undo history where available. The browser
        // emits its own input event when the edit succeeds.
        const command = erase ? 'delete' : enter ? 'insertLineBreak' : 'insertText';
        if (field.ownerDocument.execCommand?.(command, false, text)) return;
        if (!field.isContentEditable && replace(field, text, erase)) field.dispatchEvent(input('input'));
    } finally {
        field.dispatchEvent(keyboard('keyup'));
    }
}
