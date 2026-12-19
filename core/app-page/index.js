// What an app's host does for its page: the app's folders, quitting, its windows, the events of the app's native code and
// the functions of its extensions, by their names. Each call goes to the host of an app, which crossbind builds; in a
// browser it rejects, or events.on throws. A page imports these from @crossbind/extension-app/page, which an app's bundler plugin takes
// from the app host, with what crossbind's own extensions give the page, as @crossbind/core-app-page alone holds these.

// The app's crossbind.js, which initNative() loads, hands the calls to the host, and so does the page API the host
// answers a served origin's page at /__crossbind/app.js, under a name of its own, as that page's own crossbind.js, a web
// build's, takes globalThis.Crossbind. A browser has crossbind's glue as well, but no token of a host, and none of its
// functions.
function hostOf(member, name) {
    const host = globalThis.__crossbind_page_api?.[member] ?? globalThis.Crossbind?.[member];
    if (host) return host;
    if (!globalThis.__crossbind_token && !globalThis.Crossbind?.app) throw new Error(`crossbind: ${name} works in an app alone, which crossbind builds`);
    if (globalThis.Crossbind) throw new Error(`crossbind: this app's host is older than the page API. Please update @crossbind/extension-app to call ${name}`);
    throw new Error(`crossbind: ${name} works once the page's initNative() has resolved`);
}

const call = (name, options) => hostOf('app', name)(name, options);

// The options as the host takes them, so a misspelt or mistyped one fails here, saying which: each key's kind is what
// typeof gives, or { isFitting, name } for a list or an object, how it is checked and what it is called.
export function checkedOptions(name, options, kinds) {
    const keys = Object.keys(kinds).join(', ');
    if (options === null || typeof options !== 'object' || Array.isArray(options)) {
        throw new TypeError(`crossbind: ${name} takes an object of ${keys}.`);
    }
    for (const [key, value] of Object.entries(options)) {
        if (!Object.hasOwn(kinds, key)) throw new TypeError(`crossbind: ${name} takes ${keys}; ${key} is none of them.`);
        const kind = kinds[key];
        const isOfKind = typeof kind === 'string' ? typeof value === kind : kind.isFitting(value);
        if (value !== undefined && !isOfKind) throw new TypeError(`crossbind: ${name}'s ${key} is no ${typeof kind === 'string' ? kind : kind.name}.`);
    }
    return options;
}

// A window's options, as windows.open() takes them, and those windows.set() changes: sizes and places in logical pixels.
// A window opens in the middle of the screen without x and y, and set() moves one there with center.
const WINDOW_SIZES = ['width', 'height', 'minWidth', 'minHeight', 'maxWidth', 'maxHeight'];
const WINDOW_SHARED = {
    title: 'string', width: 'number', height: 'number', x: 'number', y: 'number', minWidth: 'number', minHeight: 'number',
    maxWidth: 'number', maxHeight: 'number', resizable: 'boolean', alwaysOnTop: 'boolean', fullscreen: 'boolean',
};
const WINDOW_SET = { ...WINDOW_SHARED, center: 'boolean' };
const WINDOW_OPEN = {
    ...WINDOW_SHARED, path: 'string', name: 'string', backgroundColor: 'string', frame: 'boolean', titleBar: 'string', parent: 'number', modal: 'boolean',
};
const TITLE_BARS = ['visible', 'hidden'];
const MAX_WINDOW_SIZE = 16384;
const MAX_WINDOW_PLACE = 1000000;
// The size a window opens at without one.
const WINDOW_SIZE = { width: 1024, height: 768 };
const COLOR = /^#[0-9a-f]{6}$/i;

const isWindowId = (id) => Number.isSafeInteger(id) && id >= 1;

