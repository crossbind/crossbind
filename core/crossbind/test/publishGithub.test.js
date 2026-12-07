import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const state = { config: {}, targets: [] };
vi.mock('../src/utils/appExtensions.js', async (importOriginal) => (await import('./ownTools.js')).default(importOriginal));
vi.mock('../src/state/index.js', () => ({ default: state }));
// GitHub as the publisher sees it: the repository and token it finds, the release of the tag at each look, and what it
// is given.
const github = {};
const page = (id) => `https://github.com/demo/app/releases/${id}`;
vi.mock('../../../extensions/github/src/githubReleases.js', () => ({
    githubRepository: (packageJson, env) => (env ? 'demo/app' : github.repository),
    githubToken: () => github.token,
    githubCaller: () => async (method, route) => {
        github.asked.push(`${method} ${route}`);
        return { private: github.isPrivate };
    },
    releaseOf: async (call, tag) => {
        github.looked.push(tag);
        return github.releases.length > 1 ? github.releases.shift() : github.releases[0];
    },
    newRelease: async (call, options) => {
        github.made.push(options);
        return { id: 7, draft: true, assets: [], html_url: page('untagged-7') };
    },
    uploadAsset: async (call, release, file, name) => {
        github.uploads.push({ release: release.id, file: path.basename(file), name });
        return { name, browser_download_url: `https://github.com/demo/app/releases/download/v${state.config.package.version}/${name}` };
    },
    publishRelease: async (call, release) => {
        github.published.push(release.id);
        return { ...release, draft: false, html_url: page(`tag/v${state.config.package.version}`) };
    },
}));
vi.mock('../src/utils/ask.js', () => ({ hasTerminal: () => false }));

const { default: publish } = await import('../../../extensions/app/src/actions/publish.js');
const { default: release } = await import('../../../extensions/app/src/actions/release.js');
const { newUpdaterKey } = await import('../../../extensions/updater/src/update.js');
const { listedOwn } = await import('./ownTools.js');
const githubStore = await listedOwn('github');

const keys = newUpdaterKey();
const LATEST = 'https://github.com/demo/app/releases/latest/download/demo-{platform}-{arch}.update.json';
let base;
let printed;
let warned;
// The tool builds the desktop app as the plugin does: each arch's app, what installs it and, with a key, its update beside it.
const vite = {};
const UPDATE_PLATFORMS = { macos: 'darwin', linux: 'linux', windows: 'win32' };
async function runBuild(args, env) {
    Object.assign(vite, { env, runs: vite.runs + 1 });
    const dist = path.join(base, 'dist');
    const platform = env.CROSSBIND_APP_PLATFORM;
    const apps = (platform === 'macos' ? ['arm64'] : ['x64', 'arm64']).map((arch) => {
        const app = path.join(dist, platform === 'macos' ? 'demo.app' : `demo-${UPDATE_PLATFORMS[platform]}-${arch}`);
        fs.mkdirSync(app, { recursive: true });
        const installer = { macos: path.join(dist, 'demo.dmg'), linux: `${app}.deb`, windows: `${app}-setup.exe` }[platform];
        const kind = { macos: 'dmg', linux: 'deb', windows: 'nsis' }[platform];
        if (!vite.lacksInstaller) fs.writeFileSync(installer, 'installer');
        let update = [];
        if (env.CROSSBIND_UPDATER_PRIVATE_KEY && !vite.lacksUpdate) {
            const file = { macos: 'demo-darwin-arm64.app.zip', linux: `${path.basename(app)}.tar.gz`, windows: `${path.basename(app)}-setup.exe` }[platform];
            const manifest = path.join(dist, `demo-${UPDATE_PLATFORMS[platform]}-${arch}.update.json`);
            fs.writeFileSync(path.join(dist, file), 'update');
            fs.writeFileSync(manifest, JSON.stringify({ version: '1.2.3', file, signature: 's' }));
            update = [{ name: 'updater', files: [path.join(dist, file), manifest] }];
        }
        return {
            app, arch, installers: [...(vite.lacksInstaller ? [] : [{ name: kind, files: [installer] }, ...(vite.more?.(app, dist) ?? [])]), ...update],
        };
    });
    fs.mkdirSync(state.config.paths.build, { recursive: true });
    fs.writeFileSync(path.join(state.config.paths.build, 'app-outputs.json'), JSON.stringify({ [platform]: apps }));
    return 0;
}
// The app lists updater({ url, publicKey }), whose key the environment has unless isKeyless.
const withUpdater = async (url = LATEST, isKeyless = false) => {
    state.config.extensions = [githubStore, await listedOwn('updater', { url, publicKey: keys.publicKey })];
    if (!isKeyless) vi.stubEnv('CROSSBIND_UPDATER_PRIVATE_KEY', keys.privateKey);
};

