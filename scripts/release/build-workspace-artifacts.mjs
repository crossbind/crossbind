#!/usr/bin/env node

import { buildLayout } from '../../core/crossbind/scripts/workspace.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { execCommandSync } from '../lib/command.mjs';
import { fileURLToPath } from 'node:url';
import { packWorkspacePackage, smokeTestCrossbindTarball } from './package-artifact.mjs';
import { MULTI_PLATFORM_BUILDS, RUNNERS, findBuildManifests, multiPlatformBuildArgs, validateWorkspaceReleasePlan } from './workspace-release.mjs';
import {
    NODE_RUNNER_BUILDS,
    bridgeStateDigest,
    changedBridgeState,
    macosBridgeProjects,
    mergeStagedMulti,
    missingDists,
    nodePlatformOf,
    packBridgeState,
    restoreBridgeState,
    stageNodeOutputs,
    unpackDists,
    variantTarballs,
} from './node-packages.mjs';
import { writeJson } from './release-lib.mjs';
import { buildWebInputs, restoreWebInputs } from './web-builds.mjs';

const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const valueOf = (name) => {
    const index = process.argv.indexOf(name);
    return index === -1 ? undefined : process.argv[index + 1];
};
const root = path.resolve(valueOf('--root') ?? REPOSITORY_ROOT);
const runner = valueOf('--runner');
if (!RUNNERS.includes(runner)) {
    throw new Error(`--runner must be one of ${RUNNERS.join(', ')}.`);
}
const planPath = path.resolve(valueOf('--plan') ?? 'workspace-release-plan.json');
const artifactRoot = path.resolve(valueOf('--artifact-dir') ?? path.join(root, `workspace-release-${runner}`));
const plan = validateWorkspaceReleasePlan(JSON.parse(fs.readFileSync(planPath, 'utf8')), { root });
const webJob = valueOf('--web-job');
const webInput = valueOf('--web-input');
const wasiPart = valueOf('--wasi-part');
if (webJob) {
    buildWebInputs({ root, plan, job: webJob, input: webInput, output: artifactRoot });
    process.exit(0);
}
const web = webInput || wasiPart ? restoreWebInputs({ root, plan, input: webInput, runner, part: wasiPart }) : null;
const workspace = plan.workspacePackages;
const candidates = new Set(plan.packages.map((candidate) => candidate.name));
// The node runner may build in a job per platform. The first platform's job also builds what belongs to none: the
// packages of the bindings, the macOS packages' bridges and the multi-platform library's entry.
const nodePlatform = valueOf('--node-platform');
if (nodePlatform && (runner !== 'node' || !NODE_RUNNER_BUILDS.node.platforms.includes(nodePlatform))) {
    throw new Error(`--node-platform takes one of ${NODE_RUNNER_BUILDS.node.platforms.join(', ')}, with --runner node.`);
}
const isFirstNodePlatform = !nodePlatform || nodePlatform === NODE_RUNNER_BUILDS.node.platforms[0];
const platformOf = (name) => nodePlatformOf(JSON.parse(fs.readFileSync(path.join(root, workspace[name].path, 'package.json'), 'utf8')));
const inShard = (name) => {
    if (web) return web.pack.includes(name);
    if (!nodePlatform) return true;
    const platform = platformOf(name);
    return platform ? platform === nodePlatform : isFirstNodePlatform;
};
const buildOrder = web?.build ?? plan.buildOrderByRunner[runner].filter(inShard);
const multiPlatform = wasiPart === 'commands' ? [] : plan.multiPlatform;

fs.mkdirSync(path.join(artifactRoot, 'tarballs'), { recursive: true });

for (const name of buildOrder) {
    const candidate = workspace[name];
    if (!candidate) throw new Error(`Release plan refers to unknown workspace package ${name}.`);
    if (candidate.prepublishOnly) {
        process.stdout.write(`[${runner}] build ${name}@${candidate.version}: ${candidate.prepublishOnly}\n`);
        execCommandSync('pnpm', ['--dir', path.join(root, candidate.path), 'run', 'prepublishOnly'], { cwd: root, stdio: 'inherit' });
    }
}

for (const name of multiPlatform) {
    const candidate = workspace[name];
    const platforms = MULTI_PLATFORM_BUILDS[runner] ?? [];
    for (const platform of platforms) {
        process.stdout.write(`[${runner}] build ${name}@${candidate.version} for ${platform}\n`);
        execCommandSync('pnpm', ['--dir', path.join(root, candidate.path), 'exec', 'crossbind', ...multiPlatformBuildArgs(platform)], {
            cwd: root,
            stdio: 'inherit',
        });
    }
    if (platforms.length) {
        const stagingRoot = path.join(artifactRoot, 'multi', runner, candidate.path);
        const packageRoot = path.join(root, candidate.path);
        for (const entry of fs.readdirSync(packageRoot, { withFileTypes: true })) {
            if (entry.name !== 'dist' && !entry.name.endsWith('.xcframework')) continue;
            fs.cpSync(path.join(packageRoot, entry.name), path.join(stagingRoot, entry.name), { recursive: true });
        }
    }
}

