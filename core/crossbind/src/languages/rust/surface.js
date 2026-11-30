import fs from 'node:fs';
import path from 'node:path';
import { parseSurface, createRustBridgeCrate, createCrateImportBridge } from '../../utils/rustBridgeGen.js';
import { parseCargoMarkerName } from '../../utils/cargoImport.js';
import { cratesOf } from './marks.js';

// The names a Rust import exports. An app-local file or a cargo: crate gets its bridge crate here, the way a header
// gets its bridge from createBridgeFile.
export default function surface(rsFile, { config }) {
    // Compare real paths: dependency paths go through node_modules symlinks (pnpm workspaces)
    // while bundlers hand the transformer the resolved real file.
    const realCrateDir = (d) => {
        try { return fs.realpathSync(path.resolve(d.paths.project, d.export.crate ?? 'crate')); } catch (e) { return null; }
    };
    const rsReal = fs.realpathSync(rsFile);

    // Marker under <cache>/rust-crates/: a direct crate import - the model comes from the
    // upstream crate's own source, and the bridge is synthesized against the cargo dependency.
    const { crateName, modulePath } = parseCargoMarkerName(path.basename(rsReal, '.rs'));
    const cargoDeps = cratesOf(config);
    if (Object.hasOwn(cargoDeps, crateName)
        && path.dirname(rsReal) === fs.realpathSync(path.join(config.paths.cache, 'rust-crates'))) {
        const { exports } = createCrateImportBridge({
            crateName,
            modulePath,
            spec: cargoDeps[crateName],
            cacheDir: config.paths.cache,
            projectDir: config.paths.project,
            dtsMode: config.dts,
            log: () => {},
        });
        // A crate registers its public names under per-crate names (two crates may export the
        // same name), so the proxy exports the clean name and reads the registered one off the module.
        return exports;
    }

    const pkg = config.allDependencies.find((d) => d.export?.type === 'cargo'
        && realCrateDir(d) && rsReal.startsWith(`${realCrateDir(d)}${path.sep}`));
    const model = parseSurface(fs.readFileSync(rsFile, 'utf8'), () => {});
    const vectors = pkg ? (pkg.export?.bindings?.vectors ?? []) : (config.export?.bindings?.vectors ?? []);
    if (!pkg) {
        // App-local .rs: synthesize its bridge crate on import (the C++ createBridgeFile analog);
        // the native builds pick every crate under .crossbind/rust-bridges up and link it.
        createRustBridgeCrate({
            rsFile: rsReal,
            cacheDir: config.paths.cache,
            projectPath: config.paths.project,
            dtsMode: config.dts,
            vectors,
            cargoDependencies: cratesOf(config),
            log: () => {},
        });
    }
    return [
        ...model.classes.map((c) => c.name),
        ...(model.streams ?? []).map((s) => s.name),
        ...model.enums.map((e) => e.name),
        ...(model.freeFns ?? []).map((f) => f.jsName),
        // `pub const`/`pub static` register as module constants, so the proxy exports them too.
        ...(model.consts ?? []).map((c) => c.name),
        ...vectors.map((v) => v.name),
    ];
}
