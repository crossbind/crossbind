import { findFiles } from 'crossbind/kit';
import services from './services.js';

// A cargo target dir holds build-script output, which changes on every build.
const skippedDirs = () => [...services().EXCLUDED_DIRS, 'target'];

// An app-local .rs file reaches its generated bridge through #[path], so the bridge text stays
// the same across a body edit: the sources themselves have to be stamped.
export function collectRustSources(roots) {
    const files = new Set();
    [...new Set(roots)].forEach((root) => {
        findFiles('**/*.rs', {
            cwd: root,
            ignore: skippedDirs().map((dir) => `**/${dir}/**`),
        }).forEach((file) => files.add(file));
    });
    return [...files].sort();
}

export function collectRustBridgeFiles(cacheDir) {
    return [
        ...findFiles('rust-bridges/*/{Cargo.toml,src/lib.rs}', { cwd: cacheDir }),
        ...findFiles('rust-crates/*.rs', { cwd: cacheDir }),
    ].sort();
}
