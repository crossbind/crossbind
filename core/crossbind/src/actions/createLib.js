import { compilerKey, wasiStubs } from '../config/platforms.js';
import { runRecipe } from './recipe.js';
import os from 'node:os';
import fs from 'node:fs';
import getData from './getData.js';
import run from './run.js';
import getCmakeParameters from './getCmakeParameters.js';
import state from '../state/index.js';
import { languageOfPackage } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';
import logger from '../utils/logger.js';
import { WASI_LINK_LIBS, wasiCFlags, wasiCxxFlags } from '../utils/wasiToolchain.js';
import { stageWasiHttpInclude, wasiHttpHeader } from '../utils/wasiHttp.js';
import {
    appApiHeader, appCompileOptions, compilesAsApp, stageAppApiInclude,
} from '../utils/appApiHeader.js';
import { getFilesFingerprint, getContentHash } from '../utils/hash.js';
import { withDependencyBridges } from '../utils/dependencyBridges.js';
import { packageSourceInputsOf } from '../utils/packageSources.js';
import { nativeSourceDirs, nativeSourceStampChanged, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';
import resetCMakeCacheForSource from '../utils/resetCMakeCacheForSource.js';
import { ANDROID_STL } from '../utils/androidToolchain.js';

const cpuCount = Math.max(1, os.cpus().length - 1);

export default function createLib(target, fileType, options = {}) {
    if (!target || !options || typeof options !== 'object' || Array.isArray(options)) {
        throw new Error('invalid target or options');
    }

    if ((target.platform === 'ios' || target.platform === 'darwin') && process.platform !== 'darwin') {
        return;
    }

    if (state.config.library?.recipe && options.buildSource) {
        logger.startStep(target, fileType);
        runRecipe(state.config, target, run, options.recipe);
        logger.doneStep(target, fileType);
        return true;
    }
    const buildType = target.buildType === 'release' ? 'Release' : 'Debug';
    const platformPrefix = `${fileType ? `${fileType}-` : ''}${buildType}`;
    const libdir = `${state.config.paths.build}/${platformPrefix}/prebuilt/${target.path}`;
    const buildPath = `${state.config.paths.build}/${platformPrefix}/${target.path}`;
    const sourceDirs = options.buildSource ? nativeSourceDirs(state.config) : [];
    const sourcesChanged = nativeSourceStampChanged(`${libdir}/lib`, sourceDirs);
    const wasiStubObj = `${buildPath}/crossbind-wasi-stubs.o`;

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

    // Config emccFlags feed compile-time state too (CROSSBIND_JSPI below), so a flag change must miss this cache, and so
    // does a compile option a dependency declares (Lerc's LERC_STATIC on Windows). Without one the hash stays as it was.
    const configEmccFlags = getData('binary', target)?.emccFlags || [];
    const compileOptions = [...getData('cmake', target)?.compileOptions ?? [], ...options.compileFlags ?? [], ...target.outputFlags ?? []];
    const flagsFingerprintFile = `${libdir}/crossbind-emccflags.fingerprint`;
    const packageInputs = packageSourceInputsOf(state.config);
    const compileInputs = compileOptions.length ? { emccFlags: configEmccFlags, compileOptions } : configEmccFlags;
    const keyInputs = packageInputs ? [compileInputs, packageInputs] : compileInputs;
    // An app's wasi source compiles against <crossbind/http.h>, so a new one misses this cache too.
    const httpHeader = target.platform === 'wasi'
        ? getFilesFingerprint([wasiHttpHeader(state.config.paths.cli)])
        : null;
    // An Android app links the project's archives from the build where React Native's shared library comes from.
    const appArchives = target.platform === 'android' && target.runtimeEnv === 'app' ? 'archives' : null;
    // An app's own code compiles against <crossbind/app.h>, with the options of an app.
    const appApi = compilesAsApp(target) ? [getFilesFingerprint([appApiHeader()]), ...appCompileOptions(target)] : null;
    // An Android library built while it linked libc++ in links again against the shared runtime.
    const androidRuntime = target.platform === 'android' ? ANDROID_STL : null;
    // The library is named after the project, so the same folder built under another name misses this cache too.
    const projectName = state.config.general?.name ?? null;
    const extraKeys = [httpHeader, appArchives, appApi, androidRuntime, projectName, state.config.system && compilerKey(state.config, target)].filter(Boolean);
    const flagsFingerprint = getContentHash(JSON.stringify(extraKeys.length ? [keyInputs, ...extraKeys] : keyInputs));
    const flagsChanged = !fs.existsSync(flagsFingerprintFile)
        || fs.readFileSync(flagsFingerprintFile, { encoding: 'utf8' }) !== flagsFingerprint;

    // A language's package builds with the language's own build and stages its archive like any other prebuilt; the
    // normal prebuilt-link machinery then links it for every platform (no SWIG bridge). Runs BEFORE the existence
    // cache below: the language's build is the incremental cache, and an existence skip would keep serving a stale
    // archive after source edits.
    const language = languageOfPackage(state.config);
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

    // Bridges guard _JSPI registrations behind CROSSBIND_JSPI (bridgeAsyncGuard); define it only when this target links with -sJSPI.
    const isJspiTarget = target.platform === 'wasm' && configEmccFlags.includes('-sJSPI');
    if (fileType?.startsWith('Bridge') && target.platform === 'wasm' && !isJspiTarget
        && nativeGlob?.some((f) => fs.existsSync(f) && fs.readFileSync(f, { encoding: 'utf8' }).includes('emscripten::async()'))) {
        logger.info(`[${target.path}] _JSPI bindings skipped: this target links without -sJSPI (add it to binary.emccFlags to enable them)`);
    }

    const buildEnv = { params: [] };
    // The source of an http build includes <crossbind/http.h>, and an app's own code <crossbind/app.h>.
    const headerDirs = [
        ...(options.headerDirs ?? []),
        ...(target.platform === 'wasi' ? [stageWasiHttpInclude(state.config.paths.cli, `${buildPath}/crossbind-wasi-http`)] : []),
        ...(compilesAsApp(target) ? [stageAppApiInclude(`${buildPath}/crossbind-app`)] : []),
    ];
    const buildParams = getCmakeParameters(target, { ...options, nativeGlob, headerDirs });

    if (isJspiTarget) {
        buildEnv.params.push('-e', `CFLAGS=-DCROSSBIND_JSPI`);
        buildEnv.params.push('-e', `CXXFLAGS=-DCROSSBIND_JSPI`);
    }

    logger.startStep(target, fileType);
    const t0 = performance.now();
    const cmakeDir = state.config.paths.cmakeDir;

    // stubs.c lives outside the docker mount (paths.cli); stage it into the build tree.
    const stageWasiStubs = () => {
        const staged = `${buildPath}/crossbind-wasi-stubs.c`;
        fs.mkdirSync(buildPath, { recursive: true });
        fs.copyFileSync(wasiStubs, staged);
        run(null, [
            'wasi-clang', ...wasiCFlags(), '-c', staged,
            '-o', wasiStubObj,
        ], platformPrefix, target);
    };

    if (!options.bypassCmake || sourcesChanged) {
        if (target.platform === 'wasi') {
            // Upstream exe links (BUILD_APPS etc.) need the stubs + wasm-EH tail on CMAKE_EXE_LINKER_FLAGS so try_compile probes link the same way.
            stageWasiStubs();
            buildParams.push(`-DCMAKE_EXE_LINKER_FLAGS=${[...wasiCxxFlags(), wasiStubObj, ...WASI_LINK_LIBS].join(' ')}`);
        }
        resetCMakeCacheForSource(buildPath, cmakeDir, target);
        run(null, [
            'cmake', cmakeDir,
            `-DCMAKE_BUILD_TYPE=${buildType}`,
            `-DCMAKE_INSTALL_PREFIX=${libdir}`,
            ...buildParams,
        ], platformPrefix, target, buildEnv);
    }
    const t1 = performance.now();
    const started = Date.now();
    if (target.platform === 'ios' && state.config.build?.buildType !== 'configure') {
        run(null, ['cmake', '--build', '.', '-j', cpuCount, '--config', buildType, '--target', 'install'], platformPrefix, target);
    } else {
        run(null, ['make', `-j${cpuCount}`, 'install'], platformPrefix, target, { exclusive: true });
    }
    if (process.platform === 'darwin' && ['darwin', 'ios'].includes(target.platform)) {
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

// Apple's make 3.81 compares whole seconds. Leave this build's objects older than a subsequent save
// in the same second. The outer content cache still skips make when the inputs are unchanged.
export function ageObjects(dir, started) {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
        if (!entry.isFile() || !entry.name.endsWith('.o')) continue;
        const file = entry.parentPath + '/' + entry.name;
        const stat = fs.statSync(file);
        if (stat.mtimeMs >= started) fs.utimesSync(file, stat.atime, (stat.mtimeMs - 1000) / 1000);
    }
}
