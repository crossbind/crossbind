#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { semverChannelPolicy } from './release-lib.mjs';
import { compareSupportedVersions, discoverPublishablePackages, readTrainVersion, TRAIN_VERSION_SOURCE } from './workspace-release.mjs';

const REPOSITORY_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const valueOf = (name) => {
    const index = process.argv.indexOf(name);
    return index === -1 ? undefined : process.argv[index + 1];
};
const valuesOf = (name) => process.argv.flatMap((argument, index) => (argument === name ? [process.argv[index + 1]] : [])).filter(Boolean);
// cpp pins bridge-tools at its own version, and the bridge tools are made from the image that crossbind pins, so a train
// that releases crossbind releases them and the cpp that pins them.
const RELEASED_WITH = { crossbind: ['@crossbind/bridge-tools', '@crossbind/extension-cpp'] };

// crossbind names the oldest release of each companion it goes with (core/crossbind/src/utils/companions.js): a train that
// releases crossbind writes the versions the train leaves its companions at.
function replaceCompanionRanges(source, versionOf, manifestPath) {
    const companions = JSON.parse(source).crossbind?.companions ?? {};
    const block = /("companions"\s*:\s*\{)([^}]*)(\})/;
    if (Object.keys(companions).length === 0) return source;
    if (!block.test(source)) throw new Error(`${manifestPath}: crossbind.companions is not one flat object.`);
    return source.replace(
        block,
        (match, open, body, close) =>
            open +
            Object.keys(companions).reduce((text, name) => {
                const version = versionOf(name);
                if (!version) throw new Error(`${manifestPath}: crossbind.companions names ${name}, which is no public workspace package.`);
                return text.replace(new RegExp(`("${RegExp.escape(name)}"\\s*:\\s*")[^"]*(")`), `$1^${version}$2`);
            }, body) +
            close,
    );
}

function replaceTopLevelVersion(source, version, manifestPath) {
    const pattern = /^(\s*"version"\s*:\s*")([^"]+)(")/m;
    if (!pattern.test(source)) throw new Error(`${manifestPath}: top-level version field is missing.`);
    return source.replace(pattern, `$1${version}$3`);
}

export function setWorkspaceVersion({ root = REPOSITORY_ROOT, version, packageNames = [], all = false, apply = false, log = () => {} } = {}) {
    if (!version) throw new Error('Pass the exact common train version with --version <version>.');
    if (all && packageNames.length) throw new Error('Use either --all or one or more --package selectors, not both.');
    if (!all && !packageNames.length) throw new Error('Select changed packages with --package <name>, or explicitly use --all.');
    const policy = semverChannelPolicy(version);
    const packages = discoverPublishablePackages(root);
    const currentTrainVersion = readTrainVersion(root);
    if (compareSupportedVersions(version, currentTrainVersion) <= 0) {
        throw new Error(`Target ${version} must be newer than the current train version ${currentTrainVersion}; npm train versions are immutable.`);
    }
    const byName = new Map(packages.map((candidate) => [candidate.name, candidate]));
    const requested = all ? packages.map((candidate) => candidate.name) : packageNames;
    const companions = (name) => (RELEASED_WITH[name] ?? []).filter((companion) => byName.has(companion));
    const selectedNames = [...new Set(requested.flatMap((name) => [name, ...companions(name)]))];
    const unknown = selectedNames.filter((name) => !byName.has(name));
    if (unknown.length) throw new Error(`Unknown public workspace package(s): ${unknown.join(', ')}.`);

    const changes = selectedNames
        .map((name) => byName.get(name))
        .map((candidate) => ({
            name: candidate.name,
            manifestPath: candidate.manifestPath,
            from: candidate.version,
            to: version,
        }));
    for (const change of changes) {
        if (compareSupportedVersions(version, change.from) <= 0) {
            throw new Error(`${change.name}: target ${version} must be newer than local package version ${change.from}.`);
        }
    }
    log(
        `${apply ? 'Preparing' : 'Would prepare'} ${policy.channel} train ${version} with ${changes.length}/${packages.length} public packages` +
            `${all ? ' (--all)' : ''}.`,
    );
    for (const change of changes) log(`- ${change.name}: ${change.from} -> ${change.to}`);

    if (apply) {
        const versionAfter = (name) => (selectedNames.includes(name) ? version : byName.get(name)?.version);
        const writes = changes.map((change) => {
            const target = path.join(root, change.manifestPath);
            const source = replaceTopLevelVersion(fs.readFileSync(target, 'utf8'), version, change.manifestPath);
            return { target, source: change.name === 'crossbind' ? replaceCompanionRanges(source, versionAfter, change.manifestPath) : source };
        });
        for (const write of writes) fs.writeFileSync(write.target, write.source);
        fs.writeFileSync(path.join(root, TRAIN_VERSION_SOURCE), `${version}\n`);
    }
    return { version, previousTrainVersion: currentTrainVersion, channel: policy.channel, packageCount: changes.length, applied: apply, changes };
}

if (path.resolve(process.argv[1] ?? '') === fileURLToPath(import.meta.url)) {
    const result = setWorkspaceVersion({
        version: valueOf('--version'),
        packageNames: valuesOf('--package'),
        all: process.argv.includes('--all'),
        apply: process.argv.includes('--apply'),
        log: (message) => process.stdout.write(`${message}\n`),
    });
    if (!result.applied) process.stdout.write('Dry-run only; pass --apply to update package manifests.\n');
}
