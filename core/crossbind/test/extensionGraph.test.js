import fs from 'node:fs';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import logger from '../src/utils/logger.js';
import {
    linksOf, packageDir, resolveGraph, walkGraph,
} from '../src/utils/extensionGraph.js';
import {
    descriptorOf, makeRoot, writeExtension, writeFiles, writePort,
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
    vi.unstubAllEnvs();
    fs.rmSync(root, { recursive: true, force: true });
});

const namesOf = (nodes) => nodes.map(({ descriptor }) => descriptor.name);
const said = () => logger.info.mock.calls.map(([line]) => line);

describe('packageDir', () => {
    test('finds a package in the node_modules of the folder that installed it, or of one above', () => {
        writePort(root, 'zlib');
        const nested = upath.join(app, 'src');
        fs.mkdirSync(nested);
        expect(packageDir('@t/port-zlib-wasm', nested)).toBe(upath.join(root, 'node_modules', '@t/port-zlib-wasm'));
    });

    test('never finds a package only NODE_PATH reaches, as pnpm run points it at the whole store', () => {
        const store = upath.join(root, 'store');
        writePort(store, 'zlib');
        vi.stubEnv('NODE_PATH', upath.join(store, 'node_modules'));
        expect(packageDir('@t/port-zlib-wasm', app)).toBeNull();
    });
});

describe('linksOf', () => {
    test("links the crossbind libraries a platform package's package.json depends on, in its order", () => {
        writePort(root, 'zstd');
        writePort(root, 'zlib');
        writePort(root, 'tiff', { links: { wasm: ['zstd', 'zlib'] } });
        const links = linksOf(upath.join(root, 'node_modules', '@t/port-tiff-wasm'), new Set(['@t/port-zlib-wasm', '@t/port-zstd-wasm']));
        expect(links.map((dir) => upath.basename(dir))).toEqual(['port-zstd-wasm', 'port-zlib-wasm']);
    });

    test('leaves out a dependency that is no crossbind library', () => {
        writeFiles(upath.join(root, 'node_modules', 'left-pad'), { 'package.json': { name: 'left-pad', version: '1.0.0' }, 'crossbind.config.js': 'export default {};' });
        writePort(root, 'tiff');
        writeFiles(upath.join(root, 'node_modules', '@t/port-tiff-wasm'), {
            'package.json': { name: '@t/port-tiff-wasm', version: '1.0.0', dependencies: { '@t/port-tiff': '1.0.0', 'left-pad': '1.0.0' } },
        });
        expect(linksOf(upath.join(root, 'node_modules', '@t/port-tiff-wasm'), new Set(['@t/port-zlib-wasm']))).toEqual([]);
    });
});

