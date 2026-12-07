import upath from 'upath';
import logger from './logger.js';
import writeIfChanged from './writeIfChanged.js';
import findFiles from './findFiles.js';
import appSourceFiles from './appSources.js';
import { getContentHash, getFileHash } from './hash.js';
import { EXCLUDED_DIRS } from './inputStamp.js';
import cacheDir from './cacheDir.js';
import withDirLock from './dirLock.js';
import fetchOciLayer from './ociArtifact.js';
import { HOST_BUILT_PLATFORMS, TARGETS, targetPathOf } from './targets.js';
import { isCopyleft } from './licenseReport.js';
import toolchainNoticesDir from './toolchainNotices.js';
import {
    copyToolFolder, toolImage, toolPin, toolsRunArgs,
} from './toolImages.js';
import { imageRoleFor } from './pullDockerImage.js';
import runTool, { hostPathOf, imageOf, runnerOf } from './runTool.js';
import { EMBIND_ABI_DIR, EMBIND_ABI_VERSION } from './embindAbi.js';
import { withDirLockSync } from './dirLock.js';
import { isAppSource } from './appSources.js';
import { packageSourceInputsOf, sourceNamesOf } from './packageSources.js';
import { sourceImportOfHeader, sourceStageDir } from './packageSourceImport.js';
import isSourceCmakePackage from './isSourceCmakePackage.js';
import { DARWIN_CC } from './darwinToolchain.js';
import emitModuleDts from './moduleDts.js';
import { languageOfFile } from './languages.js';
import refreshPackageSources from '../state/refreshPackageSources.js';
import refreshBuiltDependencies from '../state/refreshBuiltDependencies.js';

const NO_STATE = () => {
    throw new Error("crossbind: a language read the project's state before crossbind loaded it.");
};

// What a language's code gets of crossbind: the project's config as it stands, the targets and the cache of what it
// made, and crossbind's services, named as the core names them. It names no language; each language's role takes it
// when a project's state loads (state/index.js), which also gives the steps that read the state themselves (`steps`):
// a dependency's file for an import, a project's file for an import from one of its sources, a command where the target
// builds and the C++ preprocessor there.
export default function languageApi({
    config, targets = NO_STATE, cache = NO_STATE, saveCache = NO_STATE, steps = {},
}) {
    const step = (name) => steps[name] ?? NO_STATE;
    return Object.freeze({
        get config() {
            return config();
        },
        get targets() {
            return targets();
        },
        get cache() {
            return cache();
        },
        saveCache: () => saveCache(),
        logger,
        writeIfChanged,
        findFiles,
        appSourceFiles,
        getContentHash,
        getFileHash,
        EXCLUDED_DIRS,
        cacheDir,
        withDirLock,
        fetchOciLayer,
        HOST_BUILT_PLATFORMS,
        TARGETS,
        targetPathOf,
        isCopyleft,
        toolchainNoticesDir,
        copyToolFolder,
        toolImage,
        toolPin,
        toolsRunArgs,
        imageRoleFor,
        imageOf,
        runnerOf: (target) => runnerOf(config(), target),
        hostPathOf: (containerPath, mounts) => hostPathOf(config(), containerPath, mounts),
        runTool: (target, options) => runTool(config(), target, options),
        // The flat binding ABI's version and the folder of its header, for a producer compiled against it.
        embindAbi: Object.freeze({ version: EMBIND_ABI_VERSION, include: upath.join(EMBIND_ABI_DIR, 'include') }),
        withDirLockSync,
        isAppSource,
        packageSourceInputsOf,
        sourceNamesOf,
        sourceImportOfHeader,
        sourceStageDir,
        isSourceCmakePackage,
        DARWIN_CC,
        emitModuleDts,
        // The name of the language whose file it is, or null.
        languageOfFile: (file) => languageOfFile(file)?.name ?? null,
        // A package source's packages and the dependencies built since the config loaded, attached to it.
        refreshPackageSources,
        refreshBuiltDependencies,
        getDependFilePath: (...args) => step('getDependFilePath')(...args),
        resolveNativeImport: (...args) => step('resolveNativeImport')(...args),
        run: (...args) => step('run')(...args),
        cxxPreprocessorFor: (...args) => step('cxxPreprocessorFor')(...args),
    });
}
