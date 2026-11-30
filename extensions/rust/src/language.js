import fs from 'node:fs';
import buildCargo from './buildCargo.js';
import buildAppRustCrates from './appRustCrates.js';
import { parseCargoImport, writeCargoMarker } from './cargoImport.js';
import { cargoTripleFor, rustStdLibsFor } from './cargoTarget.js';
import { getEmbindRsFingerprint, isEmbindRsFingerprintStale, writeEmbindRsFingerprint } from './embindRsFingerprint.js';
import resolveEmbindRustRoot from './resolveEmbindRust.js';
import { RUST_NOTICES, rustNoticeScript } from './rustLicenses.js';
import { collectRustBridgeFiles, collectRustSources } from './rustSources.js';
import { CONTAINER_CARGO_HOME, cargoHome } from './runCargo.js';
import { prepareRustSysroot } from './rustSysroot.js';
import { rustBuildTool } from './rustTool.js';
import { licenses, missingTexts } from './licenses.js';
import marks, { cratesOf } from './marks.js';
import surface from './surface.js';

// `cargo:<crate>[/<module>...]` names a crate of packages.cargo and resolves to a generated marker .rs, whose surface
// is the crate's: the scheme is unambiguous, so an npm name never collides, and an undeclared crate stops the import.
function resolve(specifier, { config }) {
    const cargoImport = parseCargoImport(specifier);
    if (!Object.hasOwn(cratesOf(config), cargoImport.crateName)) {
        throw new Error(`crossbind: '${specifier}' is not declared - add '${cargoImport.crateName}' to packages.cargo in crossbind.config.`);
    }
    return writeCargoMarker(config.paths.cache, cargoImport);
}

// A Rust package builds with cargo on every platform cargo has a triple for.
const packageSkip = (target) => (cargoTripleFor(target) ? null : 'cargo package skipped (no cargo triple for this platform)');

// A prebuilt names the embind-rs it was built against, which a consumer's link must match: one from another embind-rs,
// or for an image's target from another rustc, counts as missing, as it carries stale glue or clashes with the others.
const stampPrebuilt = (libdir, target) => writeEmbindRsFingerprint(libdir, getEmbindRsFingerprint(target));
const isPrebuiltStale = (dir, target) => isEmbindRsFingerprintStale(dir, getEmbindRsFingerprint(target));

// Cargo producers register through an init-array constructor that nothing references, so the linker would dead-strip
// it. Generated bridges pin their keep symbol (never a whole archive: every Rust staticlib bundles libstd, and loading
// two of them whole duplicates thousands of std symbols); a crate bound by hand (bindings!) has no keep symbol and
// loads whole, safe only while it is the single Rust archive loaded in the app.
function linkMode(pkg) {
    const crateLibRs = `${pkg.paths.project}/${pkg.export.crate ?? 'crate'}/src/lib.rs`.replace('/./', '/');
    return fs.existsSync(crateLibRs) && fs.readFileSync(crateLibRs, 'utf8').includes('bindings!') ? 'force' : 'keep';
}

const keepSymbol = (lib) => `crossbind_keep_${lib}`;

const APP_SUPER = 'crossbind_app_super';

// What a final link takes of Rust: the app's own Rust as one super staticlib, and each cargo package among its depends.
// Every Rust staticlib bundles its own libstd, so at most one Rust archive may load whole, the app's super staticlib;
// a package's generated bridge is pulled by its keep symbol, and a crate bound by hand loads whole. A COFF link cannot
// load the super whole either: two crates in it may import one DLL through raw-dylib (std and getrandom both take
// ProcessPrng from bcryptprimitives.dll), and lld fails on the repeated import tables. There it links like a package
// bridge, through its keep symbol.
function link(target, { config, depends }) {
    const archives = buildAppRustCrates(target, config.paths.cache, cratesOf(config));
    const packages = depends.filter((dep) => dep.export.type === 'cargo').map((dep) => ({ dep, isWhole: linkMode(dep) === 'force' }));
    const keepsSuper = archives.length > 0 && target.platform === 'win32';
    const libsOf = (isWhole) => packages.filter((pkg) => pkg.isWhole === isWhole).flatMap(({ dep }) => dep.export.libName || []);
    const whole = [...(archives.length > 0 && !keepsSuper ? [APP_SUPER] : []), ...libsOf(true)];
    const keep = [...(keepsSuper ? [APP_SUPER] : []), ...libsOf(false)].map(keepSymbol);
    if (keep.length === 0 && archives.length === 0 && packages.length === 0) return { isPresent: false };
    return {
        isPresent: true,
        archives,
        whole,
        keep,
        // The whole super staticlib and a lazily pulled package bridge object each carry rustc's allocator and panic
        // shims (codegen-units=1 places them in the same object as the pulled registrations): bit-identical toolchain
        // synthetics, which Mach-O dedups as weak definitions where wasm-ld sees strong duplicates.
        wasmFlags: archives.length > 0 && keep.length > 0 ? ['-Wl,--allow-multiple-definition'] : [],
        // Rust code expects a native-sized stack (rustc's own wasm targets reserve 1 MiB) where emscripten reserves
        // 64 KiB, and a wasm stack has no guard page: an overflow overwrites static data without a trap.
        stack: '1MB',
        // The adapter TU of the flat crossbind_embind_* C ABI, in @crossbind/core-embind-rust, which the consumer
        // declares: typeid getters and passthroughs to emscripten's embind on the web, to embind-jsi in an addon or an app.
        sources: (kind) => [`${resolveEmbindRustRoot()}/adapters/${kind === 'wasm' ? 'web' : 'jsi'}.cpp`],
        systemLibs: rustStdLibsFor(target),
    };
}

// Rust as the core binds it: its marks, and its steps. Its packages' prebuilts are named by the embind-rs they were
// built against, and the mt sysroot a build's cargo reads is resolved before any of it runs.
export default Object.freeze({
    ...marks,
    runtime: 'embind-rs',
    prepare: prepareRustSysroot,
    resolve,
    surface,
    packageSkip,
    buildPackage: buildCargo,
    stampPrebuilt,
    isPrebuiltStale,
    linkMode,
    keepSymbol,
    link,
    // What a build outside crossbind's own steps stamps of Rust: the .rs files under roots, embind-rs's own where the
    // runtime counts, and the bridges and crates crossbind generated in the cache.
    inputs: ({ roots = [], cache = null, runtime = false } = {}) => [
        ...collectRustSources([...roots, ...(runtime ? [`${resolveEmbindRustRoot()}/crate`] : [])]),
        ...(cache ? collectRustBridgeFiles(cache) : []),
    ],
    licenses,
    missingTexts,
    // The notice of Rust's standard library, copied beside a build from the tool image where its cargo ran.
    notices: Object.freeze({ dir: RUST_NOTICES.dir, script: rustNoticeScript }),
    // Rust's tool image for a platform image's role (rustTool.js), which a step's container mounts.
    tool: rustBuildTool,
    // What a container a user keeps (DOCKER_EXEC) mounts for Rust: cargo's registry cache, shared with host builds and
    // with every other project.
    containerMounts: () => [{ source: cargoHome(), target: CONTAINER_CARGO_HOME }],
});
