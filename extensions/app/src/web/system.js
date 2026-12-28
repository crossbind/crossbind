// The app and studio share an origin, but each device has its own Window.
// Override only that window, before the page reads navigator at module load.
function systemLanguage() {
    const nav = window.navigator;
    let language = '';
    return code => {
        if (language === code) return false;
        language = code;
        if (nav) {
            if (code) {
                Object.defineProperties(nav, {
                    language: { configurable: true, value: code },
                    languages: { configurable: true, value: Object.freeze([code]) },
                });
            } else {
                delete nav.language;
                delete nav.languages;
            }
        }
        return true;
    };
}

// Keep ordinary width, orientation, pointer and theme queries native. For
// accessibility, turning an override off returns to the browser preference.
function mediaPreferences() {
    const query = window.matchMedia?.bind(window);
    const lists = new Map();
    let reduce = false, contrast = false;
    if (query) window.matchMedia = source => {
        const match = /^\s*\(\s*prefers-(reduced-motion|contrast)\s*:\s*(reduce|more|no-preference)\s*\)\s*$/i.exec(source);
        if (!match) return query(source);
        const isContrast = match[1].toLowerCase() === 'contrast';
        const value = match[2].toLowerCase();
        if (value !== 'no-preference' && value !== (isContrast ? 'more' : 'reduce')) return query(source);
        if (lists.has(source)) return lists.get(source);
        const list = query(source);
        const original = query(source);
        Object.defineProperty(list, 'matches', { get() {
            const enabled = isContrast ? contrast : reduce;
            return enabled ? value !== 'no-preference' : original.matches;
        } });
        lists.set(source, list);
        return list;
    };
    return (nextReduce, nextContrast) => {
        const before = Array.from(lists.values(), list => [list, list.matches]);
        reduce = nextReduce;
        contrast = nextContrast;
        for (const [list, matches] of before) {
            if (matches !== list.matches) list.dispatchEvent(new MediaQueryListEvent('change', {
                matches: list.matches, media: list.media,
            }));
        }
    };
}

// Lab, like the simulated platform controls, has fixed pixel sizes as well as
// relative type. Scale those declarations once, not each element inheriting them.
export function textScaling() {
    const changed = new Map();
    function visit(rules, factor) {
        for (const rule of rules) {
            if (rule.cssRules) visit(rule.cssRules, factor);
            if (!rule.selectorText) continue;
            for (const property of ['font-size', 'line-height']) {
                const style = rule.style;
                const value = style.getPropertyValue(property);
                if (!/^[\d.]+px$/.test(value)) continue;
                const priority = style.getPropertyPriority(property);
                const scaled = parseFloat(value) * factor + 'px';
                style.setProperty(property, scaled, priority);
                if (!changed.has(style)) changed.set(style, []);
                changed.get(style).push({ property, priority, value, scaled: style.getPropertyValue(property) });
            }
        }
    }
    return (sheets, factor) => {
        for (const [style, edits] of changed) {
            for (const { property, priority, value, scaled } of edits) {
                if (style.getPropertyValue(property) === scaled) style.setProperty(property, value, priority);
            }
        }
        changed.clear();
        if (factor === 1) return;
        for (const sheet of sheets) {
            try { visit(sheet.cssRules, factor); } catch (error) {
                if (error.name !== 'SecurityError') throw error; // Cross-origin sheets are opaque.
            }
        }
    };
}

const still = `*, *::before, *::after {
    animation-duration: .01ms !important; animation-iteration-count: 1 !important;
    transition-duration: .01ms !important; transition-delay: 0s !important; scroll-behavior: auto !important;
}`;

export function systemSettings(frame) {
    const listeners = new Set();
    const language = systemLanguage();
    const media = mediaPreferences();
    const resize = textScaling();
    const html = document.documentElement;
    const style = document.createElement('style');
    document.head.append(style);
    const layers = new Map();
    let scale = 1, motion = false;
    function sizes() {
        const sheets = Array.from(document.styleSheets ?? []);
        for (const [root] of layers) {
            if (!root.isConnected) layers.delete(root);
            else sheets.push(...root.getRootNode().styleSheets ?? []);
        }
        resize(sheets, scale);
    }
    function direction() {
        const forced = frame.dataset.direction;
        if (forced === 'rtl' || forced === 'ltr') return forced;
        if (html.dir) return html.dir;
        const code = frame.dataset.language;
        if (!code) return '';
        try {
            const locale = new Intl.Locale(code);
            const info = locale.getTextInfo?.() ?? locale.textInfo;
            return info?.direction ?? (/^(Arab|Hebr|Thaa|Syrc|Nkoo)$/.test(locale.maximize().script) ? 'rtl' : 'ltr');
        } catch {
            return '';
        }
    }
    function layout() {
        const dir = direction();
        const override = dir && dir !== html.dir ? `direction: ${dir} !important;` : '';
        style.textContent = `:where(html) { ${scale === 1 ? '' : 'font-size: ' + scale * 100 + '%;'} ${override} }${motion ? still : ''}`;
        for (const [root, css] of layers) {
            root.dir = dir || 'ltr';
            css.textContent = motion ? still : '';
        }
    }
    function update(initial = false) {
        const changed = language(frame.dataset.language || '');
        motion = frame.dataset.motion === 'true';
        media(motion, frame.dataset.contrast === 'true');
        const percent = Number(frame.dataset.scale);
        scale = percent >= 80 && percent <= 160 ? percent / 100 : 1;
        layout();
        sizes();
        if (!initial && changed) {
            window.dispatchEvent(new Event('languagechange'));
            for (const listener of listeners) listener();
        }
    }
    update(true);
    addEventListener('load', sizes);
    if (window.MutationObserver) {
        new MutationObserver(layout).observe(html, { attributes: true, attributeFilter: ['dir'] });
        // A dev server may replace a stylesheet after the initial load.
        new MutationObserver(records => {
            if (scale !== 1 && records.some(record => record.target !== style)) sizes();
        }).observe(document.head, { childList: true, subtree: true });
    }
    return {
        update,
        attach(root) {
            const shadow = root.getRootNode();
            const css = document.createElement('style');
            shadow.append(css);
            layers.set(root, css);
            root.dir = direction() || 'ltr';
            css.textContent = motion ? still : '';
            shadow.addEventListener('load', event => {
                if (scale !== 1 && event.target.localName === 'link') sizes();
            }, true);
        },
        detach(root) { layers.delete(root); },
        on(name, listener) {
            if (name === 'active') listeners.add(listener);
            return () => listeners.delete(listener);
        },
    };
}
