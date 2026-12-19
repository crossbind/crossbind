import { describe, test, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import calculateDependencyParameters from '../src/config/calculateDependencyParameters.js';
import { languages, useLanguages } from '../src/utils/languages.js';

const target = { path: 'android-arm64-v8a-mt-debug', releasePath: 'android-arm64-v8a-mt-release', platform: 'android' };

const dep = (name, type, { enabled, cmakeDir }) => ({
    general: { name },
    export: { type },
    paths: { cmake: `/virtual/${name}/CMakeLists.txt`, cmakeDir, native: `/virtual/${name}/src` },
    dependencies: [],
    functions: { isEnabled: () => enabled },
});

const app = (dependencies) => ({
    export: { type: 'source' },
    ext: { source: ['cpp'] },
    paths: {
        cmake: '/virtual/app/CMakeLists.txt',
        cmakeDir: '/virtual/app',
        cliCMakeListsTxt: '/cli/CMakeLists.txt',
        native: '/virtual/app/src',
    },
    extensions: [],
    dependencies,
});

let tmpDir;

beforeEach(() => {
    tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-depparams-'));
});

afterEach(() => {
    fs.rmSync(tmpDir, { recursive: true, force: true });
});

test('building a dependency resolves headers as a library of its consumer', () => {
    const consumer = app([]);
    const library = app([]);
    library.extensions = [{ language: {
        headers: (config, project) => ({ dirs: [config === project ? '/app/include' : '/library/include'], endings: ['h'] }),
    } }];
    const parameters = calculateDependencyParameters(library, consumer);
    expect(parameters.headerPathWithDepends).toBe('/library/include');
    expect(parameters.headerGlob).toEqual(['/library/include/*.h']);
});

describe('getCmakeDependsPathAndName', () => {
    test('returns path and name for every dependency enabled on the target', () => {
        const zlib = dep('zlib', 'cmake', { enabled: true, cmakeDir: '/virtual/zlib/dist/prebuilt' });

        const { pathsOfCmakeDepends, nameOfCmakeDepends } = calculateDependencyParameters(app([zlib]))
            .getCmakeDependsPathAndName(target);

        expect(nameOfCmakeDepends).toEqual(['zlib']);
        expect(pathsOfCmakeDepends).toEqual(['/virtual/zlib/dist/prebuilt']);
    });

    test('only a library can also link by its first declared archive name', () => {
        const library = dep('paper', 'cmake', { enabled: true, cmakeDir: '/paper/dist/prebuilt' });
        library.library = {};
        library.export.libName = ['sheet', 'ink'];
        const source = dep('book', 'cmake', { enabled: true, cmakeDir: '/book' });
        source.export.libName = ['other'];
        const depends = calculateDependencyParameters(app([library, source])).getCmakeDependsPathAndName(target);
        expect(depends.nameOfCmakeDepends).toEqual(['paper', 'book']);
        expect(depends.archiveNames).toEqual(['sheet', 'book']);
    });

    // A config's depends are reckoned as it loads, before the project's state chooses its languages.
    test("links a language's package while no language is chosen yet, as its type names the language", () => {
        const chosen = languages();
        useLanguages({ ext: { source: [] }, extensions: [], packageSources: [] });
        try {
            const demo = dep('demo', 'rust', { enabled: true, cmakeDir: '/virtual/demo/dist/prebuilt' });
            const zlib = dep('zlib', 'cmake', { enabled: true, cmakeDir: '/virtual/zlib/dist/prebuilt' });

            const { nameOfCmakeDepends } = calculateDependencyParameters(app([demo, zlib])).getCmakeDependsPathAndName(target);

            expect(nameOfCmakeDepends).toEqual(['demo', 'zlib']);
        } finally {
            useLanguages({ ext: { source: [] }, extensions: chosen.map((language) => ({ name: language.name, language })), packageSources: [] });
        }
    });

    test('throws when a Rust dependency has no prebuilt for the target', () => {
        // One Rust package carries every target, so a missing one was never built - linking
        // without it yields a binary that builds clean and dies at init.
        const demo = dep('demo', 'rust', { enabled: false, cmakeDir: '/virtual/demo/dist/prebuilt' });

        const params = calculateDependencyParameters(app([demo]));

        expect(() => params.getCmakeDependsPathAndName(target))
            .toThrow(/dependency "demo" has no prebuilt for android-arm64-v8a-mt-debug/);
    });

    test('skips a platform-split cmake dependency that does not serve this target', () => {
        // A port's -ios sibling during an android build: it ships prebuilts, just not for here.
        const iosSibling = dep('gdal', 'cmake', { enabled: false, cmakeDir: tmpDir });

        const { nameOfCmakeDepends } = calculateDependencyParameters(app([iosSibling]))
            .getCmakeDependsPathAndName(target);

        expect(nameOfCmakeDepends).toEqual([]);
    });

    test('deduplicates a dependency reached through more than one path', () => {
        const zlib = dep('zlib', 'cmake', { enabled: true, cmakeDir: '/virtual/zlib/dist/prebuilt' });
        const tiff = dep('tiff', 'cmake', { enabled: true, cmakeDir: '/virtual/tiff/dist/prebuilt' });
        tiff.dependencies = [zlib];

        const { nameOfCmakeDepends } = calculateDependencyParameters(app([tiff, zlib]))
            .getCmakeDependsPathAndName(target);

        expect(nameOfCmakeDepends).toEqual(['tiff', 'zlib']);
    });
});
