// What a package's config says it is (loadConfig.js): C or C++, built with CMake or from its sources, or else the name of
// the language that builds it, which a config holds before its project's state chooses the languages.
export const C_TYPES = Object.freeze(['cmake', 'source']);

export const isBuiltByLanguage = (config) => typeof config?.export?.type === 'string' && !C_TYPES.includes(config.export.type);
