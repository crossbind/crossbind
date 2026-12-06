import path from 'node:path';
import { findCargoModuleImportsIn, writeCargoMarker } from './cargoImport.js';
import { connect } from './services.js';

// A crate as Cargo.toml takes it: its version, or the table that would follow `<crate> =`.
function tomlOf(spec) {
    if (typeof spec === 'string') return spec;
    const { version, features = [], defaultFeatures = true } = spec;
    const keys = [
        `version = ${JSON.stringify(version)}`,
        ...(features.length > 0 ? [`features = [${features.map((feature) => JSON.stringify(feature)).join(', ')}]`] : []),
        ...(defaultFeatures ? [] : ['default-features = false']),
    ];
    return keys.length === 1 ? version : `{ ${keys.join(', ')} }`;
}

// The crates the project's graph declares to cargo, as cargo({ uuid: '1' }) does, each as Cargo.toml takes it.
export const cratesOf = (config) => Object.fromEntries(Object.entries(config.packages?.cargo ?? {}).map(([crate, spec]) => [crate, tomlOf(spec)]));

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

// A package Rust builds, as its config lists rust({ crate }): crossbind names its type after the language, and gives the
// options it was listed with.
export const isRustPackage = (config) => config?.export?.type === 'rust';
export const crateDirOf = (pkg) => path.resolve(pkg.paths.project, pkg.export.options.crate);
export const vectorsOf = (pkg) => pkg?.export?.options?.vectors ?? [];

// What makes a file, an import and a package Rust's, read without loading Rust's build, and the
// markers its imports need before a bundler starts.
export default Object.freeze({
    name: 'rust',
    files: Object.freeze(['rs']),
    schemes: Object.freeze(['cargo']),
    isPackage: (options) => typeof options?.crate === 'string',
    scan,
    // crossbind's services, which Rust's code takes as a project's state loads.
    connect,
    // A cargo target folder stays on a remote runner, and only the static libraries crossbind links come back from it.
    serverOnly: Object.freeze({ names: Object.freeze(['target', 'target-mt']), marker: 'Cargo.toml', keep: Object.freeze(['*/release/*.a']) }),
    // A Rust package ships no JS entry: its bare import is its crate's root source.
    entry: (pkg) => path.join(crateDirOf(pkg), 'src/lib.rs'),
});
