import { getDockerImage } from '../utils/pullDockerImage.js';
import { askYesNo, hasTerminal, askLine } from '../utils/ask.js';
import { buildTools, runnerTools, toolRefs } from '../utils/buildTools.js';
import { toolRef } from '../utils/toolImages.js';
import { hasKeychain, storeSecret } from '../utils/keychain.js';

export const secrets = { available: hasKeychain, store: storeSecret, terminal: hasTerminal, ask: askLine };

export function servicesFor(operations, image) {
    return operations({
        getDockerImage: image ? () => image : getDockerImage,
        runnerTools, buildTools, toolRefs, toolRef, askYesNo, hasTerminal,
    });
}
