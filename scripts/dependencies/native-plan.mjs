// Also read by the PR planner before pnpm install. Keep the graph independent of the command runner.
import fs from 'node:fs';
import path from 'node:path';
import { familyDir, familyOfName, isPortName, listFamilies } from '../lib/ports.js';

function nativeWorkspacePackages(root) {
    const packages = new Map();
    for (const family of listFamilies(root)) {
        const familyRoot = familyDir(root, family);
        for (const target of fs.readdirSync(familyRoot, { withFileTypes: true })) {
            if (!target.isDirectory()) continue;
            const directory = path.join(familyRoot, target.name);
            const manifestPath = path.join(directory, 'package.json');
            if (!fs.existsSync(manifestPath)) continue;
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            if (!manifest.name) throw new Error(`${manifestPath}: package name is required.`);
            packages.set(manifest.name, { directory, manifest });
        }
    }
    return packages;
}

export function nativeDependencyBuildOrder(packageName, packages) {
    const order = [];
    // A dependency on another extension of crossbind's, as cpp, is no package of a family.
    const families = [...new Set([...packages.keys()].map(familyOfName))];
    const visiting = new Set();
    const visited = new Set();

    function visit(name) {
        if (visited.has(name)) return;
        if (visiting.has(name)) throw new Error(`${packageName}: native workspace dependency cycle includes ${name}.`);
        const entry = packages.get(name);
        if (!entry) return;
        visiting.add(name);
        for (const field of ['dependencies', 'optionalDependencies']) {
            for (const [dependency, range] of Object.entries(entry.manifest[field] ?? {})) {
                if (packages.has(dependency)) visit(dependency);
                else if (String(range).startsWith('workspace:') && isPortName(dependency, families)) {
                    throw new Error(`${name}: workspace dependency ${dependency} is missing from extensions/.`);
                }
            }
        }
        visiting.delete(name);
        visited.add(name);
        order.push(entry);
    }

    if (!packages.has(packageName)) throw new Error(`${packageName}: native workspace package was not found.`);
    visit(packageName);
    return order;
}

// A ready-made package's libraries are its dev dependencies, one for each system: `libraries` names the target of those
// this job's build links.
export function nativeValidationSteps(families, targets, root, libraries = targets) {
    const packages = nativeWorkspacePackages(root);
    const closure = (name) => nativeDependencyBuildOrder(name, packages).map((entry) => entry.manifest.name);
    const linked = ({ devDependencies }) =>
        Object.keys(devDependencies ?? {}).filter(
            (name) => packages.has(name) && [libraries].flat().includes(path.basename(packages.get(name).directory)),
        );
    const built = new Set();
    const steps = [];
    for (const target of targets) {
        for (const family of families) {
            const directory = path.join(root, 'extensions', family, target);
            const manifestPath = path.join(directory, 'package.json');
            if (!fs.existsSync(manifestPath)) continue;
            const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
            for (const entry of [...linked(manifest), manifest.name].flatMap((name) => nativeDependencyBuildOrder(name, packages))) {
                const name = entry.manifest.name;
                if (built.has(name)) continue;
                built.add(name);
                // A ready-made Node package has only a build script, the one the release train runs.
                const { scripts = {} } = entry.manifest;
                const script = ['prepublishOnly', 'build'].find((candidate) => scripts[candidate]);
                if (!script) continue;
                steps.push({
                    type: 'build',
                    script,
                    // Only crossbind build's own command line takes the options that build a part.
                    splits: scripts[script].trim() === 'crossbind build',
                    directory: entry.directory,
                    name,
                    requires: [...closure(name).slice(0, -1), ...linked(entry.manifest)],
                });
            }
            steps.push({ type: 'pack', directory, family, target, name: manifest.name, requires: closure(manifest.name) });
        }
    }
    return steps;
}

// A branch stays on one machine until it needs outputs from multiple branches. Build shared
// dependencies once, then fan out again for independent consumers (e.g. GDAL and its WASI CLI).
export function nativeShards(steps) {
    const builds = steps.filter((step) => step.type === 'build');
    const required = new Set(builds.flatMap((step) => step.requires));
    const owner = new Map();
    const waves = { branches: [], shared: [], consumers: [] };
    for (const { name, requires } of builds) {
        const parents = new Set(requires.map((dependency) => owner.get(dependency)).filter(Boolean));
        let shard;
        if (!parents.size) {
            shard = name;
            waves.branches.push(shard);
        } else if (parents.size === 1 && !parents.has('shared')) {
            shard = [...parents][0];
        } else if (required.has(name)) {
            shard = 'shared';
            if (!waves.shared.length) waves.shared.push(shard);
        } else {
            shard = name;
            waves.consumers.push(shard);
        }
        owner.set(name, shard);
    }
    // Base descriptors are packed without a build.
    if (!waves.branches.length) waves.branches.push('pack');
    if (!waves.shared.length) {
        waves.shared = waves.consumers;
        waves.consumers = [];
    } else if (waves.consumers.length === 1) {
        // A single remaining consumer would only add an upload and another runner's setup.
        owner.set(waves.consumers.pop(), 'shared');
    }
    const byShard = new Map(
        Object.values(waves)
            .flat()
            .map((id) => [id, []]),
    );
    for (const step of steps) byShard.get(owner.get(step.name) ?? waves.branches[0]).push(step);
    return { waves, byShard };
}
