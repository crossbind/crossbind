import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { PNG } from 'pngjs';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { HOST_IMPORT } from './appHostPackage.js';

const state = { config: {}, targets: [] };
vi.mock('../src/utils/appExtensions.js', async (importOriginal) => (await import('./ownTools.js')).default(importOriginal));
vi.mock('../src/state/index.js', () => ({ default: state }));
// The test's config stands for crossbind.config.js's export, which an extension's api shows.
vi.mock('../src/state/loadConfig.js', async (importOriginal) => ({ ...await importOriginal(), exportOf: (config) => config }));
// xcodebuild's archive and upload, which go as `store` says, and the teams Xcode is signed in to, one list per look.
const store = {};
vi.mock('../../../extensions/app-store/src/appStoreConnect.js', () => ({
    archiveIosApp: (api, project, options) => {
        store.archives.push({ project, ...options });
        const failure = store.archiveFailures.shift();
        if (failure) throw failure;
        return '/build/app-store/demo.xcarchive';
    },
    archivedBinary: (api, archive) => `${archive}/Products/Applications/demo.app/demo`,
    archivedPrivacy: () => ({}),
    archivedTargets: () => store.targets,
    addDsyms: (archive, dsyms) => store.dsyms.push([archive, dsyms]),
    uploadIosArchive: (api, archive, options) => {
        store.uploads.push({ archive, ...options });
        const failure = store.uploadFailures.shift();
        if (failure) throw failure;
    },
}));
vi.mock('../../../extensions/app/src/actions/xcodebuild.js', () => ({
    xcodebuild: () => '',
    xcodeTeams: () => (store.teams.length > 1 ? store.teams.shift() : store.teams[0]),
}));
// App Store Connect's API, which the steps of a submission to App Review go through as `review` says.
const review = {};
vi.mock('../../store-kit/app-store/appStoreApi.js', () => ({ appStoreCaller: (key) => ({ key }) }));
vi.mock('../../store-kit/app-store/appStoreRelease.js', async (importOriginal) => ({
    ...await importOriginal(),
    appStoreApp: async (call, bundleId) => {
        review.steps.push(['app', call.key.keyId, bundleId]);
        return 'A1';
    },
    releaseVersion: async (call, options) => {
        review.steps.push(['release', options]);
        return review.result;
    },
}));
vi.mock('../../../extensions/app/src/utils/hermes.js', async (importOriginal) => ({ ...await importOriginal(), resolveHermesDsym: async () => '/hermes/hermesvm.framework.dSYM' }));
// What the archived app calls without a reason, one answer per archive.
const scan = {};
vi.mock('../src/utils/requiredReasonApis.js', () => ({
    unreasonedImports: (binary) => {
        scan.binaries.push(binary);
        return scan.answers.shift() ?? [];
    },
}));
// The user at the terminal, if there is one, typing these lines and answering these yeses and nos.
const terminal = {};
vi.mock('../src/utils/ask.js', () => ({
    hasTerminal: () => terminal.isThere,
    askLine: async () => terminal.lines.shift() ?? '',
    askYesNo: async () => terminal.yes.shift() ?? true,
}));
const saved = {};
vi.mock('../src/utils/systemConfig.js', () => ({ default: () => ({ ...saved }), updateSystemConfig: (values) => Object.assign(saved, values) }));
const opened = [];
vi.mock('../src/utils/openUrl.js', () => ({ default: (url) => opened.push(url) }));

const { default: runPublish } = await import('../../../extensions/app/src/actions/publish.js');
const listedStore = await (await import('./ownTools.js')).listedOwn('app-store');
const { default: release } = await import('../../../extensions/app/src/actions/release.js');

const hostPlatform = Object.getOwnPropertyDescriptor(process, 'platform');
const TEAM = { id: 'ABCDE12345', name: 'Ada Ltd' };
let base;
let printed;
let warned;
// The tool builds the app as the plugin does: its Xcode project, and where it went.
const vite = {};
async function runBuild(args, env) {
    Object.assign(vite, { args, env, runs: vite.runs + 1 });
    if (vite.exitCode) return vite.exitCode;
    fs.mkdirSync(state.config.paths.build, { recursive: true });
    fs.writeFileSync(path.join(state.config.paths.build, 'app-outputs.json'), JSON.stringify({ ios: { project: path.join(base, 'dist', 'demo-ios') } }));
    return 0;
}
const publish = () => runPublish(['app-store', '--mode', 'production'], { platform: 'ios', runBuild });
const xcodebuildFailure = (message, { isMendable = true, page = null } = {}) => Object.assign(new Error(message), { isMendable, page });

