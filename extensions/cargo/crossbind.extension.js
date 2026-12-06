import rust from '@crossbind/extension-rust/crossbind.extension.js';
import { checkedCrates, combineCrateDeclarations } from './src/crates.js';

// Crates from crates.io, as cargo({ uuid: { version: '1', features: ['v4'] } }) declares them, with those the rest of
// the graph declares: a project's Rust uses them, and imports them as cargo:uuid. Rust builds them into the app, so
// cargo brings rust.
export default function cargo(crates) {
    if (crates !== undefined) checkedCrates(crates);
    return {
        name: 'cargo',
        contract: 11,
        root: import.meta.dirname,
        extensions: () => [rust()],
        ...(crates === undefined ? {} : { packages: crates }),
        combine: combineCrateDeclarations,
    };
}
