import { device, invoke } from '@crossbind/core-app-page';

let sequence = 0;
const mounted = new Map();

// Native slots never read page geometry. Their parent owns layout, safe areas
// and keyboard insets. Only the optional route marker follows DOM visibility.
export class ScreenSlot {
    constructor(id) { this.id = id; }
}

export async function mountSurface(props, signal, onMessage, parent) {
    signal.throwIfAborted();
    const id = String(++sequence);
    const address = { id, type: props.type, ...(parent && { screenId: parent.id }) };
    const controller = new AbortController();
    const dispose = () => controller.abort();
    const update = options => invoke('native-ui.update', { ...options, ...address }, { signal: controller.signal });
    return new Promise((resolve, reject) => {
        signal.addEventListener('abort', dispose, { once: true });
        controller.signal.addEventListener('abort', () => {
            signal.removeEventListener('abort', dispose);
            reject(controller.signal.reason);
        }, { once: true });
        let active = false;
        const end = error => {
            if (controller.signal.aborted) return;
            reject(error);
            dispose();
            if (active) globalThis.reportError(error);
        };
        invoke('native-ui.mount', { ...props, ...address }, {
            signal: controller.signal,
            onMessage(event) {
                if (controller.signal.aborted) return;
                if (event !== 'ready') return onMessage?.(event);
                active = true;
                resolve({ id, update, dispose, refresh() {} });
            },
        }).then(() => end(new Error('native-ui: surface ended')), end);
    });
}

export function bindRoute(element, flush, signal) {
    if (!element?.isConnected || mounted.has(element)) throw new Error('native-ui: invalid or occupied screen route');
    mounted.set(element, { flush, root: true });
    const changes = new MutationObserver(() => flush()?.catch(error => {
        if (!signal.aborted) globalThis.reportError(error);
    }));
    changes.observe(element, { attributes: true, attributeFilter: ['hidden'] });
    signal.addEventListener('abort', () => {
        changes.disconnect();
        mounted.delete(element);
    }, { once: true });
}

// A WebView transition only captures DOM pixels. Collect the native anchors
// belonging to either screen so the router can present both layers together.
export function screenViews(from, to) {
    const flush = [];
    for (const [element, view] of mounted) {
        if (from?.contains?.(element) || to?.contains?.(element)) flush.push(view.flush);
    }
    const nativeOnly = flush.length === 2 && from !== to && mounted.get(from)?.root && mounted.get(to)?.root;
    return { flush, nativeOnly };
}

function geometry(element, origin) {
    const rect = element.getBoundingClientRect();
    const viewport = globalThis.visualViewport;
    const base = origin?.getBoundingClientRect();
    const scale = base ? 1 : viewport?.scale ?? 1;
    const x = rect.left - (base?.left ?? viewport?.offsetLeft ?? 0);
    const y = rect.top - (base?.top ?? viewport?.offsetTop ?? 0);
    const hidden = element.checkVisibility?.({ visibilityProperty: true }) === false;
    return {
        x: x * scale, y: y * scale,
        width: hidden ? 0 : rect.width * scale, height: hidden ? 0 : rect.height * scale,
    };
}

// All anchors see the same viewport changes. Schedule a single sample per
// frame, while allowing an explicit route flush to consume just its anchor.
const layouts = new WeakMap();
function pageLayout() {
    const page = globalThis.document ?? globalThis;
    if (layouts.has(page)) return layouts.get(page);
    const viewport = globalThis.visualViewport;
    const anchors = new Set();
    let pending = new Set();
    let frame = null;
    let queued = false;
    function render() {
        frame = null;
        queued = false;
        const batch = pending;
        pending = new Set();
        for (const flush of batch) {
            try { flush(true); }
            catch (error) { globalThis.reportError(error); }
        }
    }
    function schedule() {
        if (queued) return;
        // WebKit can suspend an already scheduled frame behind another window.
        if (page.hidden) {
            if (frame !== null) cancelAnimationFrame(frame);
            frame = null;
            queued = true;
            queueMicrotask(render);
        } else if (frame === null) frame = requestAnimationFrame(render);
    }
    function refreshAll() {
        if (pending.size !== anchors.size) {
            for (const flush of anchors) pending.add(flush);
        }
        schedule();
    }
    function cancel(flush) {
        pending.delete(flush);
        if (!pending.size && frame !== null) {
            cancelAnimationFrame(frame);
            frame = null;
        }
    }
    const layout = {
        anchors,
        cancel,
        scheduled: flush => pending.has(flush),
        refresh(flush) {
            pending.add(flush);
            schedule();
        },
        remove(flush) {
            cancel(flush);
            anchors.delete(flush);
            if (anchors.size) return;
            layouts.delete(page);
            removeEventListener('scroll', refreshAll, true);
            removeEventListener('resize', refreshAll);
            removeEventListener('visibilitychange', refreshAll);
            viewport?.removeEventListener('resize', refreshAll);
            viewport?.removeEventListener('scroll', refreshAll);
        },
    };
    addEventListener('scroll', refreshAll, { capture: true, passive: true });
    addEventListener('resize', refreshAll);
    addEventListener('visibilitychange', refreshAll);
    viewport?.addEventListener('resize', refreshAll);
    viewport?.addEventListener('scroll', refreshAll);
    layouts.set(page, layout);
    return layout;
}