beforeEach(() => {
    base = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-publish-ios-'));
    Object.defineProperty(process, 'platform', { ...hostPlatform, value: 'darwin' });
    state.config = {
        general: { name: 'demo' },
        app: { id: 'dev.example.demo', icon: 'icon.png', encryption: false },
        extensions: [listedStore],
        package: { version: '1.2.3' },
        paths: { project: base, build: path.join(base, '.crossbind', 'build') },
        system: { XCODE_DEVELOPMENT_TEAM: TEAM.id },
    };
    Object.assign(store, { archives: [], archiveFailures: [], dsyms: [], uploads: [], uploadFailures: [], teams: [[TEAM]], targets: [] });
    Object.assign(scan, { binaries: [], answers: [] });
    Object.assign(review, { steps: [], result: { build: '42', listed: ['en-US'], settled: [] } });
    Object.assign(terminal, { isThere: false, lines: [], yes: [] });
    Object.keys(saved).forEach((key) => delete saved[key]);
    opened.length = 0;
    Object.assign(vite, { args: null, env: null, runs: 0, exitCode: 0 });
    printed = [];
    warned = [];
    vi.spyOn(console, 'log').mockImplementation((line) => printed.push(line));
    vi.spyOn(console, 'warn').mockImplementation((line) => warned.push(line));
    ['CROSSBIND_APP_BUILD_NUMBER', 'CROSSBIND_APPLE_API_KEY', 'CROSSBIND_APPLE_API_KEY_ID', 'CROSSBIND_APPLE_API_ISSUER'].forEach((name) => vi.stubEnv(name, ''));
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    Object.defineProperty(process, 'platform', hostPlatform);
    fs.rmSync(base, { recursive: true, force: true });
});

describe('publishing an iOS app', () => {
    test("builds the app, archives it, adds Hermes' dSYM and uploads it with Xcode's account, which numbers the build", async () => {
        await publish();

        expect(vite.args).toEqual(['--mode', 'production']);
        expect(vite.env.CROSSBIND_APP_PLATFORM).toBe('ios');
        const facts = { id: 'dev.example.demo', team: TEAM.id };
        expect(store.archives).toEqual([{ project: path.join(base, 'dist', 'demo-ios'), facts }]);
        expect(scan.binaries).toEqual(['/build/app-store/demo.xcarchive/Products/Applications/demo.app/demo']);
        expect(store.dsyms).toEqual([['/build/app-store/demo.xcarchive', ['/hermes/hermesvm.framework.dSYM']]]);
        expect(store.uploads).toEqual([{ archive: '/build/app-store/demo.xcarchive', team: TEAM.id, key: null, isBuildManaged: true, facts }]);
        const said = printed.join('\n');
        expect(said).toContain(`crossbind: publishing dev.example.demo 1.2.3 for iOS to App Store Connect for team ${TEAM.id}; building the app first.`);
        expect(said).toContain('crossbind: archiving the app, which takes a few minutes.');
        expect(said).toContain(`crossbind: uploading the app to App Store Connect for team ${TEAM.id} with Xcode's account, which signs it.`);
        expect(said).toContain('dev.example.demo 1.2.3, numbered by Xcode after the builds App Store Connect has of it, is on App Store Connect.');
        expect(warned).toEqual([]);
    });

    test('uploads with the API key the environment names, and keeps the build number CROSSBIND_APP_BUILD_NUMBER gave', async () => {
        const key = path.join(base, 'AuthKey_ABC123.p8');
        fs.writeFileSync(key, 'key');
        vi.stubEnv('CROSSBIND_APPLE_API_KEY', key);
        vi.stubEnv('CROSSBIND_APPLE_API_KEY_ID', 'ABC123');
        vi.stubEnv('CROSSBIND_APPLE_API_ISSUER', 'issuer-uuid');
        vi.stubEnv('CROSSBIND_APP_BUILD_NUMBER', '42');

        await publish();

        expect(store.uploads[0]).toMatchObject({ key: { key, keyId: 'ABC123', issuer: 'issuer-uuid' }, isBuildManaged: false });
        expect(printed.join('\n')).toContain('with the API key ABC123, which signs it.');
        expect(printed.join('\n')).toContain('the API key ABC123');
        expect(printed.join('\n')).toContain('dev.example.demo 1.2.3 (build 42) is on App Store Connect.');
    });

    test('builds on macOS alone', async () => {
        Object.defineProperty(process, 'platform', { ...hostPlatform, value: 'linux' });
        await expect(publish()).rejects.toThrow('iOS apps build and go to App Store Connect on macOS, with Xcode.');
    });

    test('refuses a build number neither store takes before the build, which takes minutes', async () => {
        vi.stubEnv('CROSSBIND_APP_BUILD_NUMBER', 'build-17');
        await expect(publish()).rejects.toThrow('crossbind: CROSSBIND_APP_BUILD_NUMBER "build-17" is no build number');
        expect(vite.runs).toBe(0);
    });

    test('uploads nothing when the build fails', async () => {
        vite.exitCode = 2;
        await expect(publish()).rejects.toMatchObject({ exitCode: 2, message: 'crossbind: the build ended with exit code 2, so nothing went to App Store Connect.' });
        expect(store.archives).toEqual([]);
    });
});

