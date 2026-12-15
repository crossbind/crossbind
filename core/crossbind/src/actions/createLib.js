import { compilerKey, wasiStubs } from '../config/platforms.js';
import { runRecipe } from './recipe.js';
import os from 'node:os';
import fs from 'node:fs';
import replace from 'replace';
import getData from './getData.js';
import run from './run.js';
import getCmakeParameters from './getCmakeParameters.js';
import state from '../state/index.js';
import { languageOfPackage } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';
import logger from '../utils/logger.js';
import { WASI_EMULATION_LIBS, WASI_LINK_LIBS, wasiCFlags, wasiCxxFlags } from '../utils/wasiToolchain.js';
import { stageWasiHttpInclude, wasiHttpHeader } from '../utils/wasiHttp.js';
import {
    appApiHeader, appCompileOptions, compilesAsApp, stageAppApiInclude,
} from '../utils/appApiHeader.js';
import { getFilesFingerprint, getContentHash } from '../utils/hash.js';
import { withDependencyBridges } from '../utils/dependencyBridges.js';
import { targetArchiveFlags } from '../utils/archiveFlags.js';
import { packageSourceInputsOf } from '../utils/packageSources.js';
import { nativeSourceDirs, nativeSourceStampChanged, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';
import resetCMakeCacheForSource from '../utils/resetCMakeCacheForSource.js';
import { ANDROID_STL } from '../utils/androidToolchain.js';

const cpuCount = Math.max(1, os.cpus().length - 1);
const sharedPlatforms = ['android'];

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
    // Automatically loaded cargo packages have no CMake dependency paths.
    const depPaths = state.config.allDependencyPaths?.[target.path];
    const sourceReplacements = state.config.build?.sourceReplaceList?.(target, depPaths) ?? [];
    // wasi configure tool links need the runtime stubs; compiled below, referenced from LIBS.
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
    const flagsInputs = sourceReplacements.length ? { compileInputs, sourceReplacements } : compileInputs;
    const keyInputs = packageInputs ? [flagsInputs, packageInputs] : flagsInputs;
    // An app's wasi source compiles against <crossbind/http.h>, so a new one misses this cache too.
    const httpHeader = target.platform === 'wasi' && !state.config.build.withBuildConfig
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
    let buildParams;
    if (state.config.build.withBuildConfig) {
        const { getBuildParams, getExtraLibs } = state.config.build;
        buildEnv.console = true;
        const ext = sharedPlatforms.includes(target.platform) ? 'so' : 'a';
        buildParams = getBuildParams ? getBuildParams(target, depPaths, ext, buildPath) : [];
        if (state.config.build?.buildType !== 'configure') {
            const cmakeBuildType = sharedPlatforms.includes(target.platform) ? 'SHARED' : 'STATIC';
            // Upstream CMakeLists increasingly default BUILD_SHARED_LIBS=ON; on wasm that extra .so link fails under emsdk 6, so default to the platform's lib kind (recipe -D flags come later and can override).
            buildParams.unshift(`-DBUILD_SHARED_LIBS=${cmakeBuildType === 'SHARED' ? 'ON' : 'OFF'}`);
            buildParams.push(`-DCMAKE_PREFIX_PATH=${libdir}`, `-DCMAKE_FIND_ROOT_PATH=${libdir}`, `-DBUILD_TYPE=${cmakeBuildType}`);
        }

        const cFlags = Object.values(depPaths).filter(d => d.header).map((d) => `-I${d.header}`);
        const ldFlags = Object.values(depPaths).filter(d => d.libPath).map((d) => `-L${d.libPath}`);
        let dependLibs = '';
        if (state.config.build?.buildType === 'configure') {
            dependLibs = Object.keys(depPaths)
                .filter(d => d && d !== 'cmake')
                // A declared dep without a wasi archive (e.g. jpeg) would fail every configure probe.
                .filter(d => target.platform !== 'wasi' || fs.existsSync(depPaths[d].lib))
                .map((d) => `-l${d}`).join(' ');
        }

        const extraLibs = getExtraLibs ? getExtraLibs(target) : [];

        const archiveFlags = targetArchiveFlags(target);
        cFlags.push(...archiveFlags);
        ldFlags.push(...archiveFlags);

        if (isJspiTarget) {
            cFlags.push('-DCROSSBIND_JSPI');
        }

        buildEnv.params.push('-e', `CFLAGS=${cFlags.join(' ')}`);
        buildEnv.params.push('-e', `CXXFLAGS=${cFlags.join(' ')}`);
        buildEnv.params.push('-e', `LDFLAGS=${ldFlags.join(' ')} ${extraLibs.join(' ')}`);
        // Emulation archives must land in LIBS (after the objects), not LDFLAGS.
        const wasiStubLib = state.config.build?.buildType === 'configure' ? `${wasiStubObj} ` : '';
        const wasiLibs = target.platform === 'wasi' ? ` ${wasiStubLib}${WASI_EMULATION_LIBS.join(' ')} -Wl,--wrap=lseek` : '';
        buildEnv.params.push('-e', `LIBS=${dependLibs} ${extraLibs.join(' ')}${wasiLibs}`);

        let configBuildEnv = state.config.build.env;
        if (configBuildEnv && typeof configBuildEnv === 'function') {
            configBuildEnv = configBuildEnv(target);
        }
        configBuildEnv?.forEach((e) => {
            buildEnv.params.push('-e', e);
        });
    } else {
        // The source of an http build includes <crossbind/http.h>, and an app's own code <crossbind/app.h>.
        const headerDirs = [
            ...(options.headerDirs ?? []),
            ...(target.platform === 'wasi' ? [stageWasiHttpInclude(state.config.paths.cli, `${buildPath}/crossbind-wasi-http`)] : []),
            ...(compilesAsApp(target) ? [stageAppApiInclude(`${buildPath}/crossbind-app`)] : []),
        ];
        buildParams = getCmakeParameters(target, { ...options, nativeGlob, headerDirs });

        const archiveFlags = state.config.channels ? '' : targetArchiveFlags(target).join(' ');
        if (archiveFlags) {
            buildEnv.params.push('-e', `CFLAGS=${archiveFlags}`);
            buildEnv.params.push('-e', `CXXFLAGS=${archiveFlags}`);
            buildEnv.params.push('-e', `LDFLAGS=${archiveFlags}`);
        }

        if (isJspiTarget) {
            buildEnv.params.push('-e', `CFLAGS=-DCROSSBIND_JSPI`);
            buildEnv.params.push('-e', `CXXFLAGS=-DCROSSBIND_JSPI`);
        }
    }

    logger.startStep(target, fileType);
    const t0 = performance.now();
    let cmakeDir = state.config.build.withBuildConfig ? `${state.config.paths.build}/source` : state.config.paths.cmakeDir;
    if (state.config.build?.buildType !== 'configure' && sourceReplacements.length) {
        // Patches belong to a target's copy: a platform-specific change must not alter another target's inputs.
        const patchedSource = `${buildPath}/crossbind-source`;
        fs.mkdirSync(buildPath, { recursive: true });
        fs.cpSync(cmakeDir, patchedSource, { recursive: true, preserveTimestamps: true });
        sourceReplacements.forEach(({ regex, replacement, paths }) => {
            replace({ regex, replacement, paths: paths.map((p) => `${patchedSource}/${p}`), recursive: false, silent: true });
        });
        cmakeDir = patchedSource;
    }

    if (state.config.build?.beforeRun) {
        const dataList = state.config.build?.beforeRun(cmakeDir);
        dataList.forEach((data) => {
            run(data.program, data.parameters || [], platformPrefix, target, buildEnv);
        });
    }

    // stubs.c lives outside the docker mount (paths.cli); stage it into the build tree.
    const stageWasiStubs = () => {
        const staged = `${buildPath}/crossbind-wasi-stubs.c`;
        fs.mkdirSync(buildPath, { recursive: true });
        fs.copyFileSync(wasiStubs, staged);
        run(null, [
            'wasi-clang', ...wasiCFlags(), '-c', staged,
            '-o', wasiStubObj,
        ], platformPrefix, target, { console: buildEnv.console });
    };

    // A configure build's make install runs coreutils install, whose chmod on a file it has just written
    // Docker Desktop's file sharing now and then refuses; the wrapper finishes it by path. Staged like stubs.c.
    const stageInstall = () => {
        const staged = `${buildPath}/crossbind-install.sh`;
        fs.mkdirSync(buildPath, { recursive: true });
        fs.copyFileSync(`${state.config.paths.cli}/assets/configure/install.sh`, staged);
        fs.chmodSync(staged, 0o755);
        return staged;
    };

    if (!options.bypassCmake || sourcesChanged) {
        if (state.config.build?.buildType === 'configure') {
            // make compares times, so the tree starts afresh with the extracted times: no source then looks newer
            // than what it generates, and no object of an earlier build looks newer than its source.
            fs.rmSync(buildPath, { recursive: true, force: true });
            fs.cpSync(cmakeDir, buildPath, { recursive: true, preserveTimestamps: true });
            if (sourceReplacements.length) {
                sourceReplacements.forEach(({ regex, replacement, paths }) => {
                    replace({
                        regex, replacement, paths: paths.map((p) => `${buildPath}/${p}`), recursive: false, silent: true,
                    });
                });
            }
            if (target.platform === 'wasi') {
                // LIBS references the stub object before the first configure link probe.
                stageWasiStubs();
            }
            run(null, [
                state.config.build?.configureProgram || './configure',
                ...buildParams,
                `--prefix=${libdir}`,
            ], platformPrefix, target, buildEnv);
        } else {
            if (target.platform === 'wasi') {
                // Upstream exe links (BUILD_APPS etc.) need the stubs + wasm-EH tail on CMAKE_EXE_LINKER_FLAGS so try_compile probes link the same way.
                stageWasiStubs();
                buildParams.push(`-DCMAKE_EXE_LINKER_FLAGS=${[...wasiCxxFlags(), wasiStubObj, ...WASI_LINK_LIBS].join(' ')}`);
            }
            resetCMakeCacheForSource(buildPath, cmakeDir, target);
            run(null, [
                target.platform === 'ios' && state.config.build?.useIOSCMake ? 'ios-cmake' : 'cmake', cmakeDir,
                `-DCMAKE_BUILD_TYPE=${buildType}`,
                `-DCMAKE_INSTALL_PREFIX=${libdir}`,
                ...buildParams,
            ], platformPrefix, target, buildEnv);
        }
    }
    const t1 = performance.now();
    const started = Date.now();
    if (target.platform === 'ios' && state.config.build?.buildType !== 'configure') {
        const iOSCMakeBuilder = state.config.build?.useIOSCMake ? 'ios-cmake' : 'cmake';
        run(null, [iOSCMakeBuilder, '--build', '.', '-j', cpuCount, '--config', buildType, '--target', 'install'], platformPrefix, target, { console: buildEnv.console });
    } else {
        // Some upstream makefiles race when one -j invocation carries multiple goals (openssl's
        // install builds apps twice); recipes can split phases via build.makePhases.
        const makePhases = state.config.build?.makePhases || [['install']];
        // A make command-line variable beats the Makefile's own INSTALL, autosetup's (sqlite3) included.
        const installParams = state.config.build?.buildType === 'configure' ? [`INSTALL=${stageInstall()}`] : [];
        makePhases.forEach((phase) => {
            run(null, ['make', `-j${cpuCount}`, ...installParams, ...phase], platformPrefix, target, { console: buildEnv.console, exclusive: true });
        });
    }
    if (process.platform === 'darwin' && ['darwin', 'ios'].includes(target.platform) && !state.config.build?.withBuildConfig) {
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
