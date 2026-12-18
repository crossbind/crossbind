import upath from 'upath';
import { describe, expect, test } from 'vitest';
import cpp from '../../../extensions/cpp/index.js';
import { librarySettings, projectSettings, settingsOf } from '../../../extensions/cpp/src/settings.js';

const project = (cppDeclarations) => ({
    paths: { project: '/app', native: ['/app/src/native'] },
    declaredOptions: { cpp: cppDeclarations },
});
// A folder a declaration's paths resolve against, as the host's absolute paths are: on Windows, with its drive.
const APP = upath.resolve('/app');
const ZLIB = upath.resolve('/node_modules/@crossbind/extension-zlib');
const root = (options) => ({ via: 'crossbind.config.js', isRoot: true, dir: APP, options });
const zlib = { general: { extension: 'zlib' }, paths: { native: [] } };
const fromZlib = (options) => ({ via: 'zlib', isRoot: false, dir: ZLIB, options });

describe('cpp({ … })', () => {
    test("takes today's names, and types as true or false", () => {
        expect(cpp().options).toBeUndefined();
        expect(cpp({ types: true, headerDir: 'include' }).options).toEqual({ types: true, paths: { header: ['include'] } });
        expect(() => cpp({ header: ['include'] })).toThrow("crossbind: cpp takes headerDir, moduleDir, paths, ext, types, bindings, publicHeaders, headerPrelude, ignoredDeclarations, swigPreamble, swigInlineIncludes, not 'header'.");
        expect(() => cpp({ paths: { header: ['include'] } })).toThrow(/headerDir/);
        expect(() => cpp({ paths: { cmake: '' } })).toThrow(/cmake/);
        expect(() => cpp({ types: 'yes' })).toThrow("crossbind: cpp's types must be true or false (got 'yes').");
    });

    test('binds the endings it is given as its files', () => {
        expect(cpp().language.files).toEqual(['h', 'hpp', 'hxx', 'hh', 'i']);
        expect(cpp({ ext: { header: ['h'] } }).language.files).toEqual(['h', 'i']);
    });
});

describe("cpp's settings", () => {
    test("of the project are crossbind.config.js's, its folders relative to it and its native folders unless given", () => {
        expect(projectSettings(project([]))).toEqual({
            header: ['/app/src/native'], module: ['/app/src/native'], ext: { header: ['h', 'hpp', 'hxx', 'hh'], module: ['i'] }, types: false, bindings: {},
        });
        const given = projectSettings(project([root({ paths: { header: ['include', '../kit'] }, types: true, headerPrelude: ['pre.h'] }), fromZlib({ headerPrelude: ['zconf.h'] })]));
        expect(given).toMatchObject({ header: [`${APP}/include`, upath.resolve('/kit')], module: ['/app/src/native'], types: true, headerPrelude: ['pre.h'] });
    });

    test("of a library are its descriptor's, for its headers alone, its folders relative to its package", () => {
        const config = project([root({ headerPrelude: ['pre.h'] }), fromZlib({ publicHeaders: ['zlib.h'], paths: { header: ['include'] } })]);
        expect(librarySettings(zlib, config)).toEqual({ publicHeaders: ['zlib.h'], paths: { header: ['include'] }, header: [`${ZLIB}/include`] });
        expect(librarySettings({ general: { extension: 'png' }, paths: { native: ['/png/src'] } }, config)).toEqual({ header: ['/png/src'] });
        expect(settingsOf(zlib, config)).toEqual(librarySettings(zlib, config));
        expect(settingsOf(config, config)).toEqual(projectSettings(config));
    });

    test("a library that gives what a project gives of its own build alone stops the build, naming it", () => {
        for (const options of [{ types: true }, { bindings: { headers: ['zlib.h'] } }, { ext: { header: ['h'] } }, { paths: { module: ['swig'] } }]) {
            expect(() => librarySettings(zlib, project([fromZlib(options)]))).toThrow(
                `crossbind: zlib gives cpp ${Object.keys(options)[0]}, which a project gives of its own build alone: a library gives where its headers are and what SWIG needs to read them.`,
            );
        }
    });
});
