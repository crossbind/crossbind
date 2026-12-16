import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import upath from 'upath';
import app from '../../../extensions/app/index.js';
import { listedExtension } from '../src/utils/appExtensions.js';

const base = upath.join(import.meta.dirname, '..', '..', '..');
const check = item => listedExtension(item, item.name, base);
const own = app().extensions.map(item => ({ ...check(item), by: 'app' }));

export function withAppParts({ extensions = [], without = [], ...config }) {
    const skip = new Set([...without, ...extensions.map(item => item.name)]);
    return { ...config, extensions: [...own.filter(item => !skip.has(item.name)), ...extensions] };
}

export async function listedOwn(name, options) {
    const root = upath.join(base, 'extensions', name);
    const resolve = createRequire(upath.join(root, 'package.json')).resolve;
    const { default: extension } = await import(pathToFileURL(resolve('@crossbind/extension-' + name)).href);
    return check(extension(options));
}
