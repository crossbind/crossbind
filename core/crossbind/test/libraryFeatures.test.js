import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import logger from '../src/utils/logger.js';
import projectGraph from '../src/utils/projectGraph.js';
import { walkGraph } from '../src/utils/extensionGraph.js';
import { descriptorOf, makeRoot, writeFiles, writePort } from './libraryTree.js';

let root;
let app;
beforeEach(() => {
    root = makeRoot();
    app = upath.join(root, 'app');
    writeFiles(app, { 'package.json': { name: 'app', version: '1.0.0' } });
    vi.spyOn(logger, 'info').mockImplementation(() => {});
});
afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

const said = () => logger.info.mock.calls.map(([line]) => line);
const source = (packages) => ({ name: 'acme-source', contract: 10, root: app, packages });
const ON = (target, depPaths) => [`-DUSE_JP2=ON:${depPaths.jp2}`];
const OFF = () => ['-DUSE_CURL=OFF'];
const FEATURES = {
    default: ['curl'],
    jpeg2000: { extensions: () => [source({ openjpeg: '2.5.3' })], getBuildParams: ON },
    curl: { getOffBuildParams: OFF },
};
// gdal's descriptor as its package gives it, with the features it defines and those a call asks.
const gdal = async (asked, features = FEATURES) => ({
    ...(await descriptorOf(writePort(app, 'gdal'))),
    features,
    ...(asked === undefined ? {} : { options: { features: asked } }),
});
const buildOf = async (config) => (await projectGraph(config, app)).featureBuilds;

describe("a library's features", () => {
    test('asked as its prebuilt is built, change nothing', async () => {
        expect(await buildOf({ extensions: [await gdal()] })).toEqual({});
        expect(await buildOf({ extensions: [await gdal(['curl'])] })).toEqual({});
        expect(await buildOf({ extensions: [await gdal({ jpeg2000: false, curl: true })] })).toEqual({});
        expect(said()).toEqual([]);
    });

    test('that differ from its prebuilt build it from source, its recipe params first, each feature\'s after', async () => {
        const build = (await buildOf({ extensions: [await gdal({ jpeg2000: true, curl: false })] })).gdal;

        expect(build.features).toEqual({ jpeg2000: true, curl: false });
        expect(build.declared).toEqual({ 'acme-source': { openjpeg: '2.5.3' } });
        expect(build.getBuildParams(() => ['-DRECIPE'], { path: 'wasm' }, { jp2: '/jp2' })).toEqual(['-DRECIPE', '-DUSE_JP2=ON:/jp2', '-DUSE_CURL=OFF']);
        expect(said()).toContain('crossbind: gdal: jpeg2000 on and curl off, which its prebuilt is not built with: it is built from source in this project.');
    });

    test('bring what a feature turned on brings, whose declarations join the graph\'s', async () => {
        const { declared, extensions } = await projectGraph({ extensions: [await gdal(['jpeg2000'])] }, app);

        expect(declared).toEqual({ 'acme-source': { openjpeg: '2.5.3' } });
        expect(extensions.map(({ name }) => name)).toEqual(['acme-source']);
    });

    test('join across those that ask: one turned off stays on while another asks for it, said', async () => {
        const featured = await gdal();
        const helper = { name: 'helper', contract: 10, root: app, extensions: () => [{ ...featured, options: { features: ['curl', 'jpeg2000'] } }] };
        const build = (await buildOf({ extensions: [{ ...featured, options: { features: { curl: false } } }, helper] })).gdal;

        expect(build.features).toEqual({ jpeg2000: true });
        expect(said()).toContain('crossbind: gdal: curl stays on: helper asks for it.');
    });

    test('a library does not define stop the build, naming those it does and where to define one', async () => {
        await expect(projectGraph({ extensions: [await gdal(['hdf5'])] }, app)).rejects.toThrow(
            'crossbind: gdal has no feature hdf5: it has jpeg2000 and curl. Define it in crossbind.config.js as overrides.gdal.features.hdf5.',
        );
    });

    test('a default turned off that the library gives no way to build without stops the build', async () => {
        const features = { default: ['curl'], curl: {} };
        await expect(projectGraph({ extensions: [await gdal({ curl: false }, features)] }, app)).rejects.toThrow(
            "crossbind: gdal: curl off: gdal's curl gives no getOffBuildParams, the params that build gdal without it.",
        );
    });

    test("defined in crossbind.config.js's overrides are the app's own, said, and win over the library's own", async () => {
        const gpsbabel = { getBuildParams: () => ['-DGPSBABEL=ON'] };
        const jpeg2000 = { getBuildParams: () => ['-DOWN_JP2=ON'] };
        const config = { extensions: [await gdal(['gpsbabel', 'jpeg2000'])], overrides: { gdal: { features: { gpsbabel, jpeg2000 } } } };
        const build = (await buildOf(config)).gdal;

        expect(build.getBuildParams(() => [], {}, {})).toEqual(['-DGPSBABEL=ON', '-DOWN_JP2=ON']);
        expect(build.declared).toEqual({});
        expect(said()).toEqual(expect.arrayContaining([
            "crossbind: gdal: gpsbabel is crossbind.config.js's own feature, not gdal's.",
            'crossbind: gdal: jpeg2000 as crossbind.config.js defines it, over gdal\'s own: once gdal\'s does what you need, overrides.gdal.features.jpeg2000 can go.',
        ]));
    });

    test('bringing a package of a library the graph links from another source stops the build, naming both', async () => {
        writePort(app, 'zlib');
        const zlib = await descriptorOf(upath.join(app, 'node_modules', '@t/port-zlib', 'crossbind.extension.js'));
        const features = { png: { extensions: () => [source({ zlib: '1.3.2' })] } };
        await expect(projectGraph({ extensions: [await gdal(['png'], features), zlib] }, app)).rejects.toThrow(
            "crossbind: gdal's png brings zlib from acme-source({ … }), and the graph links the library zlib: one library comes from one source. Leave out one of them.",
        );
    });
});

