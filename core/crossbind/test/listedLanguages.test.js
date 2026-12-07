import fs from 'node:fs';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import logger from '../src/utils/logger.js';
import { listedExtension } from '../src/utils/appExtensions.js';
import {
    connectLanguages, languageOfFile, languages, languagesOf, useLanguages,
} from '../src/utils/languages.js';
import { makeRoot } from './libraryTree.js';
import cpp from '../../../extensions/cpp/crossbind.extension.js';

let root;
beforeEach(() => {
    root = makeRoot();
    vi.spyOn(logger, 'info').mockImplementation(() => {});
});
afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

const said = () => logger.info.mock.calls.map(([line]) => line);
const EXT = { source: ['c', 'cpp'] };
const toy = (name = 'toy', files = ['toy'], schemes = []) => ({
    name, files, schemes, surface: () => 'export default {};', link: () => ({}),
});
// cpp as a project lists it, in the test's project.
const cppOf = (options) => ({ name: 'cpp', contract: 12, language: cpp(options).language });
// A project's config as loadConfig gives it, its extensions each as listedExtension checks it.
const configOf = (...extensions) => ({
    ext: EXT,
    extensions: extensions.map((extension, i) => listedExtension({ contract: 11, root, ...extension }, `extensions[${i}]`, root)),
    packageSources: [],
});

describe('the languages of a project', () => {
    test("are its extensions', listed or brought, in their order, C and C++ as cpp gives them: crossbind brings none", () => {
        const listed = [cppOf(), { name: 'toy', language: toy() }, { name: 'rust', language: toy('rust', ['rs'], ['cargo']) }];
        expect(languagesOf(configOf(...listed)).map(({ name }) => name)).toEqual(['cpp', 'toy', 'rust']);
        expect(languagesOf(configOf()).map(({ name }) => name)).toEqual([]);
    });

    test('a dependency a language builds needs that language among the project\'s', () => {
        const config = { ...configOf({ name: 'toy', language: toy() }), allDependencies: [{ general: { name: 'confrust' }, export: { type: 'rust' } }] };
        expect(() => languagesOf(config)).toThrow(
            'crossbind: confrust is built by rust, which no extension of this project gives: list it in extensions, or update the library that brings it.',
        );
        expect(languagesOf({ ...config, allDependencies: [{ general: { name: 'zlib' }, export: { type: 'cmake' } }] }).map(({ name }) => name)).toEqual(['toy']);
    });

    test('two that build files of one ending stop the build, naming both and how to leave one out', () => {
        expect(() => languagesOf(configOf({ name: 'toy', language: toy() }, { name: 'acme-toy', language: toy('acme-toy') }))).toThrow(
            "crossbind: toy and acme-toy both build .toy files: leave one out, as without: ['acme-toy'] does.",
        );
    });

    test("one that takes an ending crossbind's own build would compile is asked first, and each build says so", () => {
        const config = configOf(cppOf(), { name: 'toy', language: toy('toy', ['toy', 'cpp']) });
        useLanguages(config);

        expect(languageOfFile('/app/src/native/math.cpp').name).toBe('toy');
        expect(languageOfFile('/app/src/native/hull.rs')).toBeNull();
        expect(said()).toEqual(['crossbind: toy builds .cpp files, which crossbind compiles as C and C++ sources otherwise.']);
        expect(languageOfFile('/app/src/native/vec.hpp').name).toBe('cpp');
    });

    test("C and C++ headers are cpp's, which one that takes them stops, as two of one ending do", () => {
        expect(() => languagesOf(configOf(cppOf(), { name: 'toy', language: toy('toy', ['toy', 'h']) }))).toThrow(
            "crossbind: cpp and toy both build .h files: leave one out, as without: ['toy'] does.",
        );
        expect(() => languagesOf(configOf(cppOf({ ext: { header: ['hpp'] } }), { name: 'toy', language: toy('toy', ['toy', 'h']) }))).not.toThrow();
    });

    test("a package source named as a language's import scheme stops the build", () => {
        const config = { ...configOf({ name: 'toy', language: toy('toy', ['toy'], ['toys']) }), packageSources: [{ name: 'toys' }] };
        expect(() => languagesOf(config)).toThrow(
            "crossbind: the package source toys is named as the scheme of toy's imports, toys:, which would take its imports: leave one out.",
        );
    });

    test("are connected to crossbind's services as they are used, once services are given", () => {
        const connect = vi.fn();
        useLanguages(configOf({ name: 'toy', language: { ...toy(), connect } }));
        expect(connect).not.toHaveBeenCalled();
        const services = { config: () => null };
        connectLanguages(services);
        expect(connect).toHaveBeenCalledWith(services);

        const other = vi.fn();
        useLanguages(configOf({ name: 'toy', language: { ...toy(), connect: other } }));
        expect(other).toHaveBeenCalledWith(services);
        expect(languages().map(({ name }) => name)).toEqual(['toy']);
    });
});

describe("a listed extension's language", () => {
    const listed = (language, contract = 11) => listedExtension({ name: 'toy', contract, root, language }, 'extensions[0]', root);

    test('is checked, what it does not give doing nothing', async () => {
        const { language } = listed(toy());

        expect(language.name).toBe('toy');
        expect(language.containerMounts()).toEqual([]);
        expect(language.tool('web')).toBeNull();
        expect(language.inputs({})).toEqual([]);
        expect(language.licenses('wasm', {})).toEqual([]);
        expect(language.missingTexts([])).toEqual([]);
        expect(language.notices).toBeNull();
        expect(() => language.scan({})).not.toThrow();
        await expect(language.prepare([])).resolves.toBeUndefined();
    });

    test('names what it lacks', () => {
        expect(() => listed({ name: 'toy', files: 'toy', schemes: [] })).toThrow(
            "crossbind: extensions[0]'s language is no language: it takes name, files, the endings of its files, and schemes, the schemes of its imports, as lists of words, with surface and link, functions.",
        );
        expect(() => listed({ ...toy(), surface: undefined })).toThrow(/extensions\[0\]'s language is no language/);
        expect(() => listed({ ...toy(), files: [] })).toThrow(/extensions\[0\]'s language is no language/);
    });

    test('is named as its extension', () => {
        expect(() => listed(toy('acme'))).toThrow("crossbind: extensions[0]'s language is named acme, not toy, its extension's name.");
    });
});