describe('publishing an iOS app without a terminal, as in CI', () => {
    test('names every missing piece at once, before the build', async () => {
        state.config.app = {};
        state.config.system = { XCODE_DEVELOPMENT_TEAM: '' };
        const failure = await publish().catch((error) => error);
        expect(failure.message.split('\n').map((line) => line.slice(0, 50))).toEqual([
            'crossbind: App Store Connect knows an app by its b',
            'crossbind: App Store Connect takes uploads from an',
            'crossbind: App Store Connect takes no iOS app with',
        ]);
        expect(vite.runs).toBe(0);
    });

    test('warns that App Store Connect asks about encryption for every build without app({ encryption }), and goes on', async () => {
        delete state.config.app.encryption;
        await publish();
        expect(warned.join('\n')).toContain('app({ encryption }) is not set, so App Store Connect asks whether this build uses encryption');
        expect(store.uploads).toHaveLength(1);
    });

    test('stops before the upload on required reason API the archived app calls without a reason', async () => {
        scan.answers.push([{ category: 'fileTimestamp', symbols: ['_fstat', '_stat'] }]);
        await expect(publish()).rejects.toThrow("this app calls fileTimestamp (_fstat, _stat) with no reason in its privacy manifest. Give app({ privacy }) Apple's reasons");
        expect(store.uploads).toEqual([]);
    });

    test("stops before the upload on required reason API an app extension calls without a reason in its target's manifest", async () => {
        store.targets = [{ name: 'clock', binary: '/build/clock.appex/clock', privacy: {} }];
        scan.answers.push([{ category: 'userDefaults', symbols: ['_NSUserDefaults'] }]);
        await expect(publish()).rejects.toThrow("the app's target clock calls userDefaults (_NSUserDefaults) with no reason in its privacy manifest. Its extension gives the target Apple's reasons in its privacy");
        expect(scan.binaries[0]).toBe('/build/clock.appex/clock');
        expect(store.uploads).toEqual([]);
    });

    test("stops on xcodebuild's failure", async () => {
        store.uploadFailures.push(xcodebuildFailure("crossbind: the upload failed; xcodebuild's log is /build/app-store/upload.log."));
        await expect(publish()).rejects.toThrow('crossbind: the upload failed');
        expect(store.uploads).toHaveLength(1);
    });
});

