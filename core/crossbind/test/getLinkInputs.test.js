import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const { state, appRustLibs } = vi.hoisted(() => ({ state: { config: {} }, appRustLibs: { current: [], asked: [] } }));

vi.mock('../src/actions/getDependLibs.js', () => ({ default: () => ['/deps/libz.a'] }));
vi.mock('../../../extensions/rust/src/appRustCrates.js', () => ({
    default: (...asked) => {
        appRustLibs.asked.push(asked);
        return appRustLibs.current;
    },
}));


const { default: getLinkInputs } = await import('../src/actions/getLinkInputs.js');
const { languageParams } = await import('../src/utils/languageInputs.js');

const target = { buildType: 'release', path: 'darwin-arm64-mt-release' };
const keepFlag = (name) => `KEEP:${name}`;

describe('getLinkInputs', () => {
    let work;

    const cargoDep = (name, libRs) => {
        const project = `${work}/${name}`;
        fs.mkdirSync(`${project}/crate/src`, { recursive: true });
        fs.writeFileSync(`${project}/crate/src/lib.rs`, libRs);
        return { export: { type: 'rust', options: { crate: 'crate' }, libName: [name] }, paths: { project } };
    };

    const withDepends = (depends) => {
        state.config.dependencyParameters = { getCmakeDepends: () => depends };
    };

    beforeEach(() => {
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-linkinputs-'));
        state.config = {
            export: {},
            general: { name: 'demo' },
            paths: { build: work, output: `${work}/out`, cache: `${work}/cache` },
            packages: { cargo: {} },
        };
        withDepends([]);
        appRustLibs.current = [];
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('ends with the project archive and its bridge, and wraps nothing else by default', () => {
        const inputs = getLinkInputs(state.config, target, { keepFlag });

        expect(inputs.libs).toEqual([
            '/deps/libz.a',
            `${work}/Source-Release/darwin-arm64-mt-release/libdemo.a`,
            `${work}/Bridge-Release/darwin-arm64-mt-release/libdemo.a`,
        ]);
        expect(inputs.wholeArchiveAll).toBe(false);
        expect([...inputs.wholeArchiveNames]).toEqual([]);
        expect(inputs.keepFlags).toEqual([]);
        expect(inputs.languageLink.isPresent).toBe(false);
    });

    test("links a library's own archive by the name its Source build gives it, its first libName", () => {
        state.config.library = { libName: ['matrix-lib'] };
        const wasm = { platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', path: 'wasm-wasm32-st-release' };
        fs.mkdirSync(`${work}/Source-Release/wasm-wasm32-st-release`, { recursive: true });
        fs.writeFileSync(`${work}/Source-Release/wasm-wasm32-st-release/libmatrix-lib.a`, '');

        expect(getLinkInputs(state.config, wasm, { keepFlag }).libs).toEqual([
            '/deps/libz.a',
            `${work}/Source-Release/wasm-wasm32-st-release/libmatrix-lib.a`,
            `${work}/Bridge-Release/wasm-wasm32-st-release/libdemo.a`,
        ]);
    });

    // No crate there reads as "none declared", and every crate bridge of the cache is pruned before the link.
    test("builds the app's Rust with the crates the project's graph declares to cargo, each as Cargo.toml takes it", () => {
        state.config.packages = {
            cargo: {
                uuid: { version: '1', features: ['v4'] }, geo: { version: '0.29', defaultFeatures: false }, wkt: '0.11', semver: { version: '1' },
            },
        };

        getLinkInputs(state.config, target, { keepFlag });

        expect(appRustLibs.asked.at(-1)).toEqual([target, `${work}/cache`, {
            uuid: '{ version = "1", features = ["v4"] }', geo: '{ version = "0.29", default-features = false }', wkt: '0.11', semver: '1',
        }]);
    });

    // An app host's bridges compile against another JSI than an addon's, into an archive of their own.
    test('ends with the bridge archive it is given', () => {
        const inputs = getLinkInputs(state.config, target, { keepFlag, bridge: 'AppBridge' });

        expect(inputs.libs.at(-1)).toBe(`${work}/AppBridge-Release/darwin-arm64-mt-release/libdemo.a`);
    });

    // A native executable binds nothing, so there is no bridge archive to link.
    test('can end with the project archive alone', () => {
        const inputs = getLinkInputs(state.config, target, { keepFlag, withBridge: false });

        expect(inputs.libs).toEqual([
            '/deps/libz.a',
            `${work}/Source-Release/darwin-arm64-mt-release/libdemo.a`,
        ]);
    });

    test('links the project archive kept in its cache when the build tree was cleaned', () => {
        const installed = `${work}/cache/prebuilt/darwin-arm64-mt-release/lib/libdemo.a`;
        fs.mkdirSync(path.dirname(installed), { recursive: true });
        fs.writeFileSync(installed, '');

        expect(getLinkInputs(state.config, target, { keepFlag }).libs[1]).toBe(installed);
    });

    test('keeps what the project and its dependencies ask to keep whole', () => {
        state.config.export.wholeArchive = true;
        withDepends([{ export: { wholeArchive: true, libName: ['gdal', 'proj'] }, paths: {} }]);

        const inputs = getLinkInputs(state.config, target, { keepFlag });

        expect(inputs.wholeArchiveAll).toBe(true);
        expect([...inputs.wholeArchiveNames]).toEqual(['gdal', 'proj']);
    });

    test('pins generated cargo bridges by symbol and loads hand-written ones whole', () => {
        withDepends([
            cargoDep('generated', 'pub fn add(a: i32, b: i32) -> i32 { a + b }\n'),
            cargoDep('manual', 'embind_rs::bindings! {}\n'),
        ]);

        const inputs = getLinkInputs(state.config, target, { keepFlag });

        expect(inputs.keepFlags).toEqual(['KEEP:crossbind_keep_generated']);
        expect([...inputs.wholeArchiveNames]).toEqual(['manual']);
        expect(inputs.languageLink.isPresent).toBe(true);
        expect(languageParams(inputs.languageLink)).toEqual(['-DCROSSBIND_LANGUAGE_KEEP=crossbind_keep_generated']);
        expect(languageParams({ archives: ['/a.a', '/b.a'], keep: [] })).toEqual(['-DCROSSBIND_LANGUAGE_LIBS=/a.a;/b.a']);
    });

    test('loads the app super-crate whole, ahead of the project archive', () => {
        appRustLibs.current = [`${work}/cache/libcrossbind_app_super.a`];

        const inputs = getLinkInputs(state.config, target, { keepFlag });

        expect(inputs.libs[1]).toBe(`${work}/cache/libcrossbind_app_super.a`);
        expect(inputs.languageLink.archives).toEqual([`${work}/cache/libcrossbind_app_super.a`]);
        expect([...inputs.wholeArchiveNames]).toEqual(['crossbind_app_super']);
        expect(inputs.languageLink.isPresent).toBe(true);
    });

    test('pins the app super-crate by symbol on Windows, where lld cannot load it whole', () => {
        appRustLibs.current = [`${work}/cache/libcrossbind_app_super.a`];

        const inputs = getLinkInputs(state.config, { ...target, platform: 'win32', path: 'win32-x64-mt-release' }, { keepFlag });

        expect(inputs.keepFlags).toEqual(['KEEP:crossbind_keep_crossbind_app_super']);
        expect([...inputs.wholeArchiveNames]).toEqual([]);
        expect(inputs.languageLink.isPresent).toBe(true);
    });
});
