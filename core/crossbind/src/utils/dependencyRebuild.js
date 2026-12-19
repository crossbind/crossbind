import fs from 'node:fs';
import { getContentHash } from './hash.js';

export function getRebuildDeps(allDependencies, rebuildOption) {
    const selector = resolveSelector(rebuildOption);
    return allDependencies.filter((d) => {
        if (d.rebuild) return true;
        if (!selector) return false;
        if (selector === 'ALL') return true;
        const names = [d.general?.name, d.package?.name, d.general?.alias?.package].filter(Boolean);
        return names.some((n) => selector.includes(n));
    });
}

function resolveSelector(rebuildOption) {
    const raw = rebuildOption !== undefined ? rebuildOption : process.env.CROSSBIND_REBUILD_DEPS;
    if (raw === undefined || raw === null || raw === false || raw === '') return null;
    if (raw === true || raw === '1' || raw === 'true' || raw === 'all') return 'ALL';
    return String(raw).split(',').map((s) => s.trim()).filter(Boolean);
}

export function orderByDependencies(deps) {
    const byProject = new Map(deps.map((d) => [d.paths.project, d]));
    const result = [];
    const visited = new Set();
    const visit = (d) => {
        if (visited.has(d.paths.project)) return;
        visited.add(d.paths.project);
        (d.allDependencies || []).forEach((sub) => {
            const inSet = byProject.get(sub.paths.project);
            if (inSet) visit(inSet);
        });
        result.push(d);
    };
    deps.forEach(visit);
    return result;
}

export function cleanDepsCache(cacheDir, dirNames) {
    const depsRoot = `${cacheDir}/deps`;
    if (!fs.existsSync(depsRoot)) return [];
    const all = fs.readdirSync(depsRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => entry.name);
    const removed = dirNames?.length ? all.filter((n) => dirNames.includes(n)) : all;
    removed.forEach((n) => {
        fs.rmSync(`${depsRoot}/${n}`, { recursive: true, force: true });
        fs.rmSync(`${depsRoot}/${n}.lock`, { force: true });
    });
    if (!dirNames?.length) fs.rmSync(depsRoot, { recursive: true, force: true });
    return removed;
}

// The configure cache follows the actual target directories, including rebuilt archives.
function prebuiltFingerprint(dep) {
    const dir = dep.paths?.cmakeDir;
    if (!dir || !fs.existsSync(dir)) return null;
    const targets = fs.readdirSync(dir, { withFileTypes: true })
        .filter((e) => e.isDirectory())
        .map((e) => {
            const stamp = fs.statSync(`${dir}/${e.name}`).mtimeMs;
            return `${e.name}@${stamp}`;
        })
        .sort();
    return `${dep.general.name}:${dir}:${targets.join(',')}`;
}

export function computeDependenciesStamp(allDependencies) {
    const inputs = allDependencies.map(prebuiltFingerprint).filter(Boolean).sort();
    return inputs.length ? getContentHash(inputs.join('|')) : 'none';
}
