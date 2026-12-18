import { AsyncLocalStorage } from 'node:async_hooks';
import logger from './logger.js';
import { C_TYPES } from './packageType.js';

// The languages crossbind binds, by what marks a file, an import and a package as theirs: those the project's
// extensions give, listed or brought, C and C++ headers among them as cpp gives them; crossbind brings none. A
// language connects to the services for the active project after its config loads.

// The project's languages stay connected while building a dependency. Its hooks, including
// any nested steps, read the package being built until the build returns or throws.
const building = new AsyncLocalStorage();
export const withPackageConfig = (config, build) => building.run(config, build);
export const languageConfig = project => building.getStore() ?? project;

let chosen = [];
let services = null;
export const languages = () => chosen;
// The languages a config's extensions give, unchecked: a dependency's config lists none.
export const listedLanguages = (config) => config.extensions.flatMap(({ language }) => language ?? []);

function assertOneEach(listed) {
    listed.forEach((language, i) => language.files.forEach((ending) => {
        const other = listed.slice(i + 1).find(({ files }) => files.includes(ending));
        if (other) throw new Error(`crossbind: ${language.name} and ${other.name} both build .${ending} files: leave one out, as without: ['${other.name}'] does.`);
    }));
}

function assertFreeSchemes(sources, all) {
    sources.forEach(({ name }) => {
        const language = all.find(({ schemes }) => schemes.includes(name));
        if (language) throw new Error(`crossbind: the package source ${name} is named as the scheme of ${language.name}'s imports, ${name}:, which would take its imports: leave one out.`);
    });
}

// A dependency a language builds, as rust({ crate: '.' }) makes a package Rust's, links through that language.
function assertBuilt(dependencies, all) {
    dependencies.forEach(({ general, export: exported }) => {
        if (C_TYPES.includes(exported?.type) || all.some(({ name }) => name === exported?.type)) return;
        throw new Error(`crossbind: ${general.name} is built by ${exported.type}, which no extension of this project gives: list it in extensions, or update the library that brings it.`);
    });
}

// The languages of a project's config, checked: no two of its extensions build files of one ending, no package source
// is named as a language's import scheme, and each package a language builds has it.
export function languagesOf(config) {
    const listed = listedLanguages(config);
    assertOneEach(listed);
    assertFreeSchemes(config.packageSources ?? [], listed);
    assertBuilt(config.allDependencies ?? [], listed);
    return listed;
}

// What a language takes that crossbind's own C and C++ build would compile otherwise, a line each.
const takenEndings = (config) => languagesOf(config).flatMap((language) => language.files.flatMap((ending) => {
    if (!config.ext.source.includes(ending)) return [];
    return [`crossbind: ${language.name} builds .${ending} files, which crossbind compiles as C and C++ sources otherwise.`];
}));

// Connect the project's language extensions to its build services.
export function useLanguages(config, api = services) {
    services = api;
    chosen = languagesOf(config);
    takenEndings(config).forEach((line) => logger.info(line));
    if (services) chosen.forEach((language) => language.connect(services));
}

export function connectLanguages(given) {
    services = given;
    languages().forEach((language) => language.connect(given));
}

const hasEnding = (file, endings) => endings.some((ending) => file.endsWith(`.${ending}`));

export const languageOfFile = (file) => languages().find(({ files }) => hasEnding(file, files)) ?? null;
export const languageOfScheme = (specifier) => languages().find(({ schemes }) => schemes.some((scheme) => specifier.startsWith(`${scheme}:`))) ?? null;
// A package a language builds, its type the language's name (loadConfig.js).
export const languageOfPackage = (pkg) => languages().find(({ name }) => name === pkg?.export?.type) ?? null;
// A language's package stages its archive alone, which the consuming app links and bundles: a build's other steps skip
// it, saying so.
export const packageStepSkip = (config, target, step) => (languageOfPackage(config)
    ? `[${target.path}] ${step} skipped (${config.export.type} package - staticlib only)`
    : null);
export const languageFileEndings = () => languages().flatMap(({ files }) => files);
export const languageSchemes = () => languages().flatMap(({ schemes }) => schemes);
// The notices of the languages that copy one beside a build, as Rust's standard library's.
export const languageNotices = () => languages().flatMap(({ notices }) => (notices ? [notices] : []));
// Where the headers of a config are, the project's or one of its dependencies', and their endings, as the languages that
// bind them say: what crossbind's C and C++ build includes, and installs with a library it builds. Its config loading,
// before the project chooses its languages, gives them.
export function languageHeaders(config, project = config, chosenLanguages = languages()) {
    const given = chosenLanguages.map((language) => language.headers(config, project));
    return { dirs: given.flatMap(({ dirs }) => dirs), endings: given.flatMap(({ endings }) => endings) };
}
// The languages that bind a file into a bridge the Bridge lib compiles, as C++'s headers.
export const bridgeLanguages = () => languages().filter(({ bind }) => typeof bind === 'function');
