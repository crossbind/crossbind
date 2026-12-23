import { device, invoke } from '@crossbind/core-app-page';
import { createWindow, mountList, rowParts } from './list.js';
import { reactiveSheet } from './sheet.js';
import { bindRoute, mountSurface, ScreenSlot, screenViews } from './views.js';
import { renderer } from './renderer.js';
import { animatePage } from './motion.js';
import { appearance } from './appearance.js';
export { screenStack } from './stack.js';
export { views, textInput } from './views.js';
export { renderer, NativeView, Stack, Image, Text, Switch, Button,
    TextInput, ScrollView, Slider, ProgressView, Picker, DatePicker,
    SegmentedControl, Stepper, SearchBar, Menu, ContextMenu, ActivityIndicator } from './renderer.js';

const call = (method, options, transport) => invoke(`native-ui.${method}`, options, transport);

function text(value, field) {
    if (typeof value !== 'string' || !value.trim() || value.includes('\0')) throw new TypeError(`native-ui: invalid ${field}`);
    return value;
}

function boolean(value, field) {
    if (typeof value !== 'boolean') throw new TypeError(`native-ui: expected ${field} as a boolean`);
    return value;
}

function items(values, limit) {
    if (!Array.isArray(values) || values.length > limit) throw new TypeError(`native-ui: expected up to ${limit} items`);
    const ids = new Set();
    return Array.from(values, ({ id, title, subtitle, symbol }) => {
        if (ids.has(id)) throw new TypeError(`native-ui: duplicate id ${id}`);
        ids.add(id);
        const row = { id: text(id, 'id'), title: text(title, 'title') };
        if (subtitle !== undefined) row.subtitle = text(subtitle, 'subtitle');
        if (symbol !== undefined) row.symbol = text(symbol, 'symbol');
        return row;
    });
}

// Keep the call open for exactly as long as the UI belongs to this page. The host also
// cancels it on reload. An early failure must reject the setup, not strand its caller.
async function subscribe(method, options, listener) {
    if (typeof listener !== 'function') throw new TypeError('native-ui: expected a listener');
    const controller = new AbortController();
    return new Promise((resolve, reject) => {
        const ready = () => resolve(() => controller.abort());
        call(method, options, {
            signal: controller.signal,
            onMessage(message) {
                if (controller.signal.aborted) return;
                return message === null ? ready() : listener(message);
            },
        }).then(() => reject(new Error(`native-ui: ${method} ended before setup`)), reject);
    });
}

function bars({ title, tabs = [], selected = tabs[0]?.id, actions = [], accentColor }, needsTitle = true) {
    const entries = items(tabs, 5);
    if (entries.length && !entries.some(({ id }) => id === selected)) throw new TypeError('native-ui: unknown tab');
    return {
        title: needsTitle || title !== undefined ? text(title, 'title') : '',
        tabs: entries, selected: selected ?? '', actions: items(actions, 3),
        ...(accentColor !== undefined && { accent: appearance({ color: accentColor }, 'text') }),
    };
}

// WebKit leaves the field its user types in under the foot of a page that ends higher, where Chromium scrolls to it.
// Asked once the layout has followed the resize, and the page had its own turn.
const showFocused = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    const field = document.activeElement;
    if (field?.matches('input, textarea, [contenteditable]') && field.getBoundingClientRect().top >= innerHeight)
        field.scrollIntoView({ block: 'nearest' });
}));

export const controls = {
    mount({ keyboardResize, ...options }, onSelect) {
        // Tabs alone take no top bar.
        const needsTitle = !options.tabs?.length || Boolean(options.actions?.length);
        const chrome = bars(options, needsTitle);
        if (keyboardResize !== undefined) chrome.keyboardResize = boolean(keyboardResize, 'keyboardResize');
        const mounted = subscribe('controls', chrome, onSelect);
        if (!keyboardResize || device.platform !== 'ios') return mounted;
        return mounted.then((release) => {
            addEventListener('resize', showFocused);
            return () => {
                removeEventListener('resize', showFocused);
                release();
            };
        });
    },
    // A phone's bars, while they are mounted.
    update({ selected, hidden }) {
        const changes = {};
        if (selected !== undefined) changes.selected = text(selected, 'tab');
        if (hidden !== undefined) changes.hidden = boolean(hidden, 'hidden');
        return call('bars', changes);
    },
};

function screenState(options) {
    const chrome = bars(options);
    if ((chrome.tabs.length || chrome.actions.length || options.onSelect !== undefined)
        && typeof options.onSelect !== 'function') throw new TypeError('native-ui: expected a screen selection handler');
    return { chrome, onSelect: options.onSelect, content: options.content };
}

