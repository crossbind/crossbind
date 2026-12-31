import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { RUN_PORT, TEST_CLOUD, TEST_ID, TEST_UPDATES } from '../e2e/test-build.mjs';
import config from '../crossbind.config.js';

const APP = new URL('..', import.meta.url);
const PRODUCTION = { api: 'https://api.crossbind.dev', snapshots: 'https://snapshots.crossbind.run' };

test('only the Android app includes the Quest panel and the optional OpenXR features', () => {
    const extensions = platform => new Map(config.extensions({ platform }).map(item => [item.name, item]));
    const android = extensions('android');
    const openxr = android.get('openxr').gives['app:part'];
    assert.equal(android.get('quest').gives['app:part'].android.window.hybrid, true);
    assert.equal(openxr.options.handTracking, true);
    assert.equal(openxr.options.passthrough, true);
    for (const platform of ['ios', 'macos', 'windows', 'linux']) {
        const graph = extensions(platform);
        for (const name of ['quest', 'openxr']) assert.equal(graph.has(name), false, platform + ' ' + name);
    }
});

test('only the Android app has a package for TVs, which leaves out what is a headset\'s', () => {
    const partsOf = platform => Object.fromEntries(config.extensions({ platform }).map(({ name, gives }) => [name, gives?.['app:part']?.android]));
    const android = partsOf('android');
    const banner = readFileSync(new URL(android['android-tv'].tv.banner, APP));
    assert.deepEqual([banner.readUInt32BE(16), banner.readUInt32BE(20)], [320, 180]);
    assert.deepEqual([android.quest.tv, android.openxr.tv], [false, false]);
    for (const platform of ['ios', 'macos', 'windows', 'linux']) assert.equal(partsOf(platform)['android-tv'], undefined, platform);
});

// The config as a build reads it, in a process of its own with the environment given.
function configIn(env) {
    const script = `import config from './crossbind.config.js';
const extensions = config.extensions({ platform: process.env.CROSSBIND_APP_PLATFORM });
const part = name => extensions.find(extension => extension.name === name);
console.log(JSON.stringify({ app: part('app').options, extensions: extensions.map(({ name }) => name),
    xrPreview: !!part('openxr')?.options.preview,
    godot: part('godot')?.options,
    updates: part('updater')?.gives['app:part'].update,
    cloud: part('preview').gives['app:part'].options({ app: { version: '1.0.0' } }) }));`;
    const {
        CROSSBIND_APP_E2E, CROSSBIND_APP_GODOT, CROSSBIND_APP_PLATFORM, CROSSBIND_APP_PROJECTS, ...inherited
    } = process.env;
    return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script], {
        cwd: APP, env: { ...inherited, ...env }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'],
    }));
}

test('immersive project previews are available only on Android with Projects enabled', () => {
    const android = { CROSSBIND_APP_PLATFORM: 'android' };
    assert.equal(configIn(android).xrPreview, true);
    const restricted = configIn({ ...android, CROSSBIND_APP_PROJECTS: 'off' });
    assert.equal(restricted.xrPreview, false);
    assert.ok(restricted.extensions.includes('openxr'));
    assert.equal(configIn({ CROSSBIND_APP_PLATFORM: 'windows' }).xrPreview, false);
});

test("Godot's engine is only in an Android build that asks for it, whose previews open games in VR", () => {
    const android = { CROSSBIND_APP_PLATFORM: 'android' };
    assert.equal(configIn(android).godot, undefined);
    assert.equal(configIn({ ...android, CROSSBIND_APP_GODOT: '' }).godot, undefined);
    assert.deepEqual(configIn({ ...android, CROSSBIND_APP_GODOT: '1' }).godot, { vr: true, preview: true });
    assert.deepEqual(configIn({ ...android, CROSSBIND_APP_GODOT: '1', CROSSBIND_APP_E2E: '1' }).godot, { vr: false, preview: true });
    assert.deepEqual(configIn({ ...android, CROSSBIND_APP_GODOT: '1', CROSSBIND_APP_PROJECTS: 'off' }).godot, { vr: true, preview: false });
    assert.equal(configIn({ CROSSBIND_APP_PLATFORM: 'windows', CROSSBIND_APP_GODOT: '1' }).godot, undefined);
    assert.throws(() => configIn({ ...android, CROSSBIND_APP_GODOT: 'on' }), (error) => error.stderr.includes('CROSSBIND_APP_GODOT is 1 for a build with'));
});

