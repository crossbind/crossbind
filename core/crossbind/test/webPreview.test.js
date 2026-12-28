import http from 'node:http';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { afterAll, afterEach, beforeAll, expect, test, vi } from 'vitest';
import app from '../../../extensions/app/index.js';
import { previewPage } from '../../../extensions/app/src/actions/appPreview.js';
import { previewBlockers } from '../../../extensions/app/src/utils/previewBlockers.js';
import nativeUI from '../../../extensions/native-ui/index.js';
import previewExtension, { preview } from '../../../extensions/preview/extension.js';
import { signIn } from '../../../extensions/app/src/web/signIn.js';
import { textScaling } from '../../../extensions/app/src/web/system.js';
import { language } from '../../../extensions/language/page.js';
import { events } from '../../app-page/index.js';
import { ACCOUNTS, COMPILED, standInCloud } from '../../../e2e/app-projects/e2e/cloud.mjs';
import {
    ActivityIndicator, Button, DatePicker, SegmentedControl, Slider, Stack, Stepper, Text, TextInput, Switch,
    actions, controls, keyboard, list, refresh, sheet, screen, screenStack,
} from '../../../extensions/native-ui/page.js';

const native = {
    target: { runtime: 'st', jsName: 'notes.browser.js', wasmName: 'notes.browser.wasm', dataTxtName: 'notes.browser.data.txt' },
    extensions: [nativeUI()], sources: () => [],
};
const project = { name: 'Notebook', root: fileURLToPath(new URL('../../../e2e/desktop-app/', import.meta.url)) };
const page = { native: async () => native };
const end = Promise.withResolvers();
const ready = Promise.withResolvers();
const assets = new Map([
    ['/notes/crossbind.js', 'js'],
    ['/notes/crossbind.wasm', 'wasm'],
    ['/notes/crossbind.data.txt', 'data.txt'],
    ['/unrelated.wasm', 'unrelated'],
]);
const inner = http.createServer((req, res) => {
    if (req.url !== '/notes/') {
        const asset = assets.get(req.url);
        if (asset === undefined) return res.writeHead(404).end();
        return res.end(asset);
    }
    res.writeHead(200, { 'content-type': 'text/html' });
    res.end('<!doctype html><html><head><title>Notebook</title></head><body></body></html>');
});
let origin, session, script, servedAt, cloud;
beforeAll(async () => {
    cloud = await standInCloud({ apiPort: 0, snapshotsPort: 0 });
    native.extensions.push(previewExtension({ cloud: cloud.env.CROSSBIND_CLOUD_URL, snapshots: 'http://127.0.0.1:8687' }));
    await new Promise(resolve => inner.listen(0, '127.0.0.1', resolve));
    // Leave the default port range to the device preview tests running alongside this one.
    const port = await new Promise(resolve => {
        const server = http.createServer().listen(0, '127.0.0.1', () => {
            const { port } = server.address();
            server.close(() => resolve(port));
        });
    });
    origin = 'http://127.0.0.1:' + port;
    page.serve = async (...args) => {
        servedAt = args;
        return {
            url: 'http://127.0.0.1:' + inner.address().port + '/notes/',
            ended: end.promise, close() {},
        };
    };
    const log = vi.spyOn(console, 'log').mockImplementation(line => {
        if (line.includes('app preview --web')) ready.resolve();
    });
    session = previewPage({ options: { web: true, port }, project, page }, { languages: ['en', 'tr', 'ar'], icon: 'icon.png' });
    await Promise.race([ready.promise, session]);
    log.mockRestore();
    script = await fetch(origin + '/__crossbind/preview.js').then(res => res.text());
});
afterEach(() => vi.unstubAllGlobals());
afterAll(async () => {
    end.resolve(0);
    await session;
    inner.close();
    cloud.close();
});

test('local preview serves the project under its base with no login and no change to device previews', async () => {
    expect(servedAt).toEqual([{ platformFrom: 'globalThis.__crossbind_preview_platform' }, { port: 0, host: '127.0.0.1' }]);
    expect(previewBlockers(native, native.target)).toEqual([expect.stringContaining('native-ui')]);
    const data = await fetch(origin + '/__crossbind/web/config.json').then(res => res.json());
    expect(data).toEqual({ name: project.name, entry: '/notes/', icon: expect.stringMatching(/^data:image\/png;base64,/) });
    const icon = Buffer.from(data.icon.split(',')[1], 'base64');
    expect([icon.readUInt32BE(16), icon.readUInt32BE(20)]).toEqual([16, 16]);
    const html = await fetch(origin + data.entry).then(res => res.text());
    expect(html).toContain('<head><script src="/__crossbind/preview.js"></script><title>');
    expect((await fetch(origin + '/', { headers: { Origin: 'https://elsewhere.example' } })).status).toBe(403);
    expect((await fetch(origin + '/__crossbind/web/')).status).toBe(200);
    const headers = { 'Sec-Fetch-Site': 'cross-site', 'Sec-Fetch-Dest': 'document' };
    expect((await fetch(origin + '/__crossbind/web/', { headers })).status).toBe(200);
    expect((await fetch(origin + '/notes/', { headers })).status).toBe(403);
    const sandbox = { window: { frameElement: null } };
    vm.runInNewContext(script, sandbox);
    expect(sandbox.__crossbind_page_api).toBeUndefined();
});

test('a direct initNative loads the worker, wasm and data from the same page tool as a header import', async () => {
    for (const ext of ['js', 'wasm', 'data.txt']) {
        for (const base of ['/', '/notes/']) {
            const res = await fetch(origin + base + 'notes.browser.' + ext);
            expect(await res.text()).toBe(ext);
        }
    }
    expect(await fetch(origin + '/unrelated.wasm').then(res => res.text())).toBe('unrelated');
    expect((await fetch(origin + '/missing.wasm')).status).toBe(404);
});

test('rejects incompatible options and unimplemented native code before starting a server', async () => {
    const preview = options => previewPage({ project, page, options: { ...options, web: true } }, {});
    await expect(preview({ cloud: true })).rejects.toThrow('--cloud');
    await expect(preview({ remove: true })).rejects.toThrow('--remove');
    await expect(preview({ host: '0.0.0.0' })).rejects.toThrow('127.0.0.1');
    const unsupported = { ...native, extensions: [{ ...nativeUI(), name: 'camera' }] };
    await expect(previewPage({ project, page: { native: () => unsupported }, options: { web: true } }, {}))
        .rejects.toThrow('cannot simulate the native extension camera');
});

test('app dev --web uses the preview server and rejects physical devices and non-local hosts', async () => {
    const { dev } = app().commands;
    const run = options => dev.run({ project, page, options: { ...options, web: true } });
    expect(dev.options.web.isFlag).toBe(true);
    await expect(run({ device: 'My phone' })).rejects.toThrow('--device');
    await expect(run({ host: '0.0.0.0' })).rejects.toThrow('127.0.0.1');
});

async function studio(storage = new Map(), hash = '#android', dark = false, config, query = '') {
    const base = origin + '/__crossbind/web/';
    const { document } = parseHTML(await fetch(base).then(res => res.text()));
    const js = await fetch(base + 'studio.js').then(res => res.text());
    const history = { replaceState: vi.fn() };
    const location = { origin, hash, href: origin + (config?.base ?? '/') + query + hash };
    const events = new EventTarget();
    const scheme = Object.assign(new EventTarget(), { matches: dark });
    const globals = {
        document, location, history, URL, Map, innerWidth: 1366, innerHeight: 768,
        matchMedia: media => media === '(prefers-color-scheme: dark)' ? scheme : { matches: false },
        sessionStorage: {
            getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value),
            removeItem: key => storage.delete(key),
        },
        parent: { postMessage: vi.fn() }, window: {},
        fetch: path => config && path === 'config.json' ? Response.json(config) : fetch(new URL(path, base)),
        addEventListener: events.addEventListener.bind(events),
        ResizeObserver: class { observe() {} },
    };
    await vm.runInNewContext('(async () => {' + js + '})()', globals);
    const tab = name => Array.from(document.querySelectorAll('nav button')).find(button => button.textContent === name);
    const resize = (innerWidth, innerHeight) => {
        Object.assign(globals, { innerWidth, innerHeight });
        events.dispatchEvent(new Event('resize'));
    };
    const message = (source, data, from = origin) => events.dispatchEvent(Object.assign(new Event('message'), { source, data, origin: from }));
    return { document, tab, history, resize, scheme, parent: globals.parent, message };
}

test('Playground relays only new revisions to trusted device shells and logs from visible devices', async () => {
    const base = '/preview/playground/';
    const config = { base, entry: base + 'app/', playground: true, name: 'Playground' };
    const { document, parent, message, tab } = await studio(undefined, '#ios', false, config);
    const ready = { type: 'crossbind:playground-ready' };
    expect(parent.postMessage).toHaveBeenCalledWith(ready, origin);
    parent.postMessage.mockClear();
    const connect = platform => {
        const frame = document.querySelector('[data-os=' + platform + '] iframe');
        expect(frame.dataset.previewBase).toBe(base);
        const source = { postMessage: vi.fn() };
        Object.defineProperty(frame, 'contentWindow', { value: source });
        return source;
    };
    const ios = connect('ios');
    const project = { type: 'crossbind:playground-project', id: 'counter', revision: 1, files: { 'main.js': 'start()' } };
    message(parent, project, 'https://elsewhere.example');
    message({}, project);
    message(parent, { ...project, files: {} });
    expect(ios.postMessage).not.toHaveBeenCalled();
    message(parent, { ...project, token: 'private' });
    expect(ios.postMessage).toHaveBeenCalledWith(project, origin);
    message(parent, { ...project, revision: 0 });
    expect(ios.postMessage).toHaveBeenCalledTimes(1);
    tab('Web').click();
    const web = connect('web');
    expect(document.querySelector('.open-web').hidden).toBe(true);
    expect(document.querySelector('.browser').hidden).toBe(true);
    message(web, ready);
    expect(web.postMessage).toHaveBeenCalledWith(project, origin);
    const log = { type: 'crossbind:playground-log', revision: 1, stream: 'log', text: 'clicked' };
    message(ios, log);
    message({}, log);
    message(web, log, 'https://elsewhere.example');
    message(web, { ...log, revision: 0 });
    expect(parent.postMessage).not.toHaveBeenCalled();
    message(web, log);
    expect(parent.postMessage).toHaveBeenCalledWith({ ...log, platform: 'web' }, origin);
    message(parent, { ...project, revision: 2 });
    message(web, log);
    expect(parent.postMessage).toHaveBeenCalledTimes(1);
});

test('the docked Playground opens controls over the same device and returns to one row after fullscreen', async () => {
    const base = '/preview/playground/';
    const { document, parent, tab, message } = await studio(undefined, '#ios', false, {
        base, entry: base + 'app/', playground: true, name: 'Playground',
    });
    const bar = document.querySelector('#preview-bar');
    const trigger = bar.querySelector('#device-menu');
    const toolbar = document.querySelector('#toolbar');
    const fullscreen = document.querySelector('#fullscreen');
    const frame = document.querySelector('iframe');
    const dismiss = document.querySelector('#dismiss');
    expect(document.body.classList.contains('docked')).toBe(true);
    expect(bar.hidden).toBe(false);
    expect(toolbar.hidden).toBe(true);
    expect(bar.contains(fullscreen)).toBe(true);
    expect(trigger.querySelector('strong').textContent).toBe('iOS');
    expect(trigger.querySelector('span').textContent).toBe('393 × 852');
    trigger.click();
    expect(toolbar.hidden).toBe(false);
    expect(dismiss.hidden).toBe(false);
    document.querySelector('#rotate').click();
    expect(trigger.querySelector('span').textContent).toBe('852 × 393');
    dismiss.click();
    expect(toolbar.hidden).toBe(true);
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    fullscreen.click();
    expect(toolbar.contains(fullscreen)).toBe(true);
    expect(bar.hidden).toBe(true);
    expect(parent.postMessage).toHaveBeenCalledWith({ type: 'crossbind:preview-fullscreen', enabled: true }, origin);
    document.querySelector('#panel').click();
    fullscreen.click();
    expect(bar.contains(fullscreen)).toBe(true);
    expect(toolbar.hidden).toBe(true);
    expect(document.querySelector('iframe')).toBe(frame);
    expect(parent.postMessage).toHaveBeenCalledWith({ type: 'crossbind:preview-fullscreen', enabled: false }, origin);
    trigger.click();
    tab('macOS').click();
    expect(trigger.querySelector('strong').textContent).toBe('macOS');
    expect(trigger.querySelector('span').textContent).toBe('1280 × 800');
    tab('Compare').click();
    expect(trigger.querySelector('span').textContent).toBe('');
    tab('iOS').click();
    expect(trigger.querySelector('span').textContent).toBe('852 × 393');
    const close = { type: 'crossbind:preview-dismiss' };
    message({}, close);
    message(parent, close, 'https://elsewhere.example');
    expect(toolbar.hidden).toBe(false);
    message(parent, close);
    expect(toolbar.hidden).toBe(true);
    expect(dismiss.hidden).toBe(true);
});

