#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const CLOUDFLARE_CONFIG_FILES = ['wrangler.toml', 'wrangler.jsonc', 'wrangler.json'];
const VITE_CONFIG_FILES = ['vite.config.js', 'vite.config.mjs', 'vite.config.cjs', 'vite.config.ts'];
const CROSSBIND_CONFIG_FILES = ['crossbind.config.js', 'crossbind.config.mjs', 'crossbind.config.cjs', 'crossbind.config.ts'];
// The libraries crossbind ships, which the skill's catalog names: their packages share @crossbind/extension- with
// crossbind's other extensions.
const LIBRARY_CATALOG = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'references', 'ports.json');
const FRAMEWORK_RULES = [
    {
        framework: 'crossbind-app',
        dependencies: ['@crossbind/extension-app'],
        files: CROSSBIND_CONFIG_FILES,
        targets: ['app'],
    },
    {
        framework: 'react-native-expo',
        dependencies: ['expo', '@expo/cli'],
        requiredDependencies: ['react-native'],
        files: ['app.json', 'app.config.js', 'app.config.ts'],
        targets: ['react-native'],
    },
    {
        framework: 'react-native-cli',
        dependencies: ['react-native'],
        forbiddenDependencies: ['expo', '@expo/cli'],
        files: ['metro.config.js', 'metro.config.cjs', 'metro.config.mjs', 'metro.config.ts'],
        targets: ['react-native'],
    },
    {
        framework: 'nextjs',
        dependencies: ['next'],
        files: ['next.config.js', 'next.config.mjs', 'next.config.cjs', 'next.config.ts'],
        targets: ['browser', 'node'],
    },
    {
        framework: 'cloudflare-worker',
        dependencies: ['wrangler', '@cloudflare/workers-types'],
        files: CLOUDFLARE_CONFIG_FILES,
        targets: ['edge'],
    },
    // Rsbuild builds with Rspack, which its project may list too.
    {
        framework: 'rsbuild',
        dependencies: ['@rsbuild/core'],
        files: ['rsbuild.config.js', 'rsbuild.config.mjs', 'rsbuild.config.cjs', 'rsbuild.config.ts', 'rsbuild.config.mts'],
        targets: ['browser'],
    },
    {
        framework: 'rspack',
        dependencies: ['@rspack/core', '@rspack/cli'],
        files: ['rspack.config.js', 'rspack.config.mjs', 'rspack.config.cjs', 'rspack.config.ts'],
        targets: ['browser'],
    },
    {
        framework: 'webpack',
        dependencies: ['webpack', 'webpack-cli'],
        files: ['webpack.config.js', 'webpack.config.mjs', 'webpack.config.cjs', 'webpack.config.ts'],
        targets: ['browser'],
    },
    {
        framework: 'vite',
        dependencies: ['vite'],
        files: VITE_CONFIG_FILES,
        targets: ['browser'],
    },
    {
        framework: 'rollup',
        dependencies: ['rollup'],
        files: ['rollup.config.js', 'rollup.config.mjs', 'rollup.config.cjs', 'rollup.config.ts'],
        targets: ['browser'],
    },
    {
        framework: 'rolldown',
        dependencies: ['rolldown'],
        files: ['rolldown.config.js', 'rolldown.config.mjs', 'rolldown.config.cjs', 'rolldown.config.ts', 'rolldown.config.mts', 'rolldown.config.cts'],
        targets: ['browser'],
    },
    // esbuild has no config file of its own: its build is a script.
    {
        framework: 'esbuild',
        dependencies: ['esbuild'],
        files: [],
        targets: ['browser'],
    },
    // Bun is no package a project installs; its types are.
    {
        framework: 'bun',
        dependencies: ['@types/bun', 'bun-types'],
        files: ['bunfig.toml', 'bun.lock', 'bun.lockb'],
        targets: ['browser'],
    },
];

const REFERENCE_BY_FRAMEWORK = {
    'crossbind-app': 'guide/apps.md',
    'react-native-expo': 'guide/react-native.md',
    'react-native-cli': 'guide/react-native.md',
    nextjs: 'guide/nextjs.md',
    'cloudflare-worker': 'guide/edge.md',
    'cloudflare-vite': 'guide/integrations.md',
    rsbuild: 'guide/rsbuild.md',
    rspack: 'guide/webpack-rspack.md',
    webpack: 'guide/webpack-rspack.md',
    vite: 'guide/vite.md',
    rollup: 'guide/rollup.md',
    rolldown: 'guide/rollup.md',
    esbuild: 'guide/esbuild-bun.md',
    bun: 'guide/esbuild-bun.md',
    nodejs: 'guide/node.md',
    vanilla: 'guide/browser.md',
    unknown: 'guide/integrations.md',
};

const NATIVE_FILE = /\.(?:c|cc|cpp|cxx|h|hh|hpp|rs)$/i;
const SKIP_DIRECTORIES = new Set([
    '.crossbind', '.git', '.next', '.turbo', 'build', 'coverage', 'dist',
    'node_modules', 'Pods',
]);
const SKIP_RELATIVE_DIRECTORIES = new Set(['vendor/bundle']);