describe('publishing an iOS app on a terminal', () => {
    beforeEach(() => {
        terminal.isThere = true;
        fs.writeFileSync(upath.join(base, 'crossbind.config.js'), `${HOST_IMPORT}export default {\n    general: { name: 'demo' },\n    extensions: [app()],\n};\n`);
        fs.writeFileSync(path.join(base, 'icon.png'), PNG.sync.write(new PNG({ width: 4, height: 4 })));
    });

    test('asks for what is missing: the bundle id, the team Xcode is signed in to, the icon and the encryption', async () => {
        state.config.app = {};
        state.config.system = { XCODE_DEVELOPMENT_TEAM: '' };
        store.teams = [[], [TEAM]];
        terminal.lines = ['dev.example.guided', '', 'missing.png', 'icon.png', 'y'];

        await publish();

        const config = fs.readFileSync(path.join(base, 'crossbind.config.js'), 'utf8');
        ["id: 'dev.example.guided'", "icon: 'icon.png'", 'encryption: false'].forEach((option) => expect(config).toContain(option));
        expect(saved).toEqual({ XCODE_DEVELOPMENT_TEAM: TEAM.id });
        expect(store.archives[0].facts).toEqual({ id: 'dev.example.guided', team: TEAM.id });
        const said = printed.join('\n');
        expect(said).toContain('Xcode is signed in to no such team');
        expect(said).toContain(`app({ icon }) names ${(hostPlatform.value === 'win32' ? path.win32 : path.posix).join(base, 'missing.png')}, which does not exist.`);
    });

    test("asks for Apple's reasons for what the archived app calls, writes them into app({ privacy }) and builds again", async () => {
        scan.answers.push([{ category: 'fileTimestamp', symbols: ['_fstat'] }], []);
        terminal.lines = ['4', '2'];

        await publish();

        expect(fs.readFileSync(path.join(base, 'crossbind.config.js'), 'utf8')).toContain("privacy: { fileTimestamp: ['C617.1'] }");
        expect(vite.runs).toBe(2);
        expect(store.archives).toHaveLength(2);
        expect(store.uploads).toHaveLength(1);
        const said = printed.join('\n');
        expect(said).toContain('The app calls fileTimestamp API (_fstat).');
        expect(said).toContain("  2) C617.1 for the timestamps, size or other metadata of files in the app's container");
        expect(said).not.toContain('0A2A.1');
        expect(said).toContain('Name one or more of 1 to 3');
    });

    test('takes a team id typed where Xcode is signed in to none, and the one picked of several', async () => {
        state.config.system = { XCODE_DEVELOPMENT_TEAM: '' };
        store.teams = [[]];
        terminal.lines = ['ABC', 'fghij67890'];
        await publish();
        expect(saved).toEqual({ XCODE_DEVELOPMENT_TEAM: 'FGHIJ67890' });
        expect(printed.join('\n')).toContain('That is no team id, which is ten letters and digits.');

        state.config.system = { XCODE_DEVELOPMENT_TEAM: '' };
        store.teams = [[TEAM, { id: 'FGHIJ67890', name: 'Ada Lovelace' }]];
        terminal.lines = ['3', '1'];
        await publish();
        expect(saved).toEqual({ XCODE_DEVELOPMENT_TEAM: TEAM.id });
    });

    test('takes a yes or no alone for the encryption, a legal statement', async () => {
        delete state.config.app.encryption;
        terminal.lines = ['', 'n'];
        await publish();
        expect(fs.readFileSync(path.join(base, 'crossbind.config.js'), 'utf8')).toContain('encryption: true');
        expect(printed.join('\n')).toContain('Answer y or n.');
    });

    test('names the whole app({ privacy }) to set where the config has one already', async () => {
        state.config.app.privacy = { systemBootTime: ['35F9.1'] };
        scan.answers.push([{ category: 'fileTimestamp', symbols: ['_fstat'] }]);
        terminal.lines = ['2'];
        await expect(publish()).rejects.toThrow("crossbind: set app({ privacy: { systemBootTime: ['35F9.1'], fileTimestamp: ['C617.1'] } }) in crossbind.config.js in place of the app({ privacy }) there");
        expect(store.uploads).toEqual([]);
    });

    test('opens the page that mends a failed upload, and uploads again once Enter is pressed', async () => {
        store.uploadFailures.push(xcodebuildFailure('crossbind: App Store Connect has no app dev.example.demo', { page: 'https://appstoreconnect.apple.com/apps' }));
        await publish();
        expect(opened).toEqual(['https://appstoreconnect.apple.com/apps']);
        expect(store.uploads).toHaveLength(2);
        expect(store.archives).toHaveLength(1);
        const said = printed.join('\n');
        expect(said).toContain('App Store Connect has no app dev.example.demo');
        expect(said).toContain('crossbind: trying again, which can take a few minutes.');
    });

    test('stops at a failure no cause the user mends explains', async () => {
        store.archiveFailures.push(xcodebuildFailure("crossbind: the archive failed; xcodebuild's log is /build/app-store/archive.log.", { isMendable: false }));
        await expect(publish()).rejects.toThrow('crossbind: the archive failed');
        expect(store.archives).toHaveLength(1);
        expect(store.uploads).toEqual([]);
    });
});

