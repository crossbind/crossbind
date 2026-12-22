import { libraryFlags } from './libraryFlags.js';
import { compilerKey, platformSpec, publicPlatform, toolchainFor, linkProbe } from '../config/platforms.js';
import { runRecipe } from './recipe.js';
import os from 'node:os';
import fs from 'node:fs';
import run from './run.js';
import getCmakeParameters from './getCmakeParameters.js';
import { languageOfPackage } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';
import logger from '../utils/logger.js';
import {
    compilesAsApp, stageAppApiInclude,
} from '../utils/appApiHeader.js';
import { getFilesFingerprint } from '../utils/hash.js';
import { withDependencyBridges } from '../utils/dependencyBridges.js';
import { nativeSourceDirs, nativeSourceStampChanged, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';
import resetCMakeCacheForSource, { cmakeRunsLocally } from '../utils/resetCMakeCacheForSource.js';
import { fingerprint as fileFingerprint, hash } from '../build/files.js';

const cpuCount = Math.max(1, os.cpus().length - 1);
const DEPENDS_PARAM = '-DDEPENDS_CMAKE_PATHS=';

// A configured tree is kept while everything its configure reads is as it was: the arguments, the environment, the
// toolchain in its pinned image and the CMake files, by contents, as files from npm keep their packed dates. make sees a
// source added or removed itself (CONFIGURE_DEPENDS). Only crossbind's own project in a container qualifies, with prebuilt
// dependencies whose CMakeLists reads no other file: a host toolchain or another project's CMake can change unseen here.
function configureKey(config, target, inputs) {
    if (!config.paths.cmake || config.paths.cmake !== config.paths.cliCMakeListsTxt || cmakeRunsLocally(config, target)) return null;
    const depends = inputs.buildParams.find(param => param.startsWith(DEPENDS_PARAM))?.slice(DEPENDS_PARAM.length).split(';').filter(Boolean) ?? [];
    if (depends.some(dir => !dir.endsWith('/prebuilt'))) return null;
    const files = [config.paths.cmakeDir, ...depends.map(dir => dir + '/CMakeLists.txt')];
    return hash([inputs, compilerKey(config, target), process.env.CROSSBIND_SCCACHE ?? '', files.map(file => [file, fileFingerprint(file)])]);
}

export default function createLib(config, target, fileType, options = {}) {
    if (!target || !options || typeof options !== 'object' || Array.isArray(options)) {
        throw new Error('invalid target or options');
    }

    const { spec } = platformSpec(config, target);
    if (spec.host && spec.host !== publicPlatform(process.platform)) {
        return;
    }

    if (config.library?.recipe && options.buildSource) {
        logger.startStep(target, fileType);
        runRecipe(config, target, run.bind(null, config), options.recipe);
        logger.doneStep(target, fileType);
        return true;
    }
    const buildType = target.buildType === 'release' ? 'Release' : 'Debug';
    const platformPrefix = `${fileType ? `${fileType}-` : ''}${buildType}`;
    const libdir = `${config.paths.build}/${platformPrefix}/prebuilt/${target.path}`;
    const buildPath = `${config.paths.build}/${platformPrefix}/${target.path}`;
    const sourceDirs = options.buildSource ? nativeSourceDirs(config) : [];
    const sourcesChanged = nativeSourceStampChanged(`${libdir}/lib`, sourceDirs);
    const tools = toolchainFor(config, target);

    const nativeGlob = options.nativeGlob ? withDependencyBridges(options.nativeGlob) : undefined;
    // The lib dir is reused while the bridge list grows, so an early smaller nativeGlob build must not satisfy later sets: fingerprint the glob and miss on mismatch.
    const fingerprintFile = `${libdir}/crossbind-nativeglob.fingerprint`;
    // options.inputs lists what the sources compile against (a binding runtime's headers), so a change there rebuilds too.
    // A header edit can leave a bridge's text as it was, so the key beside each bridge, the hash of what it was made from, counts too.
    const fingerprint = nativeGlob
        ? getFilesFingerprint([...nativeGlob, ...nativeGlob.map((file) => `${file}.key`), ...(options.inputs ?? [])])
        : null;
    const fingerprintChanged = fingerprint !== null
        && (!fs.existsSync(fingerprintFile) || fs.readFileSync(fingerprintFile, { encoding: 'utf8' }) !== fingerprint);

    const { binding, flagsChanged, flagsFingerprint, flagsFingerprintFile } = libraryFlags(config, target, libdir, spec, options);

    // A language's package builds with the language's own build and stages its archive like any other prebuilt; the
    // normal prebuilt-link machinery then links it for every platform (no SWIG bridge). Runs BEFORE the existence
    // cache below: the language's build is the incremental cache, and an existence skip would keep serving a stale
    // archive after source edits.
    const language = languageOfPackage(config);
    if (language) {
        // A platform the language does not build, as a Rust package's wasi, is skipped, so a plain `crossbind build`
        // still completes every other platform instead of dying on the first unsupported one.
        const skip = roleOf(language).packageSkip(target);
        if (skip) {
            logger.info(`[${target.path}] ${skip}`);
            return false;
        }
        logger.startStep(target, fileType);
        const changed = roleOf(language).buildPackage(target, libdir);
        if (fingerprint !== null) fs.writeFileSync(fingerprintFile, fingerprint);
        fs.writeFileSync(flagsFingerprintFile, flagsFingerprint);
        return changed;
    }

    if (!options.force && !sourcesChanged && !fingerprintChanged && !flagsChanged && fs.existsSync(`${libdir}/lib`)) {
        logger.cachedStep(target, fileType);
        return false;
    }

    if (binding?.skipped && fileType?.startsWith('Bridge')
        && nativeGlob?.some(file => fs.existsSync(file) && fs.readFileSync(file, 'utf8').includes(binding.skipped.marker))) {
        logger.info(`[${target.path}] ${binding.skipped.reason}`);
    }
    const buildEnv = { params: [] };
    const headerDirs = [
        ...(options.headerDirs ?? []),
        ...(compilesAsApp(config, target) ? [stageAppApiInclude(config, `${buildPath}/crossbind-app`)] : []),
    ];
    const buildParams = getCmakeParameters(config, target, { ...options, nativeGlob, headerDirs });

    if (binding?.flags?.length) {
        const value = binding.flags.join(' ');
        buildEnv.params.push('-e', 'CFLAGS=' + value, '-e', 'CXXFLAGS=' + value);
    }

    logger.startStep(target, fileType);
    const t0 = performance.now();
    const cmakeDir = config.paths.cmakeDir;

    // CMake reads the environment only on first configure. Refresh it when the provider derives binding flags from link options.
    const refreshFlags = flagsChanged && typeof spec.binding === 'function';
    const mayConfigure = !options.bypassCmake || sourcesChanged || refreshFlags;
    if (mayConfigure) resetCMakeCacheForSource(config, buildPath, cmakeDir, target);
    const keyFile = `${buildPath}/crossbind-configure.key`;
    const key = mayConfigure ? configureKey(config, target, { cmakeDir, buildType, libdir, buildParams, env: buildEnv.params }) : null;
    const isConfigured = !refreshFlags && key !== null && fs.existsSync(`${buildPath}/CMakeCache.txt`) && fs.existsSync(keyFile) && fs.readFileSync(keyFile, 'utf8') === key;
    if (mayConfigure && !isConfigured) {
        fs.rmSync(keyFile, { force: true });
        const probe = linkProbe(tools, target, buildPath, (program, args) => run(config, program, args, platformPrefix, target));
        if (probe) buildParams.push(probe.cmake);
        run(config, null, [
            'cmake', cmakeDir,
            `-DCMAKE_BUILD_TYPE=${buildType}`,
            `-DCMAKE_INSTALL_PREFIX=${libdir}`,
            ...(refreshFlags ? ['-UCMAKE_C_FLAGS', '-UCMAKE_CXX_FLAGS'] : []),
            ...buildParams,
        ], platformPrefix, target, buildEnv);
        if (key !== null) {
            fs.mkdirSync(buildPath, { recursive: true });
            fs.writeFileSync(keyFile, key);
        }
    }
    const t1 = performance.now();
    const started = Date.now();
    // ranlib can give the installed archive the same timestamp as a later build.
    // Install this rebuild even when CMake would consider that file up to date.
    const install = spec.host ? { params: ['-e', 'CMAKE_INSTALL_ALWAYS=1'] } : {};
    if (tools.cmakeBuild) {
        run(config, null, ['cmake', '--build', '.', '-j', cpuCount, '--config', buildType, '--target', 'install'], platformPrefix, target, install);
    } else {
        run(config, null, ['make', `-j${cpuCount}`, 'install'], platformPrefix, target, { ...install, exclusive: true });
    }
    if (spec.host) {
        ageObjects(buildPath, started);
    }
    const t2 = performance.now();
    const cmakeMs = Math.round(t1 - t0);
    const buildMs = Math.round(t2 - t1);
    const detail = `cmake ${cmakeMs < 1000 ? `${cmakeMs}ms` : `${(cmakeMs / 1000).toFixed(1)}s`}, make ${buildMs < 1000 ? `${buildMs}ms` : `${(buildMs / 1000).toFixed(1)}s`}, j${cpuCount}`;
    logger.doneStep(target, fileType, detail);

    fs.mkdirSync(libdir, { recursive: true });
    if (fingerprint !== null) {
        fs.writeFileSync(fingerprintFile, fingerprint);
    }
    fs.writeFileSync(flagsFingerprintFile, flagsFingerprint);
    writeNativeSourceStamp(`${libdir}/lib`, sourceDirs);
    // Callers can force the final link when a lib actually rebuilt.
    return true;
}

// Apple's make 3.81 compares whole seconds. A quick edit must update both the object and its archive.
// The outer content cache still skips make when the inputs are unchanged.
export function ageObjects(dir, started) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile() || !/\.(?:o|a)$/.test(entry.name)) continue;
        const file = entry.parentPath + '/' + entry.name;
        const stat = fs.statSync(file);
        if (stat.mtimeMs >= started) fs.utimesSync(file, stat.atime, (stat.mtimeMs - 1000) / 1000);
    }
}
