import pullDockerImage, { getDockerImage, pullImage } from '../utils/pullDockerImage.js';
import { askYesNo, hasTerminal } from '../utils/ask.js';
import { buildTools, runnerTools, toolRefs } from '../utils/buildTools.js';
import { toolRef, toolsRunArgs } from '../utils/toolImages.js';
import { operations } from '@crossbind/extension-remote/src/commands.js';

export { RUNNER_PLATFORMS, RUNNER_ROLES, newRunnerToken, runnerHostPort, connectCommands } from '@crossbind/extension-remote/src/commands.js';

export const { runnerStartArgs, startRunner, deleteRunner, deploySteps, assertRunnerInit, chooseRunnerTools, toolsNote, initRunner } = servicesFor();

export function servicesFor(image) {
    return operations({
        getDockerImage: image ? () => image : getDockerImage,
        pullDockerImage: image ? () => pullImage(image) : pullDockerImage,
        runnerTools, buildTools, toolsRunArgs, toolRefs, toolRef, askYesNo, hasTerminal,
    });
}
