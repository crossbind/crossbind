import { describe, test, expect } from 'vitest';
import { findImportSpecifiers, nativeSpecifierTest, schemeTest } from '../src/utils/nativeImports.js';
import { languages, useLanguages } from '../src/utils/languages.js';

const isNative = nativeSpecifierTest(['cargo', 'conan']);

describe('findImportSpecifiers', () => {
    test('finds every way a module names a literal specifier, once each', () => {
        const source = [
            "import { Native } from './native/native.h';",
            "import initNative from './a.h';",
            "import './b.h';",
            "export * from '@crossbind/extension-zlib/zlib.h';",
            "const c = await import('./c.hpp');",
            "const d = require('cargo:serde_json/de');",
            "import { Native as Again } from './native/native.h';",
        ].join('\n');

        expect(findImportSpecifiers(source)).toEqual([
            './native/native.h', './a.h', './b.h', '@crossbind/extension-zlib/zlib.h', './c.hpp', 'cargo:serde_json/de',
        ]);
    });

    test('finds no specifier built at run time', () => {
        expect(findImportSpecifiers("const name = 'zlib';\nawait import(`./${name}.h`);\nrequire(name + '.h');\n")).toEqual([]);
    });
});

describe('nativeSpecifierTest', () => {
    test('takes headers, modules, Rust files and the schemes of the project, as cargo: and conan:', () => {
        expect(['./a.h', './a.hpp', './a.i', './lib.rs', 'cargo:serde_json', 'conan:zlib/zlib.h', '@scope/pkg/x.hxx'].every(isNative)).toBe(true);
    });

    test('leaves every other module to Node, a scheme the project has not among them', () => {
        expect(['./a.js', 'node:fs', '@scope/pkg', './header.h.js', 'https://example.com/a.h.txt', 'vcpkg:fmt/format'].some(isNative)).toBe(false);
    });

    test("a project's schemes are those of its package sources, beside cargo", () => {
        const hasScheme = schemeTest(['cargo', 'conan', 'vcpkg']);

        expect(['cargo:uuid', 'conan:zlib/zlib.h', 'vcpkg:fmt/format'].every(hasScheme)).toBe(true);
        expect(['./conan:zlib.h', 'conans:zlib/zlib.h', 'node:fs', 'conan'].some(hasScheme)).toBe(false);
    });

    test('a project with no source and no language of a scheme takes no specifier by a scheme', () => {
        const isAppNative = nativeSpecifierTest([]);

        expect([': return `import ', ':s=', 'conan:zlib/zlib.h', 'cargo:uuid'].some(schemeTest([]))).toBe(false);
        expect([': return `import ', ':s=', 'cargo:uuid'].some(isAppNative)).toBe(false);
        expect(isAppNative('./a.h')).toBe(true);
    });

    // An app lists no language when it binds nothing of its own, as the crossbind app does, while its dependencies'
    // code imports '.' and '..', which no ending names.
    test('a project with no language takes no specifier by its ending, though one ends in a dot', () => {
        const chosen = languages();
        useLanguages({ ext: { source: [] }, extensions: [], packageSources: [] });
        try {
            const isAppNative = nativeSpecifierTest([]);

            expect(['.', '..', './', './a.h', './lib.rs', 'pkg.'].some(isAppNative)).toBe(false);
        } finally {
            useLanguages({ ext: { source: [] }, extensions: chosen.map((language) => ({ name: language.name, language })), packageSources: [] });
        }
    });
});
