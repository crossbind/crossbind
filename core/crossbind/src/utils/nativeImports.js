import fs from 'node:fs';
import appSourceFiles from './appSources.js';
import { languageFileEndings } from './languages.js';

// Static imports and re-exports, side-effect imports, and import() or require() of a literal. A specifier
// built at run time is not found.
const IMPORT_SPECIFIER = /\b(?:from|import\s*\(?|require\s*\()\s*(['"])([^'"\n]+)\1/g;

export function findImportSpecifiers(text) {
    return [...new Set([...text.matchAll(IMPORT_SPECIFIER)].map((match) => match[2]))];
}

// The endings of the files the project's languages bind, C++'s headers among them.
export const nativeExtensions = () => languageFileEndings();

// Whether a specifier opens with one of the schemes an import names a store by, as cargo: and conan: are.
export const schemeTest = (schemes) => {
    if (schemes.length === 0) return () => false;
    const scheme = new RegExp(`^(${schemes.join('|')}):`);
    return (specifier) => scheme.test(specifier);
};

// What a specifier names a store by before a colon, as conan: in conan:zlib/zlib.h; a drive, as c:/, names none.
const SCHEME = /^([a-z][a-z0-9]*):(?![\\/])/;
export const schemeOf = (specifier) => SCHEME.exec(specifier)?.[1] ?? null;

// What stops an import of a native file by a scheme no extension of the project takes: the package that would.
export const unlistedScheme = (specifier, scheme) => new Error(`crossbind: ${specifier} imports by ${scheme}:, which no extension of this project takes. List the one that does, as crossbind add @crossbind/extension-${scheme} adds crossbind's own where it has one.`);

// Whether a specifier ends as a file of the project's languages: none where it lists no language, though one ends in a dot.
const endingTest = (endings) => {
    if (endings.length === 0) return () => false;
    const ending = new RegExp(`\\.(${endings.join('|')})$`);
    return (specifier) => ending.test(specifier);
};

export const nativeSpecifierTest = (schemes) => {
    const hasEnding = endingTest(nativeExtensions());
    const hasScheme = schemeTest(schemes);
    return (specifier) => hasScheme(specifier) || hasEnding(specifier);
};

export function findNativeImportsIn(projectDir, isNative, output) {
    return appSourceFiles(projectDir, output).flatMap((importer) => findImportSpecifiers(fs.readFileSync(importer, 'utf8'))
        .filter(isNative)
        .map((specifier) => ({ importer, specifier })));
}
