import fs from 'node:fs';
import upath from 'upath';
import logger from './logger.js';
import { inWords } from './extensionGraph.js';

// What crossbind.config.js changes in the libraries it links: overrides and without, read in the project being built
// alone, as the entries the dependencies' build reads. In a library's own build one that changes a dependency is said,
// and stops the build npm runs before publishing: its users would link the dependency as its recipe says.

const PUBLISH_EVENTS = ['prepublishOnly', 'prepack'];
const OLD_FILES = ['crossbind.overrides.js', 'crossbind.overrides.mjs', 'crossbind.overrides.cjs'];
const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function checked(config) {
    const overrides = config.overrides ?? {};
    if (!isObject(overrides)) {
        throw new Error('crossbind: overrides in crossbind.config.js is no object of the libraries to build otherwise, as overrides: { proj: { rebuild: true } } is.');
    }
    const notObject = Object.keys(overrides).find((name) => !isObject(overrides[name]));
    if (notObject) {
        throw new Error(`crossbind: overrides.${notObject} in crossbind.config.js is no object, as { rebuild: true }, { exclude: true } or a recipe's keys are.`);
    }
    const without = config.without ?? [];
    if (!Array.isArray(without) || !without.every((name) => typeof name === 'string')) {
        throw new Error("crossbind: without in crossbind.config.js is no list of the names of libraries and extensions to leave out, as without: ['Lerc'] is.");
    }
    return { overrides, without };
}

export default function rootOverrides(config, { configDir, isLibrary = false, event = process.env.npm_lifecycle_event }) {
    if (OLD_FILES.some((name) => fs.existsSync(upath.join(configDir, name)))) {
        throw new Error('crossbind: crossbind.overrides.js is no longer read: move what it holds into crossbind.config.js, as overrides: { <name>: {...} } and without: [<name>].');
    }
    const { overrides, without } = checked(config);
    // A library's features defined here join its own (libraryFeatures.js): no change of its recipe, though one still.
    const recipes = Object.fromEntries(Object.entries(overrides).map(([name, { features, ...recipe }]) => [name, recipe]));
    const entries = { ...recipes, ...Object.fromEntries(without.map((name) => [name, { ...recipes[name], exclude: true }])) };
    const changed = Object.keys(entries);
    if (changed.length === 0) return null;
    if (isLibrary) {
        const keys = inWords([Object.keys(overrides).length ? 'overrides' : null, without.length ? 'without' : null].filter(Boolean));
        const many = changed.length > 1;
        const what = `${inWords(changed)} ${many ? 'are' : 'is'} built otherwise than ${many ? 'their recipes say' : 'its recipe says'}, in crossbind.config.js's ${keys}`;
        if (PUBLISH_EVENTS.includes(event)) {
            throw new Error(`crossbind: ${what}: a library published so would link a dependency its users do not get. Remove ${many ? 'them' : 'it'} before publishing, or change the dependency's recipe.`);
        }
        logger.info(`crossbind: ${what}; this build is local: publishing stops on it.`);
    }
    return entries;
}