function checkedWindow(name, options, kinds) {
    checkedOptions(name, options, kinds);
    const least = name === 'windows.set' ? 0 : 1;
    for (const key of WINDOW_SIZES) {
        const size = options[key];
        // A limit of 0 that windows.set() gives takes it away.
        const isFitting = Number.isInteger(size) && size >= ((key === 'width' || key === 'height') ? 1 : least) && size <= MAX_WINDOW_SIZE;
        if (size !== undefined && !isFitting) throw new TypeError(`crossbind: ${name}'s ${key} is no whole number of pixels up to ${MAX_WINDOW_SIZE}.`);
    }
    for (const key of ['x', 'y']) {
        const place = options[key];
        if (place !== undefined && !(Number.isInteger(place) && Math.abs(place) <= MAX_WINDOW_PLACE)) {
            throw new TypeError(`crossbind: ${name}'s ${key} is no whole number of pixels from -${MAX_WINDOW_PLACE} to ${MAX_WINDOW_PLACE}.`);
        }
    }
    if ((options.x === undefined) !== (options.y === undefined)) throw new TypeError(`crossbind: ${name} takes x and y together.`);
    const { path, backgroundColor, parent } = options;
    if (path !== undefined && (!path.startsWith('/') || path.startsWith('//') || path.split(/[?#]/, 1)[0].split('/').some((part) => DOT_PART.test(part) || part.includes('\\')))) {
        throw new TypeError(`crossbind: ${name}'s path ${JSON.stringify(path)} is no path of the app's own pages, as /settings.html is.`);
    }
    if (backgroundColor !== undefined && !COLOR.test(backgroundColor)) throw new TypeError(`crossbind: ${name}'s backgroundColor is no color of the form #rrggbb.`);
    if (options.titleBar !== undefined && !TITLE_BARS.includes(options.titleBar)) throw new TypeError(`crossbind: ${name}'s titleBar is neither 'visible' nor 'hidden'.`);
    if (options.frame === false && options.titleBar === 'hidden') {
        throw new TypeError(`crossbind: ${name} hides the title bar of a window with a frame alone: drop titleBar, or frame: false.`);
    }
    if (parent !== undefined && !isWindowId(parent)) throw new TypeError(`crossbind: ${name}'s parent is no window's id.`);
    if (options.modal && parent === undefined) throw new TypeError(`crossbind: ${name} opens a modal window above a parent: give it parent, the id of a window.`);
    if (name === 'windows.open') checkedLimits(options);
    return options;
}

// The limits of a window that opens, as app({ window }) takes them: those of one that resizes, around the size it opens at.
function checkedLimits(options) {
    const limits = ['minWidth', 'minHeight', 'maxWidth', 'maxHeight'].filter((key) => options[key] !== undefined);
    if (options.resizable === false && limits.length > 0) {
        throw new TypeError(`crossbind: windows.open's ${limits.join(', ')} limit a window that resizes: drop them, or leave resizable true.`);
    }
    for (const [size, side] of [['width', 'Width'], ['height', 'Height']]) {
        const opensAt = options[size] ?? WINDOW_SIZE[size];
        if (options[`min${side}`] > opensAt) throw new TypeError(`crossbind: windows.open's min${side} is above the ${size} the window opens at, ${opensAt}.`);
        if (options[`max${side}`] < opensAt) throw new TypeError(`crossbind: windows.open's max${side} is below the ${size} the window opens at, ${opensAt}.`);
    }
}

// The window a call names by its id, or with none the calling page's own.
function windowOf(name, id) {
    if (id === undefined) return {};
    if (!isWindowId(id)) throw new TypeError(`crossbind: ${name} takes the id of a window, as windows.open() gives it, or none for the page's own.`);
    return { id };
}

// What the app's host tells the page of where the app runs, from before the page's own scripts on.
function deviceOf(name) {
    const device = globalThis.__crossbind_device;
    if (device) return device[name];
    if (globalThis.__crossbind_token) throw new Error(`crossbind: this app's host is older than the page API. Please update @crossbind/extension-app to read device.${name}`);
    throw new Error(`crossbind: device.${name} works in an app alone, which crossbind builds`);
}

// Where the app runs, the same through its run, which the page reads at once, as it starts: the platform and the arch
// the app is built for, what the device is to its user, its system's name and version, and whether a simulator or an
// emulator runs the app.
export const device = Object.freeze({
    get platform() { return deviceOf('platform'); },
    get arch() { return deviceOf('arch'); },
    get formFactor() { return deviceOf('formFactor'); },
    get os() { return deviceOf('os'); },
    get isVirtual() { return deviceOf('isVirtual'); },
});

export const app = {
    // The app's own folders, made when first asked for: { data, cache, logs }.
    paths: async () => call('app.paths', {}),
    // Ends the app as closing its window does.
    quit: async () => call('app.quit', {}),
    // Asks the app's extensions, as its user's Quit does, then ends the app as quit() does, unless one keeps it running.
    requestQuit: async () => call('app.requestQuit', {}),
    // Ends the app as quit() does, then opens it again, with no link.
    relaunch: async () => call('app.relaunch', {}),
    // The launch that started a desktop app: { args, cwd }, its arguments without the program's own and without the links
    // of the app's schemes, and the folder it was launched in. A phone's has neither.
    launchArgs: async () => call('app.launchArgs', {}),
};

export const windows = {
    // Opens a window of the app's own page at path, '/' by default, in front: { id, ignored }, its id and the options the
    // platform could not honour, which it opens without. A name already open brings that window to the front instead.
    // The other functions name a window by its id, and with none the calling page's own.
    open: async (options = {}) => call('windows.open', checkedWindow('windows.open', options, WINDOW_OPEN)),
    // Changes an open window: { ignored }, as open() gives it.
    set: async (id, options) => {
        const [named, changes] = typeof id === 'object' && options === undefined ? [undefined, id] : [id, options];
        return call('windows.set', { ...checkedWindow('windows.set', changes, WINDOW_SET), ...windowOf('windows.set', named) });
    },
    // Closes a window as its user does, which an extension may keep open.
    close: async (id) => call('windows.close', windowOf('windows.close', id)),
    // Brings a window to the front, restored if it was minimized.
    focus: async (id) => call('windows.focus', windowOf('windows.focus', id)),
    minimize: async (id) => call('windows.minimize', windowOf('windows.minimize', id)),
    toggleMaximize: async (id) => call('windows.toggleMaximize', windowOf('windows.toggleMaximize', id)),
    // Moves the page's window with the pointer, as its title bar does, from a mousedown of the primary button.
    startDrag: async () => call('windows.startDrag', {}),
    // The open windows, the oldest first, and the page's own: { id, name, title, x, y, width, height, isMaximized,
    // isMinimized, isFullscreen, isFocused }.
    list: async () => call('windows.list', {}),
    current: async () => call('windows.current', {}),
};

export const events = {
    // Calls listener with the value of each event of this name the app's native code emits from now on, until the
    // function it returns is called.
    on: (name, listener) => {
        if (typeof name !== 'string' || !name) throw new TypeError('crossbind: events.on takes the name of an event.');
        if (typeof listener !== 'function') throw new TypeError('crossbind: events.on takes a function to call.');
        return hostOf('on', 'events.on')(name, listener);
    },
    // The values of the events of this name the app's native code held for the page with holdEvent(), which came before
    // the page asked for them since it loaded; later ones come as the events while it listens. Listening first, then
    // asking, misses none.
    held: async (name) => {
        if (typeof name !== 'string' || !name) throw new TypeError('crossbind: events.held takes the name of an event.');
        return call('events.held', { name });
    },
};

// A function of one of the app's extensions, by its name, as clipboard.readText, with options of JSON values and bytes,
// a typed array, a DataView or an ArrayBuffer, whose result's bytes come back as a Uint8Array; an extension's own
// package calls it so. The host checks the options. onMessage gets each message the function sends before it answers,
// in order, all of them before invoke resolves; signal cancels the call, which then rejects with the signal's reason.
export const invoke = async (name, options = {}, { onMessage, signal } = {}) => {
    if (typeof name !== 'string' || !name) throw new TypeError("crossbind: invoke takes the name of one of the app's functions.");
    if (onMessage !== undefined && typeof onMessage !== 'function') throw new TypeError('crossbind: invoke takes onMessage as a function.');
    if (signal !== undefined && !(signal instanceof AbortSignal)) throw new TypeError('crossbind: invoke takes signal as an AbortSignal.');
    const host = hostOf('app', name);
    // An older host would leave them out without a word.
    if (onMessage !== undefined || signal !== undefined) hostOf('takesMessages', 'invoke with onMessage or signal');
    return host(name, options, { onMessage, signal });
};

function jobName(method, name) {
    if (typeof name !== 'string' || !name) throw new TypeError(`crossbind: ${method} takes a registered job name.`);
}

function jobView(method, bytes) {
    if (!(bytes instanceof Uint8Array || bytes instanceof ArrayBuffer) || !bytes.byteLength) {
        throw new TypeError(`crossbind: ${method} takes a nonempty Uint8Array or ArrayBuffer.`);
    }
    return bytes instanceof ArrayBuffer ? new Uint8Array(bytes) : bytes;
}

// Only the page API holds the copy. Never cache a caller's mutable view by identity.
const snapshots = new WeakMap();

export function snapshotNativeInput(bytes) {
    const input = new Uint8Array(jobView('snapshotNativeInput', bytes));
    const snapshot = Object.freeze({ byteLength: input.byteLength });
    snapshots.set(snapshot, input);
    return snapshot;
}

function submitInput(name, view, signal, owned = false) {
    // A signal keeps the pre-send cancellation window. Older hosts and asynchronous
    // transports need a private snapshot before invoke yields to the transport.
    if (signal === undefined) {
        const pending = hostOf('app', name).tryInputFrame?.(name, view, owned);
        if (pending !== undefined) return pending;
    }
    return invoke(name, { input: owned ? view : new Uint8Array(view) }, { signal });
}

export async function runNative(name, bytes, { signal } = {}) {
    jobName('runNative', name);
    if (signal?.aborted) throw signal.reason;
    const snapshot = snapshots.get(bytes);
    return submitInput(name + '.run', snapshot ?? jobView('runNative', bytes), signal, snapshot !== undefined);
}

function packBatch(inputs, checkSize) {
    if (!Array.isArray(inputs) || !inputs.length) throw new TypeError('crossbind: runNativeBatch takes a nonempty array.');
    const views = Array.from(inputs, bytes => snapshots.get(bytes) ?? jobView('runNativeBatch', bytes));
    const lengths = views.map(view => view.byteLength);
    const size = lengths.reduce((total, n) => total + n, 0);
    checkSize?.(size);
    const input = new Uint8Array(size);
    let offset = 0;
    for (const view of views) {
        input.set(view, offset);
        offset += view.byteLength;
    }
    return { input, lengths };
}

export async function runNativeBatch(name, inputs, { signal } = {}) {
    jobName('runNativeBatch', name);
    if (signal?.aborted) throw signal.reason;
    return invoke(name + '.batch', packBatch(inputs), { signal });
}

// Each producer chooses how much work it is prepared to hold on the page.
// The host still enforces its own limits across all producers.
export function createNativeJobQueue(options) {
    const { concurrency, maxPending, maxPendingBytes } = checkedOptions('createNativeJobQueue', options, {
        concurrency: 'number', maxPending: 'number', maxPendingBytes: 'number',
    });
    for (const [key, value] of Object.entries({ concurrency, maxPending, maxPendingBytes })) {
        if (!Number.isSafeInteger(value) || value < (key === 'concurrency' ? 1 : 0)) {
            throw new RangeError(`crossbind: invalid createNativeJobQueue limit ${key}.`);
        }
    }
    const waiting = new Set();
    let active = 0;
    let pendingBytes = 0;

    function checkSize(size) {
        if (active < concurrency) return;
        if (waiting.size >= maxPending) throw new Error('QUEUE_FULL');
        if (size > maxPendingBytes - pendingBytes) throw new Error('MEMORY_LIMIT');
    }

    function remove(job) {
        waiting.delete(job);
        pendingBytes -= job.input.byteLength;
        job.signal?.removeEventListener('abort', job.abort);
    }

    async function send({ name, input, lengths, signal }, owned) {
        if (lengths) return invoke(name + '.batch', { input, lengths }, { signal });
        return submitInput(name + '.run', input, signal, owned);
    }

    function next() {
        const job = waiting.values().next().value;
        if (!job) {
            active--;
            return;
        }
        remove(job);
        job.resolve(send(job, true).finally(next));
    }

    function schedule(name, bytes, signal, batch) {
        const method = batch ? 'runNativeBatch' : 'runNative';
        jobName(method, name);
        if (signal !== undefined && !(signal instanceof AbortSignal)) throw new TypeError(`crossbind: ${method} takes signal as an AbortSignal.`);
        if (signal?.aborted) throw signal.reason;
        const snapshot = batch ? undefined : snapshots.get(bytes);
        const job = batch ? packBatch(bytes, checkSize) : { input: snapshot ?? jobView(method, bytes) };
        // Reading an array element can run user code before the listener is attached.
        if (signal?.aborted) throw signal.reason;
        job.name = name;
        job.signal = signal;
        if (active < concurrency) {
            active++;
            return send(job, snapshot !== undefined).finally(next);
        }
        // Charge every waiting call for its full input, even when calls share
        // a snapshot. Only a mutable single still needs to be copied here.
        if (!batch) {
            checkSize(job.input.byteLength);
            if (!snapshot) job.input = new Uint8Array(job.input);
        }
        return new Promise((resolve, reject) => {
            job.resolve = resolve;
            job.abort = () => {
                remove(job);
                reject(signal.reason);
            };
            signal?.addEventListener('abort', job.abort, { once: true });
            waiting.add(job);
            pendingBytes += job.input.byteLength;
        });
    }

    return Object.freeze({
        async run(name, bytes, { signal } = {}) { return schedule(name, bytes, signal, false); },
        async runBatch(name, inputs, { signal } = {}) { return schedule(name, inputs, signal, true); },
    });
}

// A page only gets an opaque key. The host checks the page and operation again on each call.
// Explicit disposal is deterministic. The host also releases outstanding keys when the page goes.
export async function openNativeBuffer(name, bytes) {
    jobName('openNativeBuffer', name);
    const view = jobView('openNativeBuffer', bytes);
    const byteLength = view.byteLength;
    const key = await submitInput(name + '.open', view);
    if (typeof key !== 'string' || !key) throw new Error('BUFFER_UNAVAILABLE');
    let state = 'ready';
    const requireReady = () => {
        if (state !== 'ready') throw new Error('BUFFER_UNAVAILABLE');
    };
    const request = (method, options) => invoke(name + '.' + method, { key }, options);
    return Object.freeze({
        byteLength,
        get state() { return state; },
        async copy() {
            requireReady();
            return request('copy');
        },
        async dispose() {
            if (state === 'moved' || state === 'disposed') return;
            requireReady();
            state = 'pending';
            try {
                await request('dispose');
                state = 'disposed';
            } catch (error) {
                state = 'ready';
                throw error;
            }
        },
        async move({ signal } = {}) {
            requireReady();
            if (signal?.aborted) throw signal.reason;
            state = 'pending';
            try {
                const result = await request('move', {
                    signal,
                    onMessage: message => { if (message === 'moved') state = 'moved'; },
                });
                state = 'moved';
                return result;
            } catch (error) {
                // A rejection can come either before admission or from the worker. Never
                // interpret a message string as permission to reuse an input.
                if (state === 'pending') {
                    try {
                        state = await request('available') ? 'ready' : 'moved';
                    } catch {
                        state = 'disposed';
                    }
                }
                throw error;
            }
        },
    });
}

const EXTENSION_NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;
// A part of a path the URL would resolve away, escaped or not, to another extension's or the page's own.
const DOT_PART = /^(\.|%2e){1,2}$/i;
const ANDROID_ORIGIN = 'https://appassets.androidplatform.net';

// The URL of a path an extension's route serves, as "/clips/intro.mp4" or "/thumb/42?size=256", for the page's <img>,
// <video> or fetch(), as the URL holds it: what a path takes escaped, the caller escapes. The route gets it decoded.
// The app's own origin is an https one on Android, whose WebView serves no scheme of an app's.
export const routeUrl = (extension, path) => {
    if (typeof extension !== 'string' || !EXTENSION_NAME.test(extension)) throw new TypeError("crossbind: routeUrl takes the name of one of the app's extensions.");
    if (typeof path !== 'string' || !path.startsWith('/')) throw new TypeError('crossbind: routeUrl takes a path that starts with "/".');
    if (path.split(/[?#]/, 1)[0].split('/').some((part) => DOT_PART.test(part))) throw new TypeError('crossbind: routeUrl takes a path without a part "." or "..".');
    const isAndroid = Boolean(globalThis.__crossbind_port) || globalThis.location?.origin === ANDROID_ORIGIN;
    return `${isAndroid ? ANDROID_ORIGIN : 'crossbind://app'}/ext/${extension}${path}`;
};

