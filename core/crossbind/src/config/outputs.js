import fs from 'node:fs';
import upath from 'upath';
import { crossbindExtensions } from '../utils/crossbindExtensions.js';

const fields = new Set(['runsOn', 'optIn', 'build', 'assemble', 'binding', 'entry', 'programs', 'bundled', 'inputs', 'compileFlags', 'image',
    'compiles', 'packaged', 'forms', 'product', 'page', 'into', 'native']);

export function outputsOf(extensions = []) {
    const all = new Map([...crossbindExtensions(), ...extensions].map(item => [item.name, item]));
    const outputs = new Map();
    for (const extension of all.values()) {
        for (const [name, specs] of Object.entries(extension.outputs ?? {})) {
            if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) throw new Error(`crossbind: invalid output name ${name}.`);
            const definitions = outputs.get(name) ?? [];
            for (const spec of [specs].flat()) {
                if (typeof spec?.runsOn !== 'function' || (typeof spec.build !== 'function' && typeof spec.assemble !== 'function')) {
                    throw new Error(`crossbind: ${name} needs runsOn and build or assemble.`);
                }
                for (const key of Object.keys(spec)) if (!fields.has(key)) throw new Error(`crossbind: unknown field ${name}.${key}.`);
                if (![undefined, false].includes(spec.optIn) && typeof spec.optIn !== 'function') throw new Error(`crossbind: ${name}.optIn must be a function, or false.`);
                if (spec.native !== undefined && (spec.native !== false || !spec.product || spec.binding || spec.compiles)) {
                    throw new Error(`crossbind: ${name}.native can only be false on a product without binding or compiles.`);
                }
                if (spec.page !== undefined) {
                    if (spec.page !== true && (!spec.page?.glue || typeof spec.page.glue !== 'string' || Object.keys(spec.page).length !== 1)) {
                        throw new Error(`crossbind: ${name}.page must be true or give a glue file.`);
                    }
                    if (!spec.assemble) throw new Error(`crossbind: ${name} needs assemble to include the page.`);
                }
                if (spec.into !== undefined) {
                    if (typeof spec.into?.folder !== 'string' || typeof spec.into.files !== 'function' || Object.keys(spec.into).length !== 2) {
                        throw new Error(`crossbind: ${name}.into must give a folder and files.`);
                    }
                    if (!spec.product && !spec.page) throw new Error(`crossbind: ${name}.into needs a product or a page.`);
                }
                const providers = extensions.filter(item => extension.opens?.some(key => Object.hasOwn(item.gives ?? {}, key)));
                const given = Object.fromEntries((extension.opens ?? []).map(key => [key, providers
                    .filter(item => Object.hasOwn(item.gives, key))
                    .map(item => ({ name: item.name, root: item.root, by: item.by ?? null, value: item.gives[key] }))]));
                definitions.push({ ...spec, name, extension, providers, given, adapters: [] });
            }
            outputs.set(name, definitions);
        }
    }
    for (const extension of all.values()) {
        const file = value => {
            const path = upath.resolve(extension.root ?? '.', value);
            if (!fs.statSync(path, { throwIfNoEntry: false })?.isFile()) throw new Error(`crossbind: ${extension.name}'s adapter needs ${path}.`);
            return path;
        };
        for (const { output, module, sources = [], linkFlags = [] } of extension.adapters ?? []) {
            const adapter = { extension, module: module && file(module), sources: sources.map(file), linkFlags };
            for (const name of [output].flat()) {
                if (!outputs.has(name)) throw new Error(`crossbind: ${extension.name}'s adapter names unknown output ${name}.`);
                for (const spec of outputs.get(name)) spec.adapters.push(adapter);
            }
        }
    }
    return outputs;
}

export function outputFor(outputs, target) {
    const matches = outputs.get(target.output)?.filter(spec => spec.runsOn({ forms: [], ...target, given: spec.given })) ?? [];
    if (matches.length > 1) throw new Error(`crossbind: more than one ${target.output} output runs on ${target.machine.name}.`);
    return matches[0];
}
