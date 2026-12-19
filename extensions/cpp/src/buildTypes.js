import fs from 'node:fs';
import upath from 'upath';
import { findFiles, writeIfChanged } from 'crossbind/kit';
import { parseCppSurface } from './cppDts.js';
import { ownFiles } from './projectHeaders.js';
import services from './services.js';
import { projectSettings } from './settings.js';

// Package type publishing (opt-in: config `types: true`): one combined .d.ts over every
// public header, written to <output>/types/index.d.ts, and package.json wired the way
// hand-maintained typings already are - `types` plus a greedy `typesVersions` "*.h" map -
// so a consumer's `import ... from '<pkg>/<any>.h'` resolves to the generated file. The other
// paths a package maps, such as its node/napi entry, stay.
export function withPackageTypes(manifest, relative) {
    const versions = manifest.typesVersions ?? {};
    return { ...manifest, types: relative, typesVersions: { ...versions, '*': { ...versions['*'], '*.h': [relative] } } };
}

// package.json paths take forward slashes on every platform.
export function packageTypesPath(projectDir, dtsFile) {
    return `./${upath.relative(projectDir, dtsFile)}`;
}

export default function buildTypes() {
    const {
        config, logger, emitModuleDts,
    } = services();
    const { types, ext, header } = projectSettings(config);
    if (!types) return;
    const exts = ext.header.join(',');
    const headers = ownFiles([...new Set(header.flatMap((dir) => findFiles(`${dir}/**/*.{${exts}}`)))].sort());
    if (headers.length === 0) return;

    const combined = headers.map((h) => fs.readFileSync(h, 'utf8')).join('\n');
    const model = parseCppSurface(combined, (m) => logger.info(m));
    const names = model.classes.map((c) => c.name);
    const dtsFile = `${config.paths.output}/types/index.d.ts`;
    writeIfChanged(dtsFile, emitModuleDts(model, names, config.dts));

    const manifestFile = `${config.paths.project}/package.json`;
    const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
    const relative = packageTypesPath(config.paths.project, dtsFile);
    const next = withPackageTypes(manifest, relative);
    if (JSON.stringify({ t: next.types, v: next.typesVersions }) !== JSON.stringify({ t: manifest.types, v: manifest.typesVersions })) {
        fs.writeFileSync(manifestFile, `${JSON.stringify(next, null, 4)}\n`);
    }
    logger.info(`crossbind: package types -> ${relative} (${names.length} classes from ${headers.length} headers)`);
}
