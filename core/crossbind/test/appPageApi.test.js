import fs from 'node:fs';
import path from 'node:path';
import upath from 'upath';
import { afterEach, describe, expect, test } from 'vitest';
import * as pageApi from '../../../extensions/app/js/app.js';
import { app as activities } from '../../../extensions/activities/page.js';
import { updater } from '../../../extensions/updater/page.js';
import * as coreApi from '../../app-page/index.js';
import { ownPackages } from '../src/utils/extensions.js';
import { resolveAppPageApi } from '../../../extensions/app/src/utils/resolveAppHost.js';

const HOST = upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'app');
const EXTENSIONS = path.join(HOST, '..', '..', 'extensions');
const has = (name, file) => fs.existsSync(path.join(EXTENSIONS, name.replace('@crossbind/extension-', ''), file));

describe("@crossbind/extension-app/page as an app's page imports it", () => {
    test("is the app host's, which an app's bundler plugins take it from", () => {
        expect(resolveAppPageApi()).toBe(fs.realpathSync(path.join(HOST, 'js', 'app.js')));
    });

    test("names each package of crossbind's own extensions that gives the page functions or types", () => {
        const packages = ownPackages(HOST);
        const script = fs.readFileSync(path.join(HOST, 'js', 'app.js'), 'utf8');
        const types = fs.readFileSync(path.join(HOST, 'app.d.ts'), 'utf8');
        expect(packages.filter((name) => has(name, 'page.js') && !script.includes(`'${name}/page'`))).toEqual([]);
        expect(packages.filter((name) => has(name, 'page.d.ts') && !types.includes(`'${name}/page'`))).toEqual([]);
        expect(packages.filter((name) => has(name, 'page.js') && !has(name, 'page.d.ts'))).toEqual([]);
    });

    // Each tool's integration puts the platform into the page under one name, which the page's types declare.
    test("declares the platform variable the tools' integrations give the page", () => {
        const types = fs.readFileSync(upath.join(HOST, 'app.d.ts'), 'utf8');
        const declared = [...types.matchAll(/readonly (CROSSBIND_[A-Z_]+)\?:/g)].map(([, name]) => name);
        const given = new Set(fs.readdirSync(EXTENSIONS)
            .map((name) => upath.join(EXTENSIONS, name, 'src', 'pagePlugin.js'))
            .filter((file) => fs.existsSync(file))
            .flatMap((file) => [...fs.readFileSync(file, 'utf8').matchAll(/process\\?\.env\\?\.(CROSSBIND_[A-Z_]+)/g)].map(([, name]) => name)));
        expect(declared).toEqual([...given]);
    });

    test("holds @crossbind/core-app-page's, with each extension's", () => {
        expect(Object.keys(pageApi).sort()).toEqual([
            ...new Set([...Object.keys(coreApi), 'back', 'dialog', 'menu', 'notification', 'shell', 'tray']),
        ].sort());
        expect(Object.keys(pageApi.app).sort()).toEqual(['launchArgs', 'launchFiles', 'launchUrls', 'paths', 'quit', 'relaunch', 'requestQuit']);
    });

    test('leaves @crossbind/core-app-page with none of the functions of an extension', () => {
        expect(Object.keys(coreApi).sort()).toEqual(['app', 'checkedOptions', 'createNativeJobQueue', 'device', 'events', 'invoke', 'openNativeBuffer', 'routeUrl', 'runNative', 'runNativeBatch', 'snapshotNativeInput', 'windows']);
        expect(Object.keys(coreApi.app).sort()).toEqual(['launchArgs', 'paths', 'quit', 'relaunch', 'requestQuit']);
    });
});

