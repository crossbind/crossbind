#!/usr/bin/env node
// Writes the verified image workflow digest table into the committed JSON consumed by the CLI,
// package-release manifests and release assets: the platform images and the toolchains they hold into
// crossbind's table, the Rust tool images, the toolchain's version and the platform toolchains they were
// built for into the rust extension's own. The source is the table emitted from the registry's raw
// manifests - not `docker inspect` on whatever happens to be pulled locally.
//
//   gh run download <run id> -n digests -D /tmp/digests
//   node scripts/pin-docker-image.js /tmp/digests/digests.json
//
// Each image needs two references: the multi-arch index, which a native pull resolves per
// platform, and its linux/amd64 leaf, for the paths where the CLI forces a platform (android).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERSION_FILE = path.join(ROOT, 'tooling', 'docker', 'VERSION');
// The toolchains of the platform images, which a build compares with what a tool image was built for.
const PLATFORM_TOOLCHAINS = ['emscripten', 'ndk', 'llvm', 'llvm-mingw'];
const TABLES = [
    {
        file: path.join(ROOT, 'core', 'crossbind', 'src', 'assets', 'toolchain-digests.json'),
        roles: ['base', 'web', 'android', 'android-app', 'linux', 'windows'],
        toolchains: PLATFORM_TOOLCHAINS,
    },
    {
        file: path.join(ROOT, 'extensions', 'rust', 'src', 'toolchain-digests.json'),
        roles: ['rust-sysroot', 'rust', 'rust-web', 'rust-android', 'rust-linux', 'rust-windows'],
        toolchains: ['rust'],
        builtFor: 'rust',
    },
];
const ROLES = TABLES.flatMap(({ roles }) => roles);

const fail = (message) => {
    console.error(`pin-docker-image: ${message}`);
    process.exit(1);
};

const tablePath = process.argv[2];
if (!tablePath) fail('pass the digests.json produced by the publish workflow');

let table;
try {
    table = JSON.parse(fs.readFileSync(tablePath, 'utf8'));
} catch (e) {
    fail(`cannot read ${tablePath}: ${e.message}`);
}

const declared = fs.readFileSync(VERSION_FILE, 'utf8').trim();
if (table.version !== declared) {
    fail(`the table is for ${table.version} but tooling/docker/VERSION says ${declared} - publish that version or update the file`);
}
if (!table.registry) fail('the table has no registry');
if (!/^\d+\.\d+\.\d+$/.test(table.toolchains?.rust ?? '')) {
    fail('the table has no exact toolchains.rust version');
}
const VERSION = /^\d[0-9A-Za-z.-]*$/;
PLATFORM_TOOLCHAINS.forEach((toolchain) => {
    if (!VERSION.test(table.toolchains?.[toolchain] ?? '')) fail(`the table names no toolchains.${toolchain} version`);
});
TABLES.filter(({ builtFor }) => builtFor).forEach(({ builtFor }) => {
    const facts = table.builtFor?.[builtFor];
    if (!facts || Object.keys(facts).length === 0) fail(`the table names no toolchains ${builtFor}'s tool images were built for`);
    Object.entries(facts).forEach(([toolchain, version]) => {
        const built = `${builtFor}'s tool images were built for ${toolchain} ${version}`;
        if (!PLATFORM_TOOLCHAINS.includes(toolchain)) fail(`${built}, which no platform image holds`);
        if (version !== table.toolchains[toolchain]) fail(`${built}, and the platform images of this run hold ${table.toolchains[toolchain]}`);
    });
});

const DIGEST = /^sha256:[0-9a-f]{64}$/;
ROLES.forEach((role) => {
    const image = table.images?.[role];
    if (!image) fail(`the table has no entry for ${role}`);
    if (!DIGEST.test(image.index ?? '')) fail(`${role}: index digest is missing or malformed`);
    for (const [platform, digest] of Object.entries(image.platforms ?? {})) {
        if (!DIGEST.test(digest)) fail(`${role}: ${platform} digest is malformed`);
    }
    if (!DIGEST.test(image.platforms?.['linux/amd64'] ?? '')) fail(`${role}: no linux/amd64 leaf digest`);
});

const written = TABLES.map(({ file, roles, toolchains, builtFor }) => {
    const next = `${JSON.stringify(
        {
            version: table.version,
            registry: table.registry,
            toolchains: Object.fromEntries(toolchains.map((toolchain) => [toolchain, table.toolchains[toolchain]])),
            ...(builtFor ? { builtFor: table.builtFor[builtFor] } : {}),
            images: Object.fromEntries(roles.map((role) => [role, table.images[role]])),
        },
        null,
        4,
    )}\n`;
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === next) return false;
    fs.writeFileSync(file, next);
    return true;
});

// A platform also ships its own pin so its descriptor works on its own.
for (const role of ['web', 'android', 'linux', 'windows']) {
    const folder = role === 'web' ? 'wasm' : role;
    const file = path.join(ROOT, 'extensions', folder, 'image.json');
    const image = table.images[role];
    const digest = role === 'android' ? image.platforms['linux/amd64'] : image.index;
    const next = JSON.stringify(table.registry + '/' + role + '@' + digest) + '\n';
    if (fs.existsSync(file) && fs.readFileSync(file, 'utf8') === next) continue;
    fs.writeFileSync(file, next);
    written.push(true);
}

if (!written.includes(true)) {
    console.log(`pin-docker-image: already pinned to ${table.registry} ${table.version}`);
    process.exit(0);
}
console.log(`pin-docker-image: pinned ${table.registry} ${table.version}`);
ROLES.forEach((role) => {
    const image = table.images[role];
    console.log(`  ${role.padEnd(12)} index ${image.index.slice(0, 19)}...  amd64 ${image.platforms['linux/amd64'].slice(0, 19)}...`);
});
