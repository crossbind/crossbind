
// What a publisher, an installer, a package source and a command of an extension's give, as crossbind takes them.

// A name prefixes the extension's functions and names its C++ entry, crossbind_extension_<name>.
export const NAME = /^[a-z][a-z0-9]*(-[a-z0-9]+)*$/;

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// The platforms a publisher takes apps of, by the command line's names, and desktop for the three of them.
export const PUBLISH_PLATFORMS = ['android', 'ios', 'macos', 'linux', 'windows'];
const DESKTOP_PLATFORMS = ['macos', 'linux', 'windows'];

// The platforms a publisher or an installer names, one or a list of those it may, desktop for the three of them.
function checkedPlatforms(where, platform, allowed) {
    const named = [platform].flat();
    if (named.length === 0 || !named.every((one) => [...allowed, 'desktop'].includes(one))) {
        throw new Error(`crossbind: ${where}.platform is no platform or list of them, of ${[...allowed, 'desktop'].join(', ')}.`);
    }
    return [...new Set(named.flatMap((one) => (one === 'desktop' ? DESKTOP_PLATFORMS : [one])))];
}

// The platforms a publisher goes first for: all of its own for true, else those it lists of them.
function defaultPlatforms(where, isDefault, platforms) {
    if (isDefault === undefined || isDefault === false) return [];
    if (isDefault === true) return platforms;
    if (!Array.isArray(isDefault) || isDefault.length === 0 || !isDefault.every((one) => platforms.includes(one))) {
        throw new Error(`crossbind: ${where}.isDefault is neither true nor a list of its platforms, of ${platforms.join(', ')}.`);
    }
    return [...new Set(isDefault)];
}

// The steps an object gives are functions.
function assertSteps(where, object, steps) {
    const notSteps = steps.filter((step) => object[step] !== undefined && typeof object[step] !== 'function');
    if (notSteps.length > 0) throw new Error(`crossbind: ${where}'s ${notSteps.join(' and ')} ${notSteps.length > 1 ? 'are' : 'is'} no function.`);
}
// A publisher's steps: those of an upload; release, which crossbind app release runs to put out what testers have;
// send, which crossbind app store --send runs to send the store's page alone; state, which tells what the store has
// now; and guide.
const PUBLISHER_KEYS = ['platform', 'isDefault', 'store', 'options', 'after', 'canStage', 'build', 'check', 'buildNumber', 'buildEnv', 'upload', 'release', 'send', 'state', 'guide'];
const PUBLISHER_STEPS = ['build', 'check', 'buildNumber', 'buildEnv', 'upload', 'release', 'send', 'state', 'guide'];
// The steps of a publisher that builds, which one after another publisher leaves to that one.
const BUILD_STEPS = ['build', 'buildNumber', 'buildEnv'];
// The options `crossbind app upload` has of its own, with crossbind's: no publisher's takes the name of one, nor that of
// one the build of the project's tool takes, which the upload checks.
const COMMAND_OPTIONS = ['platform', 'help', 'version'];
// An option's name, as JavaScript writes it, whose --kebab-case the command line takes.
const OPTION_NAME = /^[a-z][a-zA-Z0-9]*$/;
const OPTION_KEYS = ['help', 'value', 'default'];

// An option as the command line takes it, which is a flag or takes a value.
function checkedOption(where, name, option) {
    const at = `${where}.options.${name}`;
    if (!OPTION_NAME.test(name) || COMMAND_OPTIONS.includes(name)) {
        throw new Error(`crossbind: ${where}.options names ${name}, which is no option of its own: one of letters and digits, starting with a lowercase letter, but ${COMMAND_OPTIONS.slice(0, -1).join(', ')} and ${COMMAND_OPTIONS.at(-1)}.`);
    }
    if (!isObject(option) || typeof option.help !== 'string') throw new Error(`crossbind: ${at} is no option, which is { help } for a flag and { help, value } for one that takes a value.`);
    const unknown = Object.keys(option).find((key) => !OPTION_KEYS.includes(key));
    if (unknown) throw new Error(`crossbind: ${at} takes ${OPTION_KEYS.join(', ')}; ${unknown} is none of them.`);
    if (option.value !== undefined && typeof option.value !== 'string') throw new Error(`crossbind: ${at}.value is no name of the value it takes, as '<track>'.`);
    if (option.default !== undefined && (option.value === undefined || typeof option.default !== 'string')) {
        throw new Error(`crossbind: ${at}.default is no value of an option that takes one: a string, beside its value.`);
    }
    return { help: option.help, value: option.value ?? null, default: option.default ?? null };
}

