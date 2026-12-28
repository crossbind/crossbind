import { button, element } from './elements.js';
import { editorFor, keyboardMode, returnKey, typeKey } from './editing.js';

const english = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
const turkish = ['qwertyuıopğü', 'asdfghjklşi', 'zxcvbnmöç'];
const arabic = ['ضصثقفغعهخحج', 'شسيبلاتنمكط', 'ئءؤرلىةوزظدذ'];
const trKeys = { done: 'bitti', search: 'ara', return: 'geç', next: 'sonraki', go: 'git', send: 'gönder', previous: 'önceki' };
const arKeys = { done: 'تم', search: 'بحث', return: 'رجوع', next: 'التالي', go: 'اذهب', send: 'إرسال', previous: 'السابق' };
const digits = ['1234567890', '-/:;()$&@"', ".,?!'"];
const symbols = ['[]{}#%^*+=', '_\\|~<>€£•', ".,?!'"];

function layout(keys, press, dismiss) {
    let mode, alphabet, plane, shifted, action, decimal;
    const key = (line, text, label, click) => {
        const node = button(text, click ?? (() => {
            press(text);
            if (shifted) { shifted = false; draw(); }
        }));
        if (label) {
            node.dataset.key = label;
            node.setAttribute('aria-label', label);
        }
        node.tabIndex = -1;
        line.append(node);
        return node;
    };
    function draw() {
        const ios = keys.parentElement.classList.contains('ios');
        const rows = [];
        const line = () => {
            const row = element('div');
            rows.push(row);
            return row;
        };
        const backspace = row => key(row, '⌫', 'Delete', () => press('Backspace'));
        const names = alphabet === turkish ? trKeys : alphabet === arabic ? arKeys : {};
        const label = names[action] ?? action;
        const done = row => {
            const glyph = { return: '↵', next: '→', previous: '←', search: '⌕', go: '→', send: '➤' };
            const enter = key(row, ios ? label : glyph[action] ?? '✓', 'Return', () => press('Enter'));
            enter.title = label;
        };
        const number = ['tel', 'numeric', 'decimal'].includes(mode);
        keys.dataset.mode = mode;
        keys.classList.toggle('numpad', number);
        if (number) {
            for (const letters of ['123', '456', '789']) {
                const row = line();
                for (const value of letters) key(row, value);
            }
            const row = line();
            if (mode === 'decimal') key(row, decimal);
            else if (mode === 'tel') key(row, '+');
            else done(row);
            key(row, '0');
            backspace(row);
        } else {
            const abc = plane === alphabet;
            plane.forEach((letters, index) => {
                const row = line();
                if (index === 2 && plane !== arabic) {
                    if (abc) {
                        const shift = key(row, '⇧', 'Shift', () => { shifted = !shifted; draw(); });
                        shift.setAttribute('aria-pressed', shifted);
                    } else key(row, plane === digits ? '#+=' : '123', 'Symbols', () => {
                        plane = plane === digits ? symbols : digits;
                        draw();
                    });
                }
                for (const letter of shifted ? letters.toLocaleUpperCase(keys.lang) : letters) key(row, letter);
                if (index === 2) backspace(row);
            });
            const foot = line();
            key(foot, abc ? (ios ? '123' : '?123') : 'ABC', abc ? 'Numbers' : 'Letters', () => {
                plane = abc ? digits : alphabet;
                shifted = false;
                draw();
            });
            if (mode === 'email') key(foot, '@');
            else if (mode === 'url') key(foot, '/');
            else if (!ios) key(foot, ',');
            const space = alphabet === turkish ? 'boşluk' : alphabet === arabic ? 'مسافة' : 'space';
            key(foot, ios ? space : '', 'Space', () => press(' '));
            if (!ios || mode === 'email' || mode === 'url') key(foot, '.');
            done(foot);
        }
        const close = button('⌄', dismiss, 'dismiss');
        close.setAttribute('aria-label', 'Dismiss keyboard');
        close.tabIndex = -1;
        keys.replaceChildren(...rows, close);
    }
    return field => {
        mode = keyboardMode(field);
        action = returnKey(field);
        const lang = window.frameElement.dataset.language || field?.closest('[lang]')?.lang || document.documentElement.lang;
        // Keep URLs and email addresses on a Latin keyboard. A number
        // control accepts a period even when text fields use a decimal comma.
        const useArabic = /^ar(?:-|$)/i.test(lang) && !['email', 'url'].includes(mode);
        alphabet = /^tr(?:-|$)/i.test(lang) ? turkish : useArabic ? arabic : english;
        keys.lang = alphabet === turkish ? 'tr' : alphabet === arabic ? 'ar' : 'en';
        decimal = '.';
        if (mode === 'decimal' && field?.type !== 'number' && lang) {
            try {
                decimal = new Intl.NumberFormat(lang).formatToParts(1.5).find(part => part.type === 'decimal').value;
            } catch { /* A page can declare an invalid lang. */ }
        }
        plane = alphabet;
        shifted = false;
        draw();
    };
}

