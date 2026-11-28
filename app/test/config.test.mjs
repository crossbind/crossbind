import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const APP = new URL('..', import.meta.url);
const PRODUCTION = { api: 'https://api.crossbind.dev', snapshots: 'https://snapshots.crossbind.dev' };

// The config as a build reads it, in a process of its own with the environment given.
function configIn(env) {
    const script = `import config from './crossbind.config.js';
const preview = config.extensions.find((extension) => extension.name === 'preview');
console.log(JSON.stringify({ app: config.app, cloud: preview.fromApp({ app: { version: '1.0.0' } }) }));`;
    const { CROSSBIND_APP_E2E, CROSSBIND_APP_PLATFORM, ...inherited } = process.env;
    return JSON.parse(execFileSync(process.execPath, ['--input-type=module', '-e', script], { cwd: APP, env: { ...inherited, ...env }, encoding: 'utf8' }));
}

test("a build asks crossbind cloud's production service, the app's own run's as well: the config names no cloud on this machine", () => {
    for (const env of [{}, { CROSSBIND_APP_E2E: '1' }, { CROSSBIND_APP_PLATFORM: 'ios' }]) {
        assert.deepEqual(configIn(env).cloud, { ...PRODUCTION, version: '1.0.0' }, JSON.stringify(env));
    }
    assert.doesNotMatch(readFileSync(new URL('crossbind.config.js', APP), 'utf8'), /127\.0\.0\.1|localhost|\[::1\]|loopback|cloud:/);
});

test('the app lists the camera, the microphone and the location with the texts the system shows, or no project is ever asked', () => {
    const { app } = configIn({});
    assert.deepEqual(Object.keys(app.permissions), ['camera', 'microphone', 'location']);
    for (const [kind, text] of Object.entries(app.permissions)) {
        assert.match(text, new RegExp(`^A project you open in crossbind may use (the )?(your )?${kind}\\. crossbind asks you again for each project\\.$`));
    }
});

test("a phone's system bars and launch screen show the page's own background in each theme", () => {
    const styles = readFileSync(new URL('src/styles.css', APP), 'utf8');
    const backgroundOf = (theme) => new RegExp(`\\[data-theme='${theme}'\\] \\{[^}]*--bg: (#[0-9a-f]{6});`).exec(styles)[1];
    assert.deepEqual(configIn({}).app.window.backgroundColor, { light: backgroundOf('light'), dark: backgroundOf('dark') });
});

test('the app is dev.crossbind.app, sandboxed on macOS, with no updater, and private for good', () => {
    const { app } = configIn({});
    assert.equal(app.id, 'dev.crossbind.app');
    assert.equal(app.macos.sandbox, true);
    assert.deepEqual(app.without, ['updater', 'activities', 'shortcuts']);
    const manifest = JSON.parse(readFileSync(new URL('package.json', APP), 'utf8'));
    assert.equal(manifest.private, true);
    assert.match(manifest.version, /^\d+\.\d+\.\d+$/);
});