// A publisher as crossbind runs it: the platforms it takes apps of, those of them an upload that names no store goes to it
// for, the name its store goes by, the options it takes on the command line, the publisher it comes after, where it does, whether its release reaches a share of the users at first, as --rollout asks, and its steps, which keep the object as their this.
export function checkedPublisher(publisher, where) {
    if (!isObject(publisher)) throw new Error(`crossbind: ${where} is no object.`);
    const unknown = Object.keys(publisher).find((key) => !PUBLISHER_KEYS.includes(key));
    if (unknown) throw new Error(`crossbind: ${where} takes ${PUBLISHER_KEYS.join(', ')}; ${unknown} is none of them.`);
    const platforms = checkedPlatforms(where, publisher.platform, PUBLISH_PLATFORMS);
    const isDefault = defaultPlatforms(where, publisher.isDefault, platforms);
    if (publisher.store !== undefined && typeof publisher.store !== 'string') throw new Error(`crossbind: ${where}.store is no name.`);
    if (publisher.after !== undefined && (typeof publisher.after !== 'string' || !NAME.test(publisher.after))) {
        throw new Error(`crossbind: ${where}.after is no name of a publisher.`);
    }
    if (publisher.canStage !== undefined && typeof publisher.canStage !== 'boolean') throw new Error(`crossbind: ${where}.canStage is neither true nor false.`);
    assertSteps(where, publisher, PUBLISHER_STEPS);
    if (!publisher.upload) throw new Error(`crossbind: ${where} has no upload, the step that sends the app to its store.`);
    const ownBuild = BUILD_STEPS.filter((step) => publisher[step]);
    if (publisher.after !== undefined && ownBuild.length > 0) {
        throw new Error(`crossbind: ${where} comes after ${publisher.after}, whose build it publishes from, so it takes no ${ownBuild.join(' or ')}.`);
    }
    const options = publisher.options ?? {};
    if (!isObject(options)) throw new Error(`crossbind: ${where}.options is no object of options.`);
    const steps = PUBLISHER_STEPS.filter((step) => publisher[step]).map((step) => [step, publisher[step].bind(publisher)]);
    return {
        platforms,
        ...(isDefault.length > 0 ? { isDefault } : {}),
        store: publisher.store ?? null,
        options: Object.fromEntries(Object.entries(options).map(([name, option]) => [name, checkedOption(where, name, option)])),
        after: publisher.after ?? null,
        ...(publisher.canStage ? { canStage: true } : {}),
        ...Object.fromEntries(steps),
    };
}

const INSTALLER_STEPS = ['check', 'make'];
const INSTALLER_KEYS = ['platform', 'isLast', 'licenses', ...INSTALLER_STEPS];

// An installer as crossbind runs it: the desktop platforms whose apps it makes what installs, whether it runs after the
// others, whatever app({ installers }) names, and its steps, which keep the object as their this.
export function checkedInstaller(installer, where) {
    if (!isObject(installer)) throw new Error(`crossbind: ${where} is no object.`);
    const unknown = Object.keys(installer).find((key) => !INSTALLER_KEYS.includes(key));
    if (unknown) throw new Error(`crossbind: ${where} takes ${INSTALLER_KEYS.join(', ')}; ${unknown} is none of them.`);
    const platforms = checkedPlatforms(where, installer.platform, DESKTOP_PLATFORMS);
    if (installer.isLast !== undefined && typeof installer.isLast !== 'boolean') throw new Error(`crossbind: ${where}.isLast is no boolean.`);
    assertSteps(where, installer, INSTALLER_STEPS);
    if (!installer.make) throw new Error(`crossbind: ${where} has no make, the step that makes what installs the app.`);
    const steps = INSTALLER_STEPS.filter((step) => installer[step]).map((step) => [step, installer[step].bind(installer)]);
    return { platforms, ...(installer.isLast ? { isLast: true } : {}), ...Object.fromEntries(steps) };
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
// methods such a tool calls first, or wraps and wrap for a tool whose config crossbind() wraps. Its steps keep the
// object as their this.
const INTEGRATION_KEYS = ['calls', 'claims', 'plugin', 'wraps', 'wrap', 'tool'];
const INTEGRATION_STEPS = ['claims', 'plugin', 'wraps', 'wrap'];
const INTEGRATION_PAIRS = [['claims', 'plugin'], ['wraps', 'wrap']];
const TOOL_KEYS = ['owns', 'command', 'options', 'previews', 'devArgs', 'page', 'watch'];
const TOOL_STEPS = ['owns', 'command'];

// The tool crossbind app runs: owns says whether a project has it, command what runs it for dev or build, options the
// names of those its build takes, which no publisher's may take, previews whether crossbind app preview runs on it,
// true or a function that checks the project's tool first and says how, devArgs, of a tool whose dev server leaves the
// app to crossbind, the arguments that put the server on the port and host crossbind picks, page, of a tool that writes
// the page after its own hooks have run, the page's folder once its build has ended and the folder the apps go to, and
// watch, of a tool with no dev server of its own, its own watch of the page's sources, which tells crossbind's session
// each round over IPC.
function checkedTool(tool, where) {
    if (!isObject(tool)) throw new Error(`crossbind: ${where}'s tool is no object, as { owns, command } is.`);
    if (tool.build) {
        const fields = ['owns', 'build', 'serve'];
        const bad = Object.keys(tool).find(key => !fields.includes(key));
        if (bad || !tool.owns) throw new Error('crossbind: ' + where + "'s tool needs owns, build and optionally serve.");
        assertSteps(where, tool, fields);
        return Object.fromEntries(Object.keys(tool).map(key => [key, tool[key].bind(tool)]));
    }
    const unknown = Object.keys(tool).find((key) => !TOOL_KEYS.includes(key));
    if (unknown) throw new Error(`crossbind: ${where}'s tool takes ${TOOL_KEYS.join(', ')}; ${unknown} is none of them.`);
    if (!tool.command) throw new Error(`crossbind: ${where}'s tool gives no command, which crossbind app runs the tool with.`);
    if (!tool.owns) throw new Error(`crossbind: ${where}'s tool gives no owns, which says whether a project has the tool.`);
    assertSteps(`${where}'s tool`, tool, TOOL_STEPS);
    const options = tool.options ?? [];
    if (!Array.isArray(options) || !options.every((name) => typeof name === 'string' && OPTION_NAME.test(name))) {
        throw new Error(`crossbind: ${where}'s tool.options is no list of the names of the options its build takes, as JavaScript writes them, as ['mode', 'outDir'].`);
    }
    if (tool.previews !== undefined && !['boolean', 'function'].includes(typeof tool.previews)) {
        throw new Error(`crossbind: ${where}'s tool.previews is neither a boolean nor a function.`);
    }
    assertSteps(`${where}'s tool`, tool, ['devArgs', 'page', 'watch']);
    return {
        ...Object.fromEntries(TOOL_STEPS.map((step) => [step, tool[step].bind(tool)])),
        options: [...options],
        previews: typeof tool.previews === 'function' ? tool.previews.bind(tool) : tool.previews === true,
        ...(tool.devArgs ? { devArgs: tool.devArgs.bind(tool) } : {}),
        ...(tool.page ? { page: tool.page.bind(tool) } : {}),
        ...(tool.watch ? { watch: tool.watch.bind(tool) } : {}),
    };
}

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
    const steps = {
        ...Object.fromEntries(pair.map((step) => [step, integration[step].bind(integration)])),
        ...(integration.tool === undefined ? {} : { tool: checkedTool(integration.tool, where) }),
    };
    if (pair[0] === 'wraps') {
        if (integration.calls !== undefined) throw new Error(`crossbind: ${where} gives calls, the methods a tool with a plugin list calls first, beside wraps.`);
        return steps;
    }
    const calls = integration.calls ?? [];
    if (!Array.isArray(calls) || !calls.every((call) => typeof call === 'string' && call.length > 0) || new Set(calls).size !== calls.length) {
        throw new Error(`crossbind: ${where}.calls is no list of the methods its tool calls first, each named once, as ['apply'].`);
    }
    return { calls: [...calls], ...steps };
}

