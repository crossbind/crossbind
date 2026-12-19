#!/usr/bin/env node

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execCommandSync } from '../lib/command.mjs';
import { assertSafeId } from './dependency-lib.mjs';
import { TARGET_GROUPS } from './target-groups.mjs';
import { familyDir } from '../lib/ports.js';
import { nativeShards, nativeValidationSteps } from './native-plan.mjs';
export { nativeDependencyBuildOrder, nativeValidationSteps } from './native-plan.mjs';

const ROOT = path.resolve(process.env.CROSSBIND_DEPENDENCY_ROOT ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..'));

function run(command, args, cwd) {
    process.stdout.write(`$ ${command} ${args.join(' ')}\n`);
    execCommandSync(command, args, { cwd, stdio: 'inherit', env: process.env });
}

function platformGroups(platform) {
    if (!Object.hasOwn(TARGET_GROUPS, platform)) throw new Error(`Unsupported native validation platform: ${platform}`);
    return TARGET_GROUPS[platform];
}

// A failed build skips only the steps that need it, so one run reports every family's result.
export function validateNativeTargets(families, targets, root = ROOT, shard = null) {
    for (const family of families) {
        assertSafeId(family, 'native family');
        if (!fs.existsSync(familyDir(root, family))) throw new Error(`${family}: native family does not exist.`);
    }
    const steps = nativeValidationSteps(families, targets, root);
    const selected = shard ? nativeShards(steps).byShard.get(shard) : steps;
    if (shard && !selected?.length) throw new Error(`Unknown or empty native shard: ${shard}`);
    const broken = new Set();
    const failed = [];
    const skipped = [];
    let packed = 0;
    for (const step of selected) {
        const label = `${step.type} ${step.name} (${path.relative(root, step.directory).split(path.sep).join('/')})`;
        const blocker = step.requires.find((name) => broken.has(name));
        if (blocker) {
            process.stdout.write(`\n== skip ${label}: ${blocker} did not build\n`);
            if (step.type === 'build') broken.add(step.name);
            skipped.push(label);
            continue;
        }
        process.stdout.write(`\n== ${label}\n`);
        try {
            if (step.type === 'build') {
                run('pnpm', ['run', step.script], step.directory);
                continue;
            }
            const packDestination = fs.mkdtempSync(path.join(os.tmpdir(), `crossbind-${step.family}-${step.target}-`));
            try {
                run('pnpm', ['pack', '--pack-destination', packDestination], step.directory);
            } finally {
                fs.rmSync(packDestination, { recursive: true, force: true });
            }
            packed += 1;
        } catch (error) {
            console.error(`== ${label} failed: ${error.message}`);
            if (step.type === 'build') broken.add(step.name);
            failed.push(label);
        }
    }
    if (failed.length > 0) {
        const because = skipped.length > 0 ? `; skipped because of them: ${skipped.join('; ')}` : '';
        throw new Error(`native validation failed: ${failed.join('; ')}${because}`);
    }
    return packed;
}

export function validateNativeFamily(family, platform, root = ROOT) {
    const packed = validateNativeTargets([family], Object.values(platformGroups(platform)).flat(), root);
    if (packed === 0 && platform === 'linux') throw new Error(`${family}: no Linux native package was found.`);
    process.stdout.write(`${family}: validated and packed ${packed} ${platform} package(s).\n`);
}

function option(name) {
    const index = process.argv.indexOf(name);
    if (index === -1 || !process.argv[index + 1]) throw new Error(`Missing ${name}.`);
    return process.argv[index + 1];
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const platform = option('--platform');
        const group = option('--group');
        const groups = platformGroups(platform);
        if (!Object.hasOwn(groups, group)) throw new Error(`Unknown ${platform} target group: ${group}`);
        const families = [...new Set(option('--families').split(','))];
        const shard = process.argv.includes('--shard') ? option('--shard') : null;
        const packed = validateNativeTargets(families, groups[group], ROOT, shard);
        if (!shard && packed === 0) throw new Error(`${families.join(', ')}: no ${platform} ${group} package was found.`);
        process.stdout.write(`${families.join(', ')}: validated and packed ${packed} ${platform} ${group} package(s).\n`);
    } catch (error) {
        console.error(error);
        process.exit(1);
    }
}
