import { bars, element } from './elements.js';
import { present } from './dialogs.js';
import { mount } from './views.js';
import { gestures } from './input.js';
import { keyboard } from './keyboard.js';
import { labClient } from './lab.js';
import { systemSettings } from './system.js';

const systems = {
    ios: { name: 'iOS', version: '26.0' },
    android: { name: 'Android', version: '15', apiLevel: 35 },
    macos: { name: 'macOS', version: '26.1' },
    windows: { name: 'Windows', version: '10.0.26100' },
    linux: { name: 'Ubuntu', version: '24.04' },
};
const frame = window.frameElement;
const base = frame.dataset.previewBase ?? '/__crossbind/web/';
const device = frame.parentElement;
const system = systemSettings(frame);
if (frame.dataset.platform === 'web') installBrowser();
else installDevice();

function layer(parent, kind, platform = frame.dataset.platform) {
    const mobile = platform === 'ios' || platform === 'android';
    const formFactor = frame.dataset.form;
    const host = element('crossbind-web-preview');
    if (kind) host.dataset.layer = kind;
    const shadow = host.attachShadow({ mode: 'open' });
    for (const file of ['controls', mobile ? platform : 'desktop']) {
        const css = element('link');
        css.rel = 'stylesheet';
        if (file === platform) css.dataset.skin = '';
        css.href = base + file + '.css';
        shadow.append(css);
    }
    const root = element('div', platform + (mobile ? ' mobile ' + formFactor : ' desktop'));
    shadow.append(root);
    parent.append(host);
    system.attach(root);
    return root;
}

function deviceKeyboard(platform, changed) {
    const root = layer(device, 'keyboard', platform);
    const keys = keyboard(root, state => {
        if (state.visible) device.dataset.typing = '';
        else delete device.dataset.typing;
        frame.style.setProperty('--keyboard-height', state.height + 'px');
        device.style.setProperty('--keyboard-height', state.height + 'px');
        changed?.(state);
        parent.postMessage({ action: 'keyboardState', visible: state.visible }, location.origin);
    });
    return {
        keys,
        update(next) {
            root.className = next + ' mobile ' + frame.dataset.form;
            if (next === platform) return;
            platform = next;
            root.getRootNode().querySelector('[data-skin]').href = base + platform + '.css';
            keys.refresh();
        },
        dispose() { system.detach(root); keys.dispose(); },
    };
}

// The browser page has neither a device nor a native bridge. Phone and tablet
// only add an input method, mounted outside the page so it also works in dialogs.
function installBrowser() {
    let pad;
    function remove() {
        pad?.dispose();
        pad = null;
    }
    function viewport() {
        if (!['phone', 'tablet'].includes(frame.dataset.form)) return remove();
        const platform = frame.dataset.browser === 'ios' ? 'ios' : 'android';
        if (pad) pad.update(platform);
        else pad = deviceKeyboard(platform);
    }
    viewport();
    addEventListener('pagehide', remove);
    addEventListener('pageshow', viewport);
    addEventListener('message', event => {
        if (event.source !== parent || event.origin !== location.origin) return;
        switch (event.data?.action) {
            case 'system': system.update(); break;
            case 'viewport': viewport(); break;
            case 'keyboard': pad?.keys.toggle(); break;
            case 'back': pad?.keys.dismiss(); break;
        }
    });
}

