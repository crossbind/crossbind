import { extensionsBy } from '../utils/crossbindExtensions.js';

// The names in archive paths are also Node's host names. Keep them stable for installed packages.
let aliases;
function names() {
    if (!aliases) {
        const files = new Map();
        const platforms = new Map();
        const installed = extensionsBy('platform');
        for (const [name, { platform }] of installed) {
            if (!platform.nameInFiles) continue;
            files.set(name, platform.nameInFiles);
            platforms.set(platform.nameInFiles, name);
        }
        aliases = { files, platforms, installed };
    }
    return aliases;
}

export const publicPlatform = name => names().platforms.get(name) ?? name;
export const buildPlatform = name => names().files.get(name) ?? name;

export const installedPlatforms = () => names().installed;