// A screen has its own native root. Trees and lists are separate streams so
// edits, focus and the virtual row window survive changes to the bars.
export const screen = {
    async mount(options, { signal, route } = {}) {
        signal?.throwIfAborted();
        let current = screenState(options);
        const session = new AbortController();
        const dispose = () => session.abort();
        signal?.addEventListener('abort', dispose, { once: true });
        addEventListener('pagehide', dispose, { once: true });
        session.signal.addEventListener('abort', () => {
            removeEventListener('pagehide', dispose);
            signal?.removeEventListener('abort', dispose);
        }, { once: true });
        try {
            let visible = false;
            const root = await mountSurface({ type: 'screen', ...current.chrome, hasList: !!options.list },
                session.signal, event => {
                    if (!visible || session.signal.aborted) return;
                    const choices = event?.kind === 'action' ? current.chrome.actions :
                        event?.kind === 'tab' ? current.chrome.tabs : [];
                    if (choices.some(item => item.id === event.id)) current.onSelect?.(event);
                });
            const slot = new ScreenSlot(root.id);
            const body = await renderer.mount(slot, current.content, { signal: session.signal });
            const rows = options.list ? await mountList(slot, { ...options.list, signal: session.signal }) : undefined;
            session.signal.throwIfAborted();
            function flush() {
                const next = !route?.hidden;
                if (visible === next || session.signal.aborted) return;
                visible = next;
                return root.update({ visible });
            }
            if (route) bindRoute(route, flush, session.signal);
            await flush();
            let queue = Promise.resolve();
            return {
                list: rows, dispose,
                async render(next) {
                    session.signal.throwIfAborted();
                    const state = screenState(next);
                    // Capture the native input values synchronously with this render.
                    // The renderer already batches frames. Only the bars need ordering here.
                    const frame = body.render(state.content);
                    const apply = Promise.allSettled([queue, frame]).then(async ([, result]) => {
                        if (result.status === 'rejected') throw result.reason;
                        session.signal.throwIfAborted();
                        if (JSON.stringify(current.chrome) !== JSON.stringify(state.chrome))
                            await root.update(state.chrome);
                        current = state;
                    });
                    queue = apply.catch(() => {});
                    return apply;
                },
            };
        } catch (error) {
            dispose();
            throw error;
        }
    },
};

const feedback = (kind) => call('feedback', { kind });
export const haptics = {
    selection: () => feedback('selection'),
    impact: (weight = 'medium') => {
        if (!['light', 'medium', 'heavy'].includes(weight)) throw new TypeError('native-ui: invalid impact');
        return feedback(weight);
    },
    notification: (result) => {
        if (!['success', 'warning', 'error'].includes(result)) throw new TypeError('native-ui: invalid notification');
        return feedback(result);
    },
};

export const keyboard = {
    onChange: (listener) => subscribe('keyboard', {}, listener),
    dismiss: () => call('dismiss'),
};

function choose(kind, { title, items: rows, signal }, extra) {
    const entries = items(rows, kind === 'actions' ? 10 : 20000);
    if (!entries.length) throw new TypeError('native-ui: empty list');
    return call(kind, { title: text(title, 'title'), items: entries, ...extra }, { signal });
}

export const actions = { show: (options) => choose('actions', options) };

// Only native parts cross the bridge. A developer can compose these with
// ordinary functions without transferring their closures or source objects.
function sheetContent(content) {
    if (!Array.isArray(content) || !content.length || content.length > 64)
        throw new TypeError('native-ui: expected 1–64 sheet parts');
    const ids = new Set();
    const flag = (value = false) => {
        if (typeof value !== 'boolean') throw new TypeError('native-ui: expected a boolean');
        return value;
    };
    const parts = Array.from(content, (part, index) => {
        const type = part?.type;
        if (type === 'row') return { type, id: String(index), parts: rowParts(part) };
        if (type === 'text') return { type, text: text(part.text, 'text'), bold: flag(part.bold) };
        if (!['input', 'toggle', 'button'].includes(type)) throw new TypeError('native-ui: invalid sheet part');
        const id = text(part.id, 'id');
        if (ids.has(id) || id === '__proto__' || id.includes('\x01')) throw new TypeError('native-ui: invalid or duplicate id');
        ids.add(id);
        const label = text(part.label, 'label');
        if (type === 'button') return { type, id, label };
        if (type === 'toggle') return { type, id, label, value: flag(part.value) };
        const value = part.value === undefined ? '' : part.value;
        if (typeof value !== 'string' || value.includes('\0')) throw new TypeError('native-ui: invalid input value');
        return { type, id, label, value, required: flag(part.required) };
    });
    if (ids.size && !parts.some(part => part.type === 'button'))
        throw new TypeError('native-ui: missing sheet button');
    return parts;
}