// The extension holds mount open, sends "ready" then events, and removes its
// platform view on cancellation. A page may mount different instances at once.
async function mount(name, element, { props = {}, origin, onMessage, signal } = {}) {
    if (element instanceof ScreenSlot) return mountSurface(props, signal, onMessage, element);
    if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name)) throw new TypeError('native-ui: invalid extension');
    if (!element?.isConnected || (origin && !origin.contains(element))) throw new Error('native-ui: invalid anchor');
    if (mounted.has(element)) throw new Error('native-ui: anchor in use');
    signal?.throwIfAborted();
    const id = String(++sequence);
    const controller = new AbortController();
    const abort = controller.signal;
    const dispose = () => controller.abort();
    const call = (method, options) => {
        abort.throwIfAborted();
        const command = name === 'native-ui' ? { ...options, type: props.type, id } : { ...options, id };
        return invoke(name + '.' + method, command, { signal: abort });
    };
    // A WebView2 zoom or scale change can leave the CSS rectangle unchanged.
    const webview2 = name === 'native-ui' && device.platform === 'windows';
    function sampleFrame() {
        const frame = geometry(element, origin);
        if (webview2) frame.pixelRatio = globalThis.devicePixelRatio;
        return frame;
    }
    let last = sampleFrame();
    const layout = pageLayout();
    let active = false;
    let placing, deferred;
    function place(next) {
        last = next;
        deferred = undefined;
        const request = call('resize', next).then(() => {
            if (abort.aborted || placing !== request) return;
            placing = undefined;
            if (deferred && !layout.scheduled(flush)) {
                if (!element.isConnected) return dispose();
                place(deferred);
            }
        }, error => {
            if (!abort.aborted) {
                dispose();
                globalThis.reportError(error);
            }
        });
        placing = request;
        return request;
    }
    function flush(sample = false) {
        if (!sample) layout.cancel(flush);
        if (!active || abort.aborted) return;
        if (!element.isConnected) return dispose();
        const next = sampleFrame();
        deferred = undefined;
        if (Object.keys(next).every(key => next[key] === last[key])) return placing;
        // Drop intermediate scroll positions only. Visibility transitions,
        // explicit routing flushes and third-party views retain their ordering.
        if (sample && name === 'native-ui' && placing && last.width && last.height && next.width && next.height) {
            deferred = next;
            return;
        }
        return place(next);
    }
    function refresh() {
        if (abort.aborted) return;
        if (!element.isConnected) return dispose();
        if (active) layout.refresh(flush);
    }
    const resize = new ResizeObserver(refresh);
    const changes = new MutationObserver(refresh);
    const handle = {
        update(options) {
            if (deferred && !abort.aborted) flush();
            return call('update', options);
        },
        refresh, dispose,
    };
    return new Promise((resolve, reject) => {
        mounted.set(element, { flush });
        layout.anchors.add(flush);
        abort.addEventListener('abort', () => {
            layout.remove(flush);
            resize.disconnect();
            changes.disconnect();
            mounted.delete(element);
            signal?.removeEventListener('abort', dispose);
            removeEventListener('pagehide', dispose);
            reject(abort.reason);
        }, { once: true });
        signal?.addEventListener('abort', dispose, { once: true });
        addEventListener('pagehide', dispose, { once: true });
        resize.observe(element);
        for (let parent = element; parent; parent = parent.parentElement) {
            changes.observe(parent, { childList: true, attributes: true, attributeFilter: ['hidden', 'style', 'class'] });
            if (parent !== element) resize.observe(parent);
        }
        const end = (error) => {
            if (abort.aborted) return;
            reject(error);
            dispose();
            if (active) globalThis.reportError(error);
        };
        invoke(name + '.mount', { ...props, ...last, id }, {
            signal: abort,
            onMessage(event) {
                if (abort.aborted) return;
                if (event !== 'ready') return onMessage?.(event);
                active = true;
                refresh();
                resolve(handle);
            },
        }).then(() => end(new Error('native-ui: mount ended')), end);
    });
}

export const views = { mount };

export const textInput = {
    async mount(element, { label, value = '', placeholder = '', ...options }) {
        if (!label?.trim()) throw new TypeError('native-ui: expected an accessible label');
        const view = await mount('native-ui', element, { ...options, props: { type: 'text', label, value, placeholder } });
        return {
            focus: () => view.update({ action: 'focus' }),
            blur: () => view.update({ action: 'blur' }),
            setValue: (text) => view.update({ action: 'set', text }),
            submit: () => view.update({ action: 'submit' }),
            refresh: view.refresh,
            dispose: view.dispose,
        };
    },
};
