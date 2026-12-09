import fs from 'node:fs';
import upath from 'upath';

// A platform package's manifest, its config and the crossbind libraries it links, as its package.json names them; kept
// apart from extensionGraph.js so that a command's runner (runtime/wasiRun.mjs) loads none of the rest of the graph.

const CONFIG_NAMES = ['crossbind.config.js', 'crossbind.config.mjs', 'crossbind.config.cjs'];

export const readManifest = (dir) => JSON.parse(fs.readFileSync(upath.join(dir, 'package.json'), 'utf8'));
export const configFileOf = (dir) => CONFIG_NAMES.map((name) => upath.join(dir, name)).find((file) => fs.existsSync(file)) ?? null;

// A package as the folder that depends on it installed it: in its node_modules or one above, never through NODE_PATH,
// which pnpm's run and exec point at a store holding every package of a workspace.
export function packageDir(name, fromDir) {
    for (let dir = upath.normalize(fromDir); ; dir = upath.dirname(dir)) {
        const candidate = upath.join(dir, 'node_modules', name);
        if (fs.existsSync(upath.join(candidate, 'package.json'))) return upath.normalize(fs.realpathSync(candidate));
        if (upath.dirname(dir) === dir) return null;
    }
}

// The crossbind libraries a platform package links: the dependencies its package.json names that have a crossbind
// config, in its order.
export function linksOf(dir) {
    return Object.keys(readManifest(dir).dependencies ?? {}).flatMap((name) => {
        const found = packageDir(name, dir);
        return found && configFileOf(found) ? [found] : [];
    });
}