describe("an iOS app's release to App Review", () => {
    const releaseIos = (rollout = null) => release(['app-store'], { platform: 'ios', rollout });
    let key;

    beforeEach(() => {
        key = upath.join(base, 'AuthKey_ABC123DEFG.p8');
        fs.writeFileSync(key, 'key');
        vi.stubEnv('CROSSBIND_APPLE_API_KEY', key);
        vi.stubEnv('CROSSBIND_APPLE_API_ISSUER', 'issuer-uuid');
    });

    test('hands App Review the build TestFlight has with the listing, in phases with --rollout, and builds nothing', async () => {
        fs.mkdirSync(upath.join(base, 'store', 'app-store', 'en-US'), { recursive: true });
        fs.writeFileSync(upath.join(base, 'store', 'app-store', 'en-US', 'release_notes.txt'), 'Fixes.');

        await releaseIos('10');

        expect(review.steps).toEqual([
            ['app', 'ABC123DEFG', 'dev.example.demo'],
            ['release', {
                appId: 'A1', versionString: '1.2.3', listings: [{ locale: 'en-US', info: {}, version: { whatsNew: 'Fixes.' }, screenshots: {} }], settings: { categories: {}, review: {} }, isPhased: true, usesEncryption: false, platform: 'IOS',
            }],
        ]);
        expect(vite.runs).toBe(0);
        expect(store.uploads).toEqual([]);
        const said = printed.join('\n');
        expect(said).toContain('crossbind: handing dev.example.demo 1.2.3 for iOS to App Review, with the newest build of it App Store Connect has processed.');
        expect(upath.toUnix(said)).toContain("crossbind: App Store Connect's iOS listing changed in en-US, as store/app-store has it.");
        expect(said).toContain('crossbind: dev.example.demo 1.2.3 (build 42) for iOS went to App Review, to go out in phases over 7 days once approved; Apple mails as the review goes.');
    });

    test('takes an API key, named with what its listing has that App Store Connect takes none of, on any system', async () => {
        Object.defineProperty(process, 'platform', { ...hostPlatform, value: 'linux' });
        vi.stubEnv('CROSSBIND_APPLE_API_KEY', '');
        vi.stubEnv('CROSSBIND_APPLE_API_ISSUER', '');
        fs.mkdirSync(upath.join(base, 'store', 'app-store', 'en-US', 'screenshots', 'APP_IPHONE_67'), { recursive: true });
        fs.writeFileSync(upath.join(base, 'store', 'app-store', 'en-US', 'screenshots', 'APP_IPHONE_67', '1.png'), PNG.sync.write(new PNG({ width: 4, height: 4 }), { colorType: 2 }));
        const failure = await releaseIos().catch((error) => error);
        expect(upath.toUnix(failure.message).split('\n').map((line) => line.slice(0, 60))).toEqual([
            'crossbind: store/app-store/en-US/screenshots/APP_IPHONE_67/1',
            'crossbind: crossbind app release hands the version to App Re',
        ]);
        expect(review.steps).toEqual([]);

        fs.rmSync(upath.join(base, 'store'), { recursive: true });
        vi.stubEnv('CROSSBIND_APPLE_API_KEY', key);
        vi.stubEnv('CROSSBIND_APPLE_API_ISSUER', 'issuer-uuid');
        await releaseIos();
        expect(review.steps.at(-1)[1]).toMatchObject({ isPhased: false, listings: [] });
    });

    test('is none of an upload, which leaves App Review and the listing alone and names the release', async () => {
        fs.mkdirSync(upath.join(base, 'store', 'app-store', 'en-US'), { recursive: true });
        fs.writeFileSync(upath.join(base, 'store', 'app-store', 'en-US', 'notes.txt'), 'Fixes.');
        await publish();
        expect(review.steps).toEqual([]);
        expect(store.uploads).toHaveLength(1);
        expect(printed.join('\n')).toContain('crossbind app release app-store then hands it to App Review.');
    });
});
