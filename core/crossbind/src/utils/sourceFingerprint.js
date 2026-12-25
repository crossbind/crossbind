import { compilerKey, platformSpec } from '../config/platforms.js';
import fs from 'node:fs';
import { isUnderBase } from './replaceBasePathForDocker.js';
import { getContentHash } from './hash.js';

// The prebuilt-lib cache in buildLib is existence-only, so a nativeVersion or recipe-sha256 bump
// would otherwise be served from the previous build - shipping the old upstream under the new
// version, with provenance and licence metadata already claiming the new one.
export const SOURCE_FINGERPRINT_FILE = 'crossbind-source.fingerprint';

export function getSourceFingerprint(config, target) {
    const nativeVersion = config?.package?.nativeVersion || null;
    const sha256 = config?.build?.sha256 || null;
    const flags = target && config && [config, ...(config.allDependencies ?? [])]
        .map(dep => dep.forTarget?.(target) ?? {})
        .flatMap(spec => [...spec.compileFlags ?? [], ...(spec.linkFlags?.length ? platformSpec(config, target).spec.binding?.(spec.linkFlags)?.flags ?? [] : [])]);
    const compiler = target && config?.system && compilerKey(config, target);
    if (!compiler && !nativeVersion && !sha256 && !flags?.length && !config?.library) return null;
    // A sibling package has its own mount. Older builds could cache an empty archive without that mount.
    const root = config?.library?.root;
    const externalRoot = root && config.paths?.base && !isUnderBase(root, config.paths.base) ? root : undefined;
    return getContentHash(JSON.stringify({
        externalRoot, nativeVersion, compiler, outputFlags: target?.outputFlags,
        flags,
        archives: config.library ? config.export.libName : config.general?.name,
        headers: config.library && config.dependencyParameters?.headerGlob,
        sha256,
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
export function staleTargetDirectories({ buildPath, prebuiltPath, targetPath }) {
    return [
        `${buildPath}/Source-Release/${targetPath}`,
        `${buildPath}/Source-Release/prebuilt/${targetPath}`,
        `${buildPath}/Source-Debug/${targetPath}`,
        `${buildPath}/Source-Debug/prebuilt/${targetPath}`,
        `${prebuiltPath}/${targetPath}`,
    ];
}