// What an extension adds that runs from the command line, commands or keys, by their names: each its line of help, the
// options it takes, as a publisher's, the step that does its work, and the other steps its kind takes, which keep the
// object as their this.
function checkedRunnables(entries, where, {
    noun, example, help, work, steps = [],
}) {
    if (!isObject(entries)) throw new Error(`crossbind: ${where} is no object of ${noun}s, as ${example}.`);
    const fields = ['help', 'options', 'run', ...steps];
    return Object.fromEntries(Object.entries(entries).map(([name, entry]) => {
        const at = `${where}.${name}`;
        if (!NAME.test(name)) throw new Error(`crossbind: ${where} names ${name}, which is no ${noun} of lowercase letters and digits, which dashes may join.`);
        if (!isObject(entry)) throw new Error(`crossbind: ${at} is no ${noun}, which is { help, run }.`);
        const unknown = Object.keys(entry).find((key) => !fields.includes(key));
        if (unknown) throw new Error(`crossbind: ${at} takes ${fields.join(', ')}; ${unknown} is none of them.`);
        if (typeof entry.help !== 'string' || entry.help === '') throw new Error(`crossbind: ${at} has no help, its line in ${help}.`);
        if (typeof entry.run !== 'function') throw new Error(`crossbind: ${at} has no run, the step that ${work}.`);
        assertSteps(at, entry, steps);
        const options = entry.options ?? {};
        if (!isObject(options)) throw new Error(`crossbind: ${at}.options is no object of options.`);
        return [name, {
            help: entry.help,
            options: Object.fromEntries(Object.entries(options).map(([option, value]) => [option, checkedOption(at, option, value)])),
            run: entry.run.bind(entry),
            ...Object.fromEntries(steps.filter((step) => entry[step]).map((step) => [step, entry[step].bind(entry)])),
        }];
    }));
}

// The commands an extension adds under crossbind app.
export const checkedCommands = (commands, where) => checkedRunnables(commands, where, {
    noun: 'command', example: "{ 'my-key': { help, run } }", help: 'crossbind app --help', work: 'does its work',
});

// The keys an extension adds under crossbind app key, each with the step that makes it and maybe state, which says
// where it is kept, as lines crossbind app key writes.
export const checkedKeys = (keys, where) => checkedRunnables(keys, where, {
    noun: 'key', example: '{ updater: { help, run } }', help: 'crossbind app key --help', work: 'makes it', steps: ['state'],
});