test('the hybrid probe is enabled only in a dedicated Android test build', () => {
    const script = `import vite from './vite.config.js';
console.log(JSON.stringify([vite.define.__APP_XR__, vite.define.__APP_HYBRID_E2E__].map(value => JSON.parse(value))));`;
    const flags = (platform, test, probe) => JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script], {
        cwd: APP, encoding: 'utf8',
        env: { ...process.env, CROSSBIND_PLATFORM: platform, CROSSBIND_APP_E2E: test, CROSSBIND_APP_HYBRID_E2E: probe },
    }));
    assert.deepEqual(flags('android', '1', '1'), [true, true]);
    assert.deepEqual(flags('android', '0', '1'), [true, false]);
    assert.deepEqual(flags('android', '1', '0'), [true, false]);
    assert.deepEqual(flags('windows', '1', '1'), [false, false]);
});

test('CROSSBIND_APP_PROJECTS unset or empty is a build with Projects, off one without, and any other value stops the config naming off', () => {
    assert.equal(configIn({}).cloud.projects, undefined);
    assert.equal(configIn({ CROSSBIND_APP_PROJECTS: '' }).cloud.projects, undefined);
    assert.equal(configIn({ CROSSBIND_APP_PROJECTS: 'off' }).cloud.projects, false);
    for (const value of ['OFF', '0', 'false', 'on', ' off']) {
        assert.throws(() => configIn({ CROSSBIND_APP_PROJECTS: value }), (error) => error.stderr.includes(`CROSSBIND_APP_PROJECTS is off for a build without Projects, or unset for one with them, not ${JSON.stringify(value)}.`), value);
    }
});

test("a store's build and a test build, each with Projects and without: the cloud and the id as they are, and without Projects the camera alone listed", () => {
    for (const [env, cloud, id] of [[{}, PRODUCTION, 'dev.crossbind.lab'], [{ CROSSBIND_APP_E2E: '1' }, { api: TEST_CLOUD.cloud, snapshots: TEST_CLOUD.snapshots }, TEST_ID]]) {
        const withProjects = configIn(env);
        const withoutProjects = configIn({ ...env, CROSSBIND_APP_PROJECTS: 'off' });
        assert.deepEqual(withProjects.cloud, { ...cloud, version: '1.0.0' }, JSON.stringify(env));
        assert.deepEqual(withoutProjects.cloud, { ...cloud, version: '1.0.0', projects: false }, JSON.stringify(env));
        assert.equal(withProjects.app.id, id);
        assert.equal(withProjects.app.name, 'crossbind Lab');
        assert.equal(withoutProjects.app.name, withProjects.app.name);
        assert.equal(withoutProjects.app.id, id);
        assert.deepEqual(Object.keys(withProjects.app.permissions), ['camera', 'microphone', 'location']);
        assert.deepEqual(withoutProjects.app.permissions, { camera: withProjects.app.permissions.camera }, JSON.stringify(env));
        const rest = (app) => Object.fromEntries(Object.entries(app).filter(([key]) => key !== 'permissions'));
        assert.deepEqual(rest(withoutProjects.app), rest(withProjects.app), JSON.stringify(env));
    }
});

test("a build asks crossbind cloud's production service, and the run's test build alone the run's stand-in on this machine", () => {
    for (const env of [{}, { CROSSBIND_APP_E2E: '0' }, { CROSSBIND_APP_PLATFORM: 'ios' }, { CROSSBIND_APP_PLATFORM: 'android' }]) {
        assert.deepEqual(configIn(env).cloud, { ...PRODUCTION, version: '1.0.0' }, JSON.stringify(env));
    }
    for (const env of [{ CROSSBIND_APP_E2E: '1' }, { CROSSBIND_APP_E2E: '1', CROSSBIND_APP_PLATFORM: 'android' }]) {
        assert.deepEqual(configIn(env).cloud, { api: TEST_CLOUD.cloud, snapshots: TEST_CLOUD.snapshots, version: '1.0.0' }, JSON.stringify(env));
    }
    assert.match(TEST_CLOUD.cloud, /^http:\/\/127\.0\.0\.1:\d+$/);
    assert.doesNotMatch(readFileSync(new URL('crossbind.config.js', APP), 'utf8'), /127\.0\.0\.1|localhost|\[::1\]|loopback|cloud:/);
});

