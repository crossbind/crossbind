import { createImportedBridges, findAppNativeImports } from './createImportedBridges.js';
import { bridgeLanguages } from '../utils/languages.js';
import { bridgeTargets, nodeBridgeTarget } from '../utils/bridgeTargets.js';

// The project's own files a language binds into bridges, as C++'s headers, each with its bridge.
export function createBridges(target) {
    return bridgeLanguages().flatMap((language) => language.projectFiles().map((file) => ({ file, bridge: language.bind(file, target) })));
}

// The dependency files the config binds whole, each read where one of the targets' packages ships it.
export function createBoundBridges(config, targets) {
    const candidates = bridgeTargets(targets, config.targets);
    return bridgeLanguages().flatMap((language) => {
        const files = language.boundFiles(candidates);
        const wholeHeaders = files.map(({ file }) => file);
        return files.map((bound) => ({ ...bound, bridge: language.bind(bound.file, bound.target, { wholeHeaders }) }));
    });
}

// What a native binary binds, an addon or an app host: the project's own files, the dependency files the config binds
// whole, and the ones the app's sources import.
export function createNativeBridges(config, targets) {
    const boundHeaders = createBoundBridges(config, targets);
    const ownHeaders = [...createBridges(nodeBridgeTarget(targets)), ...boundHeaders];
    const imports = findAppNativeImports(config, bridgeTargets(targets, config.targets));
    return { headers: [...ownHeaders, ...createImportedBridges(config, ownHeaders, imports)], imports };
}
