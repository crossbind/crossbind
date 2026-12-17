import { archiveOf } from './library.js';
import { publicPlatform } from './targets.js';
import { dependenciesOf } from '../utils/packageSourceImport.js';

export const ONE_SOURCE = 'one library comes from one source. Remove one provider or get both dependencies from the same source.';

// Only on a conflict, trace the staged requirement back to a package the project requested.
function packageRoute(config, target, source, name) {
    const packages = new Map();
    for (const dep of config.allDependencies) {
        const other = dep.general?.packageSource;
        const pkg = other?.targets[target.releasePath];
        if (other?.name === source && pkg) packages.set(pkg.name, pkg);
    }
    const paths = new Map(Object.keys(dependenciesOf(config, source)).map(key => [key, [key]]));
    for (const [key, path] of paths) {
        if (key === name) return path;
        for (const child of packages.get(key)?.requires ?? []) {
            if (!paths.has(child)) paths.set(child, [...path, child]);
        }
    }
    return [name];
}

function describe(config, target, dep) {
    const source = dep.general.packageSource;
    if (source) {
        const pkg = source.targets[target.releasePath];
        const path = packageRoute(config, target, source.name, pkg.name);
        return `${source.name} package ${path.join(' → ')}${pkg.version ? ' ' + pkg.version : ''}`;
    }
    const path = [...(dep.library.trail ?? []), dep.general.name];
    return `library ${path.join(' → ')}${dep.library.version ? ' ' + dep.library.version : ''}`;
}

// A package name can differ from the library it links. Each target has its own list of libraries,
// and a debug link uses the release packages alongside the ports selected for the debug build.
export default function checkLinkSources(config, target) {
    if (!config.allDependencies?.length) return;
    const packages = new Map();
    const libraries = new Map();
    function claim(owners, name, dep) {
        const owner = owners.get(name);
        if (owner && owner !== dep) {
            const first = describe(config, target, owner);
            const second = describe(config, target, dep);
            throw new Error(`crossbind: ${target.path} links '${name}' from both ${first} and ${second}: ${ONE_SOURCE}`);
        }
        owners.set(name, dep);
    }
    for (const dep of [config, ...config.allDependencies]) {
        const pkg = dep.general?.packageSource?.targets[target.releasePath];
        let names = pkg?.libs;
        if (dep.library && dep.library.platform === publicPlatform(target.platform)) {
            names = Object.keys(archiveOf(dep, target).libs);
        }
        if (!names?.length) continue;
        claim(packages, pkg?.name ?? dep.general.name, dep);
        for (const name of names) claim(libraries, name, dep);
    }
}
