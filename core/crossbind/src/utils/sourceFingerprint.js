import { compilerKey } from '../config/platforms.js';
import { filterTargetSpecs } from './targets.js';
import fs from 'node:fs';
import { getContentHash } from './hash.js';
import { recipePatchesFingerprint } from './recipePatches.js';
import { ANDROID_STL } from './androidToolchain.js';

// The prebuilt-lib cache in buildLib is existence-only, so a nativeVersion or recipe-sha256 bump
// would otherwise be served from the previous build - shipping the old upstream under the new
// version, with provenance and licence metadata already claiming the new one.
export const SOURCE_FINGERPRINT_FILE = 'crossbind-source.fingerprint';

export function getSourceFingerprint(config, target) {
    const nativeVersion = config?.package?.nativeVersion || null;
    const sha256 = config?.build?.sha256 || null;
    // An Android library built while it linked libc++ in builds again against the shared runtime, of local sources too.
    const androidRuntime = target?.platform === 'android' ? ANDROID_STL : null;
    const flags = target && config?.targetSpecs && [config, ...(config.allDependencies ?? [])]
        .flatMap(dep => filterTargetSpecs(dep.targetSpecs, target))
        .flatMap(spec => [...(spec.cmake?.compileOptions ?? []), ...(spec.binary?.emccFlags ?? [])]);
    const compiler = target && config?.system && compilerKey(config, target);
    if (!compiler && !nativeVersion && !sha256 && !androidRuntime && !flags?.length && !config?.library) return null;
    const sourceReplacements = target ? config?.build?.sourceReplaceList?.(target, config.allDependencyPaths?.[target.path] ?? {}) : undefined;
    const patches = recipePatchesFingerprint(config?.build?.patches);
    return getContentHash(JSON.stringify({
        nativeVersion, compiler, outputFlags: target?.outputFlags,
        flags,
        archives: config.library && config.export.libName,
        headers: config.library && config.dependencyParameters?.headerGlob,
        sha256,
        ...(sourceReplacements?.length ? { sourceReplacements } : {}),
        ...(patches ? { patches } : {}),
        ...(androidRuntime ? { androidRuntime } : {}),
    }));
}

export function isSourceFingerprintStale(libdir, fingerprint) {
    const file = `${libdir}/${SOURCE_FINGERPRINT_FILE}`;
    if (!fingerprint) return fs.existsSync(file);
    return !fs.existsSync(file) || fs.readFileSync(file, { encoding: 'utf8' }) !== fingerprint;
}

export function writeSourceFingerprint(libdir, fingerprint) {
    if (!fingerprint) return;
    fs.mkdirSync(libdir, { recursive: true });
    fs.writeFileSync(`${libdir}/${SOURCE_FINGERPRINT_FILE}`, fingerprint);
}

// A changed upstream release leaves the previous configure output and install tree behind. Reusing
// them makes `make install` fail where it cannot chmod a file it did not create, and would leave
// files of the old version in the output next to the new ones.
export function staleTargetDirectories({ buildPath, outputPath, targetPath }) {
    return [
        `${buildPath}/Source-Release/${targetPath}`,
        `${buildPath}/Source-Release/prebuilt/${targetPath}`,
        `${buildPath}/Source-Debug/${targetPath}`,
        `${buildPath}/Source-Debug/prebuilt/${targetPath}`,
        `${outputPath}/prebuilt/${targetPath}`,
    ];
}