test('the guide loads its example without an editor and detaches with language and platform intact', async () => {
    const base = '/preview/playground/';
    const { document, parent, tab } = await studio(undefined, '#ios', false, {
        base, entry: base + 'app/', playground: true, name: 'Playground',
    }, '?embed=1&example=native-form&lang=tr');
    expect(document.querySelector('#preview-bar').hidden).toBe(true);
    expect(document.querySelector('#toolbar').hidden).toBe(false);
    expect(document.querySelector('iframe').getAttribute('src')).toBe(base + 'app/?example=native-form');
    expect(document.querySelector('iframe').dataset.language).toBe('tr');
    expect(parent.postMessage).not.toHaveBeenCalled();
    expect(document.querySelector('.window-actions').hidden).toBe(false);
    tab('macOS').click();
    expect(document.querySelector('#detach').href).toBe(origin + base + '?example=native-form&lang=tr#macos');
    document.querySelector('#fullscreen').click();
    expect(parent.postMessage).toHaveBeenLastCalledWith({ type: 'crossbind:preview-fullscreen', enabled: true }, origin);
    document.querySelector('#panel').click();
    document.querySelector('#fullscreen').click();
    expect(parent.postMessage).toHaveBeenLastCalledWith({ type: 'crossbind:preview-fullscreen', enabled: false }, origin);
    document.querySelector('#close').click();
    expect(parent.postMessage).toHaveBeenCalledWith({ type: 'crossbind:preview-close' }, origin);
});

test('Catalog opens with the chosen menu, the color scheme follows the host until changed', async () => {
    const base = '/preview/catalog/';
    const { document, scheme } = await studio(undefined, '#macos', true, {
        base, entry: base + 'app/', demo: 'catalog', name: 'Catalog',
    }, '?embed=1&menu=1');
    expect(document.querySelector('iframe').getAttribute('src')).toBe(base + 'app/?menu=1');
    expect(document.documentElement.dataset.theme).toBe('dark');
    scheme.matches = false;
    scheme.dispatchEvent(new Event('change'));
    expect(document.documentElement.dataset.theme).toBe('light');
    document.querySelector('#theme').click();
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(document.querySelector('iframe').style.colorScheme).toBe('dark');
});

test('a shared studio accepts a single private archive from its parent and no credentials', async () => {
    const base = '/preview/share/';
    const { document, parent, message } = await studio(undefined, '#web', false, {
        base, entry: base + 'app/', shared: true, name: 'Shared build',
    });
    expect(parent.postMessage).toHaveBeenCalledWith({ type: 'crossbind:share-ready' }, origin);
    const source = { postMessage: vi.fn() };
    Object.defineProperty(document.querySelector('iframe'), 'contentWindow', { value: source });
    const data = { type: 'crossbind:share-files', files: new Map([['index.html', new Uint8Array()]]) };
    message({}, data);
    message(parent, data, 'https://elsewhere.example');
    expect(source.postMessage).not.toHaveBeenCalled();
    message(parent, { ...data, key: 'private' });
    message(parent, data);
    expect(source.postMessage).toHaveBeenCalledTimes(1);
    expect(source.postMessage).toHaveBeenCalledWith(data, origin);
    message(source, { type: 'crossbind:share-device-ready' });
    expect(source.postMessage).toHaveBeenCalledTimes(2);
    expect(document.querySelector('.open-web').hidden).toBe(true);
});

test('the comparison keeps pages alive and gives each its platform before navigation', async () => {
    const { document, tab, history } = await studio();
    const size = document.querySelector('#size');
    const presets = () => Array.from(size.querySelectorAll('button:not([hidden])'), button => button.dataset.size);
    const selected = () => size.querySelector('[aria-pressed=true]').dataset.size;
    expect(presets()).toEqual(['Phone', 'Tablet']);
    expect(selected()).toBe('Phone');
    expect(Array.from(document.querySelectorAll('.tools > button > svg + span'), node => node.textContent))
        .toEqual(['Rotate', 'Theme', 'System', 'Reload', 'Fullscreen']);
    for (const button of size.children) {
        expect(button.querySelector('svg + span').textContent).toBe(button.dataset.size);
        expect(button.getAttribute('aria-label')).toBe(button.dataset.size);
    }
    const first = document.querySelector('main iframe');
    expect(first.dataset.platform).toBe('android');
    expect(first.getAttribute('src')).toBe('/notes/');
    tab('Compare').click();
    expect(size.hidden).toBe(true);
    const frames = Array.from(document.querySelectorAll('main iframe'));
    expect(document.querySelectorAll('.open-web')).toHaveLength(1);
    expect(document.querySelector('[data-os=web] .open-web').href).toBe(origin + '/notes/');
    expect(frames.map(frame => frame.dataset.platform).sort()).toEqual(['android', 'ios', 'linux', 'macos', 'web', 'windows']);
    expect(frames.filter(frame => frame.dataset.form === 'desktop')).toHaveLength(3);
    const windows = frames.find(frame => frame.dataset.platform === 'windows');
    expect(windows.parentElement.style.getPropertyValue('--safe-top')).toBe('30px');
    expect(windows.style.getPropertyValue('--viewport')).toBe('770px');
    expect(windows.parentElement.querySelector('.chrome span').textContent).toBe(project.name);
    expect(windows.parentElement.querySelector('.chrome i img').src).toMatch(/^data:image\/png;base64,/);
    expect(windows.parentElement.querySelector('.window-buttons').getAttribute('viewBox')).toBe('0 0 138 30');
    const iphone = frames.find(frame => frame.dataset.platform === 'ios');
    const css = name => iphone.parentElement.style.getPropertyValue('--' + name);
    expect(Number(iphone.width)).toBe(393);
    expect(css('safe-top')).toBe('59px');
    expect(iphone.style.getPropertyValue('--viewport')).toBe('772px');
    expect(iphone.parentElement.querySelector('.ios-signal')).toBeTruthy();
    document.querySelector('#theme').click();
    expect(frames.every(frame => frame.style.colorScheme === 'dark')).toBe(true);
    tab('Android').click();
    expect(document.querySelector('section:not([hidden]) iframe')).toBe(first);
    document.querySelector('#rotate').click();
    expect(Number(first.width)).toBe(915 - 2 * 32);
    expect(first.parentElement.style.getPropertyValue('--safe-side')).toBe('32px');
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#android');
    tab('iOS').click();
    expect(css('safe-side')).toBe('59px');
    expect(css('safe-top')).toBe('0px');
    expect(Number(iphone.width)).toBe(852 - 2 * 59);
    expect(size.hidden).toBe(false);
    size.querySelector('[data-size=Tablet]').click();
    expect(selected()).toBe('Tablet');
    expect(iphone.dataset.form).toBe('tablet');
    expect(css('safe-side')).toBe('0px');
    expect(css('safe-top')).toBe('32px');
    expect(css('safe-bottom')).toBe('20px');
    expect(Number(iphone.width)).toBe(1180);
    tab('macOS').click();
    expect(presets()).toEqual(['Laptop', 'Desktop']);
    expect(selected()).toBe('Laptop');
    const mac = frames.find(frame => frame.dataset.platform === 'macos');
    expect(Number(mac.width)).toBe(1280);
    size.querySelector('[data-size=Desktop]').click();
    expect(Number(mac.width)).toBe(1600);
    tab('Windows').click();
    expect(selected()).toBe('Desktop');
    tab('Android').click();
    expect(selected()).toBe('Tablet');
    expect(Number(first.width)).toBe(1180);
    size.querySelector('[data-size=Phone]').click();
    expect(first.dataset.form).toBe('phone');
    expect(Number(first.width)).toBe(915 - 2 * 32);
});

test('Fullscreen fits the selected device inside the tab and keeps its page and keyboard mounted', async () => {
    const { document, history } = await studio(new Map(), '#web/phone/ios');
    const toolbar = document.querySelector('header');
    const panel = document.querySelector('#panel');
    const dismiss = document.querySelector('#dismiss');
    const toggle = document.querySelector('#fullscreen');
    const frame = document.querySelector('iframe');
    const stage = document.querySelector('.stage');
    const request = vi.fn();
    document.documentElement.requestFullscreen = document.body.requestFullscreen = request;
    document.exitFullscreen = vi.fn();
    Object.defineProperties(stage, { clientWidth: { value: 1600 }, clientHeight: { value: 1200 } });
    Object.defineProperties(panel, { offsetLeft: { value: 1536 }, offsetHeight: { value: 23 } });
    const shell = frame.parentElement;
    const address = shell.querySelector('.browser');
    const viewport = frame.style.getPropertyValue('--viewport');
    const scale = () => Number(stage.querySelector('.chassis').style.transform.match(/scale\((.+)\)/)[1]);
    frame.src = '/notes/edit';
    shell.setAttribute('data-typing', '');
    expect(panel.hidden).toBe(true);
    expect(dismiss.hidden).toBe(true);
    expect(toolbar.hidden).toBe(false);
    toggle.click();
    expect(document.body.classList.contains('fullscreen')).toBe(true);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(toolbar.hidden).toBe(true);
    expect(panel.hidden).toBe(false);
    expect(dismiss.hidden).toBe(true);
    expect(panel.getAttribute('aria-expanded')).toBe('false');
    expect(panel.getAttribute('aria-controls')).toBe(toolbar.id);
    expect(scale()).toBeGreaterThan(1);
    expect(scale() * (852 + 20)).toBeLessThanOrEqual(1200);
    expect(stage.querySelector('.chassis').style.top).toBe('');
    panel.click();
    expect(panel.getAttribute('aria-expanded')).toBe('true');
    expect(toolbar.hidden).toBe(false);
    expect(dismiss.hidden).toBe(false);
    expect(toggle.querySelector('span').textContent).toBe('Exit');
    dismiss.click();
    expect(toolbar.hidden).toBe(true);
    expect(panel.getAttribute('aria-expanded')).toBe('false');
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    expect(dismiss.hidden).toBe(true);
    expect(document.body.classList.contains('fullscreen')).toBe(true);
    panel.click();
    panel.click();
    expect(toolbar.hidden).toBe(true);
    panel.click();
    toggle.click();
    expect(dismiss.hidden).toBe(true);
    expect(panel.hidden).toBe(true);
    expect(toolbar.hidden).toBe(false);
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
    expect(scale()).toBe(1);
    expect(document.querySelector('iframe')).toBe(frame);
    expect(frame.getAttribute('src')).toBe('/notes/edit');
    expect(Number(frame.width)).toBe(393);
    expect(frame.style.getPropertyValue('--viewport')).toBe(viewport);
    expect(shell.querySelector('.browser')).toBe(address);
    expect(shell.hasAttribute('data-typing')).toBe(true);
    expect(history.replaceState).toHaveBeenCalledTimes(1);
    expect(request).not.toHaveBeenCalled();
    expect(document.exitFullscreen).not.toHaveBeenCalled();
});

