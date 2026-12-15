#!/usr/bin/env node
// Evaluate each recipe with a proxy for deps and check the names it reads against
// each platform's package.json. A declared dependency that never reaches the compiler
// can silently remove a codec, as happened with libtiff and zlib in beta.24.
//
//   node scripts/check-dependency-wiring.js            # report
//   node scripts/check-dependency-wiring.js --check    # exit non-zero on any gap (CI gate)

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { listFamilies, portDir, familyOfName, isPortName } from './lib/ports.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const STRICT = process.argv.includes('--check');

const PLATFORMS = [
    { platform: 'wasi', arch: 'wasm32', runtime: 'st', buildType: 'release' },
    { platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release' },
    { platform: 'ios', arch: 'iphoneos', runtime: 'mt', buildType: 'release' },
    { platform: 'android', arch: 'arm64-v8a', runtime: 'mt', buildType: 'release' },
    { platform: 'darwin', arch: 'arm64', runtime: 'mt', buildType: 'release' },
    { platform: 'linux', arch: 'arm64', runtime: 'mt', buildType: 'release' },
    { platform: 'linuxmusl', arch: 'x64', runtime: 'mt', buildType: 'release' },
    { platform: 'win32', arch: 'x64', runtime: 'mt', buildType: 'release' },
];

// Dependencies intentionally NOT wired explicitly in the recipe. A `configure` recipe gets every
// dependency's -I/-L added to CFLAGS/LDFLAGS by createLib automatically, so its configure step
// auto-detects them without an explicit flag. Every entry needs a reason; anything NOT listed
// here must be referenced in the recipe - which is what would have caught the libtiff/zlib gap
// that shipped in beta.24 (zlib was declared and built, but never passed to libtiff's CMake).
const ALLOWLIST = {
    spatialite: {
        proj: 'configure auto-detects proj via the -I/-L createLib adds for every dependency',
        zlib: 'configure auto-detects zlib via the -I/-L createLib adds for every dependency',
        iconv: 'configure auto-detects iconv via the -I/-L createLib adds for every dependency',
    },
};

async function importDefault(file) {
    if (!fs.existsSync(file)) return null;
    return (await import(pathToFileURL(file).href)).default;
}

const familyOfSubpackage = familyOfName;

// Declared native dependencies for one platform subpackage (the sibling package families it
// links against), excluding the family's own brand package.
function declaredDeps(family, platform) {
    const pj = path.join(portDir(ROOT, family, platform), 'package.json');
    if (!fs.existsSync(pj)) return null;
    const deps = JSON.parse(fs.readFileSync(pj, 'utf8')).dependencies || {};
    return Object.keys(deps)
        .filter((d) => isPortName(d, families) && d.endsWith(`-${platform}`))
        .map(familyOfSubpackage)
        .filter((f) => f !== family);
}

// Record the dependencies whose paths are requested by the library for this target.
function referencedLibKeys(extension, target) {
    const keys = new Set();
    const deps = new Proxy({}, {
        get(_, name) {
            keys.add(name);
            return { dir: '/deps/' + name, libs: new Proxy({}, { get: (_, key) => '/lib/' + key }) };
        },
    });
    const platform = ({ darwin: 'macos', win32: 'windows' })[target.platform] ?? target.platform;
    const context = { ...target, platform, deps, features: extension.features ?? {}, threading: target.runtime };
    const { args, buildEnv } = extension.library.recipe;
    if (typeof args === 'function') args(context);
    if (typeof buildEnv === 'function') buildEnv(context);
    return keys;
}

const families = listFamilies(ROOT);

const gaps = [];
let checked = 0;

for (const family of families) {
    const extension = (await importDefault(path.join(portDir(ROOT, family), 'index.js')))();
    if (!extension.library.recipe) continue;
    for (const target of PLATFORMS) {
        const deps = declaredDeps(family, target.platform);
        if (!deps || deps.length === 0) continue;
        checked += 1;
        const referenced = referencedLibKeys(extension, target);
        for (const dep of deps) {
            if (ALLOWLIST[family]?.[dep]) continue; // intentionally auto-detected / not wired
            if (!referenced.has(dep)) {
                gaps.push({
                    family,
                    platform: target.platform,
                    dep,
                    libKey: dep,
                });
            }
        }
    }
}

if (gaps.length === 0) {
    console.log(`crossbind: dependency wiring OK — every declared dependency is wired on every platform (${checked} package/platform combinations).`);
    process.exit(0);
}

console.error('crossbind: dependency-wiring gaps found (declared + built, but never passed to the build):\n');
for (const g of gaps) {
    console.error(`  - @crossbind/extension-${g.family} [${g.platform}] declares ${g.dep} (lib "${g.libKey}") but its build recipe never references it.`);
}
console.error(
    `\n${gaps.length} gap(s). Wire the dependency in the recipe (args/buildEnv), or drop it from the platform's dependencies if it is not needed.`,
);
process.exit(STRICT ? 1 : 0);
