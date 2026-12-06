import state from '../state/index.js';
import loadConfig from '../state/loadConfig.js';
import {
    DESKTOP_PLATFORMS, MAX_VERSION_CODE, appOutputOf, clearAppOutputs,
} from './buildApp.js';
import extensionApi from './extensionApi.js';
import {
    PUBLISH_PLATFORMS, extensionStep, isJsonValue, ownExtensions, withListed, withoutNamed,
} from '../utils/appExtensions.js';
import { CONFIG_CHANGES } from '../utils/configChanges.js';
import { appStores } from '../utils/appOptions.js';
import { hasTerminal } from '../utils/ask.js';
import resolveAppHostRoot from '../utils/resolveAppHost.js';

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const possessive = (name) => (name.endsWith('s') ? `${name}'` : `${name}'s`);
const listed = (names, word = 'or') => (names.length > 1 ? `${names.slice(0, -1).join(', ')} ${word} ${names.at(-1)}` : names[0]);
const kebab = (name) => name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
const camel = (name) => name.replace(/-([a-z0-9])/g, (dash, letter) => letter.toUpperCase());
const storeName = ({ name, publisher }) => publisher.store ?? name;
// How many builds an upload makes at most, as its first publisher may ask for another.
const MAX_BUILDS = 4;

// A step of the publisher's, which its publisher may lack.
const step = ({ name, publisher }, which, ...args) => extensionStep(name, which, () => publisher[which]?.(...args));

// crossbind's own publishers, which the host brings as it brings its other extensions.
export const builtInPublishers = () => withoutNamed(ownExtensions(resolveAppHostRoot()), state.config).filter(({ publisher }) => publisher);

// The publishers an app has: crossbind's own, each in the place of the app's extension of its name that has a
// publisher, then those of the app's other extensions.
export const publishersOf = (extensions) => withListed(builtInPublishers(), extensions.filter((extension) => extension.publisher));

// The store the command names first, before the options, else the last publisher that says it is the one of the platform
// -p, or CROSSBIND_APP_PLATFORM, names, and the arguments after it. A store named after the options, of those crossbind
// knows, is refused, as the project's tool would take it.
export function storeOf(args, platform, envPlatform, publishers = []) {
    const [first, ...rest] = args;
    const named = first !== undefined && !first.startsWith('-') ? first : null;
    const late = named ? null : args.find((arg) => publishers.some(({ name }) => name === arg));
    if (late) throw new Error(`crossbind: crossbind app upload takes the store first, before the options: crossbind app upload ${late} ${args.filter((arg) => arg !== late).join(' ')}.`);
    const where = platform ?? envPlatform;
    const usual = publishers.findLast(({ publisher }) => publisher.isDefault?.includes(where));
    return { store: named ?? usual?.name ?? null, rest: named ? rest : args };
}

// What stops a command whose store no extension of the app is, where it names one or the app lists none: the stores it
// has, and how it adds one.
export function unlistedStore(store, names, { takes, does }) {
    if (!store) return `crossbind: ${takes}, of those the app's extensions bring, and it lists none: crossbind add @crossbind/extension-<store> adds one of crossbind's own.`;
    const has = names.length > 0 ? `it ${does} ${listed(names)}` : 'it lists no store';
    return `crossbind: no extension of this app ${does} ${store}: ${has}. Add the one that does, as crossbind add @crossbind/extension-${store} adds crossbind's own where it has one.`;
}

// The publisher of a store, after those it comes after, first to last.
export function publishChain(publishers, store) {
    if (!publishers.some(({ name }) => name === store)) {
        const names = publishers.map(({ name }) => name);
        const takes = 'crossbind app upload takes the store it sends the app to first';
        if (store || names.length === 0) throw new Error(unlistedStore(store, names, { takes, does: 'sends it to' }));
        throw new Error(`crossbind: ${takes}: ${listed(names)}.`);
    }
    const chain = [];
    for (let current = store; current;) {
        const extension = publishers.find(({ name }) => name === current);
        if (!extension) throw new Error(`crossbind: ${chain[0].name} comes after ${current}, which no publisher is named.`);
        if (chain.includes(extension)) throw new Error(`crossbind: ${listed([extension, ...chain].map(({ name }) => name), 'and')} come after one another in a circle.`);
        chain.unshift(extension);
        current = extension.publisher.after;
    }
    return chain;
}

