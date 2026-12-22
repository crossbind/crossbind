// A name prefixes the extension's functions and names its C++ entry, crossbind_extension_<name>.
export const NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// The steps an object gives are functions.
function assertSteps(where, object, steps) {
    const notSteps = steps.filter((step) => object[step] !== undefined && typeof object[step] !== 'function');
    if (notSteps.length > 0) throw new Error(`crossbind: ${where}'s ${notSteps.join(' and ')} ${notSteps.length > 1 ? 'are' : 'is'} no function.`);
}

const PACKAGE_SOURCE_STEPS = ['check', 'inputs', 'install'];
const PACKAGE_SOURCE_KEYS = ['storeUnits', ...PACKAGE_SOURCE_STEPS];
// A package source's name starts its imports, its key in crossbind.config.js and its folders beside crossbind's own:
// one word, and none that means something there already: an import scheme of a bundler or a runtime, a folder of
// crossbind's, or a device's name, which Windows gives no folder. A language's scheme is the project's to keep
// (languagesOf).
const SOURCE_NAME = /^[a-z][a-z0-9]*$/;
const KEPT_SOURCE_NAMES = [
    'node', 'file', 'data', 'http', 'https', 'npm', 'virtual', 'blob', 'bun', 'deno', 'jsr', 'cloudflare', 'workerd',
    'all', 'android', 'build', 'cache', 'config', 'deps', 'hermes', 'keys', 'secrets', 'sysroots', 'types',
    'con', 'prn', 'aux', 'nul',
];
const STORE_SEGMENT = /^[A-Za-z0-9_-][A-Za-z0-9_.-]*$/;
// Folders of a source's store that never change once written, as p/*/p names one in each folder of p.
const isStoreUnit = (unit) => typeof unit === 'string'
    && unit.split('/').every((segment) => segment === '*' || STORE_SEGMENT.test(segment))
    && unit.split('/').includes('*');

// A package source as crossbind runs it, under its extension's name: the folders of its store a remote runner sends
// back, and its steps, which keep the object as their this.
export function checkedPackageSource(packageSource, where, name) {
    if (!isObject(packageSource)) throw new Error(`crossbind: ${where} is no object.`);
    const unknown = Object.keys(packageSource).find((key) => !PACKAGE_SOURCE_KEYS.includes(key));
    if (unknown) throw new Error(`crossbind: ${where} takes ${PACKAGE_SOURCE_KEYS.join(', ')}; ${unknown} is none of them.`);
    if (!SOURCE_NAME.test(name) || KEPT_SOURCE_NAMES.includes(name)) {
        throw new Error(`crossbind: ${where} makes ${name} the name of a package source, which starts its imports, as ${name}:<package>/<header>: one word of lowercase letters and digits, and none of ${KEPT_SOURCE_NAMES.join(', ')}.`);
    }
    const storeUnits = packageSource.storeUnits ?? [];
    if (!Array.isArray(storeUnits) || !storeUnits.every(isStoreUnit)) {
        throw new Error(`crossbind: ${where}.storeUnits is no list of the folders of its store that never change once written, each a path with a * for a folder's name, as 'p/*/p'.`);
    }
    assertSteps(where, packageSource, PACKAGE_SOURCE_STEPS);
    if (!packageSource.check) throw new Error(`crossbind: ${where} has no check, the step that takes what the project's graph declares to ${name}.`);
    if (!packageSource.install) throw new Error(`crossbind: ${where} has no install, the step that installs a target's packages.`);
    const steps = PACKAGE_SOURCE_STEPS.filter((step) => packageSource[step]).map((step) => [step, packageSource[step].bind(packageSource)]);
    return { storeUnits: [...storeUnits], ...Object.fromEntries(steps) };
}

// An integration teaches crossbind() one tool: claims and plugin for a tool with a plugin list, with calls naming the
// methods such a tool calls first, or wraps and wrap for a tool whose config crossbind() wraps. platforms names what the
// tool bundles for beside its page, in one process. Its steps keep the object as their this.
const INTEGRATION_KEYS = ['calls', 'claims', 'plugin', 'wraps', 'wrap', 'tool', 'platforms'];
const INTEGRATION_STEPS = ['claims', 'plugin', 'wraps', 'wrap'];
const INTEGRATION_PAIRS = [['claims', 'plugin'], ['wraps', 'wrap']];

function checkedTool(tool, where) {
    const fields = ['owns', 'build', 'serve'];
    if (!isObject(tool) || !tool.owns || !tool.build || Object.keys(tool).some(key => !fields.includes(key))) {
        throw new Error('crossbind: ' + where + "'s tool needs owns, build and optionally serve.");
    }
    assertSteps(where, tool, fields);
    return Object.fromEntries(Object.keys(tool).map(key => [key, tool[key].bind(tool)]));
}

const isListOfNames = (names) => Array.isArray(names) && names.every((name) => typeof name === 'string' && name.length > 0) && new Set(names).size === names.length;

export function checkedIntegration(integration, where) {
    if (!isObject(integration)) throw new Error(`crossbind: ${where} is no object, as { claims, plugin } or { wraps, wrap } is.`);
    const unknown = Object.keys(integration).find((key) => !INTEGRATION_KEYS.includes(key));
    if (unknown) throw new Error(`crossbind: ${where} takes ${INTEGRATION_KEYS.join(', ')}; ${unknown} is none of them.`);
    assertSteps(where, integration, INTEGRATION_STEPS);
    const given = INTEGRATION_STEPS.filter((step) => integration[step] !== undefined);
    const pair = INTEGRATION_PAIRS.find((steps) => given.length === 2 && steps.every((step) => given.includes(step)));
    if (!pair) {
        throw new Error(`crossbind: ${where} gives ${given.join(' and ') || 'none of its steps'}: it gives claims and plugin, for a tool with a plugin list, or wraps and wrap, for a tool whose config crossbind() wraps.`);
    }
    const { platforms } = integration;
    if (platforms !== undefined && !isListOfNames(platforms)) {
        throw new Error(`crossbind: ${where}.platforms is no list of the platforms its tool bundles for beside its page, each named once, as ['ios', 'android'].`);
    }
    const steps = {
        ...Object.fromEntries(pair.map((step) => [step, integration[step].bind(integration)])),
        ...(integration.tool === undefined ? {} : { tool: checkedTool(integration.tool, where) }),
        ...(platforms && { platforms: [...platforms] }),
    };
    if (pair[0] === 'wraps') {
        if (integration.calls !== undefined) throw new Error(`crossbind: ${where} gives calls, the methods a tool with a plugin list calls first, beside wraps.`);
        return steps;
    }
    const calls = integration.calls ?? [];
    if (!isListOfNames(calls)) {
        throw new Error(`crossbind: ${where}.calls is no list of the methods its tool calls first, each named once, as ['apply'].`);
    }
    return { calls: [...calls], ...steps };
}
