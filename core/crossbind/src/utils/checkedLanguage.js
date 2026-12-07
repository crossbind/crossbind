import { assertSpoken } from './embindAbi.js';

// A listed extension's language as crossbind asks it: its name, the endings of its files and the schemes of its imports,
// what its files give JavaScript and what a link takes of it, and the flat binding ABI's version its producer speaks;
// what it does not give does nothing.

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const isWords = (list) => Array.isArray(list) && list.every((word) => typeof word === 'string' && /^[a-z0-9]+$/.test(word));

const NOTHING = Object.freeze({
    connect: () => {},
    // A language that binds a file into a bridge the Bridge lib compiles, as C++, gives bind and what each build binds.
    projectFiles: () => [],
    boundFiles: () => [],
    bindImports: () => [],
    importedNames: () => [],
    packageTypes: () => {},
    classes: () => [],
    aliases: () => [],
    prebuiltDir: () => '',
    headers: () => ({ dirs: [], endings: [] }),
    shippedFiles: () => [],
    scan: () => {},
    prepare: async () => {},
    containerMounts: () => [],
    tool: () => null,
    inputs: () => [],
    licenses: () => [],
    missingTexts: () => [],
    notices: null,
    isPackage: () => false,
});

export default function checkedLanguage(language, where, name) {
    const isLanguage = isObject(language) && typeof language.name === 'string'
        && isWords(language.files) && language.files.length > 0 && isWords(language.schemes)
        && typeof language.surface === 'function' && typeof language.link === 'function';
    if (!isLanguage) {
        throw new Error(`crossbind: ${where}'s language is no language: it takes name, files, the endings of its files, and schemes, the schemes of its imports, as lists of words, with surface and link, functions.`);
    }
    if (language.name !== name) throw new Error(`crossbind: ${where}'s language is named ${language.name}, not ${name}, its extension's name.`);
    assertSpoken(language.abi, where);
    return Object.freeze({ ...NOTHING, ...language });
}