test("the app lists the camera, the microphone and the location with the texts the system shows, the camera's naming Learn's step", () => {
    const { app } = configIn({});
    const english = Object.fromEntries(Object.entries(app.permissions).map(([name, texts]) => [name, texts.en]));
    assert.deepEqual(english, {
        camera: 'Learn’s camera step takes one picture, and a project you open in crossbind Lab may use the camera. crossbind Lab asks you first.',
        microphone: 'A project you open in crossbind Lab may use the microphone. crossbind Lab asks you again for each project.',
        location: 'A project you open in crossbind Lab may use your location. crossbind Lab asks you again for each project.',
    });
});

test("a phone's system bars and launch screen show the page's own background in each theme", () => {
    const styles = readFileSync(new URL('src/styles.css', APP), 'utf8');
    const backgroundOf = (theme) => new RegExp(`\\[data-theme='${theme}'\\] \\{[^}]*--bg: (#[0-9a-f]{6});`).exec(styles)[1];
    assert.deepEqual(configIn({}).app.window.backgroundColor, { light: backgroundOf('light'), dark: backgroundOf('dark') });
});

test("a phone's tabs take the page's own accent in each theme", () => {
    const styles = readFileSync(new URL('src/styles.css', APP), 'utf8');
    const accentOf = (theme) => new RegExp(`\\[data-theme='${theme}'\\] \\{[^}]*--accent: (#[0-9a-f]{6});`).exec(styles)[1];
    const [, light, dark] = /ACCENT = Object\.freeze\(\{ light: '(#[0-9a-f]{6})', dark: '(#[0-9a-f]{6})' \}\)/.exec(readFileSync(new URL('src/phone.js', APP), 'utf8'));
    assert.deepEqual({ light, dark }, { light: accentOf('light'), dark: accentOf('dark') });
});

test('the app is dev.crossbind.lab, sandboxed on macOS, and private for good', () => {
    const { app } = configIn({});
    assert.equal(app.id, 'dev.crossbind.lab');
    assert.equal(configIn({ CROSSBIND_APP_PLATFORM: 'android' }).app.id, 'dev.crossbind.lab');
    assert.equal(app.macos.sandbox, true);
    // Handoff's activities and a phone's shortcuts come to an app that lists them alone.
    const { extensions } = configIn({});
    assert.deepEqual(extensions.filter((name) => ['activities', 'shortcuts'].includes(name)), []);
    const manifest = JSON.parse(readFileSync(new URL('package.json', APP), 'utf8'));
    assert.equal(manifest.private, true);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
});

test("the stores update the app itself, and crossbind its page: each platform's from crossbind's own address, by a key of its own", () => {
    for (const CROSSBIND_APP_PLATFORM of ['android', 'ios', 'macos', 'windows', 'linux']) {
        const { updates } = configIn({ CROSSBIND_APP_PLATFORM });
        assert.deepEqual(Object.keys(updates), ['pageUrl', 'publicKey'], CROSSBIND_APP_PLATFORM);
        assert.match(updates.pageUrl, /^https:\/\/[a-z]+\.crossbind\.dev\/lab\/\{platform\}-\{native\}\.page-update$/);
        assert.equal(Buffer.from(updates.publicKey, 'base64').length, 32, `the key is ${JSON.stringify(updates.publicKey)}: crossbind key create updater makes the pair`);
        assert.notEqual(updates.publicKey, TEST_UPDATES.publicKey);
    }
});

test("a test build takes its updates from the run alone, by a key that signs nothing else", () => {
    assert.deepEqual(configIn({ CROSSBIND_APP_E2E: '1' }).updates, TEST_UPDATES);
    assert.match(TEST_UPDATES.pageUrl, new RegExp(`^http://127\\.0\\.0\\.1:${RUN_PORT}/updates/`));
});

test("the app tells App Store Connect it uses the system's encryption alone, so that no upload asks again", () => {
    assert.equal(configIn({}).app.encryption, false);
});

test("the run's test build is an app of its own beside the app: its package, its data and its token's item are its own", () => {
    for (const env of [{ CROSSBIND_APP_E2E: '1' }, { CROSSBIND_APP_E2E: '1', CROSSBIND_APP_PLATFORM: 'ios' }]) {
        assert.equal(configIn(env).app.id, TEST_ID, JSON.stringify(env));
    }
    assert.equal(TEST_ID, 'dev.crossbind.lab.e2e');
});