test('Fullscreen keeps the toolbar handle clear of the device on narrow screens', async () => {
    const { document } = await studio(new Map(), '#ios');
    const stage = document.querySelector('.stage');
    const panel = document.querySelector('#panel');
    Object.defineProperties(stage, { clientWidth: { value: 320 }, clientHeight: { value: 568 } });
    Object.defineProperties(panel, { offsetLeft: { value: 256 }, offsetHeight: { value: 23 } });
    document.querySelector('#fullscreen').click();
    const chassis = stage.querySelector('.chassis');
    const scale = Number(chassis.style.transform.match(/scale\((.+)\)/)[1]);
    const offset = parseFloat(chassis.style.top.split('+')[1]);
    const top = (568 - (852 + 20) * scale) / 2 + offset;
    expect(top).toBeGreaterThanOrEqual(panel.offsetHeight);
    expect(top + (852 + 20) * scale).toBeLessThanOrEqual(568);
    const before = [chassis.style.transform, chassis.style.top];
    panel.click();
    // A theme update recomputes the scale even if the stage did not resize.
    document.querySelector('#theme').click();
    expect(document.querySelector('header').hidden).toBe(false);
    expect([chassis.style.transform, chassis.style.top]).toEqual(before);
    document.querySelector('#dismiss').click();
    expect([chassis.style.transform, chassis.style.top]).toEqual(before);
});

test('Fullscreen stays on across platform and comparison changes until Escape outside system settings', async () => {
    const { document, tab } = await studio();
    const panel = document.querySelector('#panel');
    const toggle = document.querySelector('#fullscreen');
    const escape = node => node.dispatchEvent(Object.assign(new document.defaultView.Event('keydown', { bubbles: true }), { key: 'Escape' }));
    toggle.click();
    panel.click();
    tab('Compare').click();
    expect(document.querySelectorAll('section:not([hidden])')).toHaveLength(6);
    panel.click();
    expect(document.querySelector('header').hidden).toBe(true);
    panel.click();
    tab('Windows').click();
    escape(document.querySelector('#language'));
    expect(document.body.classList.contains('fullscreen')).toBe(true);
    expect(document.querySelector('header').hidden).toBe(false);
    escape(panel);
    expect(document.querySelector('header').hidden).toBe(true);
    expect(document.body.classList.contains('fullscreen')).toBe(true);
    escape(panel);
    expect(document.body.classList.contains('fullscreen')).toBe(false);
    expect(panel.hidden).toBe(true);
    expect(document.querySelector('header').hidden).toBe(false);
    expect(document.querySelector('section:not([hidden]) iframe').dataset.platform).toBe('windows');
});

// Run the very script served to each page. Supply the few browser primitives the
// DOM implementation does not model. All calls below go through the public API.
test('Web keeps a single page and subtracts browser and system bars only on mobile', async () => {
    const { document, tab } = await studio();
    tab('Web').click();
    const card = document.querySelector('[data-os=web]');
    const frame = card.querySelector('iframe');
    const presets = document.querySelectorAll('#size button:not([hidden])');
    const [width, height] = card.querySelectorAll('.dimensions input');
    const check = (w, h, pageWidth = w, pageHeight = h) => {
        expect(Number(frame.width)).toBe(pageWidth);
        expect(frame.style.getPropertyValue('--viewport')).toBe(pageHeight + 'px');
        expect([width.value, height.value]).toEqual([String(w), String(h)]);
    };
    check(1280, 800);
    const keyboard = card.querySelector('.keyboard');
    expect(keyboard.hidden).toBe(true);
    const postMessage = vi.fn();
    Object.defineProperty(frame, 'contentWindow', { value: { postMessage } });
    expect(Array.from(presets, button => button.dataset.size)).toEqual(['Phone', 'Tablet', 'Laptop', 'Desktop', 'This browser']);
    frame.src = '/notes/edited';
    presets[0].click();
    check(412, 915, 412, 803);
    expect(frame.dataset.form).toBe('phone');
    expect(keyboard.hidden).toBe(false);
    expect(postMessage).toHaveBeenLastCalledWith({ action: 'viewport' }, origin);
    keyboard.click();
    expect(postMessage).toHaveBeenLastCalledWith({ action: 'keyboard' }, origin);
    document.querySelector('#rotate').click();
    check(915, 412, 851, 312);
    expect(frame.dataset.form).toBe('phone');
    expect(frame.parentElement.style.getPropertyValue('--key-height')).toBe('32px');
    presets[1].click();
    check(820, 1180, 820, 1080);
    expect(frame.dataset.form).toBe('tablet');
    expect(keyboard.hidden).toBe(false);
    presets[3].click();
    check(1600, 1000);
    expect(keyboard.hidden).toBe(true);
    expect(frame.dataset.form).toBe('web');
    width.value = '921';
    width.oninput();
    expect(document.querySelector('#size [aria-pressed=true]')).toBeNull();
    height.value = '575';
    height.oninput();
    check(921, 575, 857, 475);
    expect(frame.dataset.form).toBe('phone');
    expect(keyboard.hidden).toBe(false);
    width.value = '0';
    width.oninput();
    width.onblur();
    check(921, 575, 857, 475);
    document.querySelector('#rotate').click();
    check(575, 921, 575, 809);
    tab('Android').click();
    expect(Number(document.querySelector('[data-os=android] iframe').width)).toBe(412);
    tab('Compare').click();
    check(575, 921, 575, 809);
    expect(frame.getAttribute('src')).toBe('/notes/edited');
});

test('This browser follows the real tab without reloading or inferring a simulated phone from its width', async () => {
    const { document, tab, history, resize } = await studio(new Map(), '#web/phone/ios');
    const frame = document.querySelector('iframe');
    const live = document.querySelector('[data-size="This browser"]');
    const rotate = document.querySelector('#rotate');
    const [width, height] = document.querySelectorAll('.dimensions input');
    const check = (w, h) => {
        expect(live.getAttribute('aria-pressed')).toBe('true');
        expect(document.body.classList.contains('fullscreen')).toBe(true);
        expect(document.querySelector('header').hidden).toBe(true);
        expect(document.querySelector('#panel').hidden).toBe(false);
        expect(frame.closest('.chassis').style.transform).toBe('');
        expect(frame.closest('.chassis').style.top).toBe('');
        expect(frame.closest('section').querySelector('output').textContent).toBe('100%');
        expect(Number(frame.width)).toBe(w);
        expect(frame.style.getPropertyValue('--viewport')).toBe(h + 'px');
        expect([width.value, height.value]).toEqual([String(w), String(h)]);
        expect(frame.dataset.form).toBe('web');
        expect(frame.dataset.browser).toBeUndefined();
        expect(document.querySelector('.profiles').hidden).toBe(true);
        expect(document.querySelector('.keyboard').hidden).toBe(true);
        expect(rotate.hidden).toBe(true);
    };
    const postMessage = vi.fn();
    Object.defineProperty(frame, 'contentWindow', { value: { postMessage } });
    frame.src = '/notes/edited';
    live.click();
    check(1366, 768);
    expect(postMessage).toHaveBeenCalledWith({ action: 'viewport' }, origin);
    resize(393, 852);
    check(393, 852);
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/browser');
    document.querySelector('#panel').click();
    tab('Compare').click();
    expect(document.body.classList.contains('fullscreen')).toBe(false);
    expect(frame.closest('.chassis').style.transform).toContain('scale(');
    resize(920, 630);
    expect(Number(frame.width)).toBe(920);
    tab('Android').click();
    expect(live.hidden).toBe(true);
    expect(rotate.hidden).toBe(false);
    resize(820, 1180);
    tab('Web').click();
    check(820, 1180);
    expect(frame.getAttribute('src')).toBe('/notes/edited');
    document.querySelector('#panel').click();
    document.querySelector('[data-size=Phone]').click();
    expect(document.body.classList.contains('fullscreen')).toBe(false);
    resize(900, 500);
    expect(live.getAttribute('aria-pressed')).toBe('false');
    expect(rotate.hidden).toBe(false);
    expect(Number(frame.width)).toBe(393);
    expect(frame.dataset.browser).toBe('ios');
});

test('This browser puts only the toolbar handle over the page and Exit restores the last Web viewport', async () => {
    const { document, history, resize } = await studio(new Map(), '#web/1420x810');
    const frame = document.querySelector('iframe');
    const panel = document.querySelector('#panel');
    const toggle = document.querySelector('#fullscreen');
    frame.src = '/notes/edited';
    document.querySelector('[data-group=web]').click();
    expect(document.querySelector('header').hidden).toBe(true);
    expect(panel.hidden).toBe(false);
    expect(document.querySelector('#dismiss').hidden).toBe(true);
    panel.click();
    resize(390, 844);
    expect(document.querySelector('header').hidden).toBe(false);
    expect(frame.closest('.chassis').style.transform).toBe('');
    expect(Number(frame.width)).toBe(390);
    document.querySelector('#dismiss').click();
    expect(document.querySelector('header').hidden).toBe(true);
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    panel.click();
    toggle.click();
    expect(panel.hidden).toBe(true);
    expect(document.body.classList.contains('fullscreen')).toBe(false);
    expect(Number(frame.width)).toBe(1420);
    expect(frame.style.getPropertyValue('--viewport')).toBe('810px');
    expect(frame.getAttribute('src')).toBe('/notes/edited');
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/1420x810');
});

test('This browser follows the current color scheme until the user overrides Theme', async () => {
    const { document, scheme } = await studio(new Map(), '#web/browser', true);
    const frame = document.querySelector('iframe');
    const theme = document.querySelector('#theme');
    expect(frame.style.colorScheme).toBe('dark');
    expect(theme.getAttribute('aria-pressed')).toBe('true');
    scheme.matches = false;
    scheme.dispatchEvent(new Event('change'));
    expect(frame.style.colorScheme).toBe('light');
    expect(theme.getAttribute('aria-pressed')).toBe('false');
    document.querySelector('#panel').click();
    theme.click();
    scheme.matches = true;
    scheme.dispatchEvent(new Event('change'));
    scheme.matches = false;
    scheme.dispatchEvent(new Event('change'));
    expect(frame.style.colorScheme).toBe('dark');
});

test('selecting a different size preserves fullscreen when it was enabled before This browser', async () => {
    const { document } = await studio(new Map(), '#web/desktop');
    const panel = document.querySelector('#panel');
    document.querySelector('#fullscreen').click();
    panel.click();
    document.querySelector('[data-group=web]').click();
    expect(document.querySelector('header').hidden).toBe(true);
    panel.click();
    document.querySelector('[data-size=Tablet]').click();
    expect(document.body.classList.contains('fullscreen')).toBe(true);
    expect(document.querySelector('iframe').dataset.form).toBe('tablet');
});

test('the browser size link follows the current tab until a manual size is entered', async () => {
    const { document, resize, history } = await studio(new Map(), '#web/browser');
    const frame = document.querySelector('iframe');
    expect(document.querySelector('#size [aria-pressed=true]').dataset.size).toBe('This browser');
    expect(Number(frame.width)).toBe(1366);
    expect(document.querySelector('header').hidden).toBe(true);
    document.querySelector('#panel').click();
    const width = document.querySelector('.dimensions input');
    width.value = '1500';
    width.oninput();
    resize(1024, 768);
    expect(Number(frame.width)).toBe(1500);
    expect(document.querySelector('#size [aria-pressed=true]')).toBeNull();
    expect(document.querySelector('#rotate').hidden).toBe(false);
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/1500x768');
});

test('a Web phone link loads directly into touch input and records rotation and custom viewport changes', async () => {
    const { document, history } = await studio(new Map(), '#web/phone');
    const frame = document.querySelector('iframe');
    expect(frame.dataset.platform).toBe('web');
    expect(frame.dataset.form).toBe('phone');
    expect(Number(frame.width)).toBe(412);
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/phone/android');
    document.querySelector('#rotate').click();
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/915x412/android');
    const width = document.querySelector('.dimensions input');
    width.value = '860';
    width.oninput();
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/860x412/android');
    const restored = await studio(new Map(), '#web/860x412');
    expect(Number(restored.document.querySelector('iframe').width)).toBe(860 - 64);
    document.querySelector('[data-size=Tablet]').click();
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/tablet/android');
});

test.each(['ios', 'android'])('small %s browser sizes leave room for the input above the keyboard', async profile => {
    const { document } = await studio(new Map(), '#web/568x320/' + profile);
    const device = document.querySelector('main .device');
    const page = parseFloat(device.querySelector('iframe').style.getPropertyValue('--viewport'));
    const limit = parseFloat(device.style.getPropertyValue('--keyboard-limit'));
    expect(page - limit).toBeGreaterThanOrEqual(72);
    if (profile === 'android') expect(device.style.getPropertyValue('--key-height')).toBe('26px');
});

