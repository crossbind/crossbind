import { languages } from './languages.js';

// What a build outside crossbind's own steps takes of the languages crossbind binds, as React Native's Gradle and Xcode
// builds do: a target's archives of the app's own code in them, which load whole, and the files a cached result of them
// is made from (the sources under `roots`, the files crossbind generated in `cache`, and with `runtime` their runtime's).
export const languageArchives = (target, config) => languages().flatMap((language) => language.link(target, { config, depends: [] }).archives ?? []);

export const languageInputs = (options) => languages().flatMap((language) => language.inputs(options));
