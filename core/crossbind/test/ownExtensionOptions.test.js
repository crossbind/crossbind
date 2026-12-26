import './hostFixture.js';
import clipboard from '../../../extensions/clipboard/extension.js';
import { describe, expect, test, vi } from 'vitest';

const { state } = vi.hoisted(() => ({ state: { config: {}, targets: [] } }));
vi.mock('./projectFixture.js', () => ({ default: state }));

const { extensionPart } = await import('../../../extensions/app/src/utils/appExtensions.js');
const { default: extensionsInApp } = await import('../../../extensions/app/src/actions/extensionsInApp.js');
const { listedOwn, withAppParts } = await import('./appParts.js');

const config = (app = {}, version = '1.2.3') => ({ general: { name: 'demo-app' }, app, package: { version } });

// What crossbind's own extensions take from the app's config on a platform, by their names, of those that enter the app.
function hostExtensionOptions(project, platform) {
    state.config = withAppParts(project);
    const listed = (project.extensions ?? []).map(({ name }) => name);
    return Object.fromEntries(extensionsInApp(platform).filter(({ name, options }) => options !== undefined && !listed.includes(name)).map(({ name, options }) => [name, options]));
}

function nativeParts(project, platform) {
    state.config = withAppParts(project);
    return extensionsInApp(platform).filter(item => {
        const { native, java } = extensionPart([item], platform);
        return native.length || java.length;
    }).map(item => item.name);
}

// The options this extension of an app takes on a platform, or undefined where it has none there.
function optionsOf(project, platform, name) {
    state.config = withAppParts(project);
    return extensionsInApp(platform).find((extension) => extension.name === name)?.options;
}

// The names of those that enter an app of a platform.
function namesIn(project, platform) {
    state.config = withAppParts(project);
    return extensionsInApp(platform).map(({ name }) => name);
}

