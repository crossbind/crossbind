import { createRequire } from 'node:module';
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
import createCompanionResolver from './resolveCompanionPackage.js';
import {
    copyToolFolder, toolImage, toolPin, toolsRunArgs,
} from './toolImages.js';
import { imageRoleFor } from './pullDockerImage.js';
import runTool, { hostPathOf, imageOf, runnerOf } from './runTool.js';

const toolchainDigests = createRequire(import.meta.url)('../assets/toolchain-digests.json');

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
        createCompanionResolver: (options) => createCompanionResolver({ ...options, project: () => config()?.paths?.project }),
        toolchainDigests,
        copyToolFolder,
        toolImage,
        toolPin,
        toolsRunArgs,
        imageRoleFor,
        imageOf,
        runnerOf: (target) => runnerOf(config(), target),
        hostPathOf: (containerPath, mounts) => hostPathOf(config(), containerPath, mounts),
        runTool: (target, options) => runTool(config(), target, options),
    });
}