test('mobile Web profiles move the address bar and change the screen without navigating the project', async () => {
    const { document, history, tab } = await studio(new Map(), '#web/phone/ios');
    const card = document.querySelector('main [data-os=web]');
    const frame = card.querySelector('iframe');
    const bar = card.querySelector('.browser');
    const [safari, chrome] = card.querySelectorAll('.profiles button');
    expect([safari, chrome].map(item => item.querySelector('svg + span').textContent)).toEqual(['iOS Safari', 'Android Chrome']);
    expect(frame.dataset).toMatchObject({ platform: 'web', form: 'phone', browser: 'ios' });
    expect(card.dataset.shell).toBe('ios');
    expect(safari.getAttribute('aria-pressed')).toBe('true');
    expect(frame.nextElementSibling).toBe(bar);
    expect(card.querySelector('output').textContent).toContain('Page 393 × 710');
    expect(card.querySelector('.chrome span').textContent).toBe('9:41');
    frame.src = '/notes/edited';
    const postMessage = vi.fn();
    Object.defineProperty(frame, 'contentWindow', { value: { postMessage } });
    chrome.click();
    expect(frame.dataset.browser).toBe('android');
    expect(card.dataset.shell).toBe('android');
    expect(chrome.getAttribute('aria-pressed')).toBe('true');
    expect(bar.nextElementSibling).toBe(frame);
    expect(card.querySelector('output').textContent).toContain('Page 412 × 803');
    expect(postMessage).toHaveBeenCalledWith({ action: 'viewport' }, origin);
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/phone/android');
    document.querySelector('#rotate').click();
    safari.click();
    expect(card.querySelector('output').textContent).toContain('Page 734 × 329');
    expect(bar.nextElementSibling).toBe(frame);
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/852x393/ios');
    document.querySelector('[data-size=Tablet]').click();
    expect(card.querySelector('output').textContent).toContain('Page 820 × 1076');
    expect(bar.nextElementSibling).toBe(frame);
    const width = card.querySelector('.dimensions input');
    width.value = '790';
    width.oninput();
    chrome.click();
    expect(card.querySelector('output').textContent).toContain('Page 790 × 1080');
    expect(history.replaceState).toHaveBeenLastCalledWith(null, '', '#web/790x1180/android');
    document.querySelector('[data-size=Laptop]').click();
    expect(card.querySelector('.profiles').hidden).toBe(true);
    expect(bar.parentElement).toBe(card);
    expect(frame.dataset.browser).toBeUndefined();
    expect(card.classList.contains('mobile')).toBe(false);
    tab('Compare').click();
    expect(document.querySelectorAll('main iframe')).toHaveLength(6);
    expect(frame.getAttribute('src')).toBe('/notes/edited');
});

test('Open in browser uses the loaded Web route in an independent tab, including on mobile and in fullscreen', async () => {
    const { document, history } = await studio(new Map(), '#web/phone/ios');
    const frame = document.querySelector('iframe');
    const open = document.querySelector('.open-web');
    expect(open.getAttribute('target')).toBe('_blank');
    expect(open.getAttribute('rel')).toBe('noopener');
    expect(open.href).toBe(origin + '/notes/');
    const page = Object.assign(new EventTarget(), { location: { href: origin + '/notes/edit?note=2#content' } });
    Object.defineProperties(frame, { contentWindow: { value: page }, contentDocument: { value: {}, configurable: true } });
    const address = document.querySelector('.address');
    address.setCustomValidity = vi.fn();
    frame.onload();
    expect(open.href).toBe(page.location.href);
    address.value = 'https://example.org/';
    document.querySelector('#fullscreen').click();
    document.querySelector('#panel').click();
    page.location.href = origin + '/notes/edit?note=3#title';
    open.click();
    expect(open.href).toBe(page.location.href);
    expect(frame.getAttribute('src')).toBe('/notes/');
    expect(history.replaceState).toHaveBeenCalledTimes(1);
    for (const href of [origin + '/__crossbind/web/', 'about:blank', 'https://example.org/']) {
        page.location.href = href;
        open.click();
        expect(open.href).toBe(origin + '/notes/');
    }
    Object.defineProperty(frame, 'contentDocument', { value: null });
    frame.onload();
    expect(open.href).toBe(origin + '/notes/');
});

test('Web follows project links, reloads and traverses only its own frame', async () => {
    const { document, tab } = await studio();
    tab('Web').click();
    const card = document.querySelector('[data-os=web]');
    const frame = card.querySelector('iframe');
    const address = card.querySelector('.address');
    const previous = card.querySelector('.previous');
    const next = card.querySelector('.next');
    const location = { href: origin + '/notes/', reload: vi.fn(), replace(url) { this.href = url; } };
    const page = Object.assign(new EventTarget(), { location, postMessage: vi.fn() });
    Object.defineProperties(frame, { contentWindow: { value: page }, contentDocument: { value: {} } });
    address.setCustomValidity = vi.fn();
    address.reportValidity = vi.fn();
    const navigate = url => {
        address.value = url;
        address.oninput();
        card.querySelector('.browser').onsubmit({ preventDefault() {} });
    };
    frame.onload();
    expect(previous.disabled).toBe(true);
    navigate('edit?note=2');
    expect(location.href).toBe(origin + '/notes/edit?note=2');
    frame.onload();
    expect(previous.disabled).toBe(false);
    previous.click();
    frame.onload();
    expect(address.value).toBe(origin + '/notes/');
    expect(next.disabled).toBe(false);
    next.click();
    frame.onload();
    expect(address.value).toBe(origin + '/notes/edit?note=2');
    card.querySelector('.refresh').click();
    expect(location.reload).toHaveBeenCalledOnce();
    for (const url of ['https://example.org', 'javascript:alert(1)', '/__crossbind/web/']) navigate(url);
    expect(address.reportValidity).toHaveBeenCalledTimes(3);
    expect(location.href).toBe(origin + '/notes/edit?note=2');
    const navigation = Object.assign(new EventTarget(), {
        currentEntry: {}, canGoBack: true, canGoForward: false, back: vi.fn(() => ({ finished: Promise.resolve() })),
    });
    page.navigation = navigation;
    frame.onload();
    frame.parentElement.dataset.typing = '';
    previous.click();
    expect(page.postMessage).toHaveBeenCalledWith({ action: 'back' }, origin);
    expect(navigation.back).not.toHaveBeenCalled();
    delete frame.parentElement.dataset.typing;
    location.href = origin + '/notes/#app';
    navigation.dispatchEvent(new Event('currententrychange'));
    expect(address.value).toBe(location.href);
    expect(card.querySelector('.open-web').href).toBe(location.href);
    previous.click();
    expect(navigation.back).toHaveBeenCalledOnce();
});

test('Web follows system preferences without an app host, device or simulated controls', () => {
    const { globals, system, root, pad } = device('web', new Map(), { language: 'tr' });
    for (const name of ['__crossbind_preview_platform', '__crossbind_page_api', '__crossbind_device', '__crossbind_token']) {
        expect(globals).not.toHaveProperty(name);
    }
    expect(root).toBeFalsy();
    expect(pad).toBeUndefined();
    expect(globals.navigator.language).toBe('tr');
    system({ language: 'fr', motion: 'true' });
    expect(globals.navigator.language).toBe('fr');
    expect(globals.window.matchMedia('(prefers-reduced-motion: reduce)').matches).toBe(true);
    expect(device('android').globals.__crossbind_preview_platform).toBe('android');
});

function device(platform, storage = new Map(), settings = {}, touch = false) {
    const { document, window } = parseHTML('<html><head></head><body><iframe></iframe></body></html>');
    const frame = document.querySelector('iframe');
    frame.dataset.platform = platform;
    if (platform === 'web') {
        const address = document.createElement('input');
        address.className = 'address';
        address.setAttribute('inputmode', 'url');
        address.setAttribute('enterkeyhint', 'go');
        frame.before(address);
    }
    frame.dataset.form = ['android', 'ios'].includes(platform) ? 'phone' : 'desktop';
    Object.assign(frame.dataset, settings);
    const dispatch = new EventTarget();
    const navigator = Object.create({ language: 'en-US', languages: ['en-US', 'en'], maxTouchPoints: touch ? 5 : 0 });
    const globals = {
        window: {
            frameElement: frame, open: () => null, navigator, dispatchEvent: dispatch.dispatchEvent.bind(dispatch),
            matchMedia: media => Object.assign(new EventTarget(), {
                media, matches: media.includes('no-preference') || touch && media === '(pointer: coarse)',
            }),
        },
        document, navigator, location: { origin }, queueMicrotask, setTimeout, scrollY: 0, Event,
        MediaQueryListEvent: class extends Event {
            constructor(type, init) { super(type); Object.assign(this, init); }
        },
        crypto, TextDecoderStream, InputEvent: window.InputEvent,
        KeyboardEvent: class extends window.Event {
            constructor(type, options) { super(type, options); this.key = options.key; }
        },
        sessionStorage: { getItem: key => storage.get(key), setItem: (key, value) => storage.set(key, value) },
        fetch: (path, init = {}) => fetch(new URL(path, origin), { ...init, headers: { ...init.headers, Origin: origin } }),
        parent: { postMessage() {} }, addEventListener: dispatch.addEventListener.bind(dispatch),
        removeEventListener: dispatch.removeEventListener.bind(dispatch),
    };
    window.HTMLElement.prototype.showModal = function () { this.setAttribute('open', ''); };
    window.HTMLElement.prototype.close = function () { this.removeAttribute('open'); };
    vm.runInNewContext(script, globals);
    for (const key of ['document', 'addEventListener', 'removeEventListener', '__crossbind_page_api', '__crossbind_device'])
        vi.stubGlobal(key, globals[key]);
    const root = document.documentElement.lastElementChild.shadowRoot;
    const pad = frame.parentElement.querySelector('[data-layer=keyboard]')?.shadowRoot;
    const focus = (field, type = 'focusin') => {
        const event = new Event(type);
        event.composedPath = () => [field];
        dispatch.dispatchEvent(event);
    };
    const send = (action, source = globals.parent) => {
        dispatch.dispatchEvent(Object.assign(new Event('message'), { origin, source, data: { action } }));
    };
    const system = (values, source = globals.parent) => {
        Object.assign(frame.dataset, values);
        send('system', source);
    };
    return { root, frame, dispatch, globals, pad, focus, system, send };
}

test.each(['phone', 'tablet'])('Web %s opens on focus, reveals the field and releases space on Back', form => {
    const { globals, frame, pad, focus, send } = device('web', new Map(), { form });
    const { window, document } = globals;
    expect(globals).not.toHaveProperty('__crossbind_device');
    expect(globals).not.toHaveProperty('__crossbind_page_api');
    const keys = pad.querySelector('.keys');
    Object.defineProperty(keys, 'offsetHeight', { value: 254 });
    window.requestAnimationFrame = callback => callback();
    const field = document.createElement('input');
    field.type = 'email';
    field.scrollIntoView = vi.fn();
    document.body.append(field);
    focus(field);
    expect(keys.hidden).toBe(false);
    expect(frame.parentElement.hasAttribute('data-typing')).toBe(true);
    expect(frame.style.getPropertyValue('--keyboard-height')).toBe('254px');
    expect(field.scrollIntoView).toHaveBeenCalledWith({ block: 'nearest', inline: 'nearest' });
    const at = Array.from(keys.querySelectorAll('button')).find(key => key.textContent === '@');
    at.click();
    expect(field.value).toBe('@');
    send('back', {});
    expect(keys.hidden).toBe(false);
    send('back');
    expect(keys.hidden).toBe(true);
    expect(frame.parentElement.hasAttribute('data-typing')).toBe(false);
    expect(frame.style.getPropertyValue('--keyboard-height')).toBe('0px');
});

test('mobile browser navigation has a URL keyboard and releases it on a change to desktop', () => {
    const { frame, pad, send, globals } = device('web', new Map(), { form: 'phone', browser: 'ios' });
    const address = frame.parentElement.querySelector('.address');
    const focus = () => address.dispatchEvent(new globals.InputEvent('focusin'));
    focus();
    const keys = pad.querySelector('.keys');
    expect(keys.hidden).toBe(false);
    expect(keys.dataset.mode).toBe('url');
    expect(keys.querySelector('[data-key=Return]').textContent).toBe('go');
    Array.from(keys.querySelectorAll('button')).find(key => key.textContent === '/').click();
    expect(address.value).toBe('/');
    frame.dataset.form = 'web';
    send('viewport');
    focus();
    expect(keys.hidden).toBe(true);
});

