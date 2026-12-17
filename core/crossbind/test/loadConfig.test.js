import {
    describe, test, expect, beforeEach, afterEach, vi,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import loadConfig, { getFilledConfig, assertBinarySelection, exportOf } from '../src/state/loadConfig.js';
import { getOverrideKey, mergeBuildOverride } from '../src/utils/overrideDependency.js';
import logger from '../src/utils/logger.js';
import { HOST_IMPORT, writeAppHost } from './appHostPackage.js';
import { makeRoot, writeFiles, writePort } from './libraryTree.js';

describe('excludedDependencies', () => {
    let tmpDir;

    const project = (name) => {
        const dir = path.join(tmpDir, name);
        fs.mkdirSync(dir, { recursive: true });
        return dir;
    };

    const depNames = (cfg) => cfg.allDependencies.map((d) => d.general.name).sort();

    // app → geotiff → [z, jpeg, tiff]; each node gets a distinct project dir
    // because allDependencies dedupes by paths.project.
    const appTree = () => ({
        general: { name: 'app' },
        paths: { project: project('app') },
        dependencies: [
            {
                general: { name: 'geotiff' },
                paths: { project: project('geotiff') },
                dependencies: [
                    { general: { name: 'z' }, paths: { project: project('z') } },
                    { general: { name: 'jpeg' }, paths: { project: project('jpeg') } },
                    { general: { name: 'tiff' }, paths: { project: project('tiff') } },
                ],
            },
        ],
    });

    const fill = (config, exclude = []) => getFilledConfig(
        config,
        { isDepend: false, exclude, seen: new Set() },
    );

    beforeEach(() => {
        tmpDir = path.join(os.tmpdir(), `crossbind-exclude-${process.pid}-${Date.now()}`);
        fs.mkdirSync(tmpDir, { recursive: true });
    });

    afterEach(() => {
        if (tmpDir && fs.existsSync(tmpDir)) fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    test('keeps the licenses option a package gives, which the license files crossbind licenses writes read', () => {
        expect(fill({ ...appTree(), licenses: { sourceTag: 'v{version}' } }).licenses).toEqual({ sourceTag: 'v{version}' });
        expect(fill(appTree()).licenses).toEqual({});
        expect(() => fill({ ...appTree(), licenses: { sourceTag: 3 } })).toThrow('"licenses.sourceTag" must be a string');
    });

    test("keeps the bin map an app's config gives, which its command's npm package is made from", () => {
        const bin = { tools: { wordfreq: { kind: 'binary', publish: true } } };
        expect(fill({ ...appTree(), bin }).bin).toEqual(bin);
        expect(fill(appTree()).bin).toBeUndefined();
    });

    test('keeps every dependency when no exclude is given', () => {
        expect(depNames(fill(appTree()))).toEqual(['geotiff', 'jpeg', 'tiff', 'z']);
    });

    test('prunes a transitive dependency by general.name, keeping siblings and parent', () => {
        const cfg = fill(appTree(), ['z']);
        expect(depNames(cfg)).toEqual(['geotiff', 'jpeg', 'tiff']);
        expect(depNames(cfg)).not.toContain('z');
    });

    test('removes the excluded node from the nested tree, not just allDependencies', () => {
        const cfg = fill(appTree(), ['z']);
        const geotiff = cfg.dependencies.find((d) => d.general.name === 'geotiff');
        expect(geotiff.dependencies.map((d) => d.general.name).sort()).toEqual(['jpeg', 'tiff']);
    });

    test('excluding a parent drops its whole subtree', () => {
        const cfg = fill(appTree(), ['geotiff']);
        expect(depNames(cfg)).toEqual([]);
    });

    test('records every dependency name in seen for unmatched-exclude detection', () => {
        const seen = new Set();
        getFilledConfig(appTree(), { isDepend: false, exclude: [], seen });
        expect([...seen].sort()).toEqual(['geotiff', 'jpeg', 'tiff', 'z']);
    });

    test('matches by npm package name as an alias for general.name', () => {
        const zDir = project('z');
        fs.writeFileSync(
            path.join(zDir, 'package.json'),
            JSON.stringify({ name: '@crossbind/extension-zlib-wasm' }),
        );
        const config = {
            general: { name: 'app' },
            paths: { project: project('app') },
            dependencies: [
                { general: { name: 'z' }, paths: { project: zDir } },
                { general: { name: 'jpeg' }, paths: { project: project('jpeg') } },
            ],
        };
        expect(depNames(fill(config, ['@crossbind/extension-zlib-wasm']))).toEqual(['jpeg']);
    });

    test('matches by general.alias.package, the same handle imports use', () => {
        const config = {
            general: { name: 'app' },
            paths: { project: project('app') },
            dependencies: [
                {
                    general: { name: 'z', alias: { package: '@myorg/zlib' } },
                    paths: { project: project('z') },
                },
                { general: { name: 'jpeg' }, paths: { project: project('jpeg') } },
            ],
        };
        expect(depNames(fill(config, ['@myorg/zlib']))).toEqual(['jpeg']);
    });

    test("loadConfig links the libraries crossbind.config.js lists but those its without names", async () => {
        const root = makeRoot();
        writePort(root, 'zlib');
        writePort(root, 'jpeg');
        const appDir = upath.join(root, 'app');
        writeFiles(appDir, {
            'package.json': { name: 'app', version: '1.0.0' },
            'crossbind.config.mjs': "import zlib from '@t/port-zlib/crossbind.extension.js';\nimport jpeg from '@t/port-jpeg/crossbind.extension.js';\n"
                + "export default { general: { name: 'app' }, extensions: [zlib(), jpeg()], without: ['zlib'] };\n",
        });
        const cfg = await loadConfig(appDir);
        expect(depNames(cfg)).toEqual(['jpeg']);
        expect(cfg.excludedDependencies).toEqual(['zlib']);
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('loadConfig takes a library in without and overrides by its extension name, which its config may not have', async () => {
        const root = makeRoot();
        writePort(root, 'lerc', { libraryName: 'Lerc' });
        writePort(root, 'jpegturbo', { libraryName: 'jpeg' });
        writePort(root, 'zlib');
        const appDir = upath.join(root, 'app');
        writeFiles(appDir, {
            'package.json': { name: 'app', version: '1.0.0' },
            'crossbind.config.mjs': ['lerc', 'jpegturbo', 'zlib'].map((name) => `import ${name} from '@t/port-${name}/crossbind.extension.js';\n`).join('')
                + "export default { general: { name: 'app' }, extensions: [lerc(), jpegturbo(), zlib()], without: ['lerc'], overrides: { jpegturbo: { rebuild: true } } };\n",
        });
        const info = vi.spyOn(logger, 'info').mockImplementation(() => {});
        const cfg = await loadConfig(appDir);
        expect(depNames(cfg)).toEqual(['jpeg', 'zlib']);
        expect(cfg.allDependencies.find((d) => d.general.name === 'jpeg').rebuild).toBe(true);
        expect(info).not.toHaveBeenCalledWith(expect.stringContaining('name no library the project links'));
        info.mockRestore();
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("loadConfig says nothing of a name in without that is one of the host's own extensions, which it leaves out of an app", async () => {
        const root = makeRoot();
        writePort(root, 'zlib');
        const appDir = upath.join(root, 'app');
        writeFiles(upath.join(appDir, 'node_modules', '@crossbind', 'extension-app'), {
            'package.json': {
                name: '@crossbind/extension-app', version: '1.0.0', dependencies: { '@crossbind/extension-menu': '1.0.0', '@crossbind/core-embind-jsi': '1.0.0' }, crossbind: { extension: './crossbind.extension.js' },
            },
            'crossbind.extension.js': "export default () => ({ name: 'app', contract: 12, root: import.meta.dirname, host: async () => ({}) });\n",
        });
        writeFiles(appDir, {
            'package.json': { name: 'app', version: '1.0.0' },
            'crossbind.config.mjs': "import app from '@crossbind/extension-app/crossbind.extension.js';\n"
                + "import zlib from '@t/port-zlib/crossbind.extension.js';\n"
                + "const acme = { name: 'acme', contract: 11, root: import.meta.dirname, app: {} };\n"
                + "export default { general: { name: 'app' }, paths: { base: import.meta.dirname }, extensions: [app(), zlib(), acme], without: ['menu', 'nothing', 'acme'] };\n",
        });
        const info = vi.spyOn(logger, 'info').mockImplementation(() => {});
        await loadConfig(appDir);
        expect(info).toHaveBeenCalledWith('crossbind: overrides and without in crossbind.config.js name no library the project links: nothing. It links @t/port-zlib-wasm, zlib.');
        info.mockRestore();
        fs.rmSync(root, { recursive: true, force: true });
    });

    // gdal's descriptor with a feature its prebuilt is built without, asked as `asked`, beside the config's `rest`.
    const featuredApp = (asked, rest = '', { hasRecipe = true } = {}) => {
        const root = makeRoot();
        writePort(root, 'gdal');
        if (hasRecipe) writeFiles(upath.join(root, 'node_modules', '@t/port-gdal-wasm'), { 'crossbind.build.js': 'export default {};\n' });
        const appDir = upath.join(root, 'app');
        writeFiles(appDir, {
            'package.json': { name: 'app', version: '1.0.0' },
            'crossbind.config.mjs': "import gdal from '@t/port-gdal/crossbind.extension.js';\n"
                + "const jp2 = { getBuildParams: () => ['-DJP2=ON'] };\n"
                + `export default { general: { name: 'app' }, extensions: [{ ...gdal(), features: { jp2 }${asked ? `, options: { features: ${asked} }` : ''} }]${rest} };\n`,
        });
        return { root, appDir };
    };
    const gdalOf = (cfg) => cfg.allDependencies.find((d) => d.general.name === 'gdal');

    test("loadConfig builds a library from source where its features differ from its prebuilt's, keyed by them", async () => {
        const { root, appDir } = featuredApp("['jp2']");
        const info = vi.spyOn(logger, 'info').mockImplementation(() => {});
        const gdal = gdalOf(await loadConfig(appDir));
        info.mockRestore();

        expect(gdal.rebuild).toBe(true);
        expect(gdal.overrideBuild.features).toEqual({ jp2: true });
        expect(mergeBuildOverride({ getBuildParams: () => ['-DRECIPE'] }, gdal.overrideBuild).getBuildParams({}, {})).toEqual(['-DRECIPE', '-DJP2=ON']);
        expect(getOverrideKey(gdal)).not.toBe(getOverrideKey({ ...gdal, overrideBuild: { ...gdal.overrideBuild, features: { jp2: false } } }));
        fs.rmSync(root, { recursive: true, force: true });
    });

    test("loadConfig builds what the app overrides of a featured library over its features, and features alone override nothing", async () => {
        const own = ", overrides: { gdal: { getBuildParams: (base, ...rest) => [...base(...rest), '-DAPP=ON'] } }";
        const { root, appDir } = featuredApp("['jp2']", own);
        const info = vi.spyOn(logger, 'info').mockImplementation(() => {});
        const gdal = gdalOf(await loadConfig(appDir));
        expect(mergeBuildOverride({ getBuildParams: () => ['-DRECIPE'] }, gdal.overrideBuild).getBuildParams({}, {})).toEqual(['-DRECIPE', '-DJP2=ON', '-DAPP=ON']);
        fs.rmSync(root, { recursive: true, force: true });

        const defined = featuredApp(undefined, ", overrides: { gdal: { features: { gps: { getBuildParams: () => ['-DGPS=ON'] } } } }");
        const unasked = gdalOf(await loadConfig(defined.appDir));
        info.mockRestore();
        expect(unasked.rebuild).toBeFalsy();
        expect(unasked.overrideBuild).toBeUndefined();
        fs.rmSync(defined.root, { recursive: true, force: true });
    });

    test('loadConfig stops on a featured library whose package has no recipe to build it from source with', async () => {
        const { root, appDir } = featuredApp("['jp2']", '', { hasRecipe: false });
        const info = vi.spyOn(logger, 'info').mockImplementation(() => {});
        await expect(loadConfig(appDir)).rejects.toThrow(
            'crossbind: gdal: jp2 on needs gdal built from source, and @t/port-gdal-wasm has no recipe (crossbind.build.js) to build it with.',
        );
        info.mockRestore();
        fs.rmSync(root, { recursive: true, force: true });
    });

    test('loadConfig stops on dependencies, which extensions replaced', async () => {
        const appDir = project('app');
        fs.writeFileSync(upath.join(appDir, 'package.json'), '{ "name": "app" }');
        fs.writeFileSync(upath.join(appDir, 'crossbind.config.mjs'), 'export default { dependencies: [] };\n');
        await expect(loadConfig(appDir)).rejects.toThrow('crossbind: dependencies in crossbind.config.js is no longer read: list each library in extensions');
    });
});

describe('dependency replacement', () => {
    const fill = (config, replaces) => getFilledConfig(
        config,
        { isDepend: false, exclude: [], seen: new Set(), replaces },
    );

    test('replaces a dependency, keeping old identity and taking new implementation', () => {
        const app = {
            general: { name: 'app' },
            paths: { project: '/app' },
            dependencies: [{
                general: { name: 'gdal', alias: { package: '@crossbind/extension-gdal' } },
                paths: { project: '/old/gdal' },
                export: { libName: ['gdal'] },
            }],
        };
        const replaces = {
            '@crossbind/extension-gdal': {
                replace: {
                    general: { name: 'aaagdal' },
                    paths: { project: '/new/aaagdal' },
                    export: { libName: ['aaagdal'] },
                },
            },
        };

        const dep = fill(app, replaces).allDependencies[0];
        expect(dep.general.name).toBe('gdal');
        expect(dep.general.alias.package).toBe('@crossbind/extension-gdal');
        expect(dep.export.libName).toEqual(['gdal']);
        expect(dep.paths.project).toBe(upath.resolve('/new/aaagdal'));
    });

    test('leaves a dependency untouched when no replace entry matches', () => {
        const app = {
            general: { name: 'app' },
            paths: { project: '/app' },
            dependencies: [{ general: { name: 'gdal' }, paths: { project: '/old/gdal' } }],
        };
        const dep = fill(app, { proj: { replace: {} } }).allDependencies[0];
        expect(dep.paths.project).toBe(upath.resolve('/old/gdal'));
    });
});

describe('raw config isolation', () => {
    const fill = (config) => getFilledConfig(
        config,
        { isDepend: false, exclude: [], seen: new Set() },
    );

    // Raw crossbind.config modules are import singletons: mutating a filled node (e.g. the
    // rebuild-marker consumption setting paths.project) must never leak into the raw
    // config, or the next loadConfig in the same process refills from poisoned paths.
    test('mutating a filled dependency path does not poison the raw config', () => {
        const rawDep = { general: { name: 'z' }, paths: { project: '/pkg/zlib-wasm' } };
        const app = {
            general: { name: 'app' },
            paths: { project: '/app' },
            dependencies: [rawDep],
        };

        const first = fill(app).allDependencies[0];
        first.paths.project = '/app/.crossbind/deps/z';
        first.paths.output = '/app/.crossbind/deps/z/dist';

        expect(rawDep.paths.project).toBe('/pkg/zlib-wasm');
        expect(fill(app).allDependencies[0].paths.project).toBe(upath.resolve('/pkg/zlib-wasm'));
    });
});

describe('binary selection', () => {
    let tmpDir;

    beforeEach(() => {
        tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-binary-selection-'));
    });

    afterEach(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    const writeConfig = (fields) => {
        const config = { general: { name: 'app' }, paths: { project: tmpDir }, ...fields };
        fs.writeFileSync(path.join(tmpDir, 'crossbind.config.mjs'), `export default ${JSON.stringify(config)};\n`);
    };

    // Published port packages still carry it, and dependency builds load their configs as well.
    test('loadConfig keeps loading a config that sets export.bundle', async () => {
        const descriptor = writePort(tmpDir, 'dep');
        writeFiles(upath.join(tmpDir, 'node_modules', '@t/port-dep-wasm'), {
            'crossbind.config.js': "export default { general: { name: 'dep' }, paths: { config: import.meta.url }, export: { bundle: false } };\n",
        });
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `import dep from ${JSON.stringify(descriptor)};\nexport default { general: { name: 'app' }, extensions: [dep()] };\n`);
        const config = await loadConfig(tmpDir);
        expect(config.dependencies[0].export.bundle).toBe(false);
    });

    test('the project being built may not set export.bundle, which a build no longer reads', async () => {
        writeConfig({ export: { bundle: false } });
        const config = await loadConfig(tmpDir);
        expect(() => assertBinarySelection(config)).toThrow(/export\.bundle.*-e.*target\.runtimeEnv/);
    });

    test('accepts one known target.runtimeEnv, or none', () => {
        expect(() => assertBinarySelection({ export: {}, target: { runtimeEnv: 'node' } })).not.toThrow();
        expect(() => assertBinarySelection({ export: {}, target: { runtimeEnv: null } })).not.toThrow();
        expect(() => assertBinarySelection({ export: {}, target: {} })).not.toThrow();
    });

    test('rejects an unknown or list-valued target.runtimeEnv', () => {
        expect(() => assertBinarySelection({ export: {}, target: { runtimeEnv: ['node'] } }))
            .toThrow(/target\.runtimeEnv must be one of browser, edge, node/);
        expect(() => assertBinarySelection({ export: {}, target: { runtimeEnv: 'deno' } }))
            .toThrow(/target\.runtimeEnv must be one of/);
    });
});

describe('extensions', () => {
    let project;

    beforeEach(() => {
        project = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-extensions-config-'));
        fs.mkdirSync(path.join(project, 'clipboard'));
    });

    afterEach(() => {
        fs.rmSync(project, { recursive: true, force: true });
    });

    const fill = (extensions) => getFilledConfig(
        { general: { name: 'app' }, paths: { project }, extensions },
        { isDepend: false, exclude: [], seen: new Set() },
    );

    test('are what an app builds in beside its host\'s own, checked as the config loads', () => {
        const root = path.join(project, 'clipboard');
        expect(fill([{ contract: 11, name: 'clipboard', root, app: {} }]).extensions).toEqual([{ name: 'clipboard', root, app: {} }]);
        expect(fill(undefined).extensions).toEqual([]);
        expect(() => fill([{ loadConfig: { after: () => {} } }])).toThrow('crossbind: extensions[0] has the hooks loadConfig, which crossbind no longer runs');
        expect(() => fill({ name: 'clipboard' })).toThrow('crossbind: "extensions" must be a list of extensions');
    });

    test('leave out those without names, as a store whose build leaves out updater does', () => {
        const root = upath.join(project, 'clipboard');
        const listed = [{ contract: 11, name: 'clipboard', root, app: {} }, { contract: 11, name: 'updater', root, app: {} }];
        const filled = getFilledConfig(
            { general: { name: 'app' }, paths: { project }, extensions: listed, without: ['updater', 'Lerc'] },
            { isDepend: false, exclude: [], seen: new Set() },
        );
        expect(filled.extensions.map(({ name }) => name)).toEqual(['clipboard']);
    });

    test("take app()'s options of crossbind's and those an extension it lists reads, and stop on any other", () => {
        const root = upath.join(project, 'clipboard');
        const fillApp = (app, extensions = []) => getFilledConfig(
            { general: { name: 'app' }, paths: { project }, app, extensions },
            { isDepend: false, exclude: [], seen: new Set() },
        ).app;
        const app = {
            build: ['node', 'build.mjs'], category: 'utilities', copyright: '2026 Example', encryption: false, fileTypes: [], files: [], icon: 'icon.png',
            id: 'com.example.app', installers: [], ios: {}, jobs: { workers: 2, maxOutstanding: 4, bufferBudgetBytes: 33554432 },
            links: [], macos: {}, name: 'App', permissions: {}, privacy: {}, stores: [], team: 'ABCDE12345',
            urlSchemes: [], window: {},
        };
        expect(fillApp(app)).toEqual(app);
        expect(fillApp({ flags: { beta: true } }, [{ contract: 11, name: 'clipboard', root, app: {}, reads: ['flags.beta'] }])).toEqual({ flags: { beta: true } });
        expect(() => fillApp({ updater: {} })).toThrow(
            `crossbind: app({ updater }) in crossbind.config.js is none of app's options, nor one an extension it lists reads: app takes ${Object.keys(app).join(', ')}. An extension takes its own options in its call, as extensions: [acme({ … })].`,
        );
        // The options of the host's extensions are their calls', as shell({ openPath }).
        for (const key of ['openPath', 'navigation', 'singleInstance', 'windows', 'activityTypes', 'shortcutItems']) {
            expect(() => fillApp({ [key]: {} })).toThrow(`crossbind: app({ ${key} }) in crossbind.config.js is none of app's options`);
        }
        expect(() => fillApp({ without: ['menu'] }))
            .toThrow('crossbind: app({ without }) in crossbind.config.js is no longer read: name what to leave out in without, beside the libraries it leaves out.');
    });

    // A language that builds packages, as rust({ crate: '.' }) makes its config one of rust's.
    const toy = {
        name: 'toy', files: ['toy'], schemes: [], surface: () => '', link: () => ({}), isPackage: (options) => options?.crate !== undefined,
    };
    const toyOf = (options) => ({
        contract: 11, name: 'toy', root: upath.join(project, 'clipboard'), language: toy, ...(options ? { options } : {}),
    });
    const fillDep = (config) => getFilledConfig({ general: { name: 'dep' }, paths: { project }, ...config }, { isDepend: true, exclude: [], seen: new Set() });

    test("make a package the language's its config lists it with, with the options it was listed with", () => {
        const pkg = fill([toyOf({ crate: '.' })]);
        expect(pkg.export.type).toBe('toy');
        expect(pkg.export.options).toEqual({ crate: '.' });
        expect(fill([toyOf()]).export.type).toBe('cmake');
    });

    test("of a dependency serve its own build alone, and the export.type a language says stops written", () => {
        const dep = fillDep({ extensions: [toyOf({ crate: '.' })] });
        expect(dep.export.type).toBe('toy');
        expect(dep.extensions).toEqual([]);
        expect(() => fillDep({ export: { type: 'cargo' } })).toThrow(
            "crossbind: dep's export.type 'cargo' is no longer read: a package another language builds lists that language's extension in extensions, with what makes the package its own.",
        );
        expect(() => fillDep({ export: { type: 'cmake' }, extensions: [toyOf({ crate: '.' })] })).toThrow(
            'crossbind: dep is built by toy, as its extensions say: remove export.type.',
        );
    });
});

describe('specs.cmake shape', () => {
    const fill = (specs) => getFilledConfig(
        { general: { name: 'app' }, paths: { project: '/app' }, targetSpecs: [{ platform: 'wasm', specs }] },
        { isDepend: false, exclude: [], seen: new Set() },
    );

    test('rejects an array of configure flags and points to getBuildParams', () => {
        expect(() => fill({ cmake: ['-DFOO=ON'] })).toThrow(/specs\.cmake.*compileOptions.*getBuildParams/);
    });

    test('accepts the compileOptions object', () => {
        expect(() => fill({ cmake: { compileOptions: ['-O3', '-DFOO=1'] } })).not.toThrow();
    });
});

describe("a publisher's changes to the config", () => {
    let tmpDir;
    // An app's config, which lists the app host with the settings given.
    const appConfig = (settings) => `${HOST_IMPORT}export default { general: { name: 'app' }, paths: { project: ${JSON.stringify(tmpDir)} }, extensions: [app(${JSON.stringify(settings)})] };\n`;

    beforeEach(() => {
        tmpDir = fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-config-changes-')));
        writeAppHost(tmpDir);
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), appConfig({ name: 'Demo', links: ['example.com/notes'], window: { width: 800 } }));
    });

    afterEach(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    test('come with extensions of one name each, whatever each gives', async () => {
        const store = `{ name: 'store', contract: 11, root: ${JSON.stringify(tmpDir)}, publisher: { platform: 'android', upload: async () => {} } }`;
        fs.writeFileSync(path.join(tmpDir, 'crossbind.config.mjs'), `export default { general: { name: 'app' }, paths: { project: ${JSON.stringify(tmpDir)} }, extensions: [${store}, ${store}] };\n`);
        await expect(loadConfig(tmpDir)).rejects.toThrow('crossbind: "extensions" lists two extensions named store.');
    });

    // A package crossbind builds from source loads as the project it then is, so the developer of the app that
    // depends on it reads whose config still has the key.
    test('a declaration under a key it once had is refused with the config that holds it and the call that takes it', async () => {
        const written = (key) => `{ general: { name: 'app' }, paths: { project: ${JSON.stringify(tmpDir)} }, ${key} }`;
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `export default ${written("cargoDependencies: { uuid: '1' }")};\n`);
        await expect(loadConfig(tmpDir)).rejects.toThrow(`crossbind: cargoDependencies in ${tmpDir}/crossbind.config is no longer read: write cargo({ … }) in extensions instead, with what it held.`);

        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `export default ${written("packages: { conan: { zlib: '1.3.2' }, cargo: { uuid: '1' } }")};\n`);
        await expect(loadConfig(tmpDir, undefined, { isFresh: true })).rejects.toThrow(`crossbind: packages in ${tmpDir}/crossbind.config is no longer read: write conan({ … }) and cargo({ … }) in extensions instead, each with what packages held for it.`);
    });

    test("a C and C++ key it once had is refused, naming cpp's call that takes it", async () => {
        const refused = async (keys, message) => {
            fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `export default { general: { name: 'app' }, ${keys} };\n`);
            await expect(loadConfig(tmpDir, undefined, { isFresh: true })).rejects.toThrow(message);
        };
        const cpp = "in extensions, with cpp from '@crossbind/extension-cpp/crossbind.extension.js' (crossbind add @crossbind/extension-cpp).";
        const project = `project: ${JSON.stringify(tmpDir)}`;
        await refused(`paths: { ${project}, header: ['include'] }`, `crossbind: paths.header in ${tmpDir}/crossbind.config is cpp's now: give it as cpp({ paths: { header } }) ${cpp}`);
        await refused(`paths: { ${project} }, types: true`, `crossbind: types in ${tmpDir}/crossbind.config is cpp's now: give it as cpp({ types }) ${cpp}`);
        await refused(`paths: { ${project} }, export: { bindings: { headers: ['@crossbind/extension-zlib'] } }`, `crossbind: export.bindings.headers in ${tmpDir}/crossbind.config is cpp's now: give it as cpp({ bindings: { headers } }) ${cpp}`);
        await refused(`paths: { ${project} }, export: { headerPrelude: ['cpl_port.h'] }`, `crossbind: export.headerPrelude in ${tmpDir}/crossbind.config is cpp's now: give it as cpp({ headerPrelude }) ${cpp}`);
        await refused(`paths: { ${project}, bridge: ['bridges'] }`, `crossbind: paths.bridge in ${tmpDir}/crossbind.config is no longer read: a header's bridge is written in the build folder.`);
    });

    test('what the graph gives an extension that is no library is kept by its declarer', async () => {
        const dir = upath.normalize(tmpDir);
        const acme = `{ name: 'acme', contract: 12, root: ${JSON.stringify(dir)}, options: { level: 2 } }`;
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `export default { general: { name: 'app' }, paths: { project: ${JSON.stringify(dir)} }, extensions: [${acme}] };\n`);
        const config = await loadConfig(tmpDir);
        expect(config.declaredOptions).toEqual({ acme: [{ via: 'crossbind.config.js', isRoot: true, dir, options: { level: 2 } }] });
    });

    test('what the graph declares to an extension is the config\'s packages of it', async () => {
        const acme = `{ name: 'acme', contract: 11, root: ${JSON.stringify(tmpDir)}, packages: { zlib: '1.3.2' } }`;
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `export default { general: { name: 'app' }, paths: { project: ${JSON.stringify(upath.normalize(tmpDir))} }, extensions: [${acme}] };\n`);
        const config = await loadConfig(tmpDir);
        expect(config.packages.acme).toEqual({ zlib: '1.3.2' });
        expect(config.extensions.find(({ name }) => name === 'acme').packages).toBeUndefined();
    });

    test("merge their app into the app's settings, which app({ … }) gives, null removing a key", async () => {
        const changed = await loadConfig(tmpDir, undefined, { changes: { app: { links: null, name: 'Demo for the store', window: { height: 600 } } } });
        expect(changed.app).toEqual({ name: 'Demo for the store', window: { width: 800, height: 600 } });
        expect((await loadConfig(tmpDir)).app).toEqual({ name: 'Demo', links: ['example.com/notes'], window: { width: 800 } });
    });

    test("leave the export an extension's api reads as the build took it, not as crossbind filled it in", async () => {
        const changed = await loadConfig(tmpDir, undefined, { changes: { app: { name: 'Demo for the store' }, general: { name: 'store' } } });
        expect(exportOf(changed)).toMatchObject({ general: { name: 'store' }, paths: { project: tmpDir } });
        expect(exportOf(changed)).not.toHaveProperty('app');
        expect(changed.paths.build).toBeTruthy();
        expect(exportOf({ ...changed })).toBeNull();
    });

    test("take a list's place whole, as of the installers a store's build runs", async () => {
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), appConfig({ installers: ['dmg', 'deb', 'nsis'] }));
        expect((await loadConfig(tmpDir, undefined, { changes: { app: { installers: ['pkg'] } } })).app.installers).toEqual(['pkg']);
    });
});

