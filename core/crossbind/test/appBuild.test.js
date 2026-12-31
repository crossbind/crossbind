import androidTV from '../../../extensions/android-tv/index.js';
import appOutput from '../../../extensions/app/index.js';
import upath from 'upath';
import {
    afterEach, describe, expect, test, vi,
} from 'vitest';

const { state } = vi.hoisted(() => ({ state: { config: { target: {} } } }));


const { default: isAppBuild } = await import('../src/utils/appBuild.js');
const { appApiHeader, compilesAsApp } = await import('../src/utils/appApiHeader.js');
const { loadAppHost } = await import('../src/utils/appProject.js');

const HOST_ROOT = upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'app');

const inProject = (output) => {
    state.config.extensions = [appOutput()];
    state.config.target = output ? { output } : {};
};

afterEach(() => vi.unstubAllEnvs());

describe('a run that builds an app', () => {
    test('is one that crossbind app starts, or that names the platform of an app', () => {
        inProject();

        expect(isAppBuild(state.config, { CROSSBIND_APP_BUILD: '1' })).toBe(true);
        expect(isAppBuild(state.config, { CROSSBIND_APP_PLATFORM: 'ios' })).toBe(true);
    });

    test('the app output supplies the host header only during its own compilation', async () => {
        inProject();
        expect(compilesAsApp(state.config, { platform: 'darwin', arch: 'arm64', forHost: true })).toBe(true);
        expect(compilesAsApp(state.config, { platform: 'wasm', arch: 'wasm32', forHost: true })).toBe(false);
        expect(isAppBuild(state.config, {})).toBe(false);
    });

    test('is any run of a project that is an app alone', () => {
        inProject('app');

        expect(isAppBuild(state.config, {})).toBe(true);
    });

    test('is no run of a bundler that nothing says builds an app, which builds for the browser', () => {
        inProject();
        expect(isAppBuild(state.config, {})).toBe(false);

        inProject('browser');
        expect(isAppBuild(state.config, {})).toBe(false);
    });
});

describe("a project's own native code", () => {
    test('compiles as an app in a run that builds one, on the platforms an app runs on alone', () => {
        inProject();
        vi.stubEnv('CROSSBIND_APP_BUILD', '1');

        expect(compilesAsApp(state.config, { platform: 'darwin', arch: 'arm64' })).toBe(true);
        expect(compilesAsApp(state.config, { platform: 'wasm', arch: 'wasm32' })).toBe(false);
    });

    test("compiles as an app for a TV's 32-bit code too, where the app has a package for TVs", () => {
        inProject('app');
        const television = { platform: 'android', arch: 'armeabi-v7a' };
        expect(compilesAsApp(state.config, television)).toBe(false);

        state.config.extensions = [appOutput(), androidTV({ banner: 'banner.png' })];
        expect(compilesAsApp(state.config, television)).toBe(true);
    });

    test('compiles for the browser in a run that builds no app', () => {
        inProject();
        vi.stubEnv('CROSSBIND_APP_BUILD', '');
        vi.stubEnv('CROSSBIND_APP_PLATFORM', '');

        expect(compilesAsApp(state.config, { platform: 'darwin', arch: 'arm64' })).toBe(false);
    });
});

describe("the header an app's native code compiles against", () => {
    test('names the host to add where the run has loaded none and the config lists none', () => {
        state.config = { target: {}, extensions: [] };

        expect(() => appApiHeader(state.config)).toThrow('crossbind add @crossbind/extension-app');
    });

    test("is the run's host's, also while a dependency built for the app holds the state with a config of its own", async () => {
        await loadAppHost([{ name: 'app', root: HOST_ROOT, host: async () => ({}) }]);
        state.config = { target: {}, extensions: [{ name: 'rust', root: '/elsewhere' }] };

        expect(appApiHeader(state.config)).toBe(`${HOST_ROOT}/cpp/include/crossbind/app.h`);
    });
});