describe('a function of an extension an app lists but does not have on its platform', () => {
    const absent = (name) => {
        globalThis.Crossbind = { app: async () => { throw new Error(`crossbind: an app has no function ${name}`); } };
    };

    test('names what the updater needs', async () => {
        absent('updater.check');
        await expect(updater.check()).rejects.toThrow('crossbind: this app does not update itself: a desktop app does with updater({ url, publicKey })');
        delete globalThis.Crossbind;
    });

    test('names what a user activity needs', async () => {
        absent('activities.set');
        await expect(activities.setUserActivity({ type: 'com.example.edit' })).rejects.toThrow('crossbind: an iOS or macOS app alone sets a user activity');
        delete globalThis.Crossbind;
    });

    test('tells any other failure as it is', async () => {
        globalThis.Crossbind = { app: async () => { throw new Error('crossbind: the download failed'); } };
        await expect(updater.install()).rejects.toThrow(/^crossbind: the download failed$/);
        delete globalThis.Crossbind;
    });
});

describe("back.take, Android's Back for the page", () => {
    // The platform the host tells the page, and a host that keeps each call it is asked, which it never answers, as the
    // back extension's Java answers none.
    const standIn = (platform) => {
        const asked = [];
        globalThis.__crossbind_device = { platform };
        globalThis.Crossbind = { app: (name, options, { onMessage, signal }) => { asked.push({ name, onMessage, signal }); return new Promise(() => {}); }, takesMessages: true };
        return asked;
    };
    afterEach(() => {
        delete globalThis.__crossbind_device;
        delete globalThis.Crossbind;
    });

    test('takes nothing on a platform with no Back: it resolves, its function returns, and the host is asked nothing', async () => {
        for (const platform of ['macos', 'ios', 'linux', 'windows']) {
            const asked = standIn(platform);
            const heard = [];
            const taking = pageApi.back.take(() => heard.push('back'));
            expect(asked).toEqual([]);
            const release = await taking;
            expect(release()).toBeUndefined();
            expect(release()).toBeUndefined();
            expect([asked, heard]).toEqual([[], []]);
        }
    });

    test('on Android resolves once the host has taken Back, calls the listener at each Back with nothing, and lets go by its signal', async () => {
        const asked = standIn('android');
        const heard = [];
        let isTaken = false;
        const taking = pageApi.back.take((...args) => heard.push(args)).then((release) => {
            isTaken = true;
            return release;
        });
        const [{ name, onMessage, signal }] = asked;
        expect(name).toBe('back.take');
        await new Promise((done) => { setTimeout(done, 10); });
        expect(isTaken).toBe(false);
        onMessage('taken');
        const release = await taking;
        onMessage('back');
        onMessage('back');
        expect(heard).toEqual([[], []]);
        expect(signal.aborted).toBe(false);
        expect(release()).toBeUndefined();
        expect(signal.aborted).toBe(true);
        expect(release()).toBeUndefined();
    });

    test('refuses a listener that is no function before the host hears of the call', async () => {
        const asked = standIn('android');
        await expect(pageApi.back.take({})).rejects.toThrow(new TypeError('crossbind: back.take takes a function to call at each Back.'));
        expect(asked).toEqual([]);
    });

    test("rejects with the host's refusal, as a page of another role hears it", async () => {
        globalThis.__crossbind_device = { platform: 'android' };
        const refusal = 'crossbind: a page of the role project does not reach back.take, which pages of the role app call';
        globalThis.Crossbind = { app: async () => { throw new Error(refusal); }, takesMessages: true };
        await expect(pageApi.back.take(() => {})).rejects.toThrow(refusal);
    });
});

describe("@crossbind/extension-app/page as a served origin's page imports it from /__crossbind/app.js", () => {
    test("holds what the app's own page imports, under a name of its own, and leaves globalThis.Crossbind to the page's crossbind.js", async () => {
        const served = await import('../../../extensions/app/js/served-page.js');
        const channel = globalThis.__crossbind_page_api;
        delete globalThis.__crossbind_page_api;

        expect(Object.keys(served).sort()).toEqual(Object.keys(pageApi).sort());
        expect(Object.keys(channel).sort()).toEqual(['app', 'on', 'takesMessages']);
        expect(globalThis.Crossbind).toBeUndefined();
    });
});