function readJsonSafe(filePath) {
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch {
        return null;
    }
}

function dependencySet(pkg) {
    return new Set([
        ...Object.keys(pkg?.dependencies ?? {}),
        ...Object.keys(pkg?.devDependencies ?? {}),
        ...Object.keys(pkg?.peerDependencies ?? {}),
        ...Object.keys(pkg?.optionalDependencies ?? {}),
    ]);
}

function firstExistingFile(root, candidates) {
    return candidates.find((candidate) => fs.existsSync(path.join(root, candidate))) ?? null;
}

function detectPackageManager(root, pkg) {
    const lockfiles = [
        ['pnpm', 'pnpm-lock.yaml'],
        ['yarn', 'yarn.lock'],
        ['bun', 'bun.lock'],
        ['bun', 'bun.lockb'],
        ['npm', 'package-lock.json'],
    ];
    const lock = lockfiles.find(([, file]) => fs.existsSync(path.join(root, file)));
    if (lock) return { name: lock[0], evidence: lock[1] };
    const declared = String(pkg?.packageManager ?? '').split('@')[0];
    return declared ? { name: declared, evidence: 'package.json#packageManager' } : { name: 'unknown', evidence: null };
}

function detectFramework(root, pkg, dependencies) {
    const cloudflareDependency = ['wrangler', '@cloudflare/workers-types']
        .find((dependency) => dependencies.has(dependency));
    const cloudflareConfig = firstExistingFile(root, CLOUDFLARE_CONFIG_FILES);
    const viteConfig = firstExistingFile(root, VITE_CONFIG_FILES);
    if (cloudflareDependency && cloudflareConfig && dependencies.has('vite') && viteConfig) {
        return {
            framework: 'cloudflare-vite',
            confidence: 'low',
            evidence: [
                { kind: 'dependency', value: cloudflareDependency },
                { kind: 'dependency', value: 'vite' },
                { kind: 'file', value: cloudflareConfig },
                { kind: 'file', value: viteConfig },
            ],
            targets: ['browser', 'edge'],
            conflicts: ['vite', 'cloudflare-worker'],
        };
    }

    for (const rule of FRAMEWORK_RULES) {
        if (rule.forbiddenDependencies?.some((dependency) => dependencies.has(dependency))) continue;
        if (!(rule.requiredDependencies ?? []).every((dependency) => dependencies.has(dependency))) continue;
        const dependency = rule.dependencies.find((candidate) => dependencies.has(candidate));
        if (!dependency) continue;
        const file = firstExistingFile(root, rule.files);
        return {
            framework: rule.framework,
            confidence: file ? 'high' : 'medium',
            evidence: [
                { kind: 'dependency', value: dependency },
                ...(file ? [{ kind: 'file', value: file }] : []),
            ],
            targets: rule.targets,
        };
    }

    const buildScript = String(pkg?.scripts?.build ?? '');
    // Inspect literals without importing or executing the project's configuration.
    const file = firstExistingFile(root, CROSSBIND_CONFIG_FILES);
    const script = buildScript.match(/(?:-o|--output|-e|--runtime-env)\s+(browser|edge|node-addon|node)\b/);
    const runtimeMatch = script ?? (file && fs.readFileSync(path.join(root, file), 'utf8')
        .match(/^\s*output:\s*['"](browser|edge|node-addon|node)['"]/m));
    if (runtimeMatch) {
        const runtime = runtimeMatch[1] === 'node-addon' ? 'node' : runtimeMatch[1];
        const framework = runtime === 'node' ? 'nodejs' : runtime === 'edge' ? 'cloudflare-worker' : 'vanilla';
        return {
            framework,
            confidence: runtime === 'edge' ? 'medium' : 'high',
            evidence: [script ? { kind: 'script', value: buildScript } : { kind: 'file', value: file }],
            targets: [runtime],
        };
    }

    if (pkg && (pkg.main || pkg.module || pkg.bin)) {
        return {
            framework: 'nodejs',
            confidence: 'medium',
            evidence: [{ kind: 'file', value: 'package.json' }],
            targets: ['node'],
        };
    }
    if (fs.existsSync(path.join(root, 'index.html'))) {
        return {
            framework: 'vanilla',
            confidence: 'medium',
            evidence: [{ kind: 'file', value: 'index.html' }],
            targets: ['browser'],
        };
    }
    return {
        framework: 'unknown',
        confidence: 'low',
        evidence: pkg ? [{ kind: 'file', value: 'package.json' }] : [],
        targets: [],
    };
}

function findNativeSources(root, maxDepth = 4) {
    const found = new Set();
    function visit(directory, depth) {
        if (depth > maxDepth || found.size >= 20) return;
        let entries;
        try {
            entries = fs.readdirSync(directory, { withFileTypes: true });
        } catch {
            return;
        }
        let containsNativeSource = false;
        for (const entry of entries) {
            if (entry.isFile() && (NATIVE_FILE.test(entry.name) || entry.name === 'CMakeLists.txt' || entry.name === 'Cargo.toml')) {
                containsNativeSource = true;
            }
        }
        if (containsNativeSource) found.add(path.relative(root, directory).split(path.sep).join('/') || '.');
        for (const entry of entries) {
            if (!entry.isDirectory()) continue;
            const child = path.join(directory, entry.name);
            const relativeChild = path.relative(root, child).split(path.sep).join('/');
            if (SKIP_DIRECTORIES.has(entry.name) || SKIP_RELATIVE_DIRECTORIES.has(relativeChild)) continue;
            visit(child, depth + 1);
        }
    }
    visit(root, 0);
    return [...found].sort();
}

export function inspectProject(projectPath = process.cwd()) {
    const root = path.resolve(projectPath);
    if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
        throw new Error(`Project directory does not exist: ${root}`);
    }

    const pkg = readJsonSafe(path.join(root, 'package.json'));
    const dependencies = dependencySet(pkg);
    const detection = detectFramework(root, pkg, dependencies);
    const packageManager = detectPackageManager(root, pkg);
    const libraries = (readJsonSafe(LIBRARY_CATALOG)?.ports ?? []).map((port) => port.npm);
    const isLibrary = (name) => libraries.some((library) => name === library || name.startsWith(`${library}-`));
    const extensions = [...dependencies].filter((name) => name.startsWith('@crossbind/extension-') && !isLibrary(name)).sort();
    // The bundler plugins before crossbind(), which crossbind() replaces.
    const legacyPlugins = [...dependencies].filter((name) => name.startsWith('@crossbind/plugin-')).sort();
    const ports = [...dependencies].filter(isLibrary).sort();
    const configFile = firstExistingFile(root, CROSSBIND_CONFIG_FILES);
    const nativeSources = findNativeSources(root);
    const language = [
        ...(nativeSources.length ? ['native'] : []),
        ...(nativeSources.some((source) => {
            try {
                return fs.readdirSync(path.join(root, source)).some((file) => file.endsWith('.rs') || file === 'Cargo.toml');
            } catch {
                return false;
            }
        }) ? ['rust'] : []),
    ];

    const isEdge = detection.targets.includes('edge');
    const isReactNative = detection.targets.includes('react-native');
    const isBrowser = detection.targets.includes('browser');
    const requiresRuntimeSelection = isBrowser && isEdge;

    return {
        projectPath: root,
        packageManager,
        framework: detection.framework,
        confidence: detection.confidence,
        evidence: detection.evidence,
        targets: detection.targets,
        conflicts: detection.conflicts ?? [],
        language: language.length ? language : ['javascript-or-typescript'],
        nativeSources,
        existingCrossbind: {
            installed: dependencies.has('crossbind'),
            config: configFile,
            extensions,
            legacyPlugins,
            ports,
        },
        constraints: {
            requiresRuntimeSelection,
            threadingSupported: requiresRuntimeSelection ? null : !isEdge,
            coopCoepRequiredForMt: requiresRuntimeSelection ? null : isBrowser && !isReactNative,
            workerModeSupported: requiresRuntimeSelection ? null : !isEdge,
            opfsSupported: requiresRuntimeSelection ? null : isBrowser && !isReactNative,
        },
        recommendedReference: dependencies.has('@crossbind/extension-xr') || dependencies.has('@crossbind/extension-openxr')
            ? 'guide/virtual-reality.md'
            : REFERENCE_BY_FRAMEWORK[detection.framework] ?? REFERENCE_BY_FRAMEWORK.unknown,
    };
}

function prettyPrint(result) {
    return [
        `Framework:       ${result.framework} (${result.confidence})`,
        `Package manager: ${result.packageManager.name}`,
        `Targets:         ${result.targets.join(', ') || '(unknown)'}`,
        ...(result.conflicts.length ? [`Conflicts:       ${result.conflicts.join(', ')}`] : []),
        `Native sources:  ${result.nativeSources.join(', ') || '(none found)'}`,
        `Crossbind:       ${result.existingCrossbind.installed ? 'installed' : 'not installed'}`,
        ...(result.existingCrossbind.legacyPlugins.length
            ? [`Legacy plugins:  ${result.existingCrossbind.legacyPlugins.join(', ')} (crossbind() replaces them)`]
            : []),
        `Reference:       ${result.recommendedReference}`,
    ].join('\n');
}

async function main(argv) {
    const pretty = argv.includes('--pretty');
    const projectPath = argv.find((arg) => !arg.startsWith('--')) ?? process.cwd();
    try {
        const result = inspectProject(projectPath);
        process.stdout.write(`${pretty ? prettyPrint(result) : JSON.stringify(result, null, 2)}\n`);
    } catch (error) {
        process.stderr.write(`crossbind inspector: ${error.message}\n`);
        process.exitCode = 2;
    }
}

if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) {
    await main(process.argv.slice(2));
}