export const sheet = {
    present({ detents = ['medium', 'large'], initialDetent, searchPlaceholder, content, ...options }) {
        if (!Array.isArray(detents) || !(detents.length === 1 && ['medium', 'large'].includes(detents[0])
            || detents.length === 2 && detents[0] === 'medium' && detents[1] === 'large')) {
            throw new TypeError('native-ui: invalid detents');
        }
        const initial = initialDetent === undefined ? detents[0] : initialDetent;
        if (!detents.includes(initial)) throw new TypeError('native-ui: invalid initialDetent');
        const extra = { detents: [...detents], initialDetent: initial };
        const reactive = options.onChange !== undefined || options.validate !== undefined;
        for (const key of ['onChange', 'validate']) {
            if (options[key] !== undefined && (content === undefined || typeof options[key] !== 'function'))
                throw new TypeError('native-ui: invalid sheet ' + key);
        }
        if (content !== undefined) {
            if (options.items !== undefined || searchPlaceholder !== undefined)
                throw new TypeError('native-ui: cannot mix sheet content with list options');
            const form = { ...extra, title: text(options.title, 'title'), content: sheetContent(content) };
            if (reactive) return reactiveSheet(form, options);
            return call('sheet', form, { signal: options.signal });
        }
        if (searchPlaceholder !== undefined) extra.searchPlaceholder = text(searchPlaceholder, 'searchPlaceholder');
        return choose('sheet', options, extra);
    },
};
export const list = { open: (options) => choose('list', options), mount: mountList, createWindow };

// Each custom screen is a normal app extension. Its open function owns presentation,
// cancellation and the result. No class names or arbitrary native symbols cross the channel.
export const screens = {
    open(name, options = {}, { signal } = {}) {
        if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(text(name, 'screen name'))) throw new TypeError('native-ui: invalid screen name');
        return invoke(`${name}.open`, options, { signal });
    },
};

export const refresh = {
    async onPull(handler) {
        if (typeof handler !== 'function') throw new TypeError('native-ui: expected a refresh handler');
        let active = true;
        const release = await subscribe('refresh', {}, async () => {
            try {
                await handler();
            } finally {
                if (active) await call('refreshed');
            }
        });
        return () => { active = false; release(); };
    },
};

// Integrate with an existing router by wrapping its DOM update in transition().
// No global history patch. A system swipe already moved the screen under the finger.
export function transition(update, direction, event) {
    return animatePage(update, direction, event);
}

// Hold one composited frame until native layout and the next web paint agree.
// A missed capture must never prevent navigation, even on a backgrounded page.
async function changeScreen(update, flush, animate, waitForPaint, capture, navigation) {
    const cover = new AbortController();
    const { signal } = cover;
    const stop = () => cover.abort();
    const deadline = () => setTimeout(stop, 300);
    let timer = deadline();
    const ended = new Promise(resolve => signal.addEventListener('abort', () => resolve(false), { once: true }));
    navigation.addEventListener('abort', stop, { once: true });
    try {
        // A paired Android preview can mount synchronously or decline. It
        // never samples the window after the two native roots have switched.
        const reuseOnly = animate && !waitForPaint && capture?.reuseOnly;
        const options = capture?.captureId ? { captureId: capture.captureId } : {};
        if (reuseOnly) options.reuseOnly = true;
        const pending = animate && Promise.race([ended, new Promise(resolve => {
            call('cover', options, {
                signal,
                onMessage: value => {
                    if (value !== 'ready' || signal.aborted) return;
                    capture?.confirm?.();
                    resolve(true);
                },
            }).then(() => resolve(false), () => resolve(false));
        })]);
        const ready = animate && !reuseOnly && await pending;
        if (navigation.aborted) return;
        // A slow capture must not spend the time reserved for native layout
        // and web paint. Both still share one bounded wait after readiness.
        if (ready && !signal.aborted) {
            clearTimeout(timer);
            timer = deadline();
        }
        update();
        const updates = flush.map(sync => sync());
        // A deadline claim only gets the time already needed by the roots.
        if (reuseOnly && !capture.timedOut) updates.push(pending);
        await Promise.race([ended, Promise.all(updates)]);
        if (ready && waitForPaint && !signal.aborted) await Promise.race([ended, new Promise(resolve => {
            requestAnimationFrame(() => requestAnimationFrame(resolve));
        })]);
    } finally {
        clearTimeout(timer);
        navigation.removeEventListener('abort', stop);
        stop();
    }
}

