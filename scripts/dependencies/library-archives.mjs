#!/usr/bin/env node

// Hands the archives a job built, or took from main's, to a later job: `crossbind build` builds again each library whose
// recipe, source, compiler or dependency is not the one its archives were stamped with.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { option, runAsScript, setOutput } from '../ci/github-api.mjs';
import { familyDir, listFamilies } from '../lib/ports.js';
import { TARGET_GROUPS } from './target-groups.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const DIST = /^extensions\/[^/]+\/[^/]+\/dist\/$/;

const tar = (args, root, options) => execFileSync('tar', args, { cwd: root, encoding: 'utf8', ...options });

export function packArchives({ group, families, file, root = ROOT }) {
    const parts = Object.values(TARGET_GROUPS).find((groups) => Object.hasOwn(groups, group))?.[group];
    if (!parts) throw new Error(`Unknown target group: ${group}`);
    const packages = parts.libraries ? families.map((family) => path.join(familyDir(root, family), parts.libraries)) : [];
    const dists = packages
        .map((directory) => path.relative(root, path.join(directory, 'dist')).split(path.sep).join('/'))
        .filter((directory) => fs.existsSync(path.join(root, directory)));
    if (dists.length) tar(['-cf', file, ...dists], root);
    return dists;
}

// A package's archives are one build's, so those of an earlier file go before a later one's take their place.
export function unpackArchives(files, root = ROOT) {
    for (const file of files) {
        const dists = tar(['-tf', file], root, { maxBuffer: Infinity })
            .split('\n')
            .filter((entry) => DIST.test(entry));
        dists.forEach((directory) => fs.rmSync(path.join(root, directory), { recursive: true, force: true }));
        tar(['-xf', file], root);
        process.stdout.write(`Took ${dists.length} packages' archives from ${file}.\n`);
    }
}

async function main() {
    if (process.argv.includes('--from')) {
        unpackArchives(option('--from').split(',').filter(fs.existsSync));
        return;
    }
    const families = process.argv.includes('--families') ? option('--families').split(',') : listFamilies(ROOT);
    const dists = packArchives({ group: option('--group'), families, file: option('--to') });
    setOutput('packed', dists.length > 0);
}

runAsScript(import.meta.url, main);
