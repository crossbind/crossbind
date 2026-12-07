import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import logger from '../src/utils/logger.js';
import projectGraph, { assertPlatforms } from '../src/utils/projectGraph.js';
import {
    descriptorOf, makeRoot, writeFiles, writePort,
} from './libraryTree.js';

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
const folderOf = (config) => upath.dirname(upath.normalize(fileURLToPath(config.paths.config)));
const packageName = (config) => JSON.parse(fs.readFileSync(upath.join(folderOf(config), 'package.json'), 'utf8')).name;
// Each dependency config as its package's name and those it links, depth first.
const tree = (configs) => configs.map((config) => [packageName(config), tree(config.dependencies)]);
const listed = async (...files) => Promise.all(files.map(descriptorOf));

describe('projectGraph', () => {
    test("gives each library's config its extension name, leaving the header alias as the config has it", async () => {
        const lerc = writePort(root, 'lerc', { libraryName: 'Lerc' });
        const { dependencies } = await projectGraph({ extensions: await listed(lerc) }, app);
        expect(dependencies[0].general).toEqual({ name: 'Lerc', extension: 'lerc' });
    });

    test('makes each platform package a listed library has installed a dependency, linking what its package.json names', async () => {
        writePort(root, 'zlib', { platforms: ['wasm', 'android'] });
        const tiff = writePort(root, 'tiff', { platforms: ['wasm', 'android'], links: { wasm: ['zlib'], android: ['zlib'] } });
        const { dependencies, extensions } = await projectGraph({ extensions: await listed(tiff) }, app);
        expect(tree(dependencies)).toEqual([
            ['@t/port-tiff-wasm', [['@t/port-zlib-wasm', []]]],
            ['@t/port-tiff-android', [['@t/port-zlib-android', []]]],
        ]);
        expect(extensions).toEqual([]);
    });

    test('keeps a library crossbind.config.js lists a dependency of its own, in its order, where another links it', async () => {
        const zlib = writePort(root, 'zlib');
        const tiff = writePort(root, 'tiff', { links: { wasm: ['zlib'] } });
        const { dependencies } = await projectGraph({ extensions: await listed(tiff, zlib) }, app);
        expect(tree(dependencies)).toEqual([
            ['@t/port-tiff-wasm', [['@t/port-zlib-wasm', []]]],
            ['@t/port-zlib-wasm', []],
        ]);
    });

    test('leaves a library another extension brings to the library that links it', async () => {
        writePort(root, 'zlib');
        writePort(root, 'tiff', { links: { wasm: ['zlib'] } });
        writeFiles(upath.join(root, 'node_modules', 'geo-helper'), {
            'package.json': { name: 'geo-helper', version: '1.0.0', crossbind: { extension: './crossbind.extension.js' } },
            'crossbind.extension.js': "import tiff from '@t/port-tiff/crossbind.extension.js';\nimport zlib from '@t/port-zlib/crossbind.extension.js';\n"
                + "export default () => ({ name: 'geo-helper', contract: 11, root: import.meta.dirname, extensions: () => [zlib(), tiff()] });\n",
        });
        const { dependencies, extensions } = await projectGraph({ extensions: await listed(upath.join(root, 'node_modules', 'geo-helper', 'crossbind.extension.js')) }, app);
        expect(tree(dependencies)).toEqual([['@t/port-tiff-wasm', [['@t/port-zlib-wasm', []]]]]);
        expect(extensions.map(({ name }) => name)).toEqual(['geo-helper']);
        expect(extensions[0].extensions).toBeUndefined();
    });

    test("links the highest version installed and says where it leaves the range a dependent's prebuilt was built against", async () => {
        writePort(root, 'zlib');
        const tiff = writePort(root, 'tiff', { links: { wasm: ['zlib'] } });
        const png = writePort(root, 'png', { links: { wasm: ['zlib'] } });
        const nested = upath.join(root, 'node_modules', '@t/port-png-wasm');
        writePort(nested, 'zlib', { version: '2.0.0' });
        writeFiles(nested, { 'package.json': { name: '@t/port-png-wasm', version: '1.0.0', dependencies: { '@t/port-png': '1.0.0', '@t/port-zlib-wasm': '^2.0.0' } } });
        const { dependencies } = await projectGraph({ extensions: await listed(tiff, png) }, app);
        const zlibs = dependencies.map((config) => folderOf(config.dependencies[0]));
        expect(new Set(zlibs).size).toBe(1);
        expect(zlibs[0]).toContain('port-png-wasm/node_modules');
        expect(said()).toContain('crossbind: @t/port-zlib-wasm: 1.0.0 and 2.0.0 installed; 2.0.0 linked.');
        expect(said()).toContain('crossbind: @t/port-tiff-wasm was built against @t/port-zlib-wasm ^1.0.0; 2.0.0 is linked, which that range does not take: rebuild @t/port-tiff-wasm, or install a @t/port-zlib-wasm it takes.');
    });

    test('places a package serving every platform from one config once', async () => {
        writeFiles(upath.join(root, 'node_modules', 'matrix'), {
            'package.json': { name: 'matrix', version: '1.0.0', crossbind: { extension: './crossbind.extension.js' } },
            'crossbind.extension.js': "export default () => ({ name: 'matrix', contract: 11, root: import.meta.dirname, library: { package: 'matrix' } });\n",
            'crossbind.config.js': "export default { general: { name: 'matrix' }, paths: { config: import.meta.url } };\n",
        });
        const { dependencies } = await projectGraph({ extensions: await listed(upath.join(root, 'node_modules', 'matrix', 'crossbind.extension.js')) }, app);
        expect(tree(dependencies)).toEqual([['matrix', []]]);
    });

    test('gives what the graph declares to each extension, combined, apart from the extension', async () => {
        const combine = (pkg, declarations) => declarations.find(({ isRoot }) => !isRoot).spec;
        const source = (packages) => ({ name: 'acme-source', contract: 11, root: app, packages, combine });
        const helper = { name: 'helper', contract: 11, root: app, extensions: () => [source({ zlib: '1.3.1', png: '1.6.0' })] };
        const { extensions, declared } = await projectGraph({ extensions: [source({ zlib: '1.3.2' }), helper] }, app);
        expect(declared).toEqual({ 'acme-source': { zlib: '1.3.1', png: '1.6.0' } });
        expect(extensions.map(({ name }) => name)).toEqual(['acme-source', 'helper']);
        expect(Object.keys(extensions[0])).toEqual(['name', 'contract', 'root']);
        expect(said()).toEqual(['crossbind: acme-source: zlib: 1.3.2 (crossbind.config.js) and 1.3.1 (helper); 1.3.1 used.']);
    });

    test('gives what the calls of an extension that is no library declare, each with its declarer and the folder of its package', async () => {
        const helperDir = upath.join(root, 'helper');
        writeFiles(helperDir, { 'package.json': { name: 'helper', version: '1.0.0' } });
        const toy = (options) => ({ name: 'toy', contract: 11, root: app, ...(options === undefined ? {} : { options }) });
        const helper = (name, ...brought) => ({ name, contract: 11, root: helperDir, extensions: () => [toy({ prelude: [name] }), toy(), ...brought] });
        const { options } = await projectGraph({ extensions: [toy({ header: ['src'] }), helper('one'), helper('two', helper('one'))] }, app);
        expect(options).toEqual({
            toy: [
                { via: 'crossbind.config.js', isRoot: true, dir: app, options: { header: ['src'] } },
                { via: 'one', isRoot: false, dir: helperDir, options: { prelude: ['one'] } },
                { via: 'two', isRoot: false, dir: helperDir, options: { prelude: ['two'] } },
            ],
        });
    });

    test("reads of the extensions a dependency's own config lists, which serve its own build, the language that builds it alone", async () => {
        const zlib = writePort(root, 'zlib');
        writeFiles(upath.join(root, 'node_modules', '@t/port-zlib-wasm'), {
            'crossbind.config.js': "export default { general: { name: 'zlib' }, paths: { config: import.meta.url }, extensions: [{ name: 'its-own' }] };\n",
        });
        const rusty = writePort(root, 'rusty');
        writeFiles(upath.join(root, 'node_modules', '@t/port-rusty-wasm'), {
            'crossbind.config.js': [
                'const toy = (options) => ({ name: \'toy\', language: { isPackage: (given) => given?.crate !== undefined }, ...(options ? { options } : {}) });',
                "export default { general: { name: 'rusty' }, paths: { config: import.meta.url }, extensions: [{ name: 'its-own' }, toy(), toy({ crate: '.' })] };",
                '',
            ].join('\n'),
        });
        const { dependencies } = await projectGraph({ extensions: await listed(zlib, rusty) }, app);
        expect(dependencies[0].extensions).toBeUndefined();
        expect(dependencies[1].extensions.map(({ name, options }) => [name, options])).toEqual([['toy', { crate: '.' }]]);
    });

    test("links what a platform package's own package.json names when it is the project", async () => {
        writePort(root, 'zlib');
        writePort(root, 'tiff', { links: { wasm: ['zlib'] } });
        const { dependencies } = await projectGraph({}, upath.join(root, 'node_modules', '@t/port-tiff-wasm'));
        expect(tree(dependencies)).toEqual([['@t/port-zlib-wasm', []]]);
    });

    test("links what its package.json names in a project that builds a library from its recipe, which no descriptor names", async () => {
        writePort(root, 'zlib', { platforms: ['wasi'] });
        const cli = upath.join(root, 'cli');
        writeFiles(cli, {
            'package.json': { name: '@t/tiff-cli', version: '1.0.0', dependencies: { '@t/port-zlib-wasi': '^1.0.0' } },
            'crossbind.build.js': 'export default {};\n',
        });
        const { dependencies, isLibrary } = await projectGraph({}, cli);
        expect(tree(dependencies)).toEqual([['@t/port-zlib-wasi', []]]);
        expect(isLibrary).toBe(true);
        const zlib = upath.join(root, 'node_modules', '@t/port-zlib', 'crossbind.extension.js');
        await expect(projectGraph({ extensions: await listed(zlib) }, cli)).rejects.toThrow(
            "crossbind: crossbind.config.js lists the library zlib, which @t/tiff-cli, a library's build, links by its package.json: name @t/port-zlib-wasi in its dependencies instead.",
        );
    });

    test("stops on a library a library's own build lists, whose links its package.json gives", async () => {
        const zlib = writePort(root, 'zlib');
        writePort(root, 'tiff');
        await expect(projectGraph({ extensions: await listed(zlib) }, upath.join(root, 'node_modules', '@t/port-tiff-wasm')))
            .rejects.toThrow("crossbind: crossbind.config.js lists the library zlib, which @t/port-tiff-wasm, a library's build, links by its package.json: name @t/port-zlib-wasm in its dependencies instead.");
    });
});

