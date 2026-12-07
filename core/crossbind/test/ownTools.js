import upath from 'upath';

// appExtensions.js with crossbind's own extensions loaded by vitest, whose mocks reach them, as the require() a build
// loads them with does not.
export default async function withOwnTools(importOriginal) {
    const original = await importOriginal();
    const packages = original.ownPackages(upath.join(import.meta.dirname, '..', '..', '..', 'extensions', 'app'));
    const modules = await Promise.all(packages.map((name) => import(`../../../extensions/${name.replace('@crossbind/extension-', '')}/crossbind.extension.js`)));
    const tools = modules.map(({ default: extension }) => {
        const made = extension();
        return original.checkedExtension(made, made.root, made.name);
    });
    return { ...original, ownExtensions: () => tools };
}

// crossbind's own extension of this name, as an app that lists it, with these parameters or none, has it.
export async function listedOwn(name, parameters) {
    const { checkedExtension } = await import('../src/utils/appExtensions.js');
    const { default: extension } = await import(`../../../extensions/${name}/crossbind.extension.js`);
    const made = parameters === undefined ? extension() : extension(parameters);
    return checkedExtension(made, made.root, made.name);
}

// crossbind's own stores, as an app that lists them has them.
export const ownStores = () => Promise.all(['app-store', 'github', 'google-play', 'microsoft-store'].map((name) => listedOwn(name)));