// The platforms an upload builds for: the one -p names, which every publisher of it takes, else the only one they take,
// else CROSSBIND_APP_PLATFORM's, else this machine's desktop one where they take desktop apps alone, else every one
// they take, as App Store Connect keeps an app's iOS and macOS builds in one record.
export function publishPlatforms(chain, platform, envPlatform, host = process.platform) {
    const store = chain.at(-1).name;
    const platforms = chain.reduce((taken, { publisher }) => taken.filter((one) => publisher.platforms.includes(one)), PUBLISH_PLATFORMS);
    if (platforms.length === 0) throw new Error(`crossbind: ${store} comes after ${chain[0].name}, which takes apps of none of its platforms.`);
    const takes = `${store} takes ${listed(platforms)} apps`;
    if (platform) {
        if (!platforms.includes(platform)) throw new Error(`crossbind: ${takes}, not ${possessive(platform)}, which -p names.`);
        return [platform];
    }
    if (platforms.length === 1) return platforms;
    if (envPlatform) {
        if (!platforms.includes(envPlatform)) throw new Error(`crossbind: ${takes}, not ${possessive(envPlatform)}, which CROSSBIND_APP_PLATFORM names.`);
        return [envPlatform];
    }
    const isDesktop = platforms.every((one) => Object.values(DESKTOP_PLATFORMS).includes(one));
    if (!isDesktop) return platforms;
    if (platforms.includes(DESKTOP_PLATFORMS[host])) return [DESKTOP_PLATFORMS[host]];
    throw new Error(`crossbind: ${takes}: name one with -p.`);
}

// A publisher's option of a name the build of the project's tool takes is refused: the command line's option could go to
// only one of the two.
function assertOwnOptions(chain, toolName, toolOptions) {
    for (const { name, publisher } of chain) {
        const taken = Object.keys(publisher.options).find((option) => toolOptions.includes(option));
        if (taken) {
            throw new Error(`crossbind: ${name} takes --${kebab(taken)}, an option of ${possessive(toolName)} build too, which the upload runs with the options no publisher takes: ${name} names it otherwise.`);
        }
    }
}

// The options of each publisher of an upload, as the command line gives them, and the arguments the project's tool
// takes. An option that another publisher takes is refused, naming whose it is; any other goes on to the tool.
export function publishOptions(chain, args, publishers) {
    const kinds = new Map();
    chain.forEach(({ name, publisher }) => Object.entries(publisher.options).forEach(([option, { value }]) => {
        const first = kinds.get(option);
        if (first && (first.value === null) !== (value === null)) {
            throw new Error(`crossbind: ${first.name} and ${name} both take --${kebab(option)}, one as a flag and one with a value: one of them names it otherwise.`);
        }
        if (!first) kinds.set(option, { name, value });
    }));
    const given = new Map(chain.map(({ name }) => [name, new Map()]));
    const foreign = new Map();
    const toolArgs = [];
    for (let index = 0; index < args.length; index += 1) {
        const match = /^--([a-z][a-z0-9-]*)(?:=(.*))?$/s.exec(args[index]);
        const option = match && camel(match[1]);
        const owners = match ? chain.filter(({ publisher }) => Object.hasOwn(publisher.options, option)) : [];
        if (owners.length === 0) {
            const other = match && publishers.find(({ publisher }) => Object.hasOwn(publisher.options, option));
            if (other) foreign.set(other.name, [...(foreign.get(other.name) ?? []), `--${match[1]}`]);
            else toolArgs.push(args[index]);
            continue;
        }
        const { value: placeholder } = owners.at(-1).publisher.options[option];
        let value = true;
        if (placeholder !== null && match[2] === undefined) {
            value = args[index + 1];
            index += 1;
            if (value === undefined || value.startsWith('-')) throw new Error(`crossbind: --${match[1]} takes a value, as ${placeholder}.`);
        } else if (placeholder !== null) {
            value = match[2];
        } else if (match[2] !== undefined) {
            throw new Error(`crossbind: --${match[1]} takes no value.`);
        }
        owners.forEach(({ name }) => given.get(name).set(option, value));
    }
    if (foreign.size > 0) {
        const whose = [...foreign].map(([owner, names]) => `${listed(names, 'and')} ${names.length > 1 ? 'are' : 'is'} ${possessive(owner)}`);
        throw new Error(`crossbind: ${listed(whose, 'and')}, which ${chain.at(-1).name} takes none of.`);
    }
    const options = Object.fromEntries(chain.map(({ name, publisher }) => [name, Object.fromEntries(Object.entries(publisher.options)
        .map(([option, { value, default: fallback }]) => [option, given.get(name).get(option) ?? (value === null ? false : fallback)]))]));
    return { options, toolArgs };
}