test('the mobile browser switches keyboard styles and actions while keeping the same editor and no device API', () => {
    const { globals, frame, pad, focus, send } = device('web', new Map(), { form: 'phone', browser: 'ios', language: 'tr' });
    const field = globals.document.createElement('input');
    field.type = 'search';
    globals.document.body.append(field);
    const keys = pad.querySelector('.keys');
    const skin = pad.querySelector('link[data-skin]');
    const enter = () => keys.querySelector('[data-key=Return]');
    const letter = text => Array.from(keys.querySelectorAll('button')).find(key => key.textContent === text);
    focus(field);
    expect(skin.href).toMatch(/ios\.css$/);
    expect(enter().textContent).toBe('ara');
    expect(keys.querySelector('[data-key=Space]').textContent).toBe('boşluk');
    letter('ğ').click();
    frame.dataset.browser = 'android';
    send('viewport');
    expect(keys.hidden).toBe(false);
    expect(skin.href).toMatch(/android\.css$/);
    expect(enter().textContent).toBe('⌕');
    expect(enter().title).toBe('ara');
    letter('ı').click();
    expect(field.value).toBe('ğı');
    expect(globals).not.toHaveProperty('__crossbind_device');
    expect(globals).not.toHaveProperty('__crossbind_page_api');
    send('back');
    expect(keys.hidden).toBe(true);
});

test.each(['ios', 'android'])('Web on %s changes the layout and decimal separator with the language and field', browser => {
    const { globals, focus, pad, system } = device('web', new Map(), { browser, form: 'phone', language: 'ar' });
    const input = globals.document.createElement('input');
    globals.document.body.append(input);
    const key = text => Array.from(pad.querySelectorAll('.keys button')).find(button => button.textContent === text);
    focus(input);
    key('م').click();
    expect(input.value).toBe('م');
    expect(pad.querySelector('[data-key=Return]').title).toBe('تم');
    const address = globals.document.createElement('input');
    address.type = 'url';
    globals.document.body.append(address);
    focus(address);
    expect(key('q')).toBeTruthy();
    expect(key('/')).toBeTruthy();
    input.value = '1';
    input.setAttribute('inputmode', 'decimal');
    focus(input);
    system({ language: 'tr' });
    key(',').click();
    expect(input.value).toBe('1,');
    system({ language: 'en' });
    expect(key('.')).toBeTruthy();
});

test('Web moves between desktop and touch input without reloading or leaving keyboard listeners behind', () => {
    const { globals: { document }, frame, focus, send, dispatch } = device('web');
    const input = document.createElement('input');
    document.body.append(input);
    const pad = () => frame.parentElement.querySelector('[data-layer=keyboard]')?.shadowRoot;
    focus(input);
    expect(pad()).toBeUndefined();
    frame.dataset.form = 'phone';
    send('viewport', {});
    expect(pad()).toBeUndefined();
    send('viewport');
    const first = pad();
    Object.defineProperty(document, 'activeElement', { value: input });
    focus(input, 'click');
    first.querySelector('.keys button').click();
    frame.dataset.form = 'tablet';
    send('viewport');
    expect(pad()).toBe(first);
    expect(first.querySelector('.keys').hidden).toBe(false);
    frame.dataset.form = 'web';
    send('viewport');
    focus(input);
    expect(first.querySelector('.keys').hidden).toBe(true);
    expect(pad()).toBeUndefined();
    expect(input.value).toBe('q');
    frame.dataset.form = 'phone';
    send('viewport');
    focus(input);
    expect(pad().querySelector('.keys').hidden).toBe(false);
    dispatch.dispatchEvent(new Event('pagehide'));
    expect(pad()).toBeUndefined();
    expect(frame.parentElement.hasAttribute('data-typing')).toBe(false);
    dispatch.dispatchEvent(new Event('pageshow'));
    expect(pad().querySelector('.keys').hidden).toBe(true);
});

test('a real touch screen uses its own keyboard unless the simulator explicitly asks for one', () => {
    const { globals: { document }, focus, pad, send } = device('web', new Map(), { form: 'phone' }, true);
    const field = document.createElement('input');
    document.body.append(field);
    focus(field);
    expect(pad.querySelector('.keys').hidden).toBe(true);
    send('keyboard');
    pad.querySelector('.keys button').click();
    expect(field.value).toBe('q');
});

test('Web uses the field hint for Next, Previous and the submitter of a validated dialog', () => {
    const { globals: { document }, pad, focus } = device('web', new Map(), { form: 'phone' });
    const [first, skip, last] = ['next', 'done', 'previous'].map(hint => {
        const input = document.createElement('input');
        input.setAttribute('enterkeyhint', hint);
        input.focus = vi.fn(() => focus(input));
        input.blur = vi.fn();
        return input;
    });
    skip.readOnly = true;
    last.setAttribute('inputmode', 'numeric');
    const save = document.createElement('button');
    save.type = 'submit';
    save.onclick = vi.fn();
    const elements = [first, skip, last, save];
    document.body.append(...elements);
    first.form = last.form = { elements };
    const enter = () => pad.querySelector('[data-key=Return]').click();
    focus(first);
    enter();
    expect(last.focus).toHaveBeenCalledOnce();
    expect(pad.querySelector('.numpad')).toBeTruthy();
    enter();
    expect(first.focus).toHaveBeenCalledOnce();
    expect(skip.focus).not.toHaveBeenCalled();
    last.setAttribute('enterkeyhint', 'done');
    last.validity = { valid: false };
    focus(last);
    enter();
    expect(save.onclick).toHaveBeenCalledOnce();
    expect(last.blur).not.toHaveBeenCalled();
    last.validity.valid = true;
    enter();
    expect(last.blur).toHaveBeenCalledOnce();
});

test('system controls update mounted and future devices, survive a refresh in this tab and reset together', async () => {
    const storage = new Map();
    const { document, tab } = await studio(storage);
    const select = id => document.getElementById(id);
    const first = document.querySelector('iframe');
    expect(first.dataset.language).toBe('');
    expect(select('defaults').disabled).toBe(true);
    const tr = select('language').querySelector('[value=tr]');
    expect(tr.textContent).toBe('Türkçe');
    // The DOM fixture only deselects siblings inside the same optgroup.
    select('language').options[0].selected = false;
    tr.selected = true;
    select('language').onchange();
    select('direction').querySelector('[value=rtl]').selected = true;
    select('direction').onchange();
    select('text-size').value = '130';
    select('text-size').oninput();
    select('contrast').checked = select('motion').checked = true;
    select('motion').onchange();
    expect(select('scale').textContent).toBe('130%');
    tab('Compare').click();
    const frames = document.querySelectorAll('main iframe');
    expect(frames).toHaveLength(6);
    for (const frame of frames) {
        expect(frame.dataset).toMatchObject({ language: 'tr', scale: '130', direction: 'rtl', contrast: 'true', motion: 'true' });
        expect(frame.parentElement.hasAttribute('data-contrast')).toBe(true);
    }
    expect((await studio(storage)).document.querySelector('iframe').dataset.language).toBe('tr');
    select('defaults').click();
    expect(first.dataset).toMatchObject({ language: '', direction: '', scale: '100', contrast: 'false', motion: 'false' });
    expect(storage.size).toBe(0);
});

test.each(['ios', 'android', 'macos', 'windows', 'linux'])('%s reads the system language at startup and respects an app override', async platform => {
    const { globals, system, dispatch, root } = device(platform, new Map(), { language: 'tr' });
    const active = vi.fn(), changed = vi.fn();
    const off = events.on('active', active);
    dispatch.addEventListener('languagechange', changed);
    expect(globals.navigator.language).toBe('tr');
    expect(await language.read()).toEqual({ current: 'tr', chosen: null, languages: ['en', 'tr', 'ar'] });
    system({ language: 'ar' }, {});
    expect(globals.navigator.language).toBe('tr');
    system({ language: 'ar' });
    expect(active).toHaveBeenCalledOnce();
    expect(changed).toHaveBeenCalledOnce();
    expect(root.querySelector('div').dir).toBe('rtl');
    expect((await language.read()).current).toBe('ar');
    await language.choose('en');
    system({ language: 'tr' });
    expect(globals.navigator.languages).toEqual(['tr']);
    expect(await language.read()).toMatchObject({ current: 'en', chosen: 'en' });
    expect(await language.choose(null)).toMatchObject({ current: 'tr', chosen: null });
    await expect(language.choose('invalid')).rejects.toThrow('language.choose');
    off();
    system({ language: 'fr' });
    expect((await language.read()).current).toBe('en');
    system({ language: '' });
    expect(globals.navigator.languages).toEqual(['en-US', 'en']);
    expect(active).toHaveBeenCalledTimes(2);
});

test('switching the system language updates an open keyboard and mirrors the back gesture', async () => {
    const { globals: { document }, globals, pad, dispatch, focus, system } = device('ios');
    globals.innerWidth = 393;
    const input = document.createElement('input');
    document.body.append(input);
    focus(input);
    const keys = pad.querySelector('.keys');
    expect(keys.lang).toBe('en');
    system({ language: 'tr' });
    expect(keys.lang).toBe('tr');
    expect(keys.textContent).toContain('boşluk');
    system({ language: 'ar' });
    for (const [type, clientX] of [['pointerdown', 385], ['pointerup', 180]]) {
        dispatch.dispatchEvent(Object.assign(new Event(type), {
            isPrimary: true, button: 0, clientX, clientY: 100, pointerId: 1, composedPath: () => [document.body],
        }));
    }
    expect(keys.hidden).toBe(true);
});

test('accessibility preferences reach the app and simulated controls without replacing unrelated media queries', async () => {
    const { globals: { window, document }, system, frame, root } = device('ios');
    const release = await controls.mount({ tabs: [{ id: 'home', title: 'Home' }] }, vi.fn());
    const bars = frame.parentElement.querySelector('[data-layer=bars]').shadowRoot;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const normal = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const contrast = window.matchMedia('(prefers-contrast: more)');
    const change = vi.fn();
    motion.addEventListener('change', event => change(event.matches));
    system({ direction: 'rtl', motion: 'true', contrast: 'true', scale: '130' });
    expect(bars.querySelector('div').dir).toBe('rtl');
    expect(root.querySelector('style').textContent).toContain('animation-duration');
    expect(document.head.querySelector('style').textContent).toContain('130%');
    expect([motion.matches, normal.matches, contrast.matches]).toEqual([true, false, true]);
    expect(window.matchMedia('(min-width: 900px)').matches).toBe(false);
    system({ direction: '', motion: 'false', contrast: 'false', scale: '100' });
    expect(change.mock.calls).toEqual([[true], [false]]);
    expect(bars.querySelector('div').dir).toBe('ltr');
    expect(root.querySelector('style').textContent).toBe('');
    expect([motion.matches, normal.matches, contrast.matches]).toEqual([false, true, false]);
    release();
});

test('text size scales pixel rules once, preserves relative type and restores originals including priority', () => {
    const scale = textScaling();
    const properties = new Map([['font-size', '16px'], ['line-height', '20px']]);
    const style = {
        getPropertyValue: key => properties.get(key), getPropertyPriority: () => 'important',
        setProperty(key, value, priority) { expect(priority).toBe('important'); properties.set(key, value); },
    };
    const sheets = [{ cssRules: [{ cssRules: [{ selectorText: 'body', style }] }] },
        { get cssRules() { throw new DOMException('opaque stylesheet', 'SecurityError'); } }];
    scale(sheets, 1.5);
    expect([...properties.values()]).toEqual(['24px', '30px']);
    scale(sheets, 1.25);
    expect([...properties.values()]).toEqual(['20px', '25px']);
    properties.set('font-size', '1rem');
    scale(sheets, 1);
    expect([...properties.values()]).toEqual(['1rem', '20px']);
});

