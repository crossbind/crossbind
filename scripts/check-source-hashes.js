#!/usr/bin/env node
// Gate: every package build recipe that downloads its source (has a getURL) must also pin the
// archive's sha256, so no package can ship fetching-and-compiling unverified C++ from an
// upstream URL. The kit's download checks the bytes at build time. This gate keeps a new
// package or a version bump from slipping through unpinned.
//
//   node scripts/check-source-hashes.js            # report
//   node scripts/check-source-hashes.js --check    # exit non-zero on any missing pin (CI gate)

import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { listFamilies, portDir } from './lib/ports.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STRICT = process.argv.includes('--check');

const families = listFamilies(ROOT);

const missing = [];
const unsourcedPatches = [];
let checked = 0;

for (const family of families) {
    const entry = path.join(portDir(ROOT, family), 'index.js');
    const recipe = (await import(pathToFileURL(entry).href)).default().library.recipe;
    if (!recipe?.source) continue; // prebuilt-only, nothing downloaded
    checked += 1;
    if (!recipe.sha256 || !/^[0-9a-f]{64}$/i.test(String(recipe.sha256))) {
        missing.push(family);
    }
    // A patch is an upstream fix, so it names where upstream published it, ahead of the diff.
    for (const { file } of recipe.patches ?? []) {
        const patch = file instanceof URL ? fileURLToPath(file) : path.resolve(path.dirname(entry), file);
        const header = fs.existsSync(patch) ? fs.readFileSync(patch, 'utf8').split(/^diff --git /m)[0] : '';
        if (!/^Upstream: https:\/\//m.test(header)) unsourcedPatches.push(path.relative(ROOT, patch));
    }
}

// The OpenSSL recipe copies this vendored trust store into each package independently of its source archive.
// https://curl.se/ca/cacert-2026-12-03.pem (https://curl.se/docs/caextract.html)
const bundle = path.join(portDir(ROOT, 'openssl'), 'assets/cacert.pem');
const bundleOK = fs.existsSync(bundle) && createHash('sha256').update(fs.readFileSync(bundle)).digest('hex')
    === 'e356a5219f234da64b8589947e3a6f1ed9fc0906358c8d354d804bf3c0ff2f12';
if (!bundleOK) console.error('crossbind: the OpenSSL CA bundle differs from the pinned curl release of 2026-12-03.');

if (bundleOK && missing.length === 0 && unsourcedPatches.length === 0) {
    console.log(`crossbind: source hashes OK — every source-building package pins a sha256 (${checked} packages).`);
    process.exit(0);
}

if (missing.length > 0) {
    console.error('crossbind: packages that download their source but do NOT pin a sha256:\n');
    missing.forEach((f) => console.error(`  - @crossbind/extension-${f}`));
    console.error(`\nRun: node scripts/pin-source-hash.js ${missing.join(' ')}`);
}
if (unsourcedPatches.length > 0) {
    console.error('crossbind: recipe patches that are missing or name no upstream (an `Upstream: https://...` line before the diff):\n');
    unsourcedPatches.forEach((patch) => console.error(`  - ${patch}`));
}
process.exit(STRICT ? 1 : 0);
