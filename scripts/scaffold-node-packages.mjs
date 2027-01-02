#!/usr/bin/env node
// Writes the standalone Node-API packages of a port family: extensions/<family>/standalone-napi, which binds
// the family's public headers and exports them from its root, and extensions/<family>/standalone-napi-<platform>-<arch>,
// the packages npm installs the addons from. Each builds itself: an addon package links its own addon, and
// the package of the bindings writes the loader and entry that load it.
//
//   node scripts/scaffold-node-packages.mjs zlib [geos ...] [--force]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { familyDir, identifierOf, portDir, portName } from './lib/ports.js';
import { SBOM_FILE } from './release/node-packages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
// The platform packages the addons link, in the order crossbind builds them.
const SOURCE_PLATFORMS = ['darwin', 'linux', 'linuxmusl', 'win32'];
const ADDON_TARGETS = [
    { platform: 'darwin', arch: 'arm64', os: 'darwin', label: 'macOS arm64' },
    { platform: 'darwin', arch: 'x64', os: 'darwin', label: 'macOS x64' },
    { platform: 'linux', arch: 'arm64', os: 'linux', libc: 'glibc', label: 'Linux arm64 (glibc)' },
    { platform: 'linux', arch: 'x64', os: 'linux', libc: 'glibc', label: 'Linux x64 (glibc)' },
    { platform: 'linuxmusl', arch: 'arm64', os: 'linux', libc: 'musl', label: 'Linux arm64 (musl)' },
    { platform: 'linuxmusl', arch: 'x64', os: 'linux', libc: 'musl', label: 'Linux x64 (musl)' },
    { platform: 'win32', arch: 'arm64', os: 'win32', label: 'Windows arm64' },
    { platform: 'win32', arch: 'x64', os: 'win32', label: 'Windows x64' },
];
const FAMILY_KEYWORDS = new Set(['crossbind-extension', 'webassembly', 'wasm', 'android', 'ios', 'react-native']);
const NODE_TARGET = 'standalone-napi';
// GeoTIFF reads and writes TIFF images. SpatiaLite opens and queries SQLite connections.
// Bind those APIs in the same addon so the handles belong to the same library instance.
const COMPANION_HEADERS = new Map([
    ['geotiff', 'tiff'],
    ['spatialite', 'sqlite3'],
]);
// Refuses to pack a package the build did not fill.
const PREPACK = 'node ../../../scripts/check-node-package.mjs';
// The oldest Node.js the release train verifies the packages with (releases/npm/node-22.version) that
// require()s their ES module entry.
const NODE_ENGINE = '>=22.12';

const targetOf = ({ platform, arch }) => `${NODE_TARGET}-${platform}-${arch}`;
const addonFileOf = (family, { platform, arch }) => `dist/${family}-${NODE_TARGET}.${platform}-${arch}.node`;
const writeJson = (file, value) => fs.writeFileSync(file, `${JSON.stringify(value, null, 4)}\n`);

function common(base) {
    return {
        version: base.version,
        nativeVersion: base.nativeVersion,
        homepage: base.homepage,
        repository: base.repository,
        license: base.license,
    };
}

// The platform packages every package of the family reads: its own platform's archives, and the linux headers
// its bridges come from.
const devDependenciesOf = (family) => ({
    crossbind: 'workspace:^',
    ...Object.fromEntries(SOURCE_PLATFORMS.map((platform) => [portName(family, platform), 'workspace:^'])),
});

function nodeManifest(family, base) {
    const name = portName(family, NODE_TARGET);
    return {
        name,
        ...common(base),
        description: `${family} for Node.js with nothing to build: prebuilt Node-API addons for macOS, Linux and Windows, built with crossbind.`,
        type: 'module',
        engines: { node: NODE_ENGINE },
        exports: {
            '.': { types: './dist/node/napi.d.mts', default: './dist/node/napi.mjs' },
            './package.json': './package.json',
        },
        files: ['dist/**/*.cjs', 'dist/node', 'dist/data', SBOM_FILE],
        scripts: {
            build: 'crossbind build && crossbind licenses --package',
            clear: 'rm -rf .crossbind dist',
            e2e: 'node ../../../scripts/e2e-node-package.mjs',
            prepack: PREPACK,
        },
        optionalDependencies: Object.fromEntries(ADDON_TARGETS.map((target) => [portName(family, targetOf(target)), 'workspace:*'])),
        devDependencies: { ...devDependenciesOf(family), [portName(family)]: 'workspace:^', '@crossbind/extension-cpp': 'workspace:^' },
        keywords: [...(base.keywords ?? []).filter((keyword) => !FAMILY_KEYWORDS.has(keyword)), 'node', 'node-api', 'prebuilt'],
    };
}