test('Lab signs in through the loopback, lists projects and compiles without giving the page credentials', async () => {
    const storage = new Map();
    const { globals } = device('android', storage);
    const opened = Promise.withResolvers();
    const popup = { location: { replace: opened.resolve }, close: vi.fn() };
    globals.window.open = () => popup;
    expect((await preview.account()).account).toBeNull();
    await preview.setWords({ language: 'tr', words: {} });
    cloud.approve(ACCOUNTS.main);
    const signing = preview.signIn({ onMessage: () => preview.openSignInPage() });
    const page = new URL(await opened.promise);
    expect(popup.opener).toBeNull();
    expect(page.origin).toBe(cloud.env.CROSSBIND_CLOUD_URL);
    expect(page.searchParams.get('ui_locales')).toBe('tr');
    const back = page.searchParams.get('redirect_uri');
    expect((await fetch(back + '?state=wrong&code=wrong')).status).toBe(400);
    expect((await fetch(page)).status).toBe(200);
    await expect(signing).resolves.toEqual({ account: ACCOUNTS.main, keyring: false });
    expect(popup.close).toHaveBeenCalledOnce();
    device('ios', storage);
    expect((await preview.account()).account).toBeNull();
    device('android', storage);
    const account = await preview.account();
    expect(account.accounts).toEqual([ACCOUNTS.main]);
    cloud.list(ACCOUNTS.main, { source: 'dev', addresses: ['127.0.0.1:3456'] });
    const list = await preview.sessions();
    expect(list.sessions).toMatchObject([{ on: '127.0.0.1:3456', project: { name: 'e2e project' } }]);
    const result = await preview.compile({ files: [], packages: [] });
    expect(result).toEqual({ status: 200, ...COMPILED });
    const visible = JSON.stringify([account, list, result, ...storage.values()]);
    for (const secret of cloud.secrets()) expect(visible).not.toContain(secret);
    await expect(preview.signOut()).resolves.toEqual({ revoked: true });
    expect((await preview.account()).account).toBeNull();
    await expect(preview.compile({ files: [], packages: [] })).rejects.toThrow('Sign in');
});

test('Lab switches accounts, forgets revoked credentials and lets a failed sign-in retry', async () => {
    device('macos');
    async function login(account, options) {
        cloud.approve(account, options);
        const opened = Promise.withResolvers();
        const signed = preview.signIn({ onMessage: opened.resolve });
        const visited = opened.promise.then(({ page }) => fetch(page));
        const [result] = await Promise.all([signed, visited]);
        return result;
    }
    await expect(login(ACCOUNTS.empty, { isEnded: true })).rejects.toThrow('start again');
    await login(ACCOUNTS.empty);
    await login(ACCOUNTS.other);
    expect((await preview.account()).accounts).toEqual([ACCOUNTS.other, ACCOUNTS.empty]);
    expect((await preview.useAccount(ACCOUNTS.empty.id)).account).toEqual(ACCOUNTS.empty);
    await preview.signOut();
    expect((await preview.account()).account).toEqual(ACCOUNTS.other);
    cloud.revokeApps();
    expect((await preview.sessions()).account).toBeNull();
    expect((await preview.account()).accounts).toEqual([]);
});

test('a blocked popup offers the sign-in link, and cancelling on either side ends the attempt', async () => {
    const { globals } = device('linux');
    const ready = Promise.withResolvers();
    cloud.approve(ACCOUNTS.main, { isCancelled: true });
    const signing = preview.signIn({ onMessage: async () => {
        await preview.openSignInPage();
        ready.resolve(globals.document.querySelector('.sign-in a'));
    } });
    const link = await ready.promise;
    expect(link.rel).toContain('noopener');
    expect((await fetch(link.getAttribute('href'))).status).toBe(200);
    await expect(signing).resolves.toBeNull();
    expect(globals.document.querySelector('.sign-in')).toBeNull();
    const controller = new AbortController();
    const opened = Promise.withResolvers();
    const second = preview.signIn({ onMessage: opened.resolve, signal: controller.signal });
    const { page } = await opened.promise;
    controller.abort();
    await expect(second).rejects.toMatchObject({ name: 'AbortError' });
    const url = new URL(page).searchParams.get('redirect_uri');
    await vi.waitFor(async () => expect(await fetch(url).catch(() => null)).toBeNull());
    expect((await preview.account()).account).toBeNull();
});

