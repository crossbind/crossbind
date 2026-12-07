import { describe, expect, test, vi } from 'vitest';

const { state } = vi.hoisted(() => ({ state: { config: {}, targets: [] } }));
vi.mock('../src/state/index.js', () => ({ default: state }));

const { default: extensionsInApp } = await import('../../../extensions/app/src/actions/extensionsInApp.js');
const { listedOwn } = await import('./ownTools.js');

const config = (app = {}, version = '1.2.3') => ({ general: { name: 'demo-app' }, app, package: { version } });

// What crossbind's own extensions take from the app's config on a platform, by their names, of those that enter the app.
function hostExtensionOptions(project, platform) {
    state.config = project;
    const listed = (project.extensions ?? []).map(({ name }) => name);
    return Object.fromEntries(extensionsInApp(platform).filter(({ name, options }) => options !== undefined && !listed.includes(name)).map(({ name, options }) => [name, options]));
}

// The options this extension of an app takes on a platform, or undefined where it has none there.
function optionsOf(project, platform, name) {
    state.config = project;
    return extensionsInApp(platform).find((extension) => extension.name === name)?.options;
}

// The names of those that enter an app of a platform.
function namesIn(project, platform) {
    state.config = project;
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
            expect(hostExtensionOptions(config({ urlSchemes: ['myapp'] }), platform).links).toEqual({});
        });
        expect(hostExtensionOptions(config(), 'darwin')).not.toHaveProperty('links');
        // An extension's schemes reach that extension, not the page.
        const extended = { ...config(), extensions: [{ name: 'oauth', app: { urlSchemes: ['myapp.oauth'] } }] };
        expect(hostExtensionOptions(extended, 'ios')).not.toHaveProperty('links');
    });

    test("give a phone's links the https links of app({ links }) as well, which a desktop's system hands no app", () => {
        ['ios', 'android'].forEach((platform) => expect(hostExtensionOptions(config({ links: ['example.com'] }), platform).links).toEqual({}));
        ['darwin', 'linux', 'win32'].forEach((platform) => expect(hostExtensionOptions(config({ links: ['example.com'] }), platform)).not.toHaveProperty('links'));
        const extended = { ...config(), extensions: [{ name: 'invites', app: { links: ['example.com/invite'] } }] };
        expect(hostExtensionOptions(extended, 'android')).not.toHaveProperty('links');
    });

    test('give the files, which hand the page the files no extension owns, to an app that opens files, and keep it to one instance on Windows and Linux', () => {
        const opening = config({ fileTypes: [{ name: 'GeoJSON', extensions: ['geojson'] }] });
        ['darwin', 'linux', 'win32', 'ios', 'android'].forEach((platform) => expect(hostExtensionOptions(opening, platform).files).toEqual({}));
        expect(hostExtensionOptions({ ...config(), extensions: [{ name: 'maps', app: { fileTypes: [{ name: 'KML', extensions: ['kml'] }] } }] }, 'linux'))
            .toMatchObject({ files: {}, instance: {} });
        expect(hostExtensionOptions(opening, 'win32')).toHaveProperty('instance');
        expect(hostExtensionOptions(opening, 'darwin')).not.toHaveProperty('instance');
        expect(hostExtensionOptions(config(), 'linux')).not.toHaveProperty('files');
    });

    test("give a macOS app whose app({ permissions }) lists the location the page's location, which WKWebView gives a macOS page none of", () => {
        const located = config({ permissions: { location: 'To show where you are' } });
        expect(hostExtensionOptions(located, 'darwin')['page-location']).toEqual({});
        ['ios', 'linux', 'win32', 'android'].forEach((platform) => expect(hostExtensionOptions(located, platform)).not.toHaveProperty('page-location'));
        expect(hostExtensionOptions(config({ permissions: { camera: 'To scan' } }), 'darwin')).not.toHaveProperty('page-location');
    });

    // An app that lists crossbind's own extension of this name with these options.
    const listing = async (name, options) => ({ ...config(), extensions: [await listedOwn(name, options)] });

    test('refuse an instance({ single }) that is no boolean on the desktop, and an option it does not take', async () => {
        const unsure = await listing('instance', { single: 'yes' });
        expect(() => optionsOf(unsure, 'darwin', 'instance')).toThrow('crossbind: instance\'s single "yes" is no boolean');
        expect(optionsOf(unsure, 'ios', 'instance')).toBeUndefined();
        const misnamed = await listing('instance', { singleInstance: true });
        expect(() => optionsOf(misnamed, 'linux', 'instance')).toThrow('crossbind: instance() takes single; singleInstance is none of it.');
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
        const refused = async (options) => {
            const project = await listing('page-navigation', options);
            return () => optionsOf(project, 'linux', 'page-navigation');
        };
        expect(await refused(['https://a.example'])).toThrow('crossbind: pageNavigation() takes an object, as pageNavigation({ load: [\'https://login.example.com\'] }) does, not ["https://a.example"].');
        expect(await refused({ open: [] })).toThrow('crossbind: pageNavigation() takes load alone; open is none of it.');
        expect(await refused({ load: 'https://a.example' })).toThrow('crossbind: pageNavigation\'s load "https://a.example" is no list of origins');
        for (const origin of ['https://a.example/', 'https://a.example/login', 'https://A.example', 'https://a.example:443', 'file:///etc', 'crossbind://app', 7]) {
            expect(await refused({ load: [origin] })).toThrow(`crossbind: pageNavigation's load holds ${JSON.stringify(origin)}, which is no http or https origin`);
        }
    });

    test('refuse a shell({ openPath }) of anything but data, cache, logs and picked, and an option it does not take', async () => {
        const refused = async (options) => {
            const project = await listing('shell', options);
            return () => optionsOf(project, 'linux', 'shell');
        };
        expect(await refused({ openPath: 'data' })).toThrow('crossbind: shell\'s openPath "data" is no list');
        expect(await refused({ openPath: ['data', 'home'] })).toThrow('"home" is none of them');
        expect(await refused({ open: ['data'] })).toThrow('crossbind: shell() takes openPath; open is none of it.');
        expect(await refused('data')).toThrow('crossbind: shell() takes an object, as shell({ openPath: [\'logs\', \'picked\'] }) does, not "data".');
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
        ['ios', 'android'].forEach((platform) => expect(optionsOf(acting, platform, 'shortcuts')).toEqual({}));
        ['darwin', 'linux', 'win32'].forEach((platform) => expect(optionsOf(acting, platform, 'shortcuts')).toBeUndefined());
        expect(optionsOf({ ...config(), extensions: [await listedOwn('shortcuts')] }, 'android', 'shortcuts')).toBeUndefined();
    });

    test("give a desktop app's updater its url and publicKey, with the app's version and id, which an update's signature covers", async () => {
        const project = { ...config({ id: 'com.example.demo' }), extensions: [await listedOwn('updater', updater)] };
        ['darwin', 'linux', 'win32'].forEach((platform) => {
            expect(optionsOf(project, platform, 'updater')).toEqual({ url: updater.url, publicKey: updater.publicKey, version: '1.2.3', id: 'com.example.demo' });
        });
        const bare = { ...config(), extensions: [await listedOwn('updater')] };
        expect(() => optionsOf(bare, 'linux', 'updater')).toThrow('updater() in crossbind.config.js names no url and publicKey');
    });

    test("give a phone's updater nothing, as its store updates it, and check nothing there", async () => {
        const project = { ...config(), extensions: [await listedOwn('updater', { url: 'http://example.com/u.json', publicKey: 'key' })] };
        ['ios', 'android'].forEach((platform) => expect(optionsOf(project, platform, 'updater')).toBeUndefined());
        expect(() => optionsOf(project, 'darwin', 'updater')).toThrow('is no https address');
    });
});

