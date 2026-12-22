// Expo decides which react-native and expo-* versions go together and republishes its own template with every patch.
// Versions frozen into this package go stale: `expo` floats in a new project, so a later patch can need a react-native
// they do not name, and the app does not build on Android or dies at launch on iOS. A new project takes them from the
// newest template of its SDK instead, as a package manager takes the newest `expo`: Expo's `sdk-<n>` tag can stay behind.
const DEFAULT_REGISTRY = 'https://registry.npmjs.org';
const TIMEOUT_MS = 10_000;
const VERSION = '\\d+\\.\\d+\\.\\d+(-[0-9A-Za-z.-]+)?';
const EXACT = new RegExp(`^${VERSION}$`);
const RANGE = new RegExp(`^[~^]?${VERSION}$`);
// npm's short form of a package document, a fraction of the full one, with which a registry that has no short form answers.
const SHORT_FORM = 'application/vnd.npm.install-v1+json, application/json;q=0.8';
const byVersion = new Intl.Collator('en', { numeric: true }).compare;

export async function followExpoSdk(dependencies, { registry = process.env.npm_config_registry || DEFAULT_REGISTRY, request = fetch } = {}) {
    const signal = AbortSignal.timeout(TIMEOUT_MS);
    const manifest = async (path) => {
        const response = await request(`${registry.replace(/\/+$/, '')}/${path}`, { signal, headers: { accept: SHORT_FORM } });
        if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
        return response.json();
    };

    const sdk = dependencies.expo.match(/\d+/)[0];
    const { versions = {} } = await manifest('expo-template-default');
    const newest = Object.keys(versions).filter((version) => new RegExp(`^${sdk}\\.\\d+\\.\\d+$`).test(version)).sort(byVersion).at(-1);
    if (!newest) throw new Error(`expo-template-default: no release for SDK ${sdk}`);
    const expo = versions[newest].dependencies ?? {};
    // What the registry says is written into the project's package.json, so a value that is not a plain version stops
    // here, along with the rest: the versions only work as a set.
    for (const name of Object.keys(dependencies).filter((dependency) => dependency in expo)) {
        if (!RANGE.test(expo[name])) throw new Error(`${name}: unexpected version "${expo[name]}"`);
    }
    const reactNative = expo['react-native'];
    if (!EXACT.test(reactNative)) throw new Error(`react-native: unexpected version "${reactNative}"`);

    // Android compiles the bundle with the hermes-compiler the app declares, which has to match its react-native.
    const hermes = (await manifest(`react-native/${reactNative}`)).dependencies?.['hermes-compiler'];
    if (!EXACT.test(hermes)) throw new Error(`react-native@${reactNative}: unexpected hermes-compiler "${hermes}"`);

    return {
        ...Object.fromEntries(Object.entries(dependencies).map(([name, version]) => [name, expo[name] ?? version])),
        'hermes-compiler': hermes,
    };
}