test('the account endpoint requires a same-origin Lab request with a device handle', async () => {
    const url = origin + '/__crossbind/web/account';
    const headers = { 'Content-Type': 'application/json', 'X-Crossbind-Device': crypto.randomUUID() };
    for (const origin of [null, 'https://example.com']) {
        const response = await fetch(url, { method: 'POST', headers: { ...headers, ...(origin && { origin }) } });
        expect(response.status).toBe(403);
    }
    expect((await fetch(url, { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' } })).status).toBe(400);
});

test('managed sign-in checks the issuer before trading a one-time code with the app client', async () => {
    const page = Promise.withResolvers();
    const api = 'https://api.crossbind.dev';
    const issuer = 'https://auth.crossbind.dev';
    const fetcher = vi.fn(async () => Response.json({ account: ACCOUNTS.main, access_token: 'test-token' }));
    const signed = signIn({ api, platform: 'ios', language: 'en', version: '2.0.0',
        page: page.resolve, signal: new AbortController().signal, fetcher });
    const url = new URL(await page.promise);
    expect(url.origin + url.pathname).toBe(issuer + '/oauth/authorize');
    const redirect = url.searchParams.get('redirect_uri');
    const back = new URL(redirect);
    const code = 'x'.repeat(43);
    back.search = new URLSearchParams({ state: url.searchParams.get('state'), iss: 'https://wrong.example', code });
    expect((await fetch(back)).status).toBe(400);
    back.searchParams.set('iss', issuer);
    expect((await fetch(back + '&code=' + code)).status).toBe(400);
    expect(fetcher).not.toHaveBeenCalled();
    expect((await fetch(back)).status).toBe(200);
    await expect(signed).resolves.toMatchObject({ account: ACCOUNTS.main });
    const [endpoint, request] = fetcher.mock.calls[0];
    expect(endpoint).toBe(issuer + '/oauth/token');
    expect(Object.fromEntries(request.body)).toMatchObject({
        grant_type: 'authorization_code', resource: api, client_id: 'crossbind-app', redirect_uri: redirect, platform: 'ios', code,
    });
});

test.each(['ios', 'android', 'macos', 'windows', 'linux'])('selects and dismisses lists on %s', async platform => {
    const { root } = device(platform);
    expect(globalThis.__crossbind_device.platform).toBe(platform);
    expect(root.querySelector('.' + platform)).toBeTruthy();
    const options = { title: 'Choose', items: [{ id: 'a', title: '<test>' }] };
    const result = list.open(options);
    const choice = root.querySelector('.choice');
    expect(choice.textContent).toBe('<test>');
    choice.click();
    if (['macos', 'linux', 'windows'].includes(platform)) {
        expect(choice.getAttribute('aria-selected')).toBe('true');
        root.querySelector('footer .primary').click();
    }
    await expect(result).resolves.toBe('a');
    const cancel = actions.show(options);
    root.querySelector('.close').click();
    await expect(cancel).resolves.toBeNull();
    expect(root.querySelector('dialog')).toBeNull();
});

const settled = () => new Promise(resolve => setImmediate(resolve));

test.each(['windows', 'linux', 'macos'])('desktop %s searches, moves through choices and confirms explicitly', async platform => {
    const { root, frame } = device(platform);
    const release = await controls.mount({ title: 'Projects' }, vi.fn());
    const bars = frame.parentElement.querySelector('[data-layer=bars]');
    const items = [{ id: 'one', title: 'Alpha', subtitle: 'Start' }, { id: 'two', title: 'Bravo' }];
    const pending = list.open({ title: 'Select a project', items });
    expect(bars.inert).toBe(true);
    const search = root.querySelector('input');
    const accept = root.querySelector('footer .primary');
    const form = root.querySelector('.form');
    expect(search.placeholder).toBe('Search');
    expect(accept.disabled).toBe(true);
    expect(accept.textContent).toBe(platform === 'macos' ? 'Choose' : 'Select');
    const press = key => form.onkeydown({ key, target: search, preventDefault() {} });
    press('ArrowDown');
    press('ArrowDown');
    expect(root.querySelector('[aria-selected=true]').textContent).toBe('Bravo');
    search.value = 'start';
    search.oninput();
    expect(root.querySelectorAll('.choice')).toHaveLength(1);
    press('Enter');
    await expect(pending).resolves.toBe('one');
    expect(bars.inert).toBe(false);
    const again = actions.show({ title: 'Sort', items });
    root.querySelectorAll('.choice')[1].ondblclick();
    await expect(again).resolves.toBe('two');
    release();
});

test.each([
    ['macos', 1280, 1, 'rail', 'min(192px, 33.333%)', '0px'],
    ['windows', 1280, 4, 'toolbar', '0px', '36px'],
    ['linux', 1280, 4, 'rail', '176px', '0px'],
    ['linux', 680, 4, 'toolbar', '0px', '46px'],
    ['linux', 1280, 2, 'toolbar', '0px', '46px'],
])('%s controls at %i px with %i tabs reserve a %s', async (platform, width, count, layout, rail, top) => {
    const { frame } = device(platform);
    frame.width = width;
    const parent = frame.parentElement;
    const tabs = Array.from({ length: count }, (_, i) => ({ title: 'Tab ' + i, id: 'tab' + i }));
    const release = await controls.mount({ title: 'Project', tabs }, vi.fn());
    const bar = parent.lastElementChild.shadowRoot.querySelector('.bars');
    expect(bar.classList.contains(layout)).toBe(true);
    const last = bar.querySelector('nav').lastElementChild;
    last.click();
    expect(last.getAttribute('aria-pressed')).toBe('true');
    if (platform === 'windows') expect(Number(bar.style.getPropertyValue('--columns'))).toBe(count + 1);
    expect(parent.style.getPropertyValue('--rail')).toBe(rail);
    expect(frame.style.getPropertyValue('--top')).toBe(top);
    await controls.update({ hidden: true });
    expect(bar.hidden).toBe(true);
    expect(parent.style.getPropertyValue('--rail')).toBe('0px');
    expect(frame.style.getPropertyValue('--top')).toBe('0px');
    release();
});

test.each(['ios', 'android'])('%s rejects invalid bar and keyboard operations without replacing their owners', async platform => {
    const { frame } = device(platform);
    const options = { tabs: [{ id: 'notes', title: 'Notes' }] };
    await expect(controls.update({ hidden: true })).rejects.toThrow('controls not mounted');
    const release = await controls.mount(options, vi.fn());
    const off = await keyboard.onChange(vi.fn());
    const bar = frame.parentElement.querySelector('[data-layer=bars]');
    await expect(controls.mount(options, vi.fn())).rejects.toThrow('controls already mounted');
    await expect(keyboard.onChange(vi.fn())).rejects.toThrow('keyboard already observed');
    await expect(controls.update({ selected: 'other', hidden: true })).rejects.toThrow('unknown tab');
    expect(bar.isConnected).toBe(true);
    expect(bar.shadowRoot.querySelector('nav').hidden).toBe(false);
    expect(bar.shadowRoot.querySelector('nav button').getAttribute('aria-pressed')).toBe('true');
    off();
    release();
    (await controls.mount(options, vi.fn()))();
    (await keyboard.onChange(vi.fn()))();
});

test('Android fits long tab labels after layout, restores them on resize and stops observing on release', async () => {
    const { frame, globals } = device('android');
    let resize;
    const stop = vi.fn();
    globals.window.ResizeObserver = class {
        constructor(callback) { resize = callback; }
        observe() {}
        disconnect() { stop(); }
    };
    const release = await controls.mount({ tabs: [{ id: 'play', title: 'Deneme alanı' }] }, vi.fn());
    const tab = frame.parentElement.lastElementChild.shadowRoot.querySelector('nav button');
    const label = tab.querySelector('span');
    let width = 80;
    Object.defineProperty(tab, 'clientWidth', { get: () => width });
    Object.defineProperty(label, 'scrollWidth', { value: 90 });
    resize();
    expect(label.style.fontSize).toBe('80%');
    width = 32;
    resize();
    expect(label.style.fontSize).toBe('50%');
    width = 103;
    resize();
    expect(label.style.getPropertyValue('font-size')).toBeFalsy();
    stop.mockClear();
    release();
    expect(stop).toHaveBeenCalledOnce();
});

test.each(['ios', 'android'])('%s restores a full screen after a sheet and the page after closing the screen', async platform => {
    const { root, frame, focus, pad, send } = device(platform);
    const parent = frame.parentElement;
    const tabs = [{ id: 'one', title: 'First' }, { id: 'two', title: 'Second' }];
    const release = await controls.mount({ title: 'Page', tabs }, vi.fn());
    const host = parent.querySelector('[data-layer=bars]');
    const view = await screen.mount({
        title: 'Edit', tabs, onSelect: vi.fn(),
        content: Stack({ children: [TextInput({ label: 'Name', value: '', onChange: vi.fn() })] }),
    });
    expect(parent.dataset.covered).toBe('screen');
    expect(host.inert).toBe(true);
    focus(root.querySelector('input'));
    expect(pad.querySelector('.keys').hidden).toBe(false);
    expect(root.querySelector('.screen > nav').hidden).toBe(false);
    send('back');
    const pending = sheet.present({ title: 'More', content: [{ type: 'button', id: 'ok', label: 'OK' }] });
    expect(parent.dataset.covered).toBe('sheet');
    root.querySelector('dialog .primary').click();
    await pending;
    expect(parent.dataset.covered).toBe('screen');
    expect(host.inert).toBe(true);
    view.dispose();
    expect(parent.dataset.covered).toBeUndefined();
    expect(host.inert).toBe(false);
    release();
});

test.each(['ios', 'android'])('%s commits a slider on release, bounds dates and selects a segment immediately', async platform => {
    const { root, globals } = device(platform);
    const onChange = vi.fn();
    const view = await screen.mount({ title: 'Options', content: Stack({ children: [
        Slider({ label: 'Volume', value: 0.25, onChange }),
        DatePicker({ label: 'Day', value: '2032-02-29', onChange }),
        SegmentedControl({ label: 'Order', items: ['Recent', 'Name'], value: 'Recent', onChange }),
    ] }) });
    const slider = root.querySelector('input[type=range]');
    slider.valueAsNumber = 0.75;
    slider.dispatchEvent(new globals.InputEvent('input'));
    expect(onChange).not.toHaveBeenCalled();
    slider.onchange();
    const day = root.querySelector('input[type=date]');
    expect([day.min, day.max]).toEqual(['1900-01-01', '2100-12-31']);
    day.value = '2101-01-01';
    day.onchange();
    day.value = '2100-12-31';
    day.onchange();
    const segments = root.querySelector('.segments');
    segments.lastElementChild.click();
    expect(segments.lastElementChild.getAttribute('aria-pressed')).toBe('true');
    expect(segments.firstElementChild.getAttribute('aria-pressed')).toBe('false');
    expect(onChange.mock.calls).toEqual([[0.75], ['2100-12-31'], ['Name']]);
    view.dispose();
});

test('Windows keeps the label next to a populated edit control and reads the form on save', async () => {
    const { root } = device('windows');
    const result = sheet.present({ title: 'Notes', content: [
        { type: 'input', id: 'title', label: 'Observation', value: 'Morning walk' },
        { type: 'toggle', id: 'pinned', label: 'Pinned', value: true },
        { type: 'button', id: 'save', label: 'Save note' },
    ] });
    const form = root.querySelector('.sheet .form');
    const field = form.querySelector('.field');
    expect(field.querySelector('.caption').textContent).toBe('Observation');
    const input = field.querySelector('input');
    expect(input.value).toBe('Morning walk');
    expect(input.getAttribute('aria-label')).toBe('Observation');
    expect(input.hasAttribute('placeholder')).toBe(false);
    input.value = 'Evening walk';
    input.oninput();
    form.querySelector('.primary').click();
    await expect(result).resolves.toEqual({ action: 'save', values: { title: 'Evening walk', pinned: true } });
});

test('Android actions have Cancel and the full-screen list closes after one press', async () => {
    const { root, frame } = device('android');
    const options = { title: 'Order', items: [{ id: 'date', title: 'Newest' }] };
    const action = actions.show(options);
    expect(root.querySelector('dialog header b').textContent).toBe('Order');
    expect(root.querySelector('dialog > .close').textContent).toBe('Cancel');
    root.querySelector('.close').click();
    await expect(action).resolves.toBeNull();
    const pending = list.open(options);
    expect(frame.parentElement.dataset.covered).toBe('list');
    root.querySelector('.choice').click();
    await expect(pending).resolves.toBe('date');
    expect(frame.parentElement.dataset.covered).toBeUndefined();
});

test('iOS uses a separate action group and a draggable native sheet with placeholder fields', async () => {
    const { root, frame } = device('ios');
    const selection = actions.show({ title: 'Sort notes', items: [{ id: 'recent', title: 'Newest first' }] });
    const action = root.querySelector('.actions');
    expect(action.querySelector('header')).toBeNull();
    expect(action.querySelector('.choices b').textContent).toBe('Sort notes');
    expect(action.lastElementChild.textContent).toBe('Cancel');
    action.querySelector('.choice').click();
    await expect(selection).resolves.toBe('recent');
    const result = sheet.present({ title: 'New note', content: [
        { type: 'input', id: 'note', label: 'Observation', required: true },
        { type: 'button', id: 'save', label: 'Save note' },
        { type: 'button', id: 'draft', label: 'Save draft' },
    ] });
    const dialog = root.querySelector('dialog');
    expect(frame.parentElement.dataset.covered).toBe('sheet');
    expect(dialog.querySelector('input').placeholder).toBe('Observation');
    expect(dialog.querySelector('.primary').disabled).toBe(true);
    expect(dialog.querySelector('.secondary')).toBeTruthy();
    const handle = dialog.querySelector('.handle');
    handle.setPointerCapture = vi.fn();
    function drag(dy) {
        handle.onpointerdown({ button: 0, pointerId: 1, currentTarget: handle, target: handle, clientY: 120 });
        dialog.onpointerup({ type: 'pointerup', pointerId: 1, clientY: 120 + dy });
    }
    drag(-65);
    expect(dialog.dataset.size).toBe('large');
    drag(70);
    expect(dialog.dataset.size).toBe('medium');
    drag(90);
    await expect(result).resolves.toBeNull();
    expect(frame.parentElement.dataset.covered).toBeUndefined();
});

test('iOS page tabs stay anchored to the bottom of the device above its safe area', async () => {
    const { frame } = device('ios');
    const release = await controls.mount({ tabs: [{ id: 'learn', title: 'Learn' }] }, vi.fn());
    try {
        // Reserving space below the iframe alone doesn't put the tabs there.
        // Check both sheets the actual page bar loads for conflicting positions.
        const shadow = frame.parentElement.lastElementChild.shadowRoot;
        const tabs = shadow.querySelector('.bars > nav');
        const rules = [];
        for (const link of shadow.querySelectorAll('link[rel=stylesheet]')) {
            const style = document.createElement('style');
            style.textContent = await fetch(new URL(link.href, origin)).then(response => response.text());
            for (const { selectorText, style: declarations } of style.sheet.cssRules) {
                if (!declarations?.position && !declarations?.bottom) continue;
                if (selectorText.includes('::') || selectorText.includes(':host')) continue;
                if (tabs.matches(selectorText)) rules.push(declarations);
            }
        }
        expect(rules.map(rule => rule.position).filter(Boolean)).toEqual(['absolute']);
        expect(rules.map(rule => rule.bottom).filter(Boolean).at(-1)).toBe('var(--safe-bottom)');
    } finally {
        release();
    }
});

test('iPhone tabs keep their icons, tint and focus target when the selected item changes', async () => {
    const { root, frame } = device('ios');
    expect(root.querySelector('link[href$="ios.css"]')).toBeTruthy();
    expect(globalThis.__crossbind_device.os.version).toBe('26.0');
    const select = vi.fn();
    const off = await controls.mount({
        tabs: [{ id: 'learn', title: 'Learn', symbol: 'book' }, { id: 'settings', title: 'Settings', symbol: 'gearshape' }],
        accentColor: { light: '#166534', dark: '#7afa96' },
    }, select);
    const chrome = frame.parentElement.lastElementChild.shadowRoot.querySelector('.bars');
    const nav = chrome.querySelector('nav');
    const first = nav.firstElementChild;
    expect(chrome.style.getPropertyValue('--accent')).toBe('light-dark(#166534, #7afa96)');
    expect(frame.style.getPropertyValue('--top')).toBe('0px');
    expect(frame.style.getPropertyValue('--bottom')).toBe('var(--tab-space)');
    expect(first.querySelector('svg').getAttribute('data-symbol')).toBe('book');
    first.setPointerCapture = vi.fn();
    first.getBoundingClientRect = () => ({ left: 10, right: 60 });
    nav.lastElementChild.getBoundingClientRect = () => ({ left: 60, right: 110 });
    nav.onpointerdown({ target: first, pointerId: 1, button: 0, isPrimary: true, clientX: 35 });
    nav.onpointermove({ pointerId: 1, clientX: 88 });
    expect(select).not.toHaveBeenCalled();
    nav.onpointerup({ type: 'pointerup', pointerId: 1, clientX: 88 });
    expect(select).toHaveBeenCalledWith({ kind: 'tab', id: 'settings' });
    expect(nav.lastElementChild.getAttribute('aria-pressed')).toBe('true');
    expect(first.getAttribute('aria-pressed')).toBe('false');
    await controls.update({ selected: 'learn' });
    expect(first.getAttribute('aria-pressed')).toBe('true');
    await controls.update({ selected: 'settings' });
    expect(nav.firstElementChild).toBe(first);
    expect(nav.lastElementChild.getAttribute('aria-pressed')).toBe('true');
    expect(Number(nav.style.getPropertyValue('--selection'))).toBe(1);
    await controls.update({ hidden: true });
    expect(frame.style.getPropertyValue('--bottom')).toBe('0px');
    off();
});

test('reactive sheet sends initial values, ignores stale validation, hides required fields and returns edits', async () => {
    const { root } = device('ios');
    const slow = Promise.withResolvers();
    const result = sheet.present({
        title: 'Edit',
        content: [
            { type: 'input', id: 'name', label: 'Name', required: true },
            { type: 'input', id: 'extra', label: 'Detail', required: true },
            { type: 'button', id: 'save', label: 'Save' },
        ],
        onChange: (_, field) => field === null ? { hidden: ['extra'] } : {},
        validate: ({ values }) => values.name === 'old' ? slow.promise : values.name.length < 3 ? 'Too short' : null,
    });
    await settled();
    const input = root.querySelector('input');
    const edit = value => { input.value = value; input.oninput(); };
    const save = () => root.querySelector('.primary').click();
    expect(root.querySelectorAll('label')[1].hidden).toBe(true);
    save();
    expect(root.querySelector('.error').textContent).toMatch(/required/);
    edit('old');
    save();
    edit('a');
    slow.resolve(null);
    await settled();
    save();
    await settled();
    expect(root.querySelector('.error').textContent).toBe('Too short');
    edit('Arda');
    save();
    await expect(result).resolves.toEqual({ action: 'save', values: { name: 'Arda', extra: '' } });
});

test('aborting a sheet removes it and rejects with the original reason', async () => {
    const { root } = device('android');
    const controller = new AbortController();
    const result = sheet.present({ title: 'Note', content: [{ type: 'text', text: 'body' }], signal: controller.signal });
    controller.abort(new Error('cancelled'));
    await expect(result).rejects.toThrow('cancelled');
    expect(root.querySelector('dialog')).toBeNull();
});

test('screen routes changes after incremental updates and releases its child views', async () => {
    const { root } = device('windows');
    const change = vi.fn(), select = vi.fn(), press = vi.fn();
    const options = (label, value) => ({
        title: 'Edit', content: Stack({ children: [
            Text({ children: label }), TextInput({ label: 'Name', value, onChange: change }),
            Button({ label, onPress: press }),
        ] }),
    });
    const items = [{ id: 'one', title: 'One' }];
    const view = await screen.mount({ ...options('Save', ''), list: { label: 'Items', items, onSelect: select } });
    const input = root.querySelector('input');
    input.value = 'Hello';
    input.oninput();
    expect(change).toHaveBeenCalledWith('Hello');
    await view.render(options('Done', 'Hello'));
    expect(root.querySelector('input')).toBe(input);
    expect(root.querySelector('.primary').textContent).toBe('Done');
    root.querySelector('.primary').click();
    expect(press).toHaveBeenCalledOnce();
    await view.list.applyChange([{ ...items[0], title: 'Edited' }], { type: 'update', index: 0 });
    expect(root.querySelector('.choice').textContent).toBe('Edited');
    root.querySelector('.choice').click();
    await settled();
    expect(select).toHaveBeenCalledWith('one', 0);
    view.dispose();
    expect(root.querySelector('.surface')).toBeNull();
});

test('tabs and Back follow the active subscriptions', async () => {
    const { frame, dispatch } = device('android');
    const select = vi.fn();
    const release = await controls.mount({ tabs: [{ id: 'a', title: 'Intro' }, { id: 'b', title: 'More', symbol: 'book' }] }, select);
    const tab = frame.parentElement.lastElementChild.shadowRoot.querySelectorAll('nav button')[1];
    expect(tab.querySelector('svg')).toBeNull();
    tab.click();
    expect(select).toHaveBeenCalledWith({ kind: 'tab', id: 'b' });
    await controls.update({ selected: 'b' });
    expect(frame.style.getPropertyValue('--bottom')).toBe('56px');
    release();
    expect(frame.style.getPropertyValue('--bottom')).toBe('0px');
    const stack = screenStack();
    const undo = vi.fn();
    await stack.push(() => {}, undo);
    dispatch.dispatchEvent(Object.assign(new Event('keydown'), { key: 'Escape' }));
    await settled();
    expect(undo).toHaveBeenCalledOnce();
    stack.dispose();
});

test('a simulated keyboard only accepts actions from the local preview and stops on release', async () => {
    const { dispatch, globals, pad: root } = device('ios');
    const heard = vi.fn();
    const off = await keyboard.onChange(heard);
    const send = source => dispatch.dispatchEvent(Object.assign(new Event('message'), {
        data: { action: 'keyboard' }, origin, source,
    }));
    send({});
    expect(heard).not.toHaveBeenCalled();
    send(globals.parent);
    expect(heard).toHaveBeenCalledWith(expect.objectContaining({ visible: true }));
    expect(root.querySelector('.keys').hidden).toBe(false);
    root.querySelector('[data-key="Shift"]').click();
    expect(root.querySelector('.keys button').textContent).toBe('Q');
    root.querySelector('[data-key="Numbers"]').click();
    expect(root.querySelector('.keys button').textContent).toBe('1');
    root.querySelector('[data-key="Symbols"]').click();
    expect(root.querySelector('.keys button').textContent).toBe('[');
    root.querySelector('[data-key="Letters"]').click();
    expect(root.querySelector('.keys button').textContent).toBe('q');
    off();
    await keyboard.dismiss();
    expect(root.querySelector('.keys').hidden).toBe(true);
    expect(heard).toHaveBeenCalledOnce();
});

test.each(['ios', 'android'])('%s opens a keyboard for text, replaces selections and gives Back to the keyboard first', async platform => {
    const { globals, dispatch, root, pad, frame, focus } = device(platform);
    const keys = pad.querySelector('.keys');
    Object.defineProperty(keys, 'offsetHeight', { value: 271 });
    const heard = vi.fn();
    const off = await keyboard.onChange(heard);
    const answer = sheet.present({ title: 'Edit', content: [
        { type: 'input', id: 'name', label: 'Name', value: 'heron' },
        { type: 'toggle', id: 'pin', label: 'Pin' },
        { type: 'button', id: 'save', label: 'Save' },
    ] });
    const input = root.querySelector('input');
    focus(root.querySelector('input[type=checkbox]'));
    expect(keys.hidden).toBe(true);
    input.selectionStart = 1;
    input.selectionEnd = 4;
    input.setRangeText = (text, start, end) => {
        input.value = input.value.slice(0, start) + text + input.value.slice(end);
        input.selectionStart = input.selectionEnd = start + text.length;
    };
    focus(input);
    expect(heard).toHaveBeenCalledWith({ visible: true, height: 271 });
    expect(frame.style.getPropertyValue('--keyboard-height')).toBe('271px');
    expect(keys.hidden).toBe(false);
    pad.querySelector('.keys button').click();
    expect(input.value).toBe('hqn');
    pad.querySelector('[data-key="Delete"]').click();
    expect(input.value).toBe('hn');
    const back = () => dispatch.dispatchEvent(Object.assign(new Event('message'), {
        data: { action: 'back' }, origin, source: globals.parent,
    }));
    back();
    expect(heard).toHaveBeenLastCalledWith({ visible: false, height: 0 });
    expect(root.querySelector('dialog')).toBeTruthy();
    back();
    await expect(answer).resolves.toBeNull();
    off();
});

test('iOS controls opt in to resizing the page for the keyboard', async () => {
    const { frame } = device('ios');
    const release = await controls.mount({ title: 'Notes' }, vi.fn());
    expect(frame.hasAttribute('data-overlay')).toBe(true);
    release();
    expect(frame.hasAttribute('data-overlay')).toBe(false);
    const unmount = await controls.mount({ title: 'Notes', keyboardResize: true }, vi.fn());
    expect(frame.hasAttribute('data-overlay')).toBe(false);
    unmount();
});

test.each(['ios', 'android'])('%s uses Turkish dotted and dotless letters and switches to the field language', platform => {
    const { globals: { document }, focus, pad } = device(platform);
    const input = document.createElement('input');
    const mail = document.createElement('input');
    mail.lang = 'en';
    mail.type = 'email';
    document.documentElement.lang = 'tr-TR';
    document.body.append(input, mail);
    const letter = text => Array.from(pad.querySelectorAll('button')).find(button => button.textContent === text);
    focus(input);
    letter('ı').click();
    pad.querySelector('[data-key=Shift]').click();
    letter('İ').click();
    letter('ğ').click();
    expect(input.value).toBe('ıİğ');
    focus(mail);
    expect(letter('ı')).toBeUndefined();
    letter('@').click();
    expect(mail.value).toBe('@');
});

test.each(['ios', 'android'])('%s keeps typing across fields, respects beforeinput and inserts editor newlines', async platform => {
    const { globals: { document }, focus, pad, frame } = device(platform);
    const area = document.createElement('textarea');
    const input = document.createElement('input');
    document.body.append(area, input);
    input.readOnly = true;
    focus(input);
    expect(pad.querySelector('.keys').hidden).toBe(true);
    input.readOnly = false;
    input.inputMode = 'none';
    focus(input);
    expect(pad.querySelector('.keys').hidden).toBe(true);
    input.inputMode = 'numeric';
    focus(input);
    expect(pad.querySelector('.numpad button').textContent).toBe('1');
    pad.querySelector('.numpad button').click();
    expect(input.value).toBe('1');
    focus(input, 'focusout');
    focus(area);
    await settled();
    expect(frame.parentElement.dataset.typing).toBeDefined();
    area.value = 'a🙂';
    pad.querySelector('[data-key=Delete]').click();
    expect(area.value).toBe('a');
    pad.querySelector('[data-key=Return]').click();
    expect(area.value).toBe('a\n');
    area.addEventListener('beforeinput', event => event.preventDefault());
    pad.querySelector('.keys button').click();
    expect(area.value).toBe('a\n');
    focus(area, 'focusout');
    await settled();
    expect(pad.querySelector('.keys').hidden).toBe(true);
    expect(frame.parentElement.dataset.typing).toBeUndefined();
});

test.each(['ios', 'android'])('%s keeps Save in place from pointer down through the click, then restores the tabs', async platform => {
    const { root, dispatch, pad, focus, frame } = device(platform);
    const release = await controls.mount({ tabs: [{ id: 'one', title: 'Notes' }], keyboardResize: true }, vi.fn());
    const answer = sheet.present({ title: 'Notes', content: [
        { type: 'input', id: 'title', label: 'Name', required: true },
        { type: 'button', id: 'save', label: 'Save' },
    ] });
    const input = root.querySelector('input');
    const save = root.querySelector('.primary');
    focus(input);
    expect(save.disabled).toBe(true);
    pad.querySelector('.keys button').click();
    expect(save.disabled).toBe(false);
    const pointer = type => dispatch.dispatchEvent(Object.assign(new Event(type), { isPrimary: true, pointerId: 1 }));
    pointer('pointerdown');
    focus(input, 'focusout');
    await settled();
    expect(pad.querySelector('.keys').hidden).toBe(false);
    pointer('pointerup');
    save.click();
    await expect(answer).resolves.toEqual({ action: 'save', values: { title: 'q' } });
    expect(frame.parentElement.dataset.typing).toBeUndefined();
    expect(frame.parentElement.dataset.covered).toBeUndefined();
    expect(frame.style.getPropertyValue('--bottom')).toBe(platform === 'ios' ? 'var(--tab-space)' : '56px');
    release();
});

test.each(['macos', 'linux', 'windows'])('a text field on %s uses the hardware keyboard', platform => {
    const { globals: { document }, frame, focus, pad } = device(platform);
    const field = document.createElement('input');
    document.body.append(field);
    focus(field);
    expect(pad).toBeUndefined();
    expect(frame.parentElement.dataset.typing).toBeUndefined();
});

test.each(['ios', 'android'])('%s stepper has bounded buttons and activity follows render updates', async platform => {
    const { root, pad } = device(platform);
    const onChange = vi.fn();
    const settings = (value, animating) => ({
        title: 'Settings', content: Stack({ children: [
            Stepper({ label: 'Guests', value, min: 2, max: 6, step: 2, onChange }),
            ActivityIndicator({ label: 'Updating', animating }),
        ] }),
    });
    const view = await screen.mount(settings(2, true));
    const [minus, plus] = root.querySelectorAll('.stepper button');
    expect(minus.disabled).toBe(true);
    plus.click();
    plus.click();
    expect(plus.disabled).toBe(true);
    expect(root.querySelector('output').textContent).toBe('6');
    expect(onChange.mock.calls).toEqual([[4], [6]]);
    expect(pad.querySelector('.keys').hidden).toBe(true);
    await view.render(settings(4, false));
    expect(plus.disabled).toBe(false);
    expect(root.querySelector('output').textContent).toBe('4');
    expect(root.querySelector('.spinner').style.visibility).toBe('hidden');
    view.dispose();
});

test.each(['ios', 'android'])('%s shows refresh until completion and ignores pulls inside scrolled content', async platform => {
    const { root, dispatch, globals: { document } } = device(platform);
    const pending = Promise.withResolvers();
    const load = vi.fn(() => pending.promise);
    const release = await refresh.onPull(load);
    const scroll = document.createElement('div');
    const pull = target => {
        for (const [type, clientY] of [['pointerdown', 50], ['pointerup', 160]]) {
            dispatch.dispatchEvent(Object.assign(new Event(type), {
                isPrimary: true, button: 0, clientX: 80, clientY, pointerId: 1, composedPath: () => [target],
            }));
        }
    };
    scroll.scrollTop = 80;
    pull(scroll);
    pull(document.createElement('input'));
    expect(load).not.toHaveBeenCalled();
    scroll.scrollTop = 0;
    pull(scroll);
    pull(scroll);
    expect(load).toHaveBeenCalledOnce();
    expect(root.querySelector('.refresh').hidden).toBe(false);
    pending.resolve();
    await settled();
    expect(root.querySelector('.refresh').hidden).toBe(true);
    release();
    expect(root.querySelector('.refresh')).toBeNull();
});

test('mounted controls update the existing switch and dispatch to the latest handler', async () => {
    const { root } = device('linux');
    const before = vi.fn(), after = vi.fn();
    const viewOf = (value, onChange) => ({
        title: 'Settings', content: Stack({ children: [Switch({ label: 'Pin', value, onChange })] }),
    });
    const view = await screen.mount(viewOf(false, before));
    const field = root.querySelector('input');
    await view.render(viewOf(true, after));
    expect(field.checked).toBe(true);
    field.checked = false;
    field.oninput();
    expect(after).toHaveBeenCalledWith(false);
    expect(before).not.toHaveBeenCalled();
    view.dispose();
});
