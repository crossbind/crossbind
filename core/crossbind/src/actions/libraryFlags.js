import fs from 'node:fs';
import { fingerprint as inputFingerprint } from '../build/files.js';
import { compilerKey, platformSpec } from '../config/platforms.js';
import getData from './getData.js';
import { getFilesFingerprint, getContentHash } from '../utils/hash.js';
import { appApiHeader, appCompileOptions, compilesAsApp } from '../utils/appApiHeader.js';
import { packageSourceInputsOf } from '../utils/packageSources.js';

export function installedBindingFlagsChanged(config, target, libdir) {
    if (config.library?.recipe || !fs.existsSync(libdir + '/crossbind-emccflags.fingerprint')) return false;
    const { spec } = platformSpec(config, target);
    return typeof spec.binding === 'function' && libraryFlags(config, target, libdir, spec).flagsChanged;
}

// What the platform says of a target's bindings, from the project's link options.
export const bindingFor = (config, target) => platformSpec(config, target).spec.binding?.(getData(config, 'linkFlags', target));

export function libraryFlags(config, target, libdir, spec, options = {}) {
    // Only link options that affect compilation belong in the archive key.
    const flags = getData(config, 'linkFlags', target);
    const binding = spec.binding?.(flags);
    const compileOptions = [...getData(config, 'compileFlags', target), ...options.compileFlags ?? [], ...target.outputFlags ?? []];
    const flagsFingerprintFile = `${libdir}/crossbind-emccflags.fingerprint`;
    const packageInputs = packageSourceInputsOf(config);
    const compileInputs = [...compileOptions, ...binding?.flags ?? []];
    const keyInputs = packageInputs ? [compileInputs, packageInputs] : compileInputs;
    const archiveKind = target.libType && target.libType !== (spec.libTypes?.[0] ?? 'static') ? target.libType : null;
    // An app's own code compiles against <crossbind/app.h>, with the options of an app.
    const appApi = compilesAsApp(config, target) ? [getFilesFingerprint([appApiHeader(config)]), ...appCompileOptions(config, target)] : null;
    // The library is named after the project, so the same folder built under another name misses this cache too.
    const projectName = config.general?.name ?? null;
    const inputs = (target.compileInputs ?? []).map(file => inputFingerprint(file, config.paths.output));
    const extraKeys = [...inputs, archiveKind, appApi, projectName, config.system && compilerKey(config, target)].filter(Boolean);
    const flagsFingerprint = getContentHash(JSON.stringify(extraKeys.length ? [keyInputs, ...extraKeys] : keyInputs));
    const flagsChanged = !fs.existsSync(flagsFingerprintFile)
        || fs.readFileSync(flagsFingerprintFile, { encoding: 'utf8' }) !== flagsFingerprint;
    return { binding, flagsChanged, flagsFingerprint, flagsFingerprintFile };
}
