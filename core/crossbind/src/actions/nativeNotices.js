import run from './run.js';
import toolchainNoticesDir from '../utils/toolchainNotices.js';
import { platformSpec, toolchainFor } from '../config/platforms.js';
import { languageNotices } from '../utils/languages.js';

// Copies them beside the build after a link in the target's image, where crossbind licenses reads them, with the notice
// of Rust's standard library, which a binary with Rust links. A host toolchain keeps none of the others, and its build
// goes on without them; a host build's cargo copies Rust's (recordRustBuild).
export default function copyNativeNotices(target, config = {}) {
    const { notices, noticesPerImage } = platformSpec(config, target).spec;
    if (!notices || noticesPerImage) return;
    const dir = toolchainNoticesDir(target.platform);
    run(config, 'sh', ['-c', [`mkdir -p ${dir}`, ...notices({ dir, triple: toolchainFor(config, target).triple }), ...languageNotices().flatMap((notices) => notices.script(dir))].join('; ')], null, target);
}