beforeEach(() => {
    base = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-publish-github-'));
    state.config = {
        general: { name: 'demo' }, app: {}, extensions: [], package: { version: '1.2.3' }, paths: { project: base, build: path.join(base, '.crossbind', 'build') }, system: {},
    };
    state.config.extensions = [githubStore];
    Object.assign(github, {
        repository: 'demo/app', token: 'secret', isPrivate: false, releases: [null], asked: [], looked: [], made: [], uploads: [], published: [],
    });
    Object.assign(vite, {
        env: null, runs: 0, lacksInstaller: false, lacksUpdate: false, more: null,
    });
    printed = [];
    warned = [];
    vi.spyOn(console, 'log').mockImplementation((line) => printed.push(line));
    vi.spyOn(console, 'warn').mockImplementation((line) => warned.push(line));
    vi.stubEnv('CROSSBIND_UPDATER_PRIVATE_KEY', '');
    vi.stubEnv('GITHUB_SHA', 'abc123');
    vi.stubEnv('GITHUB_REPOSITORY', 'Demo/App');
    vi.stubEnv('GITHUB_TOKEN', 'secret');
});

afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    fs.rmSync(base, { recursive: true, force: true });
});

describe('a release on GitHub', () => {
    test("puts the version's draft out, with no build, and says where", async () => {
        github.releases = [{ id: 3, draft: true, assets: [], html_url: page('untagged-3') }];
        await release(['github'], { platform: 'linux' });
        expect(github.published).toEqual([3]);
        expect(vite.runs).toBe(0);
        expect(printed).toContain(`crossbind: demo/app's release v1.2.3 is out: ${page('tag/v1.2.3')}`);
    });

    test('says a release is out already, and names the upload where the version has none', async () => {
        github.releases = [{ id: 4, draft: false, assets: [], html_url: page('tag/v1.2.3') }];
        await release(['github'], { platform: 'linux' });
        expect(github.published).toEqual([]);
        expect(printed).toContain(`crossbind: demo/app's release v1.2.3 is out already: ${page('tag/v1.2.3')}`);
        github.releases = [null];
        await expect(release(['github'], { platform: 'linux' })).rejects
            .toThrow("crossbind: demo/app has no release v1.2.3: crossbind app upload github makes it a draft, with the app's installers.");
    });

    test('names the repository and the token it lacks at once, and stages no --rollout, as a release reaches every user', async () => {
        github.repository = null;
        github.token = null;
        const failure = await release(['github'], { platform: 'linux' }).catch((error) => error);
        expect(failure.message.split('\n').map((line) => line.slice(0, 50))).toEqual([
            'crossbind: GitHub Releases takes the app to a repo',
            'crossbind: GitHub takes a release from a token wit',
        ]);
        await expect(release(['github'], { platform: 'linux', rollout: '10' })).rejects
            .toThrow('crossbind: github puts the app out to every user at once, which --rollout 10 cannot stage: release github without --rollout.');
        expect(github.looked).toEqual([]);
    });
});

