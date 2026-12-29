import createLib from '../actions/createLib.js';
import getData from '../actions/getData.js';
import copyNativeNotices from '../actions/nativeNotices.js';
import run from '../actions/run.js';
import { runnerName, runnerOfProject } from '../run/runner.js';
import getOsUserAndGroupId from '../utils/getOsUserAndGroupId.js';
import { packageStepSkip } from '../utils/languages.js';
import logger from '../utils/logger.js';
import { nativeSourceDirs, writeNativeSourceStamp } from '../utils/nativeSourceStamp.js';
import { getDockerImage, imageRoleFor } from '../utils/pullDockerImage.js';
import { DOCKER_BASE, isUnderBase } from '../utils/replaceBasePathForDocker.js';
import resetCMakeCacheForSource from '../utils/resetCMakeCacheForSource.js';
import { linkInputs } from './hostLink.js';
import { canonical, contentOf, extensionCode, nativeInputs } from './nativeInputs.js';

// Only a native host builds a second archive against its own runtime. It owns
// the host project while the compiler owns the flags, sources and cache stamps.
export function nativeHost(config) {
    const { base, cli, build } = config.paths;
    return {
        logger, run: run.bind(null, config), linkInputs: linkInputs.bind(null, config),
        data: target => getData(config, 'data', target),
        environment: target => getData(config, 'env', target),
        skip: (target, step) => packageStepSkip(config, target, step),
        notices: target => copyNativeNotices(target, config),
        stamp: name => writeNativeSourceStamp(`${build}/${name}`, nativeSourceDirs(config)),
        resetCache: resetCMakeCacheForSource.bind(null, config),
        adapters: `${cli}/runtime/adapters`,
        native: { inputs: nativeInputs.bind(null, config), canonical, contentOf, extensionCode },
        compile(target, archive, { bridges, headerDirs, inputs }) {
            createLib(config, target, archive, {
                buildSource: false, nativeGlob: [`${cli}/assets/cpp-runtime/commonBridges.cpp`, ...bridges],
                headerDirs, inputs,
            });
        },
        runner: () => runnerName(config) === 'local' ? { name: 'local' } : runnerOfProject(config),
        container: {
            base: DOCKER_BASE, user: getOsUserAndGroupId,
            sees: dir => isUnderBase(dir, base),
            image: getDockerImage, role: imageRoleFor,
        },
    };
}
