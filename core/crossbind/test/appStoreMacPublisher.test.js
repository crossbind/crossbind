import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import { pngOf } from './listingImages.js';

// ditto, which copies the app into its archive, here as fs copies it.
const spawnSync = vi.fn();
vi.mock('node:child_process', async (importOriginal) => ({ ...await importOriginal(), spawnSync }));
// App Store Connect, by the routes the upload calls, and the release's hand-over, which appStoreRelease's own tests cover.
let connect;
vi.mock('../../store-kit/app-store/appStoreApi.js', async (importOriginal) => ({ ...await importOriginal(), appStoreCaller: () => connect.call }));
const released = [];
const sentPages = [];
vi.mock('../../store-kit/app-store/appStoreRelease.js', async (importOriginal) => ({
    ...await importOriginal(),
    releaseVersion: async (call, options) => {
        released.push(options);
        return { build: '7', listed: ['en-US'], settled: [] };
    },
    sendListing: async (call, options) => {
        sentPages.push(options);
        return { listed: ['en-US'], settled: ['copyright'] };
    },
    appStoreState: async (call, appId) => [`iOS 1.2.3 of ${appId}: being prepared for submission`],
}));

vi.mock('../../../extensions/app-store/src/kit.js', () => ({
    appStoreKey: settings => settings.key,
    xcodebuild: vi.fn(),
}));
const { xcodebuild } = await import('../../../extensions/app-store/src/kit.js');
const { default: appStore } = await import('../../../extensions/app-store/index.js');
const { publisher } = appStore();

const TEAM = 'ABCDE12345';
const KEY = { key: '/keys/AuthKey_ABC123.p8', keyId: 'ABC123', issuer: 'issuer-uuid' };
// Hermes' macOS dSYM, which api.apple.dsyms gives a macOS app.
const hermesDsym = () => `${project}/hermes/macosx/hermesvm.framework.dSYM`;

let project;
const hostPlatform = Object.getOwnPropertyDescriptor(process, 'platform');

// App Store Connect as the upload sees an app with no version in review: on macOS or not.
function appStoreConnect({ isOnMac = true } = {}) {
    const calls = [];
    const call = async (method, route) => {
        calls.push(`${method} ${route.split('?')[0]}`);
        if (route.startsWith('/apps?')) return { data: [{ id: 'A1', attributes: { bundleId: 'com.example.demo' } }] };
        if (route.startsWith('/apps/A1/appStoreVersions?')) return { data: isOnMac && route.includes('MAC_OS') ? [{ id: 'V1', attributes: { appVersionState: 'PREPARE_FOR_SUBMISSION' } }] : [] };
        if (route.startsWith('/apps/A1/reviewSubmissions?')) return { data: [] };
        if (route.startsWith('/builds?')) return { data: [{ id: 'B1' }] };
        throw new Error(`no route ${method} ${route}`);
    };
    connect = { call, calls };
}

function apiOf(command = 'upload', key = KEY) {
    const logs = [];
    const builds = [];
    xcodebuild.mockImplementation((what, args, options) => {
        builds.push({ what, args, options });
        return '';
    });
    const api = {
        command, platform: 'macos', number: null, rollout: null,
        project: { root: project, name: 'demo' },
        work: upath.join(project, '.crossbind', 'build', 'app-store'),
        product: { name: 'Demo', id: 'com.example.demo', version: '1.2.3', encryption: false, team: TEAM },
        files: [
            { form: 'app', file: `${project}/dist/Demo.app`, arch: 'arm64' },
            { form: 'symbols', file: hermesDsym() },
        ],
        settings: { key },
        log: line => logs.push(line),
        warn: line => logs.push(line),
    };
    return { api, logs, builds };
}

async function publish(api) {
    const { session, missing } = await publisher.check(api);
    if (missing) throw new Error(missing.join('\n'));
    return publisher[api.command]({ ...api, session });
}

const write = (file, bytes) => {
    fs.mkdirSync(upath.dirname(upath.join(project, file)), { recursive: true });
    fs.writeFileSync(upath.join(project, file), bytes);
};