// The keyboard lives beside the page, like the device's input method. This
// keeps it above both HTML dialogs and native sheets without covering them.
export function keyboard(root, notify) {
    const host = root.getRootNode().host;
    const address = window.frameElement.dataset.platform === 'web' && host.parentElement.querySelector('.address');
    const keys = element('div', 'keys');
    keys.setAttribute('role', 'group');
    keys.setAttribute('aria-label', 'On-screen keyboard');
    keys.hidden = true;
    keys.onpointerdown = event => event.preventDefault();
    root.append(keys);
    let target, height = 0, visible = false, pointer;
    // The editable Playground runs in an opaque frame. Its owner forwards
    // focus hints and receives virtual keys, never the field value.
    const guest = field => field?.localName === 'iframe' && field.hasAttribute('data-playground');
    const forward = (field, key) => field.dispatchEvent(new CustomEvent('crossbind:virtual-key', { detail: key }));
    const draw = layout(keys, key => {
        if (guest(target)) return forward(target, key);
        if (target?.isConnected) typeKey(target, key);
    }, dismiss);
    function measure() {
        const next = keys.hidden ? 0 : keys.offsetHeight || 0;
        if (visible === !keys.hidden && height === next) return;
        visible = !keys.hidden;
        height = next;
        notify({ visible, height });
        if (visible) reveal();
    }
    function reveal() {
        window.requestAnimationFrame?.(() => {
            if (!target?.isConnected || keys.hidden || target === address) return;
            if (guest(target)) return forward(target, 'Reveal');
            const frame = window.frameElement;
            const overlay = frame.hasAttribute('data-overlay') && !host.parentElement.hasAttribute('data-covered');
            const obscured = overlay && target.getBoundingClientRect().bottom > innerHeight - height;
            target.scrollIntoView({ block: obscured ? 'center' : 'nearest', inline: 'nearest' });
        });
    }
    function show(field) {
        if (!keys.hidden && target === field) return;
        const wasVisible = !keys.hidden;
        target = field;
        if (field) removed?.observe(document.documentElement, { childList: true, subtree: true });
        draw(field);
        keys.hidden = false;
        measure();
        if (wasVisible) reveal();
    }
    function hide() {
        removed?.disconnect();
        target = null;
        pointer = null;
        keys.hidden = true;
        measure();
    }
    function dismiss() {
        const field = target;
        hide();
        if (guest(field)) return forward(field, 'Dismiss');
        field?.blur();
    }
    // A touch browser already supplies its own IME. Leave it in charge unless
    // the developer explicitly asks for the simulated keyboard.
    const system = window.matchMedia?.('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;
    const focus = event => {
        const field = editorFor(event.composedPath()[0]);
        if (!field) return;
        if (!system || !keys.hidden) show(field);
        else target = field;
    };
    // Switching a Web viewport to desktop tears down just this input method.
    // Keep the page, its form values and the rest of its listeners alive.
    const off = [];
    function listen(type, handler, capture = false) {
        // Node 24's EventTarget needs the options form to remove capturing listeners.
        const options = { capture };
        addEventListener(type, handler, options);
        off.push(() => removeEventListener(type, handler, options));
        // The mobile address field belongs to the studio's document. Watch
        // only that field so the studio's size inputs keep their own keyboard.
        if (address && ['focusin', 'click', 'focusout', 'keydown'].includes(type)) {
            address.addEventListener(type, handler, options);
            off.push(() => address.removeEventListener(type, handler, options));
        }
    }
    listen('focusin', focus, true);
    listen('crossbind:guest-focus', event => {
        const field = event.target;
        if (!guest(field)) return;
        if (!event.detail) {
            if (field === target) hide();
            return;
        }
        if (!system || !keys.hidden) {
            if (target === field && !keys.hidden) draw(field);
            else show(field);
        } else target = field;
    });
    const refresh = () => { if (!keys.hidden) draw(target); };
    listen('languagechange', refresh);
    listen('resize', () => { if (!keys.hidden) reveal(); });
    // A page can retain focus on an editor across a viewport change. A tap
    // in the same field then has no focusin event.
    listen('click', event => {
        const field = editorFor(event.composedPath()[0]);
        if (field && field.getRootNode().activeElement === field && keys.hidden) focus(event);
    }, true);
    listen('blur', hide);
    // A tap on Save blurs the input before the button receives its click.
    // Keep the button under the pointer until the tap has finished.
    const checkBlur = () => {
        if (pointer == null && target && target.getRootNode().activeElement !== target) hide();
    };
    listen('pointerdown', event => {
        if (event.isPrimary && !keys.hidden) pointer = event.pointerId;
    }, true);
    const released = event => {
        if (pointer == null || event.pointerId !== pointer) return;
        pointer = null;
        setTimeout(checkBlur, 0);
    };
    listen('pointerup', released, true);
    listen('pointercancel', released, true);
    listen('focusout', event => {
        const previous = target;
        if (!previous || event.composedPath()[0] !== previous) return;
        if (previous !== address && editorFor(event.relatedTarget)) return;
        // A focus transfer should not collapse and reopen the device viewport.
        queueMicrotask(() => {
            if (target === previous) checkBlur();
        });
    }, true);
    listen('keydown', event => {
        if (keys.hidden || event.key !== 'Escape' || event.isComposing) return;
        event.preventDefault();
        event.stopImmediatePropagation();
        dismiss();
    }, true);
    const Observer = host.ownerDocument.defaultView?.ResizeObserver;
    const observer = Observer && new Observer(measure);
    observer?.observe(keys);
    const removed = window.MutationObserver && new window.MutationObserver(() => {
        if (target && !target.isConnected) hide();
    });
    return {
        get visible() { return !keys.hidden; },
        refresh,
        toggle() { if (keys.hidden) show(target); else dismiss(); },
        dismiss,
        dispose() {
            off.forEach(stop => stop());
            observer?.disconnect();
            hide();
            host.remove();
        },
    };
}