describe("the options crossbind's own extensions take from the app's config", () => {
    test("give a desktop app's instance the app's id, which names it, where instance({ single: true }) asks for one", async () => {
        const single = { ...config({ id: 'com.example.demo' }), extensions: [await listedOwn('instance', { single: true })] };
        ['darwin', 'linux', 'win32'].forEach((platform) => expect(optionsOf(single, platform, 'instance')).toEqual({ id: 'com.example.demo' }));
        const many = { ...config(), extensions: [await listedOwn('instance', { single: false })] };
        expect(optionsOf(many, 'win32', 'instance')).toBeUndefined();
        expect(hostExtensionOptions(config(), 'darwin')).not.toHaveProperty('instance');
        // A phone keeps every app to one instance itself.
        ['ios', 'android'].forEach((platform) => expect(optionsOf(single, platform, 'instance')).toBeUndefined());
    });

    test('keep a Windows or Linux app with a scheme to one instance unless instance({ single: false }) says otherwise, as a link starts it again', async () => {
        const linked = config({ urlSchemes: ['myapp'] });
        expect(hostExtensionOptions(linked, 'win32')).toHaveProperty('instance');
        expect(hostExtensionOptions(linked, 'linux')).toHaveProperty('instance');
        // macOS hands a link to the app that runs.
        expect(hostExtensionOptions(linked, 'darwin')).not.toHaveProperty('instance');
        expect(optionsOf({ ...linked, extensions: [await listedOwn('instance', { single: false })] }, 'linux', 'instance')).toBeUndefined();
        // An extension's scheme starts the app again as well.
        const extended = { ...config(), extensions: [{ name: 'oauth', app: { urlSchemes: ['myapp.oauth'] } }] };
        expect(hostExtensionOptions(extended, 'win32')).toHaveProperty('instance');
    });

    test('give the links, which hand the page the links of app({ urlSchemes }), to an app that lists any, on every platform', () => {
        ['darwin', 'linux', 'win32', 'ios', 'android'].forEach((platform) => {
            expect(nativeParts(config({ urlSchemes: ['myapp'] }), platform)).toContain('links');
        });
        expect(nativeParts(config(), 'darwin')).not.toContain('links');
        // An extension's schemes reach that extension, not the page.
        const extended = { ...config(), extensions: [{ name: 'oauth', app: { urlSchemes: ['myapp.oauth'] } }] };
        expect(nativeParts(extended, 'ios')).not.toContain('links');
    });

    test("give a phone's links the https links of app({ links }) as well, which a desktop's system hands no app", () => {
        ['ios', 'android'].forEach((platform) => expect(nativeParts(config({ links: ['example.com'] }), platform)).toContain('links'));
        ['darwin', 'linux', 'win32'].forEach((platform) => expect(nativeParts(config({ links: ['example.com'] }), platform)).not.toContain('links'));
        const extended = { ...config(), extensions: [{ name: 'invites', app: { links: ['example.com/invite'] } }] };
        expect(nativeParts(extended, 'android')).not.toContain('links');
    });

    test('give the files, which hand the page the files no extension owns, to an app that opens files, and keep it to one instance on Windows and Linux', () => {
        const opening = config({ fileTypes: [{ name: 'GeoJSON', extensions: ['geojson'] }] });
        ['darwin', 'linux', 'win32', 'ios', 'android'].forEach((platform) => expect(nativeParts(opening, platform)).toContain('files'));
        expect(nativeParts({ ...config(), extensions: [{ name: 'maps', app: { fileTypes: [{ name: 'KML', extensions: ['kml'] }] } }] }, 'linux')).toEqual(expect.arrayContaining(['files', 'instance']));
        expect(hostExtensionOptions(opening, 'win32')).toHaveProperty('instance');
        expect(hostExtensionOptions(opening, 'darwin')).not.toHaveProperty('instance');
        expect(nativeParts(config(), 'linux')).not.toContain('files');
    });

    test("give a macOS app whose app({ permissions }) lists the location the page's location, which WKWebView gives a macOS page none of", () => {
        const located = config({ permissions: { location: 'To show where you are' } });
        expect(nativeParts(located, 'darwin')).toContain('page-location');
        ['ios', 'linux', 'win32', 'android'].forEach((platform) => expect(nativeParts(located, platform)).not.toContain('page-location'));
        expect(nativeParts(config({ permissions: { camera: 'To scan' } }), 'darwin')).not.toContain('page-location');
    });

    // An app that lists crossbind's own extension of this name with these options.
    const listing = async (name, options) => ({ ...config(), extensions: [await listedOwn(name, options)] });

    test('refuse an instance({ single }) that is no boolean on the desktop, and an option it does not take', async () => {
        await expect(listing('instance', { single: 'yes' })).rejects.toThrow('crossbind: instance\'s single "yes" is no boolean');
        await expect(listing('instance', { singleInstance: true })).rejects.toThrow('crossbind: instance() takes single; singleInstance is none of it.');
    });

    test("give the shell where the page's shell.openPath opens files: nowhere without shell({ openPath })", async () => {
        expect(hostExtensionOptions(config(), 'darwin')).toEqual({ menu: {}, shell: { openPath: [] }, 'page-navigation': { load: [] } });
        expect(optionsOf(await listing('shell', { openPath: ['logs', 'picked'] }), 'ios', 'shell')).toEqual({ openPath: ['logs', 'picked'] });
    });

    test("give the page's navigation the origins pageNavigation({ load }) lists, on every platform", async () => {
        const load = ['https://login.example.com', 'http://localhost:8080'];
        const loading = await listing('page-navigation', { load });
        ['darwin', 'linux', 'win32', 'ios', 'android'].forEach((platform) => expect(optionsOf(loading, platform, 'page-navigation')).toEqual({ load }));
    });

    test('refuse a pageNavigation() of anything but origins to load', async () => {
        const refused = options => listing('page-navigation', options);
        await expect(refused(['https://a.example'])).rejects.toThrow('crossbind: pageNavigation() takes an object, as pageNavigation({ load: [\'https://login.example.com\'] }) does, not ["https://a.example"].');
        await expect(refused({ open: [] })).rejects.toThrow('crossbind: pageNavigation() takes load alone; open is none of it.');
        await expect(refused({ load: 'https://a.example' })).rejects.toThrow('crossbind: pageNavigation\'s load "https://a.example" is no list of origins');
        for (const origin of ['https://a.example/', 'https://a.example/login', 'https://A.example', 'https://a.example:443', 'file:///etc', 'crossbind://app', 7]) {
            await expect(refused({ load: [origin] })).rejects.toThrow(`crossbind: pageNavigation's load holds ${JSON.stringify(origin)}, which is no http or https origin`);
        }
    });

    test('refuse a shell({ openPath }) of anything but data, cache, logs and picked, and an option it does not take', async () => {
        const refused = options => listing('shell', options);
        await expect(refused({ openPath: 'data' })).rejects.toThrow('crossbind: shell\'s openPath "data" is no list');
        await expect(refused({ openPath: ['data', 'home'] })).rejects.toThrow('"home" is none of them');
        await expect(refused({ open: ['data'] })).rejects.toThrow('crossbind: shell() takes openPath; open is none of it.');
        await expect(refused('data')).rejects.toThrow('crossbind: shell() takes an object, as shell({ openPath: [\'logs\', \'picked\'] }) does, not "data".');
    });

    test("give a Linux app's menu the app's id, which its tray names itself by on the session bus", () => {
        expect(hostExtensionOptions(config({ id: 'com.example.demo' }), 'linux').menu).toEqual({ id: 'com.example.demo' });
        ['darwin', 'win32', 'ios', 'android'].forEach((platform) => {
            expect(hostExtensionOptions(config({ id: 'com.example.demo' }), platform).menu).toEqual({});
        });
    });

    test("ask no platform for an id it has no use for, which that platform's rules might refuse", () => {
        expect(() => hostExtensionOptions(config({ id: 'com.example.my-app' }), 'android')).not.toThrow();
    });
});

