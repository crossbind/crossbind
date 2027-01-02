#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { TARGET_GROUPS } from './target-groups.mjs';
import { BASE, isFamily, portDir } from '../lib/ports.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
// No image copies these, so they cannot change one.
const DOCKER_DOCS = ['tooling/docker/CHANGELOG.md', 'tooling/docker/README.md'];
// A change to these alone meets the images it runs with after the merge: the pinned ones.
const IMAGE_CONSUMERS = [
    'core/crossbind/src/actions/run.js',
    'extensions/linux/index.js',
    'extensions/linuxmusl/index.js',
    'extensions/windows/index.js',
    'core/crossbind/src/run/step.js',
    'extensions/docker/index.js',
    'extensions/docker-exec/index.js',
    '.github/workflows/build-linux.yml',
];

// What builds the libraries in CI. The smallest family tries a change to it.
const LIBRARY_JOBS = [
    '.github/workflows/validate-native-group.yml',
    'scripts/dependencies/library-archives.mjs',
    'scripts/dependencies/native-plan.mjs',
    'scripts/dependencies/target-groups.mjs',
    'scripts/dependencies/validate-native-family.mjs',
];
const TRIAL_FAMILY = 'zlib';

function option(name) {
    const index = process.argv.indexOf(name);
    if (index === -1 || !process.argv[index + 1]) throw new Error(`Missing ${name}.`);
    return process.argv[index + 1];
}

function toolchainMode(files) {
    const rebuild = files.some(
        (file) =>
            file === '.nvmrc' ||
            (file.startsWith('tooling/docker/') && !DOCKER_DOCS.includes(file)) ||
            file.startsWith('.github/actions/setup-trivy/') ||
            file === '.github/workflows/validate-dependency-pr.yml',
    );
    if (rebuild) return 'build';
    return files.some((file) => IMAGE_CONSUMERS.includes(file)) ? 'pinned' : '';
}

// A family's base reaches each of its targets; a file of one target reaches the jobs that build that target alone.
function familiesOf({ targets }, files, root) {
    const changed = files.flatMap((file) => {
        const [, family, target] = /^extensions\/([^/]+)\/([^/]+)\//.exec(file) ?? [];
        return family && (target === BASE || targets.includes(target)) ? [family] : [];
    });
    const tried = files.some((file) => LIBRARY_JOBS.includes(file)) ? [TRIAL_FAMILY] : [];
    const has = (family) => targets.some((target) => fs.existsSync(path.join(portDir(root, family, target), 'package.json')));
    return [...new Set([...changed, ...tried])].filter((family) => isFamily(root, family) && has(family)).sort();
}

export function changedDependencyUnits(files, root = ROOT) {
    // No build reads a package's documents.
    const sources = files.filter((file) => !file.endsWith('.md'));
    const groups = Object.entries(TARGET_GROUPS).flatMap(([platform, all]) =>
        Object.entries(all)
            .map(([group, parts]) => ({ platform, group, families: familiesOf(parts, sources, root).join(',') }))
            .filter(({ families }) => families),
    );
    return { toolchain: toolchainMode(files), groups };
}

function main() {
    const base = option('--base');
    const head = option('--head');
    if (!/^[0-9a-f]{40}$/.test(base) || !/^[0-9a-f]{40}$/.test(head)) throw new Error('Base and head must be full commit SHAs.');
    const files = execFileSync('git', ['diff', '--name-only', '--diff-filter=ACMR', base, head], { cwd: ROOT, encoding: 'utf8' })
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
    const units = changedDependencyUnits(files);
    process.stdout.write(
        `${files.length} changed file(s): ${units.groups.length} native target group(s); toolchain=${units.toolchain || 'none'}.\n${units.groups.map(({ group, families }) => `  ${group}: ${families}\n`).join('')}`,
    );
    if (process.env.GITHUB_OUTPUT) {
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `groups=${JSON.stringify({ include: units.groups })}\n`);
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `group_count=${units.groups.length}\n`);
        fs.appendFileSync(process.env.GITHUB_OUTPUT, `toolchain=${units.toolchain}\n`);
    }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        main();
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}
