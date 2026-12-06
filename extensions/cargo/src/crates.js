const CRATE_NAME = /^[A-Za-z0-9_-]+$/;
// A requirement as Cargo.toml holds it between quotes: '1', '0.10', '>=1.2, <2', '=0.3.1'.
const REQUIREMENT = /^[0-9A-Za-z.*^~=<>, +-]+$/;
const FEATURE = /^[A-Za-z0-9_][A-Za-z0-9_+./:-]*$/;
const KEYS = ['version', 'features', 'defaultFeatures'];
const PLAIN = /^\d+(\.\d+){0,2}$/;

const where = (crate) => `crossbind: cargo({ … }): ${crate}`;

function checkedSpec(crate, spec) {
    const { version, features = [], defaultFeatures = true, ...others } = typeof spec === 'string' ? { version: spec } : (spec ?? {});
    const isObject = typeof spec === 'string' || (spec !== null && typeof spec === 'object' && !Array.isArray(spec));
    const [unknown] = Object.keys(others);
    if (isObject && unknown !== undefined) throw new Error(`${where(crate)} takes ${KEYS.slice(0, -1).join(', ')} and ${KEYS.at(-1)}, not '${unknown}'.`);
    if (!isObject || typeof version !== 'string' || !REQUIREMENT.test(version)) {
        throw new Error(`${where(crate)} needs a version as text, such as '1' or '0.10', or { version: '1', features: ['v4'] }.`);
    }
    if (!Array.isArray(features) || !features.every((feature) => typeof feature === 'string' && FEATURE.test(feature))) {
        throw new Error(`${where(crate)}'s features must be a list of feature names, such as ['v4'].`);
    }
    if (typeof defaultFeatures !== 'boolean') throw new Error(`${where(crate)}'s defaultFeatures must be true or false.`);
    return { version, features, defaultFeatures };
}

// The crates a call declares: each a requirement as text, or one with the features it turns on.
export function checkedCrates(crates) {
    if (crates === null || typeof crates !== 'object' || Array.isArray(crates)) {
        throw new Error("crossbind: cargo({ … }) takes an object of crates, as cargo({ uuid: '1' }) does.");
    }
    Object.entries(crates).forEach(([crate, spec]) => {
        if (!CRATE_NAME.test(crate)) throw new Error(`crossbind: cargo({ … }): '${crate}' is no crate name, of letters, digits, _ and -.`);
        checkedSpec(crate, spec);
    });
}

const partsOf = (version) => version.split('.').map(Number);
const compared = (a, b) => a.map((part, i) => part - b[i]).find((difference) => difference !== 0) ?? 0;

// What Cargo's caret takes of a version, from its own up to the next that changes its leftmost non-zero part:
// 1.2 takes 1.x from 1.2.0, 0.10 takes 0.10.x, 0.0.3 itself alone.
function caretOf(version) {
    const parts = partsOf(version);
    const [major, minor = 0, patch = 0] = parts;
    const low = [major, minor, patch];
    if (major > 0 || parts.length === 1) return { low, high: [major + 1, 0, 0] };
    if (minor > 0 || parts.length === 2) return { low, high: [0, minor + 1, 0] };
    return { low, high: [0, 0, patch + 1] };
}

const specOf = ({ version, features, defaultFeatures }) => (features.length === 0 && defaultFeatures
    ? version
    : { version, ...(features.length > 0 ? { features } : {}), ...(defaultFeatures ? {} : { defaultFeatures: false }) });

// The version every declaration meets: the highest, where one caret takes every other's.
function highestOf(versions) {
    const unplain = versions.find((version) => !PLAIN.test(version));
    if (unplain !== undefined) throw new Error(`${unplain} is no version to take the highest of, as 0.29 is`);
    const highest = versions.reduce((best, next) => (compared(caretOf(next).low, caretOf(best).low) > 0 ? next : best));
    const unmet = versions.find((version) => compared(caretOf(highest).low, caretOf(version).high) >= 0);
    if (unmet !== undefined) throw new Error(`${unmet} and ${highest} meet no common version`);
    return highest;
}

// One crate the graph declares differently, as Cargo unifies a dependency: the root's version, else the highest one
// caret meets; every feature any declarer turns on, and the default features unless every declarer turns them off.
export function combineCrateDeclarations(crate, declarations) {
    const specs = declarations.map(({ spec, isRoot }) => ({ ...checkedSpec(crate, spec), isRoot }));
    const root = specs.find(({ isRoot }) => isRoot);
    return specOf({
        version: root ? root.version : highestOf(specs.map(({ version }) => version)),
        features: [...new Set(specs.flatMap(({ features }) => features))],
        defaultFeatures: specs.some(({ defaultFeatures }) => defaultFeatures),
    });
}