describe('the options of the extensions an app adds, from their calls', () => {
    const updater = { url: 'https://example.com/{platform}-{arch}.json', publicKey: Buffer.alloc(32, 7).toString('base64') };

    test("give an Apple app's activities the types activities({ types }) lists, where it lists any", async () => {
        const continuing = { ...config(), extensions: [await listedOwn('activities', { types: ['com.example.demo.edit'] })] };
        ['darwin', 'ios'].forEach((platform) => expect(optionsOf(continuing, platform, 'activities')).toEqual({ types: ['com.example.demo.edit'] }));
        ['linux', 'win32', 'android'].forEach((platform) => expect(optionsOf(continuing, platform, 'activities')).toBeUndefined());
        expect(optionsOf({ ...config(), extensions: [await listedOwn('activities')] }, 'ios', 'activities')).toBeUndefined();
    });

    test("give a phone's shortcuts nothing, where shortcuts({ items }) lists a quick action", async () => {
        const acting = { ...config(), extensions: [await listedOwn('shortcuts', { items: [{ type: 'new-note', title: 'New note' }] })] };
        ['ios', 'android'].forEach((platform) => expect(nativeParts(acting, platform)).toContain('shortcuts'));
        ['darwin', 'linux', 'win32'].forEach((platform) => expect(nativeParts(acting, platform)).not.toContain('shortcuts'));
        expect(optionsOf({ ...config(), extensions: [await listedOwn('shortcuts')] }, 'android', 'shortcuts')).toBeUndefined();
    });

    test("give a desktop app's updater its url and publicKey, with the app's version and id, which an update's signature covers", async () => {
        const project = { ...config({ id: 'com.example.demo' }), extensions: [await listedOwn('updater', updater)] };
        ['darwin', 'linux', 'win32'].forEach((platform) => {
            expect(optionsOf(project, platform, 'updater')).toEqual({ url: updater.url, publicKey: updater.publicKey, version: '1.2.3', id: 'com.example.demo' });
        });
        const bare = { ...config(), extensions: [await listedOwn('updater')] };
        expect(() => optionsOf(bare, 'linux', 'updater')).toThrow('updater needs url and publicKey');
    });

    test("give a phone's updater nothing, as its store updates it, and check nothing there", async () => {
        const project = { ...config(), extensions: [await listedOwn('updater', { url: 'http://example.com/u.json', publicKey: 'key' })] };
        ['ios', 'android'].forEach((platform) => expect(optionsOf(project, platform, 'updater')).toBeUndefined());
        expect(() => optionsOf(project, 'darwin', 'updater')).toThrow('is no https address');
    });
});