// Match a cover only to its own forward navigation, even across stacks.
let captureSequence = 0;

// The browser remains the owner of URL and history traversal. Each live
// preview represents the screen immediately below its own history entry.
function historyRouter(render, predictive, limit, stack) {
    const move = stack?.move ?? animatePage;
    const depth = () => history.state?.cbDepth ?? 0;
    let current = depth();
    let motion;
    let returning;
    let interactive = false;
    let disposed = false;
    const previews = new Map();
    function begin() {
        motion?.abort();
        motion = new AbortController();
        return motion.signal;
    }
    // A stack can receive another open before history.back() dispatches popstate.
    // Wait for the destination to be shown, not for its animation to finish.
    function finishBack(shown) {
        if (!returning) return;
        if (!shown) interactive = false;
        clearTimeout(returning.timer);
        returning.resolve(shown);
        returning = undefined;
    }
    function waitForBack() {
        if (!stack || returning) return;
        const pending = {};
        pending.promise = new Promise(resolve => { pending.resolve = resolve; });
        // Browsers can ignore a traversal. Drop queued opens if it never arrives.
        pending.timer = setTimeout(() => finishBack(false), 1000);
        returning = pending;
    }
    function back() {
        if (disposed || returning) return;
        waitForBack();
        try {
            history.back();
        } catch (error) {
            finishBack(false);
            throw error;
        }
    }
    function release(level) {
        const controller = previews.get(level);
        previews.delete(level);
        controller?.abort();
    }
    function clear() {
        for (const level of previews.keys()) release(level);
    }
    async function prepare(level, navigation) {
        while (previews.size >= limit) release(previews.keys().next().value);
        const controller = new AbortController();
        previews.set(level, controller);
        let invoked = false;
        let ready;
        const captureId = device.platform === 'android' && stack ? ++captureSequence : undefined;
        // Two opaque Android screens can switch without waiting for web paint.
        // Spend at most one cover fade on the optional back preview.
        const nativeOnly = captureId && stack.nativeOnly();
        const timeout = nativeOnly ? 180 : 300;
        let capturing = false;
        let timedOut = false;
        let timer;
        await new Promise((resolve) => {
            const deadline = () => setTimeout(() => {
                timedOut = true;
                if (nativeOnly) resolve();
                else controller.abort();
            }, timeout);
            timer = deadline();
            controller.signal.addEventListener('abort', () => resolve(), { once: true });
            function ended() {
                if (previews.get(level) === controller) clear();
                resolve();
            }
            // Zero disables progress. Otherwise the wall clock hints when
            // to report it. The page timer still owns the deadline.
            const options = captureId ? {
                captureId, reuseOnly: true, notifyAt: nativeOnly ? 0 : Date.now() + timeout / 2,
            } : {};
            call('predictive', options, {
                signal: controller.signal,
                onMessage(event) {
                    if (controller.signal.aborted || invoked || current !== level || (timedOut && !ready)) return;
                    if (captureId && !nativeOnly && event === 'capturing' && !capturing && !ready) {
                        // A delayed preview can report progress once.
                        capturing = true;
                        clearTimeout(timer);
                        timer = deadline();
                    } else if (event === 'ready' || (captureId && event === 'reusable')) {
                        ready = event;
                        resolve();
                    } else if (ready && !returning && (event === 'commit' || event === 'back')) {
                        invoked = true;
                        interactive = event === 'commit';
                        back();
                    }
                },
            }).then(ended, ended);
        }).finally(() => clearTimeout(timer));
        if (nativeOnly && timedOut && !controller.signal.aborted && !navigation.aborted) {
            // Android may already have attached the preview while its message
            // is in transit. Only a matching, synchronously reused cover proves it.
            const discard = () => {
                navigation.removeEventListener('abort', discard);
                if (!ready && previews.get(level) === controller) clear();
            };
            navigation.addEventListener('abort', discard, { once: true });
            return {
                captureId, reuseOnly: true, timedOut: true, discard,
                confirm() { ready = 'reusable'; },
            };
        }
        // A missing preview must not expose a deeper screen's callback.
        if (!ready && previews.get(level) === controller) clear();
        if (captureId && timedOut) return { timedOut: true };
        if (ready && captureId && !controller.signal.aborted) return { captureId, reuseOnly: ready === 'reusable' };
    }
    const pop = (event) => {
        const signal = begin();
        waitForBack();
        const next = depth();
        const direction = next > current ? 'forward' : 'back';
        if (next >= current) clear();
        current = next;
        const committed = interactive;
        interactive = false;
        const update = () => {
            if (signal.aborted) return;
            const result = render(location.href);
            finishBack(true);
            return result;
        };
        if (committed) update();
        for (const level of previews.keys()) if (level > current) release(level);
        if (!committed) move(update, direction, event, signal);
    };
    const hide = () => {
        motion?.abort();
        finishBack(false);
        interactive = false;
        clear();
    };
    addEventListener('popstate', pop);
    addEventListener('pagehide', hide);
    const go = async (url, push) => {
        if (disposed) throw new Error('native-ui: navigation disposed');
        const next = depth() + Number(push);
        history[push ? 'pushState' : 'replaceState']({ ...history.state, cbDepth: next }, '', url);
        const signal = begin();
        current = next;
        let capture;
        if (push) {
            const supported = predictive && (device.platform === 'android' || (stack && device.platform === 'ios'));
            if (supported && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
                capture = await prepare(next, signal);
                if (signal.aborted) return;
            } else clear();
        }
        const update = () => {
            if (!signal.aborted) return render(location.href);
        };
        if (!capture?.discard) return move(update, 'forward', undefined, signal, capture);
        try {
            return await move(update, 'forward', undefined, signal, capture);
        } finally {
            capture.discard();
        }
    };
    return {
        push: (url) => go(url, true),
        replace: (url) => go(url, false),
        get returning() { return returning?.promise; },
        back,
        dispose() {
            disposed = true;
            hide();
            removeEventListener('popstate', pop);
            removeEventListener('pagehide', hide);
        },
    };
}