describe("crossbind's own extensions an app has", () => {
    test('are each that takes nothing from its config, and those of the others whose fromApp gives options', async () => {
        expect(namesIn(config(), 'darwin')).toEqual([
            'back', 'dialog', 'menu', 'page-dialogs', 'page-downloads', 'page-drops', 'page-feel', 'page-files', 'page-navigation', 'page-permissions', 'power', 'shell',
        ]);
        // One the app lists to set it comes after the host's.
        expect(namesIn({ ...config({ urlSchemes: ['myapp'] }), extensions: [await listedOwn('instance', { single: true })] }, 'darwin')).toEqual([
            'back', 'dialog', 'links', 'menu', 'page-dialogs', 'page-downloads', 'page-drops', 'page-feel', 'page-files', 'page-navigation', 'page-permissions', 'power', 'shell', 'instance',
        ]);
    });

    test("leave a key to the listed extension that takes every role of the one that reads it, whose fromApp does not run", () => {
        const acme = { name: 'acme-location', root: '/acme', app: {}, replaces: ['page-location'] };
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
            .toThrow('crossbind: without leaves out links, which app({ urlSchemes }) in crossbind.config.js needs: remove one of them.');
        expect(() => namesIn(leaving(['page-location'], { permissions: { location: 'To map' } }), 'darwin')).toThrow('which app({ permissions: { location } }) in crossbind.config.js needs');
        expect(namesIn(leaving(['page-location'], { permissions: { camera: 'To scan' } }), 'darwin')).not.toContain('page-location');
        expect(() => namesIn(leaving(['page-permissions'], { permissions: { camera: 'To scan' } }), 'linux')).toThrow('which app({ permissions }) in crossbind.config.js needs');
    });

    test('takes an option that asks for nothing beside the one that reads it', () => {
        const apps = [
            [['links'], { urlSchemes: [] }], [['page-location'], { permissions: {} }],
        ];
        apps.forEach(([without, app]) => expect(namesIn(leaving(without, app), 'linux')).not.toContain(without[0]));
    });

    test('still lets an extension take the role of one it leaves out', () => {
        const acme = { name: 'acme-tray', root: '/acme', app: {}, replaces: ['tray'] };
        state.config = { ...leaving(['menu']), extensions: [acme] };
        const extensions = extensionsInApp('linux');
        expect(extensions.map(({ name }) => name)).not.toContain('menu');
        expect(extensions.find(({ name }) => name === 'acme-tray').roles).toEqual(['tray']);
    });
});