describe('publishing a desktop app to a GitHub release', () => {
    test("puts a macOS app's disk image under its platform and arch, its update and manifest, into a new draft the release puts out", async () => {
        await withUpdater();

        await publish(['github'], { platform: 'macos', runBuild });

        expect(vite.env.CROSSBIND_APP_PLATFORM).toBe('macos');
        expect(vite.env.GITHUB_TOKEN).toBeUndefined();
        expect(github.looked).toEqual(['v1.2.3', 'v1.2.3']);
        expect(github.made).toEqual([{ tag: 'v1.2.3', commit: 'abc123', isPrerelease: false }]);
        expect(github.uploads).toEqual([
            { release: 7, file: 'demo.dmg', name: 'demo-darwin-arm64.dmg' },
            { release: 7, file: 'demo-darwin-arm64.app.zip', name: 'demo-darwin-arm64.app.zip' },
            { release: 7, file: 'demo-darwin-arm64.update.json', name: 'demo-darwin-arm64.update.json' },
        ]);
        expect(github.published).toEqual([]);
        const said = printed.join('\n');
        expect(said).toContain("crossbind: publishing the macos app of 1.2.3 to demo/app's new draft release v1.2.3; building the app first.");
        expect(said).toContain(`crossbind: the macos app of 1.2.3 is on the draft release v1.2.3, which crossbind app release github puts out: ${page('untagged-7')}`);
        expect(warned).toEqual([]);
    });

    test("names each file of a macOS app's installers after the app, with its platform and arch, whatever the installer makes", async () => {
        vite.more = (app, dist) => [['pkg', 'demo.pkg'], ['archive', 'demo.app.tar.gz'], ['notes', 'notes.txt']].map(([name, file]) => {
            fs.writeFileSync(path.join(dist, file), name);
            return { name, files: [path.join(dist, file)] };
        });

        await publish(['github'], { platform: 'macos', runBuild });

        expect(github.uploads.map(({ name }) => name))
            .toEqual(['demo-darwin-arm64.dmg', 'demo-darwin-arm64.pkg', 'demo-darwin-arm64.app.tar.gz', 'demo-darwin-arm64-notes.txt']);
    });

    test("refuses an installer's file under the name of a macOS app's update, whose signature covers the update's own", async () => {
        await withUpdater();
        const dist = path.join(base, 'dist');
        vite.more = () => {
            fs.writeFileSync(path.join(dist, 'demo.app.zip'), 'zip');
            return [{ name: 'zip', files: [path.join(dist, 'demo.app.zip')] }];
        };

        // The publisher names each file as node:path resolves it, with Windows' backslashes there.
        const thrown = await publish(['github'], { platform: 'macos', runBuild }).catch((error) => error);
        expect(upath.toUnix(thrown.message)).toContain(`crossbind: ${upath.join(dist, 'demo.app.zip')} and ${upath.join(dist, 'demo-darwin-arm64.app.zip')} would both be demo-darwin-arm64.app.zip, of which a GitHub release holds one, so nothing went to GitHub Releases.`);
        expect(github.uploads).toEqual([]);
    });

    test('refuses two files a release would hold under one name, before any goes up', async () => {
        const dist = path.join(base, 'dist');
        vite.more = (app) => {
            const other = path.join(dist, 'other', `${path.basename(app)}.deb`);
            fs.mkdirSync(path.dirname(other), { recursive: true });
            fs.writeFileSync(other, 'deb');
            return [{ name: 'other-deb', files: [other] }];
        };

        const thrown = await publish(['github'], { platform: 'linux', runBuild }).catch((error) => error);
        expect(upath.toUnix(thrown.message)).toContain(`crossbind: ${upath.join(dist, 'demo-linux-x64.deb')} and ${upath.join(dist, 'other', 'demo-linux-x64.deb')} would both be demo-linux-x64.deb, of which a GitHub release holds one, so nothing went to GitHub Releases.`);
        expect([github.made, github.uploads]).toEqual([[], []]);
    });

    test("takes the draft another upload made during the build, and each arch's files go up", async () => {
        github.releases = [null, { id: 3, draft: true, assets: [], html_url: page('untagged-3') }];
        await publish(['github'], { platform: 'linux', runBuild });
        expect(github.made).toEqual([]);
        expect(github.uploads).toEqual([
            { release: 3, file: 'demo-linux-x64.deb', name: 'demo-linux-x64.deb' },
            { release: 3, file: 'demo-linux-arm64.deb', name: 'demo-linux-arm64.deb' },
        ]);
        expect(github.published).toEqual([]);
        expect(printed.join('\n')).toContain(`crossbind: the linux app of 1.2.3 is on the draft release v1.2.3, which crossbind app release github puts out: ${page('untagged-3')}`);
    });

    test("puts a Windows app's setup up once, as what installs it and as its update, into the version's draft", async () => {
        await withUpdater();
        github.releases = [{ id: 4, draft: true, assets: [], html_url: page('untagged-4') }];
        await publish(['github'], { platform: 'windows', runBuild });
        expect(github.uploads.map(({ name }) => name)).toEqual(['demo-win32-x64-setup.exe', 'demo-win32-x64.update.json', 'demo-win32-arm64-setup.exe', 'demo-win32-arm64.update.json']);
        expect(github.published).toEqual([]);
        expect(printed.join('\n')).toContain("crossbind: publishing the windows app of 1.2.3 to demo/app's draft release v1.2.3");
    });

    test('changes no release out already, before the build, or once another put it out during the build', async () => {
        const out = { id: 4, draft: false, assets: [], html_url: page('tag/v1.2.3') };
        const message = "crossbind: demo/app's release v1.2.3 is out already, and an upload changes nothing public: raise the version in package.json for the next release.";
        github.releases = [out];
        await expect(publish(['github'], { platform: 'linux', runBuild })).rejects.toThrow(message);
        expect(vite.runs).toBe(0);
        github.releases = [null, out];
        await expect(publish(['github'], { platform: 'linux', runBuild })).rejects.toThrow(message);
        expect(github.uploads).toEqual([]);
    });

    test("tags a new release at the workflow's commit where it is the repository's alone, and a prerelease of a prerelease's version", async () => {
        vi.stubEnv('GITHUB_REPOSITORY', 'demo/source');
        state.config.package.version = '1.2.3+build-5';
        await publish(['github'], { platform: 'linux', runBuild });
        expect(github.made).toEqual([{ tag: 'v1.2.3+build-5', commit: null, isPrerelease: false }]);
        expect(printed.join('\n')).toContain('crossbind: demo/app gets the tag v1.2.3+build-5 where it has none at its default branch, as it has no commit of this build\'s.');

        github.made = [];
        vi.stubEnv('GITHUB_REPOSITORY', 'demo/app');
        state.config.package.version = '1.2.3-beta.1';
        await publish(['github'], { platform: 'linux', runBuild });
        expect(github.made).toEqual([{ tag: 'v1.2.3-beta.1', commit: 'abc123', isPrerelease: true }]);
    });

    test('names every missing piece at once before the build: the repository, the token and the key updater() takes', async () => {
        await withUpdater(LATEST, true);
        github.repository = null;
        github.token = null;
        const failure = await publish(['github'], { platform: 'macos', runBuild }).catch((error) => error);
        expect(failure.message.split('\n').map((line) => line.slice(0, 50))).toEqual([
            'crossbind: GitHub Releases takes the app to a repo',
            'crossbind: GitHub takes a release from a token wit',
            'crossbind: updater() has the app update from where',
        ]);
        expect(vite.runs).toBe(0);
    });

    test('stops where the build made no installer, or no update updater() takes', async () => {
        await withUpdater();
        vite.lacksInstaller = true;
        await expect(publish(['github'], { platform: 'macos', runBuild })).rejects
            .toThrow(`crossbind: the build made no installer of ${path.join(base, 'dist', 'demo.app')}, so nothing went to GitHub Releases.`);
        fs.rmSync(path.join(base, 'dist'), { recursive: true });
        Object.assign(vite, { lacksInstaller: false, lacksUpdate: true });
        await expect(publish(['github'], { platform: 'macos', runBuild })).rejects
            .toThrow('which updater() takes, so nothing went to GitHub Releases.');
        expect(github.uploads).toEqual([]);
    });

    test('warns where an app would not update from the release: an updater elsewhere, a prerelease, or a private repository', async () => {
        await withUpdater('https://github.com/demo/app/releases/download/v1.0.0/demo-{platform}-{arch}.update.json');
        await publish(['github'], { platform: 'linux', runBuild });
        expect(warned).toEqual([`crossbind: updater's url is https://github.com/demo/app/releases/download/v1.0.0/demo-{platform}-{arch}.update.json, not ${LATEST}, so the app does not update from the newest of demo/app's releases.`]);

        warned = [];
        await withUpdater(LATEST.replace('demo/app', 'Demo/App'));
        state.config.package.version = '1.2.3-beta.1';
        github.isPrivate = true;
        await publish(['github'], { platform: 'linux', runBuild });
        expect(warned).toEqual([
            'crossbind: 1.2.3-beta.1 is a prerelease, which GitHub never makes the latest release, so no app updates to it.',
            "crossbind: demo/app is private, whose releases GitHub gives no app without a token, so none updates from them.",
        ]);
        expect(github.asked).toEqual(['GET ']);
    });
});
