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
const source = (packages) => ({ name: 'acme-source', contract: 13, root: app, packages });
const gdal = async asked => ({
    ...await descriptorOf(writePort(app, 'gdal')),
    features: { curl: true, jpeg2000: false },
    extensions: ({ features }) => features.jpeg2000 ? [source({ openjpeg: '2.5.3' })] : [],
    ...(asked && { options: { features: asked } }),
});
const graph = (...extensions) => projectGraph({ extensions }, app, 'wasm');

test('the default feature set uses the prebuilt library', async () => {
    for (const features of [undefined, ['curl'], { curl: true, jpeg2000: false }]) {
        const { dependencies, declared } = await graph(await gdal(features));
        expect(dependencies[0].library.rebuild).toBe(false);
        expect(declared).toEqual({});
    }
    expect(said()).toEqual([]);
});

test('a changed feature rebuilds the library and brings its package source', async () => {
    const { dependencies, declared, extensions } = await graph(await gdal({ jpeg2000: true, curl: false }));
    const { library } = dependencies[0];
    expect(library.features).toEqual({ jpeg2000: true, curl: false });
    expect(library.rebuild).toBe(true);
    expect(library.packageLinks).toEqual(['acme-source:openjpeg']);
    expect(declared).toEqual({ 'acme-source': { openjpeg: '2.5.3' } });
    expect(extensions.map(item => item.name)).toEqual(['acme-source']);
});

test('combines requests from different paths before declaring packages and reports the conflict once', async () => {
    const on = await gdal(['jpeg2000']);
    const off = await gdal({ jpeg2000: false });
    const { declared } = await graph(off, { name: 'maps', root: app, contract: 13, extensions: [on] });
    expect(declared).toEqual({ 'acme-source': { openjpeg: '2.5.3' } });
    expect(said()).toEqual(['crossbind: gdal: jpeg2000 stays on: maps asks for it.']);
});

test('guards against two sources for the same library, including a feature added on the second walk', async () => {
    const jpeg = await descriptorOf(writePort(app, 'openjpeg'));
    await expect(graph(jpeg, await gdal(['jpeg2000']))).rejects.toThrow(/one library comes from one source/);
});

test('rejects unknown switches and non-boolean defaults', async () => {
    await expect(graph(await gdal(['typo']))).rejects.toThrow(/gdal has no feature typo/);
    await expect(graph({ ...await gdal(), features: { curl: {} } })).rejects.toThrow(/boolean/);
});

test('turning off a default removes the packages it brought on the first walk', async () => {
    const lib = await gdal({ curl: false });
    lib.extensions = ({ features }) => features.curl ? [source({ curl: '1' })] : [];
    const { declared, dependencies } = await graph(lib);
    expect(declared).toEqual({});
    expect(dependencies[0].library.rebuild).toBe(true);
});

test('an override can extend the dependencies the chosen features brought', async () => {
    const lib = await gdal(['jpeg2000']);
    const overrides = { gdal: { extensions: ({ own }) => [...own, source({ x: '2' })] } };
    const { declared } = await projectGraph({ extensions: [lib], overrides }, app, 'wasm');
    expect(declared).toEqual({ 'acme-source': { openjpeg: '2.5.3', x: '2' } });
});

test('GDAL resolves zlib symbols before the private copy in TurboJPEG', async () => {
    const { default: library } = await import('../../../extensions/gdal/base/index.js');
    const nodes = await walkGraph([library()], app, { platform: 'macos' });
    const names = nodes.map(({ descriptor }) => descriptor.name);
    expect(names).toContain('zlib');
    expect(names.indexOf('jpegturbo')).toBeGreaterThan(names.indexOf('zlib'));
});

test("every library of the repository gives the graph what its call asks of it", async () => {
    const repo = upath.resolve(import.meta.dirname, '../../..');
    const files = [
        ...fs.readdirSync(upath.join(repo, 'extensions')).map((port) => upath.join(repo, 'extensions', port, 'base', 'index.js')).filter((file) => fs.existsSync(file)),
        ...['examples/lib-prebuilt-matrix', 'e2e/embind-rust-demo', 'e2e/conformance-rust', 'examples/lib-source', 'examples/lib-cmake']
            .map((dir) => upath.join(repo, dir, 'index.js')),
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
    const base = { name: 'gdal', contract: 13, library: { packages: { wasm: '@t/gdal' } } };
    test("a library's call asks as a list of names or an object of on and off", async () => {
        await expect(checked({ ...base, options: { features: 'jp2' } })).rejects.toThrow(
            "crossbind: extensions[0]'s features is no list of the features to turn on, as ['jpeg2000'] is, nor an object of on and off, as { curl: false } is.",
        );
        await expect(checked({ ...base, options: { flavor: 'x' } })).rejects.toThrow("crossbind: extensions[0] takes features, not 'flavor'.");
    });

    test('an extension that is no library defines no features, and its options stay its own', async () => {
        await expect(checked({
            name: 'tool', contract: 13, root: app, features: { jp2: {} },
        })).rejects.toThrow('crossbind: extensions[0] is no library: it has no features to define.');

        const options = { url: 'https://example.com/updates', features: ['tray'] };
        const { extensions } = await projectGraph({ extensions: [{ name: 'tool', contract: 13, root: app, options }] }, app);
        expect(extensions).toEqual([{ name: 'tool', contract: 13, root: app, options }]);
    });
});

test('the one-source rule covers project declarations and dependencies of a port in either order', async () => {
    const zlib = await descriptorOf(writePort(app, 'zlib'));
    const tiff = { name: 'tiff', root: app, contract: 13, extensions: [zlib] };
    const conan = source({ zlib: '1.3.2' });
    const { dependencies } = await graph(tiff, source({ libpng: '1.6.58' }));
    expect(dependencies.find(dep => dep.general.name === 'zlib').library.trail).toEqual(['tiff']);
    await expect(graph(tiff, conan)).rejects.toThrow(/acme-source.*tiff → zlib/);
    await expect(graph(tiff, conan)).rejects.toThrow(/one library comes from one source\. Remove one provider or get both dependencies from the same source\.$/);
    for (const port of [zlib, tiff]) {
        await expect(graph(port, conan)).rejects.toThrow(/zlib.*one library comes from one source/);
        await expect(graph(conan, port)).rejects.toThrow(/zlib.*one library comes from one source/);
    }
});
