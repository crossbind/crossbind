import fs from 'node:fs';
import upath from 'upath';
import semver from 'semver';

const readManifest = (dir) => JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8'));
const CROSSBIND = readManifest(upath.join(import.meta.dirname, '..', '..'));

// The packages crossbind's own builds compile or import beside crossbind: it compiles its C++ against embind-jsi's
// headers, configures embind-napi's and the app host's CMake projects, and the React Native extension imports its
// modules. A train publishes only the packages that changed, so each side names the oldest release of the other it
// goes with: crossbind in crossbind.companions, each companion as its crossbind range.
export const COMPANIONS = Object.freeze(Object.keys(CROSSBIND.crossbind.companions).sort());

const isOneTree = (range) => String(range).startsWith('workspace:');
// A floor admits the later betas of a later minor too, which npm's own rule would not.
const holds = (version, range) => isOneTree(range) || semver.satisfies(version, range, { includePrerelease: true });

export function assertCompanion(root, crossbind = CROSSBIND) {
    const { name, version, peerDependencies, dependencies } = readManifest(root);
    const floor = crossbind.crossbind?.companions?.[name];
    if (floor === undefined) {
        throw new Error(`crossbind: crossbind ${crossbind.version} names no range of ${name}, its companion: reinstall crossbind.`);
    }
    if (!holds(version, floor)) {
        throw new Error(`crossbind: crossbind ${crossbind.version} needs ${name} ${floor}, and ${root} holds ${version}: update ${name}.`);
    }
    const range = peerDependencies?.crossbind ?? dependencies?.crossbind;
    if (range === undefined) throw new Error(`crossbind: ${name} ${version} at ${root} names no crossbind it goes with: update ${name}.`);
    if (!holds(crossbind.version, range)) {
        throw new Error(`crossbind: ${name} ${version} at ${root} needs crossbind ${range}, and this is crossbind ${crossbind.version}: update crossbind.`);
    }
}