// The platforms a store goes first for, as its help line ends.
function goesFirst({ platforms, isDefault }) {
    if (!isDefault) return '';
    return isDefault.length === platforms.length ? ', which goes first for them' : `, which goes first for ${listed(isDefault, 'and')} ones`;
}

// The help of the stores crossbind publishes to itself, with the options each takes after its name.
export function publishHelp(publishers) {
    if (publishers.length === 0) return "\nThis app lists no store: crossbind add @crossbind/extension-<store> adds one of crossbind's own, and an app's extensions add stores of their own.";
    const signature = (option, { value }) => `--${kebab(option)}${value ? ` ${value}` : ''}`;
    const width = Math.max(...publishers.flatMap(({ publisher }) => Object.entries(publisher.options).map(([option, declared]) => signature(option, declared).length)));
    return [
        '',
        'Stores, each with the options it takes after its name:',
        ...publishers.flatMap(({ name, publisher }) => [
            `  ${name}: ${storeName({ name, publisher })}, for ${listed(publisher.platforms)} apps${goesFirst(publisher)}`,
            ...Object.entries(publisher.options).map(([option, declared]) => `    ${signature(option, declared).padEnd(width)}  ${declared.help}${declared.default ? ` (default: ${declared.default})` : ''}`),
        ]),
        "An app's extensions add stores of their own, each with the options its package gives.",
    ].join('\n');
}

// The changes the first publisher makes to the config for its build: a JSON merge patch of crossbind.config.js's
// export.
async function buildChanges(extension, api) {
    const { name } = extension;
    const changes = await step(extension, 'build', api);
    if (changes === null || changes === undefined) return null;
    if (!isObject(changes) || !isJsonValue(changes)) {
        throw new Error(`crossbind: ${name}'s build gives no changes to crossbind.config.js, which are an object of JSON values merged into its export, where null removes a key.`);
    }
    return changes;
}

// Hands the build's output to the uploads of the publishers after the first, each with what the one before it put out.
async function uploadAfter(chain, apis, sessions, output, firstPublished) {
    let published = firstPublished;
    for (const [index, extension] of chain.entries()) {
        const { name } = extension;
        if (index > 0) {
            const answer = await step(extension, 'upload', apis[index], sessions[index], output, published);
            if (answer?.isRebuildAsked) throw new Error(`crossbind: ${name} asks for another build, which ${chain[0].name}, whose build it publishes from, alone can ask for.`);
            published = answer?.published;
        }
    }
}

// The build number the first publisher gives, or null for the app's own.
async function buildNumberOf(first, api, session) {
    const number = (await step(first, 'buildNumber', api, session)) ?? null;
    if (number !== null && !(Number.isInteger(number) && number >= 1 && number <= MAX_VERSION_CODE)) {
        throw new Error(`crossbind: ${first.name}'s buildNumber gives ${JSON.stringify(number)}, which is no build number: a whole number from 1 to ${MAX_VERSION_CODE}, as both stores take, or null for the app's own.`);
    }
    return number;
}

// A platform's publish up to its build: each publisher's api, the first one's changes to the config, which the run
// reads from then on, what every check found, and, where nothing is missing, the build number.
async function checkPlatform(chain, target, { options, isGuided }) {
    const run = { buildNumber: undefined };
    const apis = chain.map(({ name }) => extensionApi(name, {
        platform: target, options: options[name], isGuided, run,
    }));
    const [first] = chain;
    const changes = await buildChanges(first, apis[0]);
    if (changes) state.config = await loadConfig(undefined, undefined, { changes, isFresh: true });
    const checked = [];
    for (const [index, extension] of chain.entries()) checked.push((await step(extension, 'check', apis[index])) ?? {});
    const missing = checked.flatMap((result) => result.missing ?? []);
    const sessions = checked.map(({ session }) => session);
    if (missing.length === 0) run.buildNumber = await buildNumberOf(first, apis[0], sessions[0]);
    return {
        target, run, apis, changes, sessions, missing,
    };
}