describe("an app's settings", () => {
    let tmpDir;

    beforeEach(() => {
        tmpDir = fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-app-settings-')));
        writeAppHost(tmpDir);
    });

    afterEach(() => {
        fs.rmSync(tmpDir, { recursive: true, force: true });
    });

    const configWith = (rest) => {
        fs.writeFileSync(upath.join(tmpDir, 'crossbind.config.mjs'), `${HOST_IMPORT}export default { general: { name: 'app' }, paths: { project: ${JSON.stringify(tmpDir)} }, ${rest} };\n`);
        return loadConfig(tmpDir, undefined, { isFresh: true });
    };

    test('are the options of app({ … }), and none where it takes none or the project lists no host', async () => {
        expect((await configWith("extensions: [app({ id: 'com.example.demo', window: { width: 800 } })]")).app).toEqual({ id: 'com.example.demo', window: { width: 800 } });
        expect((await configWith('extensions: [app()]')).app).toEqual({});
        expect((await configWith('extensions: []')).app).toEqual({});
    });

    test('stop the config where it sets them at its top, naming the call that takes them now', async () => {
        await expect(configWith("app: { id: 'com.example.demo' }, extensions: [app()]")).rejects.toThrow(
            `crossbind: app in ${tmpDir}/crossbind.config is the app host's now: give an app's settings as app({ … }) in extensions, with app from '@crossbind/extension-app/crossbind.extension.js' (crossbind add @crossbind/extension-app).`,
        );
    });

    test('are an object of settings, which app() checks as the config loads', async () => {
        await expect(configWith("extensions: [app('com.example.demo')]")).rejects.toThrow("crossbind: app() takes an object of the app's settings, as app({ id: 'com.example.demo' }) does.");
        await expect(configWith('extensions: [app([])]')).rejects.toThrow("crossbind: app() takes an object of the app's settings");
    });
});
