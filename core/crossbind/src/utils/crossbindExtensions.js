import path from 'node:path';
import { createRequire } from 'node:module';
import { broughtExtension, ownPackages } from './appExtensions.js';

// crossbind's own folder, whose dependencies name the extensions it brings.
const CORE_ROOT = path.join(import.meta.dirname, '..', '..');

// The extension packages crossbind itself brings, which a project neither installs nor lists.
export const packagesOfCrossbind = () => ownPackages(CORE_ROOT);

let own = null;

// crossbind's own extensions, which every project has by having crossbind: its package sources, and the integrations
// that teach crossbind() each tool. Loaded once, as an extension may keep what it asked its tool.
export function crossbindExtensions() {
    if (!own) {
        const load = createRequire(path.join(CORE_ROOT, 'package.json'));
        own = packagesOfCrossbind().map((name) => {
            try {
                load.resolve(name);
            } catch (error) {
                if (!['ERR_PACKAGE_PATH_NOT_EXPORTED', 'MODULE_NOT_FOUND'].includes(error.code)) throw error;
                return broughtExtension(load, name, `update ${name} to match crossbind`);
            }
            const descriptor = load(name).default();
            if (descriptor.contract !== 13 || name !== '@crossbind/extension-' + descriptor.name) {
                throw new Error(`crossbind: update ${name} to match crossbind.`);
            }
            return descriptor;
        });
    }
    return own;
}

export function extensionsBy(channel) {
    return new Map(crossbindExtensions().filter(extension => extension[channel]).map(extension => [extension.name, extension]));
}

// Keep the old app commands on their own tool protocol until the old configs are retired.
const legacy = new Map();
export function legacyTool(extension) {
    if (!extension.integration?.tool || extension.contract !== 13) return extension;
    const { name } = extension;
    if (!legacy.has(name)) legacy.set(name, broughtExtension(createRequire(import.meta.url), '@crossbind/extension-' + name, 'update crossbind'));
    return legacy.get(name);
}