describe('walkGraph', () => {
    test("follows a listed library’s extension edges", async () => {
        writePort(root, 'zlib');
        const tiff = writePort(root, 'tiff', { links: { wasm: ['zlib'] } });
        const nodes = await walkGraph([await descriptorOf(tiff)], app);
        expect(namesOf(nodes)).toEqual(['tiff', 'zlib']);
        expect(nodes.map(({ isRoot, via }) => [isRoot, via])).toEqual([[true, 'crossbind.config.js'], [false, 'tiff']]);
    });

    test("brings what a descriptor's extensions give, naming who brought it", async () => {
        writePort(root, 'proj');
        writeFiles(upath.join(root, 'node_modules', 'geo-helper'), {
            'package.json': { name: 'geo-helper', version: '1.0.0', type: 'module', keywords: ['crossbind-extension'], exports: './index.js' },
            'index.js': "import proj from '@t/port-proj';\n"
                + "export default () => ({ name: 'geo-helper', contract: 13, root: import.meta.dirname, extensions: () => [proj()] });\n",
        });
        const nodes = await walkGraph([await descriptorOf(upath.join(root, 'node_modules', 'geo-helper', 'index.js'))], app);
        expect(namesOf(nodes)).toEqual(['geo-helper', 'proj']);
        expect(nodes[1]).toMatchObject({ isRoot: false, via: 'geo-helper' });
    });

    test('stops on extensions that need each other, naming the path', async () => {
        const a = { name: 'cyc-a', contract: 13, root: app, extensions: () => [b] };
        const b = { name: 'cyc-b', contract: 13, root: app, extensions: () => [a] };
        await expect(walkGraph([a], app)).rejects.toThrow('crossbind: the extensions need each other: cyc-a → cyc-b → cyc-a.');
    });

    // On Windows process.cwd() gives the project's folder with backslashes, and the walk finds its package with slashes.
    test("takes the project's own extension without the keyword, whichever separator its folder has", async () => {
        await expect(walkGraph([{ name: 'own', contract: 13, root: app }], app.replaceAll('/', '\\'))).resolves.toHaveLength(1);
        writeFiles(upath.join(root, 'other'), { 'package.json': { name: 'other', version: '1.0.0' } });
        await expect(walkGraph([{ name: 'other', contract: 13, root: upath.join(root, 'other') }], app)).rejects.toThrow('other must list crossbind-extension');
    });

    // A project opened through a link, as a junction on Windows, finds its own extensions where the link leads.
    test("takes the project's own extension without the keyword where the project is opened through a link", async () => {
        const link = upath.join(root, 'link');
        fs.symlinkSync(app, link, 'junction');
        await expect(walkGraph([{ name: 'own', contract: 13, root: app }], link)).resolves.toHaveLength(1);
    });

    test('accepts a list or a function that gives a list', async () => {
        const listed = { name: 'lister', contract: 13, root: app };
        await expect(walkGraph([{ ...listed, extensions: [] }], app)).resolves.toHaveLength(1);
        await expect(walkGraph([{ ...listed, extensions: () => true }], app)).rejects.toThrow(/extensions must give a list/);
    });

    test('stops on a library that names no package, or one for a platform crossbind builds none of', async () => {
        const known = 'android, ios, linux, linuxmusl, darwin, wasi, wasm and win32';
        await expect(walkGraph([{ name: 'x', contract: 13, library: { packages: {} } }], app)).rejects.toThrow(/library.packages needs package names/);
        await expect(walkGraph([{ name: 'x', contract: 13, library: { packages: { web: '@t/x-web' } } }], app)).rejects.toThrow(
            `crossbind: extensions[0]'s library names a package for web, which is none of the platforms crossbind builds: ${known}.`,
        );
    });

    test('stops on platforms that are no list of the platforms crossbind builds', async () => {
        await expect(walkGraph([{ name: 'x', contract: 13, platforms: 'wasm' }], app)).rejects.toThrow(
            "crossbind: extensions[0]'s platforms is no list of the platforms it builds, as platforms: ['wasm', 'android'] is.",
        );
        await expect(walkGraph([{ name: 'x', contract: 13, platforms: ['wasm', 'web'] }], app)).rejects.toThrow(
            "crossbind: extensions[0]'s platforms names web, which is none of the platforms crossbind builds: android, ios, linux, linuxmusl, darwin, wasi, wasm and win32.",
        );
    });

    test('stops on packages that are no object of what each package asks for, and on a combine that is no function', async () => {
        await expect(walkGraph([{ name: 'conan', contract: 13, packages: ['zlib'] }], app)).rejects.toThrow(
            "crossbind: extensions[0]'s packages is no object of the packages it declares, each with what it asks for, as { zlib: '1.3.2' } is.",
        );
        await expect(walkGraph([{ name: 'conan', contract: 13, packages: { zlib: () => '1.3.2' } }], app)).rejects.toThrow(
            "crossbind: extensions[0]'s packages is no object of the packages it declares, each with what it asks for, as { zlib: '1.3.2' } is.",
        );
        await expect(walkGraph([{ name: 'conan', contract: 13, combine: 'highest' }], app)).rejects.toThrow(
            "crossbind: extensions[0]'s combine is no function, which takes a package and its declarations and gives the one to build.",
        );
    });
});

describe('resolveGraph', () => {
    test("keeps the root's own listing where another brings the same name", async () => {
        const own = await descriptorOf(writeExtension(app, 'helper-a', "name: 'helper', contract: 13, marker: 'root'"));
        const brought = { ...own, marker: 'brought' };
        const resolved = resolveGraph([
            { descriptor: own, isRoot: true, via: 'crossbind.config.js', pkg: { name: 'helper-a', version: '1.0.0' } },
            { descriptor: brought, isRoot: false, via: 'other', pkg: { name: 'helper-a', version: '2.0.0' } },
        ]);
        expect(resolved).toEqual([own]);
    });

    test('takes the highest version of one package two others bring, saying so', () => {
        const one = { name: 'zlib', marker: 1 };
        const two = { name: 'zlib', marker: 2 };
        const resolved = resolveGraph([
            { descriptor: one, isRoot: false, via: 'tiff', pkg: { name: '@t/port-zlib', version: '2.0.0-beta.79' } },
            { descriptor: two, isRoot: false, via: 'png', pkg: { name: '@t/port-zlib', version: '2.0.0' } },
        ]);
        expect(resolved).toEqual([two]);
        expect(said()).toEqual(['crossbind: zlib: 2.0.0-beta.79 (from tiff) and 2.0.0 (from png) asked for; 2.0.0 used.']);
    });

    test('stops on two packages giving one name, which the root lists neither of', () => {
        expect(() => resolveGraph([
            { descriptor: { name: 'zlib' }, isRoot: false, via: 'tiff', pkg: { name: '@t/port-zlib', version: '1.0.0' } },
            { descriptor: { name: 'zlib' }, isRoot: false, via: 'png', pkg: { name: 'acme-zlib', version: '1.0.0' } },
        ])).toThrow('crossbind: two packages give the extension zlib: @t/port-zlib (from tiff) and acme-zlib (from png). List the one to use in crossbind.config.js.');
    });
});
