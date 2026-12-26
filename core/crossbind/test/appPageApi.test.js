import fs from 'node:fs';
import path from 'node:path';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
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
            ...new Set([...Object.keys(coreApi), 'back', 'dialog', 'language', 'menu', 'notification', 'shell', 'tray']),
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

describe("language, the app's own", () => {
    const languages = ['en', 'tr', 'ar', 'pt-BR', 'zh-CN', 'zh-TW'];
    // A host that keeps the choice in the system's setting, as macOS, iOS and Android do, or in none, as Windows and Linux.
    const standIn = (preferred, chosen = '') => {
        const asked = [];
        const answer = () => (preferred ? { languages, preferred, chosen } : { languages });
        globalThis.Crossbind = {
            app: async (name, options) => {
                asked.push([name, options]);
                if (name === 'language.choose') chosen = options.language ?? '';
                return answer();
            },
        };
        return asked;
    };
    const kept = new Map();
    beforeEach(() => {
        kept.clear();
        vi.stubGlobal('localStorage', { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value), removeItem: (key) => kept.delete(key) });
    });
    afterEach(() => {
        vi.unstubAllGlobals();
        delete globalThis.Crossbind;
    });

    test("is the first of the user's that the app has, by its language and its script, else the app's default", async () => {
        const current = async (...preferred) => {
            standIn(preferred);
            return (await pageApi.language.read()).current;
        };
        expect(await current('tr-TR', 'en-US')).toBe('tr');
        expect(await current('nl-NL', 'ar-EG', 'en-US')).toBe('ar');
        expect(await current('pt-PT')).toBe('pt-BR');
        expect(await current('zh-Hant-HK')).toBe('zh-TW');
        expect(await current('zh-HK')).toBe('zh-TW');
        expect(await current('zh-Hans-SG')).toBe('zh-CN');
        expect(await current('zh')).toBe('zh-CN');
        expect(await current('nl-NL')).toBe('en');
        expect(await current('not a language', 'tr')).toBe('tr');
    });

    test("is the one its user chose, in the app or in the system's setting of it, until they leave it to the system", async () => {
        const asked = standIn(['en-US']);
        expect(await pageApi.language.read()).toEqual({ current: 'en', chosen: null, languages });
        expect(await pageApi.language.choose('tr')).toEqual({ current: 'tr', chosen: 'tr', languages });
        expect(await pageApi.language.read()).toEqual({ current: 'tr', chosen: 'tr', languages });
        expect(await pageApi.language.choose(null)).toEqual({ current: 'en', chosen: null, languages });
        expect(asked.filter(([name]) => name === 'language.choose')).toEqual([['language.choose', { language: 'tr' }], ['language.choose', { language: null }]]);
        expect(kept.size).toBe(0);
        standIn(['ar-EG', 'en-US'], 'ar-EG');
        expect(await pageApi.language.read()).toMatchObject({ current: 'ar', chosen: 'ar' });
    });

    test('is kept by the page where the system has no setting of it, as on Windows and Linux', async () => {
        vi.stubGlobal('navigator', { languages: ['tr-TR', 'en'] });
        standIn(null);
        expect(await pageApi.language.read()).toEqual({ current: 'tr', chosen: null, languages });
        expect(await pageApi.language.choose('zh-TW')).toEqual({ current: 'zh-TW', chosen: 'zh-TW', languages });
        expect(await pageApi.language.read()).toMatchObject({ current: 'zh-TW', chosen: 'zh-TW' });
        expect(await pageApi.language.choose(null)).toEqual({ current: 'tr', chosen: null, languages });
        expect(kept.size).toBe(0);
    });

    test("tells an app without app({ languages }) what gives it one", async () => {
        globalThis.Crossbind = { app: async (name) => { throw new Error(`crossbind: an app has no function ${name}`); } };
        await expect(pageApi.language.read()).rejects.toThrow('app({ languages })');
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