const nodeBuild = NODE_RUNNER_BUILDS[runner];
if (nodeBuild) {
    const inputRoot = valueOf('--input-root');
    const inputs = (inputRoot ? findBuildManifests(path.resolve(inputRoot)) : []).map(({ runner: from, directory }) => {
        const { artifacts, stagedMultiPlatform } = JSON.parse(fs.readFileSync(path.join(directory, `build-${from}.json`), 'utf8'));
        return { directory, runner: from, artifacts, stagedMultiPlatform };
    });
    // Each standalone package builds itself: an addon package its addon, the package of the bindings their loader.
    const packagePaths = buildOrder.map((name) => workspace[name].path);
    // Linux makes the JS bindings once per family. The macOS runner builds both Darwin addons independently.
    const bindings = new Set(buildOrder.filter((name) => !platformOf(name)).map((name) => workspace[name].path));
    if (runner === 'node' && isFirstNodePlatform) {
        for (const { linux } of macosBridgeProjects(plan)) bindings.add(linux);
    }
    const projects = [...new Set([...packagePaths, ...bindings])];
    // The first Linux job builds the multi-platform library's Linux and Windows addons and its loader.
    const multiPaths = isFirstNodePlatform ? plan.multiPlatform.map((name) => workspace[name].path) : [];
    const bridgePaths = [...projects, ...multiPaths];
    unpackDists({ root, tarballs: variantTarballs(inputs, workspace, nodeBuild.dists) });
    mergeStagedMulti({ root, inputs, workspace });
    const missing = missingDists(root, projects, nodePlatform ? [nodePlatform] : nodeBuild.dists, (name) => workspace[name]?.path);
    if (missing.length) throw new Error(`[${runner}] no package of this train brought the archives for ${missing.join(', ')}.`);
    if (valueOf('--bridges')) restoreBridgeState({ root, inputDir: path.resolve(valueOf('--bridges')) });
    const handedOver = valueOf('--bridges') ? bridgeStateDigest(root, bridgePaths) : null;
    const run = (dir, args, env = process.env) => {
        process.stdout.write(`[${runner}] ${path.relative(root, dir)}: ${args.join(' ')}\n`);
        execCommandSync('pnpm', ['--dir', dir, ...args], { cwd: root, stdio: 'inherit', env });
    };
    for (const packagePath of projects) {
        // The loader lists every optional addon even when its bindings are generated from Linux headers alone.
        const env = bindings.has(packagePath) ? { ...process.env, CROSSBIND_PLATFORM: 'linux' } : process.env;
        run(path.join(root, packagePath), ['run', 'build'], env);
    }
    for (const packagePath of multiPaths) {
        run(path.join(root, packagePath), [
            'exec',
            'crossbind',
            'build',
            '-p',
            nodeBuild.platforms.map(buildLayout.platform).join(','),
            '-o',
            'node-addon',
            '-b',
            'release',
        ]);
        stageNodeOutputs({
            packageRoot: path.join(root, packagePath),
            stagingRoot: path.join(artifactRoot, 'multi', runner, packagePath),
            withEntry: runner === 'node',
        });
    }
    // A dependency bridge crossbind cannot generate is only warned about and left out, so any change shows a
    // bridge this runner did not take from the Linux job.
    const changed = handedOver ? changedBridgeState(handedOver, bridgeStateDigest(root, bridgePaths)) : [];
    if (changed.length) throw new Error(`[${runner}] the build changed bridges handed over by the Linux job: ${changed.slice(0, 5).join(', ')}`);
    if (valueOf('--bridges-out')) packBridgeState({ root, projectPaths: bridgePaths, outputDir: path.resolve(valueOf('--bridges-out')) });
}

const artifacts = [];
for (const name of plan.publishOrder) {
    const candidate = workspace[name];
    if (!candidates.has(name) || candidate.buildKind === 'multi-platform') continue;
    if (candidate.buildKind !== runner || !inShard(name)) continue;
    const packed = packWorkspacePackage({
        root,
        packagePath: candidate.path,
        expectedName: candidate.name,
        expectedVersion: candidate.version,
        artifactDirectory: path.join(artifactRoot, 'tarballs'),
    });
    if (candidate.name === 'crossbind') {
        smokeTestCrossbindTarball({ tarball: packed.tarball, expectedVersion: candidate.version });
    }
    artifacts.push({
        package: candidate.name,
        version: candidate.version,
        filename: path.basename(packed.tarball),
        integrity: packed.integrity,
        runner,
    });
    process.stdout.write(`[${runner}] packed ${candidate.name}@${candidate.version} as ${path.basename(packed.tarball)}\n`);
}

const result = {
    schemaVersion: 1,
    runner,
    ...(nodePlatform ? { platform: nodePlatform } : {}),
    ...(wasiPart ? { part: wasiPart } : {}),
    gitCommit: plan.gitCommit,
    artifacts,
    stagedMultiPlatform: multiPlatform,
};
writeJson(path.join(artifactRoot, `build-${runner}.json`), result);
process.stdout.write(`${runner}: built ${buildOrder.length} package(s), packed ${artifacts.length} exact tarball(s).\n`);
