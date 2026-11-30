import path from 'node:path';
import { findCargoModuleImportsIn, writeCargoMarker } from '../../utils/cargoImport.js';
import { connect } from './services.js';

const DECLARATION = 'packages.cargo';

// The crates a project declares under packages.cargo, beside the sources' packages.
export const cratesOf = (config) => config.packages?.cargo ?? {};

// cargo's crates, each as Cargo.toml takes it: a version, or the table that would follow `<crate> =`. Text, where a
// source's package may be an object: a number would lose a trailing zero, 0.10 becoming 0.1.
function checkedCrates(crates = {}) {
    if (crates === null || typeof crates !== 'object' || Array.isArray(crates)) {
        throw new Error(`crossbind: ${DECLARATION} must be an object of crates, such as { uuid: '1' }.`);
    }
    const [crate] = Object.entries(crates).find(([, spec]) => typeof spec !== 'string') ?? [];
    if (crate !== undefined) {
        throw new Error(`crossbind: ${DECLARATION}.${crate} must be text as Cargo.toml takes it: a version such as '1', or a table such as '{ version = "1", features = ["v4"] }'.`);
    }
    return { ...crates };
}

// Cargo-crate import markers must exist BEFORE any bundler starts: metro resolves against its startup file map, so a
// marker first created mid-resolution is invisible to that very build. Bare crates come from the config, module
// imports from the app's own sources.
function scan(config) {
    const cargoDeps = cratesOf(config);
    const crateNames = Object.keys(cargoDeps);
    const moduleImports = crateNames.length && config.paths.project
        ? findCargoModuleImportsIn(config.paths.project).filter((i) => Object.hasOwn(cargoDeps, i.crateName))
        : [];
    [...crateNames.map((crateName) => ({ crateName, modulePath: [] })), ...moduleImports]
        .forEach((cargoImport) => writeCargoMarker(config.paths.cache, cargoImport));
}

// What makes a file, an import, a package and a key of packages Rust's, read without loading Rust's build, and the
// markers its imports need before a bundler starts.
export default Object.freeze({
    name: 'rust',
    files: Object.freeze(['rs']),
    schemes: Object.freeze(['cargo']),
    exportTypes: Object.freeze(['cargo']),
    packages: 'cargo',
    check: checkedCrates,
    scan,
    // crossbind's services, which Rust's code takes as a project's state loads.
    connect,
    // A cargo target folder stays on a remote runner, and only the static libraries crossbind links come back from it.
    serverOnly: Object.freeze({ names: Object.freeze(['target', 'target-mt']), marker: 'Cargo.toml', keep: Object.freeze(['*/release/*.a']) }),
    // A Rust package ships no JS entry: its bare import is its crate's root source.
    entry: (pkg) => path.resolve(pkg.paths.project, pkg.export.crate ?? 'crate', 'src/lib.rs'),
});
