import pullDockerImage, { getDockerImage, pullImage } from '../utils/pullDockerImage.js';
import { askYesNo, hasTerminal } from '../utils/ask.js';
import { buildTools, runnerTools, toolRefs } from '../utils/buildTools.js';
import { toolRef, toolsRunArgs } from '../utils/toolImages.js';
import { operations } from '@crossbind/extension-remote/src/commands.js';

export { RUNNER_PLATFORMS, RUNNER_ROLES, newRunnerToken, runnerHostPort, connectCommands } from '@crossbind/extension-remote/src/commands.js';

export const { runnerStartArgs, startRunner: start, deleteRunner, deploySteps, assertRunnerInit, chooseRunnerTools, toolsNote, initRunner } = servicesFor();

// Only the legacy runner command reads the server variable and prints a connection command.
export function startRunner(options = {}) {
    const fromEnvironment = !options.token && process.env.CROSSBIND_RUNNER_TOKEN;
    const runner = start({ ...options, token: options.token || fromEnvironment });
    return { ...runner, displayToken: fromEnvironment ? '$CROSSBIND_RUNNER_TOKEN' : runner.token };
}

export function servicesFor(image) {
    return operations({
        getDockerImage: image ? () => image : getDockerImage,
        pullDockerImage: image ? () => pullImage(image) : pullDockerImage,
        runnerTools, buildTools, toolsRunArgs, toolRefs, toolRef, askYesNo, hasTerminal,
    });
}
