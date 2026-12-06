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

// What a language's code gets of crossbind: the project's config as it stands, and crossbind's services, named as the
// core names them. It names no language; each language's role takes it when a project's state loads (state/index.js).
export default function languageApi({ config }) {
    return Object.freeze({
        get config() {
            return config();
        },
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
    });
}
