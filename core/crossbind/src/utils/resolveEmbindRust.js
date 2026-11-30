import fs from 'node:fs';
import services from '../languages/rust/services.js';

// The Rust producer crate + adapters ship in @crossbind/core-embind-rust (same direction rule as
// core-embind-jsi: the consumer declares it, the engine only resolves it).
const PKG = '@crossbind/core-embind-rust';

let resolveRoot = null;

const resolveEmbindRustRoot = () => {
    resolveRoot ??= services().createCompanionResolver({
        pkg: PKG,
        anchors: [
            '@crossbind/extension-react-native',
            '@crossbind/extension-vite',
            '@crossbind/extension-rollup',
            '@crossbind/extension-webpack',
        ],
        siblingDir: 'embind-rust',
        siblingMarker: 'crate/Cargo.toml',
        missingMessage: `crossbind: Rust bindings need ${PKG} - add it to your (dev)dependencies.`,
    });
    return resolveRoot();
};

export default resolveEmbindRustRoot;

// The package version, stamped into generated bridge manifests for debuggability.
export function embindRustVersion() {
    try {
        return JSON.parse(fs.readFileSync(`${resolveEmbindRustRoot()}/package.json`, 'utf8')).version ?? 'unknown';
    } catch (e) {
        return 'unknown';
    }
}
