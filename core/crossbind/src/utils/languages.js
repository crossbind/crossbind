import { languagesOfCrossbind } from './crossbindExtensions.js';

// The languages crossbind binds beside C and C++: those its own extensions give, by what marks a file, an import, a
// package and a key of packages as theirs. A language's code reaches no state, so modules that read imports load it.
export const languages = languagesOfCrossbind;

const hasEnding = (file, endings) => endings.some((ending) => file.endsWith(`.${ending}`));

export const languageOfFile = (file) => languages().find(({ files }) => hasEnding(file, files)) ?? null;
export const languageOfScheme = (specifier) => languages().find(({ schemes }) => schemes.some((scheme) => specifier.startsWith(`${scheme}:`))) ?? null;
export const languageOfPackage = (pkg) => languages().find(({ exportTypes }) => exportTypes.includes(pkg?.export?.type)) ?? null;
// A language's package stages its archive alone, which the consuming app links and bundles: a build's other steps skip
// it, saying so.
export const packageStepSkip = (config, target, step) => (languageOfPackage(config)
    ? `[${target.path}] ${step} skipped (${config.export.type} package - staticlib only)`
    : null);
export const languageFileEndings = () => languages().flatMap(({ files }) => files);
export const languageSchemes = () => languages().flatMap(({ schemes }) => schemes);