function addonManifest(family, base, target) {
    const main = addonFileOf(family, target);
    return {
        name: portName(family, targetOf(target)),
        ...common(base),
        description: `${target.label} addon of ${portName(family, NODE_TARGET)}, which npm installs on a matching machine.`,
        os: [target.os],
        cpu: [target.arch],
        ...(target.libc ? { libc: [target.libc] } : {}),
        main,
        files: [main, SBOM_FILE],
        scripts: {
            build: `crossbind build && crossbind licenses --package`,
            clear: 'rm -rf .crossbind dist',
            prepack: PREPACK,
        },
        devDependencies: devDependenciesOf(family),
    };
}

// An addon binds what the package of the bindings binds, so the hand-picked headers stay in one config.
function addonConfig({ platform, arch }) {
    const os = { darwin: 'macos', win32: 'windows' }[platform] ?? platform;
    return `import bindings from '../${NODE_TARGET}/crossbind.config.js';

export default { ...bindings, platforms: ['${os}'], arch: '${arch}' };
`;
}

function nodeConfig(family, bindings) {
    const headers = bindings.map((name) => `'${portName(name)}'`).join(', ');
    return `import ${identifierOf(family)} from '${portName(family)}';
import cpp from '@crossbind/extension-cpp';

export default {
    name: '${family}-${NODE_TARGET}',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        ${identifierOf(family)}(),
        cpp({ bindings: { headers: [${headers}] } }),
    ],
};
`;
}

function nodeReadme(family, headers) {
    const name = portName(family, NODE_TARGET);
    const module = family.replace(/\W/g, '_');
    return `# ${name}

${family} for Node.js with nothing to build: prebuilt Node-API addons for macOS, Linux (glibc and musl) and Windows, on arm64 and x64. npm installs only the addon for your machine.

\`\`\`bash
npm install ${name}@beta
\`\`\`

The package root exports every function, class and constant of the public headers, ready once \`initNative()\` resolves:

\`\`\`js
import * as ${module} from '${name}';

await ${module}.initNative();
\`\`\`

Headers: ${headers.map((header) => `\`${header}\``).join(', ')}.

Built with [crossbind](https://crossbind.dev) from [${portName(family)}](https://www.npmjs.com/package/${portName(family)}).
`;
}

// The public headers the family's descriptor gives cpp.
async function publicHeadersOf(root, family) {
    const { default: descriptor } = await import(pathToFileURL(path.join(portDir(root, family), 'index.js')).href);
    const { features, extensions } = descriptor();
    const platform = 'linux'; // The headers the Node bridges use.
    const defaults = typeof features === 'function' ? features({ platform }) : features ?? {};
    const listed = typeof extensions === 'function' ? extensions({ platform, features: defaults }) : extensions;
    const headers = listed?.find(({ name }) => name === 'cpp')?.options?.publicHeaders ?? [];
    if (headers.length === 0) throw new Error(`${family}: base/index.js gives cpp no publicHeaders`);
    return headers;
}

function writePackage(dir, files, force) {
    if (fs.existsSync(dir) && !force) throw new Error(`${path.relative(ROOT, dir)} exists; pass --force to rewrite it`);
    fs.mkdirSync(dir, { recursive: true });
    Object.entries(files).forEach(([file, content]) => {
        if (typeof content === 'string') fs.writeFileSync(path.join(dir, file), content);
        else writeJson(path.join(dir, file), content);
    });
}

export async function scaffoldNodePackages(family, { force = false, root = ROOT } = {}) {
    if (!fs.existsSync(familyDir(root, family))) throw new Error(`unknown port family: ${family}`);
    const base = JSON.parse(fs.readFileSync(path.join(portDir(root, family), 'package.json'), 'utf8'));
    const companion = COMPANION_HEADERS.get(family);
    const bindings = companion ? [family, companion] : [family];
    const headers = (await Promise.all(bindings.map((name) => publicHeadersOf(root, name)))).flat();
    // LICENSE and the SBOM come from each build: `crossbind licenses --package` derives them.
    writePackage(portDir(root, family, NODE_TARGET), {
        'package.json': nodeManifest(family, base),
        'crossbind.config.js': nodeConfig(family, bindings),
        'README.md': nodeReadme(family, headers),
    }, force);
    ADDON_TARGETS.forEach((target) => writePackage(portDir(root, family, targetOf(target)), {
        'package.json': addonManifest(family, base, target),
        'crossbind.config.mjs': addonConfig(target),
    }, force));
}

async function main(args) {
    const force = args.includes('--force');
    const families = args.filter((arg) => !arg.startsWith('--'));
    if (families.length === 0) throw new Error('usage: scaffold-node-packages.mjs <family>... [--force]');
    for (const family of families) {
        await scaffoldNodePackages(family, { force });
        console.log(`scaffold-node-packages: ${portName(family, NODE_TARGET)} and its ${ADDON_TARGETS.length} addon packages`);
    }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    main(process.argv.slice(2)).catch((error) => {
        console.error(`scaffold-node-packages: ${error.message}`);
        process.exit(1);
    });
}