export function navigation(render, { predictive = false } = {}) {
    const { push, replace, back, dispose } = historyRouter(render, predictive, 1);
    return { push, replace, back, dispose };
}

// A registered screen stays mounted while covered. Its own DOM, form values,
// listeners and native anchors survive the round trip. The first is the root.
export function navigationStack(screens, { predictive = false } = {}) {
    const entries = new Map();
    for (const screen of screens) {
        if (!screen?.isConnected || !screen.id || !/^[a-zA-Z][\w-]*$/.test(screen.id) || entries.has(screen.id)
            || screen.parentElement !== screens[0].parentElement)
            throw new TypeError('native-ui: expected sibling screens with unique ids');
        entries.set(screen.id, screen);
    }
    if (!entries.size) throw new TypeError('native-ui: expected a root screen');
    const offsets = new WeakMap();
    let active, opening;
    const destination = () => entries.get(location.hash.slice(1)) ?? screens[0];
    function show() {
        opening = undefined;
        const next = destination();
        if (active === next) return;
        if (active) offsets.set(active, [active.scrollLeft, active.scrollTop]);
        for (const screen of entries.values()) screen.hidden = screen !== next;
        active = next;
        const offset = offsets.get(active);
        if (offset) [active.scrollLeft, active.scrollTop] = offset;
    }
    show();
    function move(update, direction, event, signal, capture) {
        const next = destination();
        if (next === active) return update();
        const { flush, nativeOnly } = screenViews(active, next);
        if (!flush.length || !['ios', 'android'].includes(device.platform)) return animatePage(update, direction, event, signal);
        // Do not start another capture after the Android preview deadline.
        const animate = (!capture?.timedOut || (nativeOnly && capture.reuseOnly)) && !event?.hasUAVisualTransition
            && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        // Two opaque native roots have no WebView pixels to paint. Both
        // visibility updates still have to finish before we release the cover.
        return changeScreen(update, flush, animate, !nativeOnly, capture, signal);
    }
    const router = historyRouter(show, predictive, 3, {
        move,
        nativeOnly: () => screenViews(active, destination()).nativeOnly,
    });
    async function open(id, replace) {
        if (!entries.has(id)) throw new TypeError('native-ui: unknown screen');
        const pending = router.returning;
        if (pending && !(await pending)) return;
        if (opening || active.id === id) return;
        const request = {};
        opening = request;
        try {
            await (replace ? router.replace('#' + id) : router.push('#' + id));
        } finally {
            if (opening === request) opening = undefined;
        }
    }
    return {
        get current() { return active.id; },
        get depth() { return history.state?.cbDepth ?? 0; },
        push: id => open(id, false),
        replace: id => open(id, true),
        back() { if (history.state?.cbDepth > 0) router.back(); },
        dispose: router.dispose,
    };
}
