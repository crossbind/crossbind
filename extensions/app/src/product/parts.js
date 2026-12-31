import fs from 'node:fs';
import path from 'node:path';
import { withPart } from '../utils/appExtensions.js';
// An app's parts: what came over app:part, whose shape is the app's. A part is in the app of each platform it has code for. It
// does what its extension's name says and the app's roles it names, which the app's own extensions leave to any other.
import { appOptionName } from '../crossbind.js';
import { builtins } from './builtins.js';

// Native options are decoded by extension.cpp, with a maximum nesting depth of 64.
function isJsonValue(value, depth = 0) {
    if (depth > 64) return false;
    if (typeof value === 'string') return value.isWellFormed();
    if (typeof value !== 'object' || value === null) return value === null || typeof value === 'boolean' || Number.isFinite(value);
    if (Array.isArray(value)) return value.every(item => isJsonValue(item, depth + 1));
    return [null, Object.prototype].includes(Object.getPrototypeOf(value))
        && Object.entries(value).every(([key, item]) => key.isWellFormed() && isJsonValue(item, depth + 1));
}

const isPhone = (platform) => ['ios', 'android'].includes(platform);
const asksForAnything = (value) => value !== undefined && value !== null && value !== false && (typeof value !== 'object' || Object.keys(value).length > 0);
const optionOf = (options, name) => name.split('.').reduce((value, key) => value?.[key], options);

// The role that does what an option of the app's asks for, which nobody else does.
const DONE_BY = { languages: 'language', urlSchemes: 'links', links: 'links', fileTypes: 'files', permissions: 'page-permissions', 'permissions.location': 'page-location' };
// The roles an app has no use for until something asks for them: what the app brings for one is then left out.
const NEEDED = {
    links: ({ platform, options }) => asksForAnything(options.urlSchemes) || (isPhone(platform) && asksForAnything(options.links)),
    files: ({ app }) => app.fileTypes.length > 0,
    language: ({ options }) => asksForAnything(options.languages),
    'page-location': ({ options }) => options.permissions?.location !== undefined,
    // Windows and Linux start the app again for a link or a file. macOS hands them to the app that runs.
    instance: ({ platform, app }) => platform !== 'macos' && (app.urlSchemes.length > 0 || app.fileTypes.length > 0),
};

const holders = new Map(builtins().flatMap(({ name, gives }) =>
    [name, ...(gives['app:part'].roles ?? [])].map(role => [role, name])));

const pageNames = new Set(['app', 'events', 'windows', 'crossbind']);

function checkPartName(name, root) {
    if (!pageNames.has(name) && !name.startsWith('page-')) return;
    const file = path.join(root, 'package.json');
    if (fs.existsSync(file) && JSON.parse(fs.readFileSync(file, 'utf8')).name === `@crossbind/extension-${name}`) return;
    throw new Error(`crossbind: the app reserves ${name} for its page. Name the part after its package, for example acme-${name}.`);
}

// The extensions of an app whose store updates it. One whose part updates the app is left out, or has the part it gives for
// a store instead.
export function extensionsInStore(extensions) {
    return extensions.flatMap(({ packager, ...one }) => {
        const { update, inStore } = one.gives?.['app:part'] ?? {};
        const makesUpdate = packager?.makes === 'update';
        if (!update && !makesUpdate) return [{ ...one, ...(packager && { packager }) }];
        return inStore ? [{ ...one, gives: { ...one.gives, 'app:part': inStore } }] : [];
    });
}

// The extensions of a TV's package, without those for a device it is not, as a headset.
export const extensionsOnTv = (extensions) => extensions.filter(({ gives }) => gives?.['app:part']?.android?.tv !== false);

export function partsOf(extensions) {
    const parts = extensions.map(withPart).filter(item => item.gives?.['app:part']).map(({ name, root, by, app, gives }) => {
        checkPartName(name, root);
        const { roles = [], options, update } = gives['app:part'];
        if (!Array.isArray(roles) || roles.some(role => typeof role !== 'string')) throw new Error(`crossbind: invalid roles of ${name}'s app:part.`);
        return { name, root, by, app, options, update, does: [name, ...roles] };
    });
    for (const { name, does } of parts) {
        const unknown = does.slice(1).find((role) => !holders.has(role));
        if (unknown !== undefined) throw new Error(`crossbind: ${name}'s app:part names the role ${unknown}, which the app does not have: it has ${[...holders.keys()].sort().join(', ')}.`);
    }
    return parts;
}

// The parts an app of one platform has: each with the roles it does there, those it left to others, and its options.
const hasCode = ({ app }, platform) => Boolean(app.sources?.length || app[platform]?.sources?.length || app[platform]?.java);
export function partsFor(parts, { platform, options, app, project }) {
    const isNeeded = (role) => !NEEDED[role] || NEEDED[role]({ platform, options, app });
    const taken = new Map();
    const take = (role, name) => {
        if (taken.has(role)) throw new Error(`crossbind: ${taken.get(role)} and ${name} both do the app's ${role} on ${platform}: list one of them in crossbind.config.js.`);
        taken.set(role, name);
    };
    const there = parts.filter((part) => hasCode(part, platform));
    there.forEach(({ name, does }) => does.filter((role) => holders.get(role) !== name).forEach((role) => take(role, name)));
    there.filter(({ update }) => update).forEach(({ name }) => take('update', name));
    const isDone = (role) => taken.has(role) || parts.some(({ name }) => name === holders.get(role));
    const [undone] = Object.entries(DONE_BY).filter(([option, role]) => asksForAnything(optionOf(options, option)) && isNeeded(role) && !isDone(role));
    if (undone) throw new Error(`crossbind: ${appOptionName(undone[0])} in crossbind.config.js needs ${holders.get(undone[1])} on ${platform}, which without leaves out: remove one of them.`);
    return parts.flatMap((one) => {
        const { name, root, by, app: own, options: given, update, does } = one;
        const left = does.filter((role) => (taken.get(role) ?? name) === name);
        if (left.length === 0 || (by === 'app' && !left.some(isNeeded))) return [];
        // What one without code there gives beside it, as its files, is in the app all the same.
        if (!there.includes(one)) return [{ name, root, app: own, roles: [], given: [] }];
        const part = { name, root, app: own, roles: left.filter((role) => holders.has(role)), given: does.filter((role) => !left.includes(role)) };
        let told = given;
        if (typeof given === 'function') {
            try {
                told = given({ platform, app, project });
            } catch (error) {
                if (error instanceof Error && error.message.startsWith('crossbind:')) throw error;
                const message = String(error?.message ?? error).replace(/[\p{Cc}]/gu, c => ['\n', '\t'].includes(c) ? c : '');
                throw new Error(`crossbind: ${name}'s app:part.options failed: ${message}`, { cause: error });
            }
        }
        if (told !== undefined && !isJsonValue(told)) throw new Error(`crossbind: ${name}'s app:part gives options that are no JSON value, as the app's native code reads them.`);
        return [{ ...part, ...(told === undefined ? {} : { options: told }), ...(update ? { update } : {}) }];
    });
}