describe("crossbind's own extensions an app has", () => {
    test('are the language for an app that lists its languages alone, on every platform', () => {
        const app = config({ languages: ['en', 'tr'] });
        for (const platform of ['darwin', 'ios', 'android', 'win32', 'linux']) {
            expect(optionsOf(app, platform, 'language')).toEqual({ languages: ['en', 'tr'] });
            expect(namesIn(config(), platform)).not.toContain('language');
        }
        expect(() => namesIn({ ...app, without: ['language'] }, 'darwin')).toThrow('app({ languages }) in crossbind.config.js needs language on macos');
    });

    test('are each that takes nothing from its config, and those of the others whose app:part.options gives options', async () => {
        expect(namesIn(config(), 'darwin')).toEqual([
            'back', 'dialog', 'menu', 'page-dialogs', 'page-downloads', 'page-drops', 'page-feel', 'page-files', 'page-navigation', 'page-permissions', 'power', 'shell',
        ]);
        // One the app lists to set it comes after the host's.
        expect(namesIn({ ...config({ urlSchemes: ['myapp'] }), extensions: [await listedOwn('instance', { single: true })] }, 'darwin')).toEqual([
            'back', 'dialog', 'links', 'menu', 'page-dialogs', 'page-downloads', 'page-drops', 'page-feel', 'page-files', 'page-navigation', 'page-permissions', 'power', 'shell', 'instance',
        ]);
    });

    test("leave a key to the listed extension that takes every role of the one that reads it, whose app:part.options does not run", () => {
        const acme = { name: 'acme-location', root: clipboard().root, gives: { 'app:part': { sources: ['native/clipboard.cpp'], roles: ['page-location'] } } };
        const project = { ...config({ permissions: { location: 'To map' } }), extensions: [acme] };
        const names = namesIn(project, 'darwin');
        expect(names).toContain('acme-location');
        expect(names).not.toContain('page-location');
    });
});

describe('without', () => {
    const leaving = (without, app = {}) => ({ ...config(app), without });

    test("leaves out of an app crossbind's own extensions it names", () => {
        const names = namesIn(leaving(['menu', 'power']), 'linux');
        expect(names).not.toContain('menu');
        expect(names).not.toContain('power');
        expect(names).toContain('dialog');
    });

    test('stops the build on a key of the app the one it leaves out reads, as nothing would honor it', () => {
        expect(() => namesIn(leaving(['links'], { urlSchemes: ['myapp'] }), 'ios'))
            .toThrow('crossbind: app({ urlSchemes }) in crossbind.config.js needs links on ios, which without leaves out: remove one of them.');
        expect(() => namesIn(leaving(['page-location'], { permissions: { location: 'To map' } }), 'darwin')).toThrow('app({ permissions: { location } }) in crossbind.config.js needs');
        expect(namesIn(leaving(['page-location'], { permissions: { camera: 'To scan' } }), 'darwin')).not.toContain('page-location');
        expect(() => namesIn(leaving(['page-permissions'], { permissions: { camera: 'To scan' } }), 'linux')).toThrow('app({ permissions }) in crossbind.config.js needs');
    });

    test('takes an option that asks for nothing beside the one that reads it', () => {
        const apps = [
            [['links'], { urlSchemes: [] }], [['page-location'], { permissions: {} }],
        ];
        apps.forEach(([without, app]) => expect(namesIn(leaving(without, app), 'linux')).not.toContain(without[0]));
    });

    test('still lets an extension take the role of one it leaves out', () => {
        const acme = { name: 'acme-tray', root: clipboard().root, gives: { 'app:part': { sources: ['native/clipboard.cpp'], roles: ['tray'] } } };
        state.config = withAppParts({ ...leaving(['menu']), extensions: [acme] });
        const extensions = extensionsInApp('linux');
        expect(extensions.map(({ name }) => name)).not.toContain('menu');
        expect(extensions.find(({ name }) => name === 'acme-tray').roles).toEqual(['tray']);
    });
});
