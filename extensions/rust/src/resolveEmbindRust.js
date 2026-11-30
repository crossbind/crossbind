import fs from 'node:fs';
import services from './services.js';

// The Rust producer crate + adapters ship in @crossbind/core-embind-rust, which this extension declares: the ABI's
// adapters stay there until a package named for no language holds them. A project may declare its own.
const PKG = '@crossbind/core-embind-rust';

let resolveRoot = null;

const resolveEmbindRustRoot = () => {
    resolveRoot ??= services().createCompanionResolver({
        pkg: PKG,
        anchors: ['@crossbind/extension-rust', '@crossbind/extension-react-native'],
        siblingDir: 'embind-rust',
        siblingMarker: 'crate/Cargo.toml',
        missingMessage: `crossbind: Rust bindings need ${PKG}, which @crossbind/extension-rust brings: install the project's packages again.`,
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
