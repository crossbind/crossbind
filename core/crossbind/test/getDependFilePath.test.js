import {
    describe, test, expect, vi, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

const h = vi.hoisted(() => ({ config: null }));


const TARGET = { path: 'wasm-wasm32-st-release', platform: 'wasm' };

function packageConfig(root, name, { type, ownCMakeLists = false }) {
    const project = upath.join(root, name);
    const output = upath.join(project, 'dist');
    const cmake = ownCMakeLists ? upath.join(project, 'CMakeLists.txt') : upath.join(output, 'prebuilt', 'CMakeLists.txt');
    fs.mkdirSync(upath.dirname(cmake), { recursive: true });
    fs.writeFileSync(cmake, '');
    return {
        package: { name },
        general: { name },
        export: { type },
        paths: {
            project, output, cmake, cmakeDir: upath.dirname(cmake), cliCMakeListsTxt: upath.join(root, 'cli', 'CMakeLists.txt'),
        },
    };
}

describe('getDependFilePath for a header of an npm dependency', () => {
    let root;

    beforeEach(() => {
        root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-depend-file-')));
    });

    afterEach(() => {
        fs.rmSync(root, { recursive: true, force: true });
    });

    async function resolver(dependencies) {
        h.config = { allDependencies: dependencies, ext: { header: ['h'], module: ['i'] } };
        const { default: getDependFilePath } = await import('../src/integration/getDependFilePath.js');
        return (source, target = TARGET) => getDependFilePath(h.config, source, target);
    }

    test('a prebuilt package resolves the header its target ships', async () => {
        const lib = packageConfig(root, 'my-prebuilt-lib', { type: 'cmake' });
        const header = upath.join(lib.paths.output, 'prebuilt', TARGET.path, 'include', 'Matrix.h');
        fs.mkdirSync(upath.dirname(header), { recursive: true });
        fs.writeFileSync(header, '');
        const resolve = await resolver([lib]);
        expect(resolve('my-prebuilt-lib/Matrix.h')).toBe(header);
    });

    test('a debug import uses the same prebuilt as the archive, preferring an installed debug tree', async () => {
        const lib = packageConfig(root, 'my-lib', { type: 'cmake' });
        lib.library = { links: true };
        const debug = { ...TARGET, buildType: 'debug', path: 'wasm-wasm32-st-debug', releasePath: TARGET.path };
        const install = target => {
            const file = upath.join(lib.paths.output, 'prebuilt', target.path, 'include/Matrix.h');
            fs.mkdirSync(upath.dirname(file), { recursive: true });
            fs.writeFileSync(file, '');
            return file;
        };
        const resolve = await resolver([lib]);
        const releaseHeader = install(TARGET);
        expect(resolve('my-lib/Matrix.h', debug)).toBe(releaseHeader);
        const debugHeader = install(debug);
        expect(resolve('my-lib/Matrix.h', debug)).toBe(debugHeader);
    });

    test('a package source stages release headers even if a stale debug tree exists', async () => {
        const dep = packageConfig(root, 'zlib', { type: 'cmake' });
        dep.general.packageSource = { name: 'conan' };
        const debug = { ...TARGET, buildType: 'debug', path: 'wasm-wasm32-st-debug', releasePath: TARGET.path };
        const header = target => upath.join(dep.paths.output, 'prebuilt', target.path, 'include/zlib.h');
        for (const target of [TARGET, debug]) {
            fs.mkdirSync(upath.dirname(header(target)), { recursive: true });
            fs.writeFileSync(header(target), '');
        }
        const resolve = await resolver([dep]);
        expect(resolve('zlib/zlib.h', debug)).toBe(header(TARGET));
    });

    test('a prebuilt package without this target names the folder it looked for', async () => {
        const lib = packageConfig(root, 'my-unbuilt-lib', { type: 'cmake' });
        const resolve = await resolver([lib]);
        expect(() => resolve('my-unbuilt-lib/Matrix.h')).toThrow(`${lib.paths.output}/prebuilt/${TARGET.path}`);
    });

    test('a source package says its headers are for the app\'s C++', async () => {
        const lib = packageConfig(root, 'my-source-lib', { type: 'source' });
        const resolve = await resolver([lib]);
        expect(() => resolve('my-source-lib/sample/sample.h')).toThrow(/my-source-lib ships its sources.*include it in the app's native code/);
    });

    test('a cmake package built from its own CMakeLists says the same', async () => {
        const lib = packageConfig(root, 'my-cmake-lib', { type: 'cmake', ownCMakeLists: true });
        const resolve = await resolver([lib]);
        expect(() => resolve('my-cmake-lib/sample/sample.h')).toThrow(/my-cmake-lib ships its sources.*include it in the app's native code/);
    });
});

describe('getDependFilePath for an import by a scheme no extension of the project takes', () => {
    async function resolver() {
        h.config = { allDependencies: [], packageSources: [], ext: { header: ['h'], module: ['i'] } };
        const { default: getDependFilePath } = await import('../src/integration/getDependFilePath.js');
        return (source) => getDependFilePath(h.config, source, TARGET);
    }

    test('a header by an unlisted scheme stops, naming the package that takes it', async () => {
        const resolve = await resolver();
        expect(() => resolve('conan:zlib/zlib.h')).toThrow(/conan:zlib\/zlib\.h .*crossbind add @crossbind\/extension-conan/);
    });

    test('a JS module by a scheme is the tool\'s, as is a path with a drive', async () => {
        const resolve = await resolver();
        expect(resolve('virtual:pwa-register')).toBeNull();
        expect(resolve('node:fs')).toBeNull();
        expect(resolve('c:/work/native/a.h')).toBeNull();
    });
});