// A library's descriptor that dropped what its call asks would build it as its prebuilt is, saying nothing.
test("every library of the repository gives the graph what its call asks of it", async () => {
    const repo = upath.resolve(import.meta.dirname, '../../..');
    const files = [
        ...fs.readdirSync(upath.join(repo, 'ports')).map((port) => upath.join(repo, 'ports', port, 'base', 'crossbind.extension.js')).filter((file) => fs.existsSync(file)),
        ...['examples/lib-prebuilt-matrix', 'e2e/embind-rust-demo', 'e2e/conformance-rust', 'examples/lib-source', 'examples/lib-cmake']
            .map((dir) => upath.join(repo, dir, 'crossbind.extension.js')),
    ];
    expect(files.length).toBe(21);
    for (const file of files) {
        const { default: library } = await import(pathToFileURL(file).href);
        expect(library({ features: ['x'] }).options, file).toEqual({ features: ['x'] });
        expect(library(), file).not.toHaveProperty('options');
    }
});

describe("a descriptor's features, as the graph checks them", () => {
    const checked = (descriptor) => walkGraph([descriptor], app);
    const base = { name: 'gdal', contract: 10, root: app, library: { package: '@t/gdal' } };

    test('define each feature as what it brings and its params, and name defaults among them', async () => {
        await expect(checked({ ...base, features: { jp2: { getBuildParams: 1 } } })).rejects.toThrow(
            "crossbind: extensions[0]'s features.jp2 is no feature: it takes extensions, getBuildParams and getOffBuildParams, each a function.",
        );
        await expect(checked({ ...base, features: { jp2: { extensions: () => [], flags: [] } } })).rejects.toThrow(/features\.jp2 is no feature/);
        await expect(checked({ ...base, features: { default: ['jp3'], jp2: {} } })).rejects.toThrow(
            "crossbind: extensions[0]'s features.default names jp3, which it defines no feature of.",
        );
        await expect(checked({ name: 'tool', contract: 9, root: app, features: { jp2: {} } })).rejects.toThrow(
            "crossbind: extensions[0] gives features, which crossbind's extension contract has from its version 10 on, and is written for 9: name contract: 10.",
        );
    });

    test("a library's call asks as a list of names or an object of on and off", async () => {
        await expect(checked({ ...base, options: { features: 'jp2' } })).rejects.toThrow(
            "crossbind: extensions[0]'s features is no list of the features to turn on, as ['jpeg2000'] is, nor an object of on and off, as { curl: false } is.",
        );
        await expect(checked({ ...base, options: { flavor: 'x' } })).rejects.toThrow("crossbind: extensions[0] takes features, not 'flavor'.");
    });

    test('an extension that is no library defines no features, and its options stay its own', async () => {
        await expect(checked({
            name: 'tool', contract: 10, root: app, features: { jp2: {} },
        })).rejects.toThrow('crossbind: extensions[0] is no library: it has no features to define.');

        const options = { url: 'https://example.com/updates', features: ['tray'] };
        const { extensions } = await projectGraph({ extensions: [{ name: 'tool', contract: 10, root: app, options }] }, app);
        expect(extensions).toEqual([{ name: 'tool', contract: 10, root: app, options }]);
    });
});