beforeEach(() => {
    project = upath.toUnix(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-mac-store-')));
    Object.defineProperty(process, 'platform', { ...hostPlatform, value: 'darwin' });
    spawnSync.mockReset();
    spawnSync.mockImplementation((command, [from, to]) => {
        if (command === 'ditto') fs.cpSync(from, to, { recursive: true });
        return { status: 0, stdout: '', stderr: '' };
    });
    released.length = 0;
    sentPages.length = 0;
    appStoreConnect();
    write('dist/Demo.app/Contents/Info.plist', '<plist/>');
    write('hermes/macosx/hermesvm.framework.dSYM/Contents/Resources/DWARF/hermesvm', 'dwarf');
});

afterEach(() => {
    Object.defineProperty(process, 'platform', hostPlatform);
    fs.rmSync(project, { recursive: true, force: true });
});

describe("App Store Connect's publisher of a macOS app", () => {
    test('asks for a sandboxed app without an updater or a Developer ID signature', () => {
        expect(publisher.takes.macos.needs).toMatchObject({
            isSandboxed: { is: true }, update: { is: false }, isSigned: { is: false },
        });
    });

    test("asks for the macOS platform on the app's record where a key reaches App Store Connect", async () => {
        appStoreConnect({ isOnMac: false });
        expect((await publisher.check(apiOf().api)).missing).toEqual([
            "crossbind: App Store Connect's app com.example.demo is not on macOS yet: add the platform there, with the + beside its platform in the sidebar, which makes it a universal purchase, then upload again, or upload the iOS app alone with -p ios.",
        ]);
    });

    test('puts the app in an archive Xcode exports to App Store Connect, which signs it and its package in the cloud', async () => {
        const { api, logs, builds } = apiOf();
        await publish(api);

        const archive = `${api.work}/Demo.xcarchive`;
        expect(fs.existsSync(`${archive}/Products/Applications/Demo.app/Contents/Info.plist`)).toBe(true);
        const info = fs.readFileSync(`${archive}/Info.plist`, 'utf8');
        for (const value of ['Applications/Demo.app', 'arm64', 'com.example.demo', '1.2.3', TEAM, '-', 'Demo']) expect(info).toContain(`<string>${value}</string>`);
        expect(info).toContain('<integer>2</integer>');
        expect(info).toMatch(/<date>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z<\/date>/);
        const dsymutil = spawnSync.mock.calls.find(([command]) => command === 'dsymutil');
        expect(dsymutil[1].map((arg) => upath.toUnix(arg))).toEqual([`${archive}/Products/Applications/Demo.app/Contents/MacOS/Demo`, '-o', `${archive}/dSYMs/Demo.app.dSYM`]);
        expect(fs.readFileSync(`${archive}/dSYMs/hermesvm.framework.dSYM/Contents/Resources/DWARF/hermesvm`, 'utf8')).toBe('dwarf');

        expect(builds.map(({ what }) => what)).toEqual(['the upload']);
        const args = builds[0].args.map((arg) => upath.toUnix(arg));
        expect(args.slice(0, 3)).toEqual(['-exportArchive', '-archivePath', archive]);
        expect(args).toEqual(expect.arrayContaining(['-allowProvisioningUpdates', '-authenticationKeyID', 'ABC123', '-authenticationKeyIssuerID', 'issuer-uuid']));
        const options = fs.readFileSync(`${api.work}/ExportOptions.plist`, 'utf8');
        for (const pair of [['method', '<string>app-store-connect</string>'], ['destination', '<string>upload</string>'], ['manageAppVersionAndBuildNumber', '<true/>'], ['teamID', `<string>${TEAM}</string>`]]) {
            expect(options).toContain(`<key>${pair[0]}</key>\n    ${pair[1]}`);
        }
        expect(logs.at(-1)).toContain('com.example.demo 1.2.3 for macOS, numbered by Xcode');
        api.files[0].arch = 'x64';
        await publish(api);
        expect(fs.readFileSync(archive + '/Info.plist', 'utf8')).toContain('<string>x86_64</string>');
    });

    test('stops before the upload where dsymutil makes no dSYM of the app', async () => {
        spawnSync.mockImplementation((command, [from, to]) => {
            if (command === 'ditto') fs.cpSync(from, to, { recursive: true });
            return command === 'dsymutil' ? { status: 1, stdout: '', stderr: 'error: no such file' } : { status: 0, stdout: '', stderr: '' };
        });
        const { api, builds } = apiOf();
        await expect(publish(api)).rejects.toThrow('dsymutil could not write the dSYM of');
        expect(builds).toEqual([]);
    });
    test("hands the macOS version to App Review on a release, with the listing's Mac screenshots alone and no build", async () => {
        write('store/app-store/en-US/listing.json', JSON.stringify({ name: 'Demo' }));
        write('store/app-store/en-US/screenshots/APP_DESKTOP/01.png', pngOf(2560, 1600));
        write('store/app-store/en-US/screenshots/APP_IPHONE_67/01.png', pngOf(1320, 2868));
        const { api, logs } = apiOf('release');
        await publish(api);

        expect(released).toHaveLength(1);
        expect(released[0]).toMatchObject({
            appId: 'A1', versionString: '1.2.3', isPhased: false, usesEncryption: false, platform: 'MAC_OS',
        });
        expect(Object.keys(released[0].listings[0].screenshots)).toEqual(['APP_DESKTOP']);
        expect(spawnSync).not.toHaveBeenCalled();
        expect(logs.at(-1)).toBe('crossbind: com.example.demo 1.2.3 (build 7) for macOS went to App Review; Apple mails as the review goes.');
    });

    test('requires an API key for release', async () => {
        expect((await publisher.check(apiOf('release', null).api)).missing).toHaveLength(1);
    });
});

describe("App Store Connect's page of an app, sent alone", () => {
    test('goes into the version of its number with the API key, with no build, and says what changed', async () => {
        write('store/app-store/en-US/listing.json', JSON.stringify({ name: 'Demo' }));
        write('store/app-store/en-US/screenshots/APP_DESKTOP/01.png', pngOf(2880, 1800));
        write('store/app-store/en-US/screenshots/APP_IPHONE_67/01.png', pngOf(1320, 2868));
        write('store/app-store/store.json', JSON.stringify({ copyright: '2026 Example Ltd.' }));
        const { api, logs, builds } = apiOf('send');
        await publish(api);

        expect(sentPages).toHaveLength(1);
        expect(sentPages[0]).toMatchObject({
            appId: 'A1', versionString: '1.2.3', platform: 'MAC_OS', settings: { copyright: '2026 Example Ltd.' },
        });
        expect(Object.keys(sentPages[0].listings[0].screenshots)).toEqual(['APP_DESKTOP']);
        expect(builds).toEqual([]);
        expect(logs.map(upath.toUnix)).toEqual(expect.arrayContaining([
            "crossbind: App Store Connect's macOS listing changed in en-US, as store/app-store has it.",
            "crossbind: App Store Connect's copyright changed, as store/app-store has them.",
        ]));
    });
});