function installDevice() {
    const { platform, form: formFactor } = frame.dataset;
    const ios = platform === 'ios';
    const mobile = ios || platform === 'android';
    const lab = labClient(frame, platform);
    const os = platform === 'ios' && formFactor === 'tablet' ? { ...systems.ios, name: 'iPadOS' } : systems[platform];
    globalThis.__crossbind_preview_platform = platform;
    globalThis.__crossbind_device = Object.freeze({
        platform, formFactor, os, arch: ['windows', 'linux'].includes(platform) ? 'x64' : 'arm64', isVirtual: true,
    });

    // Install before the app's first module, including scripts which read device at import time.
    const root = layer(document.documentElement);
    // Continue the page colour behind the system clock and home indicator.
    function paper() {
        if (!document.body) return;
        const { backgroundColor, color } = getComputedStyle(document.body);
        if (backgroundColor === 'rgba(0, 0, 0, 0)') {
            device.style.removeProperty('--page-background');
            device.style.removeProperty('--page-foreground');
        } else {
            device.style.setProperty('--page-background', backgroundColor);
            device.style.setProperty('--page-foreground', color);
        }
    }
    if (mobile) {
        delete device.dataset.covered;
        delete device.dataset.typing;
        delete frame.dataset.overlay;
        addEventListener('load', paper);
        window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener('change', () => requestAnimationFrame(paper));
    }
    const theme = () => {
        const scheme = frame.style.colorScheme || 'light';
        document.documentElement.style.colorScheme = scheme;
        root.style.colorScheme = scheme;
        if (mobile) window.requestAnimationFrame?.(paper);
    };
    theme();
    const active = new Map();
    const backs = [];
    const dialogs = [];
    let controls, refresh, keyboardListener;
    const pad = mobile && deviceKeyboard(platform, state => {
        root.classList.toggle('typing', state.visible);
        keyboardListener?.(state);
    });
    const keys = pad?.keys;

    function back() {
        if (mobile && keys.visible) return keys.dismiss();
        const dialog = dialogs.at(-1);
        if (dialog) return dialog.cancel();
        const entry = backs.findLast(item => !item.resting);
        if (entry) entry.emit('back');
        else if (history.state?.cbDepth > 0) history.back();
    }

    function pull() {
        if (!refresh?.node.hidden || dialogs.length || keys.visible) return;
        refresh.node.hidden = false;
        refresh.emit('pull');
    }

    if (formFactor !== 'desktop') gestures(back, pull, root);
    addEventListener('keydown', e => {
        if (e.key === 'Escape' && !dialogs.length && !e.defaultPrevented) back();
    });
    addEventListener('message', event => {
        if (event.source !== parent || event.origin !== location.origin) return;
        if (event.data?.action === 'back') back();
        if (event.data?.action === 'keyboard' && mobile) keys.toggle();
        if (event.data?.action === 'theme') theme();
        if (event.data?.action === 'system') system.update();
    });

    // Page chrome sits outside the iframe, so viewport units and anchored views
    // follow the usable height rather than disappearing under the tabs.
    function pageBars(options, emit) {
        const container = layer(device, 'bars');
        const host = container.getRootNode().host;
        // UIKit leaves the page's size alone unless the caller opts into resize.
        // Presented sheets still get the full rectangle above the keyboard.
        if (ios && !options.keyboardResize) frame.dataset.overlay = '';
        const chrome = element('div', 'bars');
        // AppKit reserves a sidebar. GTK uses one for three or more tabs in a
        // wide window. Win32 lays the title, tabs and actions out in one row.
        const rail = platform === 'macos' || (platform === 'linux' && Number(frame.width) >= 720 && options.tabs.length >= 3);
        if (!mobile) chrome.classList.add(rail ? 'rail' : 'toolbar');
        container.append(chrome);
        const paint = bars(chrome, options, emit);
        const update = changes => {
            if ('selected' in changes && !options.tabs.some(tab => tab.id === changes.selected)) {
                throw new Error('native-ui: unknown tab');
            }
            paint(changes);
            const visible = !chrome.firstElementChild.hidden || !chrome.lastElementChild.hidden;
            if (!mobile) {
                chrome.hidden = !visible;
                const width = platform === 'macos' ? 'min(192px, 33.333%)' : '176px';
                const height = platform === 'windows' ? '36px' : '46px';
                device.style.setProperty('--rail', visible && rail ? width : '0px');
                frame.style.setProperty('--top', visible && !rail ? height : '0px');
                return;
            }
            const top = ios ? 'var(--bar-height)' : '56px';
            const bottom = ios ? 'var(--tab-space)' : '56px';
            frame.style.setProperty('--top', chrome.firstElementChild.hidden ? '0px' : top);
            frame.style.setProperty('--bottom', chrome.lastElementChild.hidden ? '0px' : bottom);
        };
        update({});
        return { host, update, dispose() {
            update({ hidden: true });
            paint.dispose();
            delete frame.dataset.overlay;
            system.detach(container);
            host.remove();
        } };
    }

    // Streams stay open until their owner aborts. Disposing a view must not deliver
    // a successful end-of-stream to the page, which treats that as a host failure.
    function hold(signal, start) {
        return new Promise((resolve, reject) => {
            let dispose;
            const finish = value => {
                signal?.removeEventListener('abort', abort);
                dispose?.();
                resolve(value);
            };
            const abort = () => {
                dispose?.();
                reject(signal.reason);
            };
            dispose = start(finish);
            signal?.addEventListener('abort', abort, { once: true });
            if (signal?.aborted) abort();
        });
    }

    function remove(list, item) {
        const index = list.indexOf(item);
        if (index !== -1) list.splice(index, 1);
    }

    // A native screen owns its own navigation and keyboard layout. A sheet
    // over that screen must restore it, not the page controls underneath.
    function syncCover() {
        const screen = mobile && root.querySelector('.screen:not([hidden])');
        const cover = dialogs.at(-1)?.node.className || (screen && 'screen');
        if (controls) controls.host.inert = !!cover;
        if (!mobile) return;
        if (cover) device.dataset.covered = cover;
        else delete device.dataset.covered;
    }

    async function app(name, options = {}, { signal, onMessage: emit } = {}) {
        signal?.throwIfAborted();
        const { id } = options;
        switch (name) {
            case 'native-ui.actions':
            case 'native-ui.list':
            case 'native-ui.sheet':
            case 'dialog.message':
                if (dialogs.length) throw new Error('native-ui: another screen is open');
                return hold(signal, finish => {
                    const dialog = present(root, name.split('.')[1], options, emit, finish);
                    dialogs.push(dialog);
                    syncCover();
                    if (id) active.set(id, dialog);
                    return () => {
                        if (id) active.delete(id);
                        remove(dialogs, dialog);
                        syncCover();
                        if (mobile) keys.dismiss();
                        dialog.dispose();
                    };
                });
            case 'native-ui.mount':
                return hold(signal, () => {
                    const parentNode = options.screenId ? active.get(options.screenId).node : root;
                    const view = mount(parentNode, options, emit);
                    active.set(id, view);
                    emit('ready');
                    return () => {
                        active.delete(id);
                        view.dispose();
                        if (options.type === 'screen') syncCover();
                    };
                });
            case 'native-ui.update': {
                const result = active.get(id).update(options);
                if ('visible' in options) syncCover();
                return result;
            }
            case 'native-ui.resize': return active.get(id).resize(options);
            case 'native-ui.controls':
                if (controls) throw new Error('native-ui: controls already mounted');
                return hold(signal, () => {
                    const owner = pageBars(options, emit);
                    controls = owner;
                    syncCover();
                    emit(null);
                    return () => {
                        if (controls === owner) { owner.dispose(); controls = null; }
                    };
                });
            case 'native-ui.bars':
                if (!controls) throw new Error('native-ui: controls not mounted');
                return controls.update(options);
            case 'native-ui.keyboard':
                if (keyboardListener) throw new Error('native-ui: keyboard already observed');
                return hold(signal, () => {
                    keyboardListener = emit;
                    emit(null);
                    return () => { keyboardListener = null; };
                });
            case 'native-ui.dismiss': {
                if (mobile) return keys.dismiss();
                const activeElement = root.getRootNode().activeElement ?? document.activeElement;
                return activeElement?.blur();
            }
            case 'native-ui.refresh':
                if (refresh) throw new Error('native-ui: refresh already mounted');
                return hold(signal, () => {
                    const node = element('div', 'refresh');
                    node.setAttribute('role', 'progressbar');
                    node.setAttribute('aria-label', 'Refreshing');
                    node.append(element('span', 'spinner'));
                    node.hidden = true;
                    refresh = { node, emit };
                    root.append(node);
                    emit(null);
                    return () => { node.remove(); refresh = null; };
                });
            case 'native-ui.refreshed': if (refresh) refresh.node.hidden = true; return;
            case 'back.take':
            case 'native-ui.predictive':
                if ('resting' in options) {
                    const entry = backs.find(item => item.id === id);
                    if (entry) entry.resting = options.resting;
                    return;
                }
                return hold(signal, () => {
                    const entry = { id, emit };
                    backs.push(entry);
                    emit(name === 'back.take' ? 'taken' : 'ready');
                    return () => remove(backs, entry);
                });
            case 'native-ui.cover':
            case 'native-ui.feedback': return;
            case 'clipboard.readText': return navigator.clipboard.readText();
            case 'clipboard.writeText': return navigator.clipboard.writeText(options.text);
            case 'language.choose':
            case 'language.read': {
                const languages = await fetch(base + 'languages.json').then(response => response.json());
                if (!languages.length) throw new Error('crossbind: an app has no function ' + name);
                // This setting belongs to the app on one simulated device. It
                // survives page reloads and never changes the system preference.
                if (name === 'language.choose') {
                    if (options.language === null) delete frame.dataset.appLanguage;
                    else if (languages.includes(options.language)) frame.dataset.appLanguage = options.language;
                    else throw new Error("crossbind: language.choose takes one of app({ languages }), or null for the system's");
                }
                return { languages, chosen: frame.dataset.appLanguage ?? null, preferred: navigator.languages };
            }
            case 'events.held': return [];
            case 'preview.projects': return { projects: [] };
            case 'preview.setWords':
            case 'preview.account':
            case 'preview.signIn':
            case 'preview.openSignInPage':
            case 'preview.useAccount':
            case 'preview.signOut':
            case 'preview.sessions':
            case 'preview.compile':
                return lab(name.slice('preview.'.length), options, signal, emit);
            default: throw new Error(`crossbind: ${name} is unavailable in web preview. Run crossbind app dev.`);
        }
    }

    addEventListener('pagehide', event => {
        if (event.persisted) return;
        controls?.dispose();
        if (mobile) pad.dispose();
    });
    globalThis.__crossbind_page_api = { app, takesMessages: true, on: system.on };
}