// Builds a platform's app with the first publisher's changes, build number and environment, and hands its output to
// each upload in turn, building again as long as the first upload asks for it.
async function buildAndUpload(chain, {
    target, run, apis, changes, sessions,
}, { toolArgs, runBuild }) {
    const [first] = chain;
    for (let builds = 1; ; builds += 1) {
        clearAppOutputs();
        const buildEnv = await step(first, 'buildEnv', apis[0], sessions[0]);
        const exitCode = await runBuild(toolArgs, {
            ...process.env,
            ...(changes ? { [CONFIG_CHANGES]: JSON.stringify(changes) } : {}),
            ...buildEnv,
            CROSSBIND_APP_PLATFORM: target,
            ...(run.buildNumber === null ? {} : { CROSSBIND_APP_BUILD_NUMBER: String(run.buildNumber) }),
        });
        if (exitCode !== 0) {
            throw Object.assign(new Error(`crossbind: the build ended with exit code ${exitCode}, so nothing went to ${storeName(first)}.`), { exitCode });
        }
        const output = appOutputOf(target);
        const answer = await step(first, 'upload', apis[0], sessions[0], output);
        if (!answer?.isRebuildAsked) {
            await uploadAfter(chain, apis, sessions, output, answer?.published);
            return;
        }
        if (builds === MAX_BUILDS) throw new Error(`crossbind: ${first.name} asks for another build after ${MAX_BUILDS}, as many as an upload makes.`);
    }
}

// A platform's failure after others went to the store, saying which did and how to publish the rest.
function afterSent(error, sent, rest, store) {
    const told = `crossbind: ${listed(sent, 'and')} went to ${store} before ${rest[0]} stopped; publish ${listed(rest, 'and')} alone, with ${listed(rest.map((one) => `-p ${one}`), 'then')}.`;
    return Object.assign(new Error(`${error.message}\n${told}`, { cause: error }), error.exitCode === undefined ? {} : { exitCode: error.exitCode });
}

// Sends an app to a store through its publisher, after those it comes after, for each platform the upload builds for,
// one after the other. All they need on every platform is checked before the first build, which takes minutes: on a
// terminal they ask for what is missing and set it up; without one, as in CI, every missing piece is named at once.
// crossbind then builds each platform's app once, with the first publisher's changes to the config, build number and
// environment, and hands its output to each one's upload in turn. The first may ask for another build, as an iOS app's
// does once its user has given Apple's reasons for an API it calls.
export default async function publish(args, {
    platform, envPlatform, runBuild, toolName, toolOptions = [],
}) {
    const publishers = publishersOf(state.config.extensions);
    const { store, rest } = storeOf(args, platform, envPlatform, publishers);
    const chain = publishChain(publishers, store);
    const own = builtInPublishers().map(({ name }) => name);
    chain.filter((extension) => own.includes(extension.name) && state.config.extensions.includes(extension))
        .forEach(({ name, root }) => console.log(`crossbind: the extension ${name} of ${root} replaces crossbind's own publisher of its name.`));
    const targets = publishPlatforms(chain, platform, envPlatform);
    assertOwnOptions(chain, toolName, toolOptions);
    const { options, toolArgs } = publishOptions(chain, rest, publishers);
    const isGuided = hasTerminal();
    if (targets.length > 1) console.log(`crossbind: publishing the app for ${listed(targets, 'then')}; -p publishes one alone.`);
    const checks = [];
    for (const [index, target] of targets.entries()) {
        // A platform's changes go onto the config as the project has it, with what the checks before wrote into it.
        if (index > 0) state.config = await loadConfig(undefined, undefined, { changes: null, isFresh: true });
        checks.push(await checkPlatform(chain, target, { options, isGuided }));
    }
    const missing = checks.flatMap((check) => check.missing);
    if (missing.length > 0) throw new Error(missing.join('\n'));
    for (const [index, check] of checks.entries()) {
        try {
            if (checks.length > 1) state.config = await loadConfig(undefined, undefined, { changes: check.changes, isFresh: true });
            await buildAndUpload(chain, check, { toolArgs, runBuild });
        } catch (error) {
            if (index === 0) throw error;
            throw afterSent(error, targets.slice(0, index), targets.slice(index), storeName(chain[0]));
        }
    }
}

// Uploads to the store the command names, else to each one app.stores names, in its order, that takes apps of the
// platform -p or CROSSBIND_APP_PLATFORM names, or all of them without one; else to the one the platform goes first for,
// as an upload does.
export async function uploadStores(args, options) {
    const stores = appStores(state.config);
    const isNamed = args[0] !== undefined && !args[0].startsWith('-');
    const where = options.platform ?? options.envPlatform;
    const publishers = publishersOf(state.config.extensions);
    const takes = (name) => {
        const extension = publishers.find((one) => one.name === name);
        return !where || !extension || extension.publisher.platforms.includes(where);
    };
    const chosen = isNamed || !stores ? [] : stores.filter(takes);
    if (chosen.length === 0) {
        await publish(args, options);
        return;
    }
    for (const store of chosen) await publish([store, ...args], options);
}
