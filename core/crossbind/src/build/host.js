import createLib from '../actions/createLib.js';
import getData from '../actions/getData.js';
import getEnv from '../actions/getEnv.js';
import copyNativeNotices from '../actions/nativeNotices.js';
import run from '../actions/run.js';
import { execution } from '../run/runner.js';
import { DOCKER_RUN_SECURITY_ARGS } from '../utils/dockerSecurity.js';
import getOsUserAndGroupId from '../utils/getOsUserAndGroupId.js';
import { packageStepSkip } from '../utils/languages.js';
import logger from '../utils/logger.js';
import { nativeSourceDirs, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';
import pullDockerImage, { getDockerImage, imageRoleFor } from '../utils/pullDockerImage.js';
import { DOCKER_BASE, isUnderBase } from '../utils/replaceBasePathForDocker.js';
import resetCMakeCacheForSource from '../utils/resetCMakeCacheForSource.js';
import { linkInputs } from './hostLink.js';

// Only a native host builds a second archive against its own runtime. It owns
// the host project while the compiler owns the flags, sources and cache stamps.
export function nativeHost(config) {
    const { base, cli, build } = config.paths;
    return {
        logger, run, linkInputs,
        data: target => getData('data', target),
        environment: getEnv,
        skip: (target, step) => packageStepSkip(config, target, step),
        notices: target => copyNativeNotices(target, config),
        stamp: name => writeNativeSourceStamp(`${build}/${name}`, nativeSourceDirs(config)),
        resetCache: resetCMakeCacheForSource,
        adapters: `${cli}/runtime/adapters`,
        compile(target, archive, { bridges, headerDirs, inputs }) {
            createLib(target, archive, {
                buildSource: false, nativeGlob: [`${cli}/assets/cpp-runtime/commonBridges.cpp`, ...bridges],
                headerDirs, inputs,
            });
        },
        runner: () => execution(config),
        container: {
            base: DOCKER_BASE, security: DOCKER_RUN_SECURITY_ARGS, user: getOsUserAndGroupId,
            sees: dir => isUnderBase(dir, base),
            image: getDockerImage, role: imageRoleFor, pull: pullDockerImage,
        },
    };
}