describe('assertPlatforms', () => {
    test("stops on a platform -p names that a listed library has no package installed for, naming the package", async () => {
        const tiff = writePort(root, 'tiff', { platforms: ['wasm', 'wasi'] });
        fs.rmSync(upath.join(root, 'node_modules', '@t/port-tiff-wasi'), { recursive: true });
        const { platforms } = await projectGraph({ extensions: await listed(tiff) }, app);
        expect(() => assertPlatforms(['wasm'], platforms)).not.toThrow();
        expect(() => assertPlatforms(['wasi'], platforms)).toThrow(
            "crossbind: -p wasi: tiff builds no WASI (no package for it installed; from crossbind.config.js). Install @t/port-tiff-wasi (crossbind add installs a library's packages for the project's platforms), or leave out -p wasi.",
        );
    });

    test('stops on a platform -p names that an extension says it builds none of, naming who brought it', async () => {
        const source = { name: 'acme-source', contract: 11, root: app, platforms: ['wasm', 'android'] };
        const helper = { name: 'helper', contract: 11, root: app, extensions: () => [source] };
        const { platforms } = await projectGraph({ extensions: [helper] }, app);
        expect(() => assertPlatforms(['android'], platforms)).not.toThrow();
        expect(() => assertPlatforms(['wasi'], platforms)).toThrow('crossbind: -p wasi: acme-source builds no WASI (from helper). Leave out -p wasi, or acme-source.');
    });

    test('leaves a library reached only through a link to the package linking it, whose manifest names it per platform', async () => {
        writePort(root, 'zlib');
        const tiff = writePort(root, 'tiff', { platforms: ['wasm', 'android'], links: { wasm: ['zlib'] } });
        const { platforms } = await projectGraph({ extensions: await listed(tiff) }, app);
        expect(() => assertPlatforms(['android'], platforms)).not.toThrow();
    });
});
