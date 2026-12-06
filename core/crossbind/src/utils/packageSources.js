import { isJsonValue, stepFailure, withListed } from './appExtensions.js';
import { crossbindExtensions, packagesOfCrossbind } from './crossbindExtensions.js';
import { getContentHash } from './hash.js';
import { languageSchemes } from './languages.js';
import { PACKAGE_NAME, declarationOf, dependenciesOf } from './packageSourceImport.js';

export { packagesOfCrossbind };

// crossbind's own package sources: those its own extensions give.
const ownSources = () => crossbindExtensions().filter((extension) => extension.packageSource);

// A project's package sources: crossbind's own, then those crossbind.config.js lists. One listed under the name of
// one of crossbind's takes its place.
export const packageSourcesOf = (listed) => withListed(ownSources(), listed.filter((extension) => extension.packageSource));

export { declarationOf, dependenciesOf };

// The sources a project declares packages of.
export const declaredSources = (config) => (config.packageSources ?? []).filter(({ name }) => Object.keys(dependenciesOf(config, name)).length > 0);

export const sourceNamesOf = (config) => (config.packageSources ?? []).map(({ name }) => name);

// What an import names a store by, as the node: and npm: schemes do: a language's, as cargo's crates, and each source's
// packages.
export const importSchemesOf = (config) => [...languageSchemes(), ...sourceNamesOf(config)];

// What a project declares for a source, as the source's check takes it: a map of package names to what each asks
// for, in plain JSON, as it is hashed, kept in manifests and handed back to the source.
export function checkedDependencies({ name, packageSource }, raw) {
    let dependencies;
    try {
        dependencies = packageSource.check(raw);
    } catch (error) {
        throw stepFailure(name, 'check', error);
    }
    const isMap = dependencies !== null && typeof dependencies === 'object' && !Array.isArray(dependencies) && isJsonValue(dependencies);
    if (!isMap || !Object.keys(dependencies).every((pkg) => PACKAGE_NAME.test(pkg))) {
        throw new Error(`crossbind: ${name}'s check gives no packages crossbind can use: a JSON map of package names, of lower-case letters, digits and _ + . -, to what each asks for.`);
    }
    return dependencies;
}

// What the project's graph declares to each extension: a package source's as its check takes it, whatever it declared;
// any other's as declared.
export function checkedPackages(sources, declared = {}) {
    const written = (name) => (Object.hasOwn(declared, name) ? declared[name] : undefined);
    return {
        ...structuredClone(declared),
        ...Object.fromEntries(sources.map((source) => [source.name, checkedDependencies(source, written(source.name))])),
    };
}

// What staged packages were installed for; a change to the dependencies makes them stale.
export const dependenciesKey = (dependencies) => getContentHash(JSON.stringify(dependencies));

// What an app's headers and sources see of its sources' packages: the packages are staged after a header may
// already be bound, and restaged in place when one moves to another version. Null without any.
export function packageSourceInputsOf(config) {
    const declared = declaredSources(config);
    if (declared.length === 0) return null;
    return declared.map(({ name }) => ({
        source: name,
        dependencies: dependenciesOf(config, name),
        refs: config.allDependencies.filter(({ general }) => general.packageSource?.name === name).map(({ general }) => general.packageSource.package.ref),
    }));
}
