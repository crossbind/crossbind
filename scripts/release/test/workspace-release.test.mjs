import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { webBuilds } from '../web-builds.mjs';
import {
    buildWorkspaceReleasePlan,
    classifyBuild,
    compareSupportedVersions,
    discoverPublishablePackages,
    provenanceCommitFromBundle,
    readTrainVersion,
    decodeWorkspacePlanOutput,
    encodeWorkspacePlanOutput,
    folderChangedSince,
    linuxBuildMatrices,
    MULTI_PLATFORM_BUILDS,
    multiPlatformBuildArgs,
    publishLevels,
    validateWorkspaceReleasePlan,
} from '../workspace-release.mjs';
import { setWorkspaceVersion } from '../set-workspace-version.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const COMMIT = '1234567890abcdef1234567890abcdef12345678';

const RELEASED_AT = 'a'.repeat(40);
const published = (version) => ({ exactVersion: version, channelVersion: version, provenanceCommit: RELEASED_AT });

function registryWith(overrides = {}) {
    return {
        status: async (candidate) => overrides[candidate.name] ?? published(candidate.version),
    };
}

function fixtureRepository(packages, { trainVersion } = {}) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-workspace-release-'));
    fs.writeFileSync(path.join(root, 'README.md'), '# Fixture\n');
    for (const candidate of packages) {
        const directory = path.join(root, candidate.path);
        fs.mkdirSync(directory, { recursive: true });
        fs.writeFileSync(
            path.join(directory, 'package.json'),
            `${JSON.stringify(
                {
                    name: candidate.name,
                    version: candidate.version,
                    repository: 'https://github.com/crossbind/crossbind.git',
                    ...candidate.manifest,
                },
                null,
                2,
            )}\n`,
        );
    }
    const version =
        trainVersion ??
        packages.reduce(
            (highest, candidate) => (compareSupportedVersions(candidate.version, highest) > 0 ? candidate.version : highest),
            packages[0].version,
        );
    const releaseDirectory = path.join(root, 'releases', 'npm');
    fs.mkdirSync(releaseDirectory, { recursive: true });
    fs.writeFileSync(path.join(releaseDirectory, 'VERSION'), `${version}\n`);
    return root;
}

test('the real workspace is classified into publishable Linux, macOS and assembled packages', () => {
    const packages = discoverPublishablePackages(ROOT);
    assert.equal(packages.length, 477);
    const cli = packages.find(({ name }) => name === 'crossbind');
    const integrations = {
        'android-tv': ['extension-app'],
        cocos: [],
        defold: [],
        fastly: [],
        figma: [],
        freebsd: [],
        harmonyos: [],
        lambda: ['extension-node-addon'],
        obsidian: [],
        quickjs: [],
        'raspberry-pi': ['extension-app', 'extension-deb'],
        'steam-deck': [],
        tv: [],
        tvos: ['core-mobile'],
        unity: [],
        unreal: [],
        uxp: [],
        vercel: ['extension-node-addon'],
        visionos: ['core-mobile'],
        vscode: [],
        watchos: ['core-mobile'],
        'wear-os': ['extension-app'],
        'web-extension': [],
    };
    for (const [extension, dependencies] of Object.entries(integrations)) {
        const name = `@crossbind/extension-${extension}`;
        const integration = packages.find((candidate) => candidate.name === name);
        assert.equal(integration?.buildKind, 'linux', name);
        assert.ok(!cli.runtimeLocalDependencies.includes(name), `${name} must remain opt-in`);
        for (const dependency of dependencies) {
            assert.ok(integration.publishLocalDependencies.includes(`@crossbind/${dependency}`), `${name} needs ${dependency}`);
        }
    }
    assert.ok(packages.find(({ name }) => name === '@crossbind/extension-app').publishLocalDependencies.includes('@crossbind/extension-android'));
    assert.equal(packages.find(({ name }) => name === '@crossbind/extension-openxr').buildKind, 'linux');
    assert.ok(packages.find(({ name }) => name === '@crossbind/extension-xr').publishLocalDependencies.includes('@crossbind/core-app-page'));
    const creatorDependencies = packages.find(({ name }) => name === 'create-crossbind').publishLocalDependencies;
    for (const extension of ['xr', 'openxr', 'godot']) assert.ok(creatorDependencies.includes(`@crossbind/extension-${extension}`));
    for (const example of ['web-threejs-vr', 'app-openxr', 'godot-openxr']) {
        assert.ok(!packages.some(({ name }) => name === `@crossbind/example-${example}`));
    }
    assert.ok(packages.some(({ name }) => name === '@crossbind/core-mobile'));
    assert.ok(packages.find(({ name }) => name === '@crossbind/extension-firebase').publishLocalDependencies.includes('@crossbind/core-mobile'));
    assert.ok(packages.some(({ name }) => name === '@crossbind/core-app-page'));
    const nativeUI = packages.find(({ name }) => name === '@crossbind/extension-native-ui');
    assert.ok(nativeUI.publishLocalDependencies.includes('@crossbind/core-app-page'));
    assert.ok(!packages.some(({ name }) => name === '@crossbind/example-native-ui'));
    assert.ok(packages.some(({ name }) => name === '@crossbind/core-account'));
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-standalone-napi').buildKind, 'node');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/example-lib-prebuilt-matrix').buildKind, 'multi-platform');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-standalone-napi-linuxmusl-x64').buildKind, 'node');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-standalone-napi-darwin-arm64').buildKind, 'node-macos');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-darwin').buildKind, 'macos');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-linux').buildKind, 'linux-native');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-linuxmusl').buildKind, 'linuxmusl-native');
    assert.equal(packages.find((candidate) => candidate.name === '@crossbind/extension-zlib-win32').buildKind, 'win32-native');
    assert.equal(readTrainVersion(ROOT), fs.readFileSync(path.join(ROOT, 'releases', 'npm', 'VERSION'), 'utf8').trim());
    assert.match(readTrainVersion(ROOT), /^\d+\.\d+\.\d+(?:-(?:beta|rc)\.\d+)?$/);
    assert.ok(packages.filter((candidate) => candidate.buildKind === 'macos').length > 0);
    assert.ok(packages.filter((candidate) => candidate.buildKind === 'linux').length > 0);
    assert.deepEqual(
        packages.filter((candidate) => candidate.buildKind === 'multi-platform').map((candidate) => candidate.name),
        ['@crossbind/example-lib-prebuilt-matrix'],
    );
});

test('Apple targets build on the macOS runner: iOS packages and macOS Node addon packages alike', () => {
    const lifecycle = (prepublishOnly) => ({ manifestPath: 'package.json', path: 'extensions/x/y', manifest: { scripts: { prepublishOnly } } });

    assert.equal(classifyBuild(lifecycle('crossbind build -p ios')), 'ios');
    assert.equal(classifyBuild(lifecycle('crossbind build -p darwin')), 'macos');
    assert.equal(classifyBuild(lifecycle('crossbind build -p android')), 'android');
});

test('platform packages without their own config keep the platform of their folder', () => {
    for (const [folder, job] of Object.entries({
        ios: 'ios',
        darwin: 'macos',
        linux: 'linux-native',
        linuxmusl: 'linuxmusl-native',
        win32: 'win32-native',
        wasm: 'wasm',
        wasi: 'wasi',
        android: 'android',
    })) {
        assert.equal(classifyBuild({ path: `extensions/x/${folder}`, manifest: { scripts: { prepublishOnly: 'crossbind build' } } }), job);
    }
});

test('Linux and Windows Node addon packages build in shards of their own', () => {
    const lifecycle = (prepublishOnly) => ({ manifestPath: 'package.json', path: 'extensions/x/y', manifest: { scripts: { prepublishOnly } } });

    assert.equal(classifyBuild(lifecycle('crossbind build -p linux')), 'linux-native');
    assert.equal(classifyBuild(lifecycle('crossbind build -p linuxmusl')), 'linuxmusl-native');
    assert.equal(classifyBuild(lifecycle('crossbind build -p win32')), 'win32-native');
    assert.equal(classifyBuild(lifecycle('node build.mjs')), 'linux');
});

test('only the native Linux and Windows shards block the Node builds', () => {
    assert.deepEqual(linuxBuildMatrices([]), { native: [], other: [] });
    assert.deepEqual(linuxBuildMatrices(['linux', 'wasm', 'wasi']), { native: [], other: ['linux', 'wasm', 'wasi'] });
    assert.deepEqual(linuxBuildMatrices(['win32-native']), { native: ['win32-native'], other: [] });
});

// A port family's platform packages and its standalone Node-API packages, which link them.
const nodeFamily = (family, { variantVersion, nodeVersion }) => {
    const variants = ['darwin', 'linux', 'linuxmusl', 'win32'].map((platform) => ({
        name: `@crossbind/extension-${family}-${platform}`,
        version: variantVersion,
        path: `extensions/${family}/${platform}`,
        manifest: { scripts: { prepublishOnly: `crossbind build -p ${platform}` } },
    }));
    const name = `@crossbind/extension-${family}-standalone-napi`;
    const addon = (platform, arch, os, libc) => ({
        name: `${name}-${platform}-${arch}`,
        version: nodeVersion,
        path: `extensions/${family}/standalone-napi-${platform}-${arch}`,
        manifest: {
            os: [os],
            cpu: [arch],
            ...(libc ? { libc: [libc] } : {}),
            main: `dist/${family}-standalone-napi.${platform}-${arch}.node`,
            devDependencies: Object.fromEntries(variants.map((entry) => [entry.name, 'workspace:^'])),
        },
    });
    const addons = [
        addon('darwin', 'arm64', 'darwin'),
        addon('linux', 'x64', 'linux', 'glibc'),
        addon('linuxmusl', 'x64', 'linux', 'musl'),
        addon('win32', 'x64', 'win32'),
    ];
    const bindings = {
        name,
        version: nodeVersion,
        path: `extensions/${family}/standalone-napi`,
        manifest: {
            optionalDependencies: Object.fromEntries(addons.map((entry) => [entry.name, 'workspace:*'])),
            devDependencies: Object.fromEntries(variants.map((entry) => [entry.name, 'workspace:^'])),
        },
    };
    return { variants, node: [bindings, ...addons] };
};

test('a standalone Node-API package builds after the Linux job, and its macOS addons on the macOS runner after that', () => {
    const [bindings, darwin, linux, linuxmusl, win32] = nodeFamily('zlib', { variantVersion: '1.0.0', nodeVersion: '1.0.0' }).node;
    const classify = (candidate) => classifyBuild({ ...candidate, manifestPath: `${candidate.path}/package.json` });

    assert.equal(classify(bindings), 'node');
    assert.equal(classify(linux), 'node');
    assert.equal(classify(linuxmusl), 'node');
    assert.equal(classify(win32), 'node');
    assert.equal(classify(darwin), 'node-macos');
});

test('a train with standalone Node-API packages builds the platform packages they link in the same train', async () => {
    const { variants, node } = nodeFamily('zlib', { variantVersion: '2.0.0-beta.2', nodeVersion: '2.0.0-beta.2' });
    const root = fixtureRepository([...variants, ...node]);

    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: registryWith(Object.fromEntries([...variants, ...node].map((candidate) => [candidate.name, { channelVersion: '2.0.0-beta.1' }]))),
    });

    assert.deepEqual(plan.buildOrderByRunner.node.sort(), [
        '@crossbind/extension-zlib-standalone-napi',
        '@crossbind/extension-zlib-standalone-napi-linux-x64',
        '@crossbind/extension-zlib-standalone-napi-linuxmusl-x64',
        '@crossbind/extension-zlib-standalone-napi-win32-x64',
    ]);
    assert.deepEqual(plan.buildOrderByRunner['node-macos'], ['@crossbind/extension-zlib-standalone-napi-darwin-arm64']);
    assert.deepEqual(plan.linuxShards, ['linux-native', 'linuxmusl-native', 'win32-native']);
    assert.deepEqual(linuxBuildMatrices(plan.linuxShards), { native: plan.linuxShards, other: [] });
    assert.deepEqual(plan.buildOrderByRunner.macos, ['@crossbind/extension-zlib-darwin']);
    fs.rmSync(root, { recursive: true, force: true });
});

test('the Linux Node job generates bindings once without trying to build the macOS addon', async (t) => {
    const version = '2.0.0-beta.2';
    const {
        variants,
        node: [bindings, darwin],
    } = nodeFamily('zlib', { variantVersion: version, nodeVersion: version });
    bindings.manifest.optionalDependencies = { [darwin.name]: version };
    bindings.manifest.devDependencies = Object.fromEntries(variants.map(({ name }) => [name, version]));
    bindings.manifest.scripts = { build: 'node build.cjs' };
    const root = fixtureRepository([...variants, bindings, darwin]);
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.mkdirSync(path.join(root, 'extensions/zlib/linux/dist/prebuilt/linux-x64-mt-release/lib'), { recursive: true });
    fs.writeFileSync(
        path.join(root, bindings.path, 'build.cjs'),
        "require('node:fs').appendFileSync('targets', process.env.CROSSBIND_PLATFORM || 'all')",
    );
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: { status: async () => ({ channelVersion: '2.0.0-beta.1' }) },
    });
    fs.writeFileSync(path.join(root, 'plan.json'), JSON.stringify(plan));
    execFileSync(process.execPath, [
        path.join(ROOT, 'scripts/release/build-workspace-artifacts.mjs'),
        '--root',
        root,
        '--runner',
        'node',
        '--node-platform',
        'linux',
        '--plan',
        path.join(root, 'plan.json'),
    ]);
    assert.equal(fs.readFileSync(path.join(root, bindings.path, 'targets'), 'utf8'), 'linux');
});

test('a train refuses standalone Node-API packages without the platform packages they link from its tarballs', async () => {
    const { variants, node } = nodeFamily('zlib', { variantVersion: '2.0.0-beta.1', nodeVersion: '2.0.0-beta.2' });
    const root = fixtureRepository([...variants, ...node], { trainVersion: '2.0.0-beta.2' });
    const published = { channelVersion: '2.0.0-beta.1', exactVersion: '2.0.0-beta.1' };

    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'beta',
            gitCommit: COMMIT,
            registry: registryWith({
                ...Object.fromEntries(variants.map((candidate) => [candidate.name, published])),
                ...Object.fromEntries(node.map((candidate) => [candidate.name, { channelVersion: '2.0.0-beta.1' }])),
            }),
        }),
        /@crossbind\/extension-zlib-standalone-napi links @crossbind\/extension-zlib-darwin, @crossbind\/extension-zlib-linux, @crossbind\/extension-zlib-linuxmusl, @crossbind\/extension-zlib-win32/,
    );
    fs.rmSync(root, { recursive: true, force: true });
});

// An addon package links its own addon, so it needs the platform packages as the package of the bindings does.
test('a train refuses an addon package without the platform packages it links from its tarballs', async () => {
    const { variants, node } = nodeFamily('zlib', { variantVersion: '2.0.0-beta.1', nodeVersion: '2.0.0-beta.1' });
    const addon = node.find((candidate) => candidate.name.endsWith('-linux-x64'));
    const root = fixtureRepository([...variants, ...node.filter((candidate) => candidate !== addon), { ...addon, version: '2.0.0-beta.2' }], {
        trainVersion: '2.0.0-beta.2',
    });
    const published = { channelVersion: '2.0.0-beta.1', exactVersion: '2.0.0-beta.1' };

    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'beta',
            gitCommit: COMMIT,
            registry: registryWith(Object.fromEntries([...variants, ...node].map((candidate) => [candidate.name, published]))),
        }),
        /@crossbind\/extension-zlib-standalone-napi-linux-x64 links @crossbind\/extension-zlib-darwin, @crossbind\/extension-zlib-linux, @crossbind\/extension-zlib-linuxmusl, @crossbind\/extension-zlib-win32/,
    );
    fs.rmSync(root, { recursive: true, force: true });
});

// The example library ships its own Node-API addons; the node runners build them, so they are not Linux shards.
test('a train with the multi-platform library builds it on every platform runner', async () => {
    const library = {
        name: '@crossbind/example-lib-prebuilt-matrix',
        version: '2.0.0-beta.2',
        path: 'examples/lib-prebuilt-matrix',
        manifest: { scripts: { prepublishOnly: 'crossbind build' } },
    };
    const root = fixtureRepository([library]);

    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: registryWith({ [library.name]: { channelVersion: '2.0.0-beta.1' } }),
    });

    assert.deepEqual(plan.multiPlatform, [library.name]);
    assert.deepEqual(plan.buildOrderByRunner.node, []);
    assert.deepEqual(plan.linuxShards, ['wasm', 'android', 'wasi', 'linux-native', 'linuxmusl-native', 'win32-native']);
    assert.deepEqual(linuxBuildMatrices(plan.linuxShards), {
        native: ['linux-native', 'linuxmusl-native', 'win32-native'],
        other: ['wasm', 'android', 'wasi'],
    });
    fs.rmSync(root, { recursive: true, force: true });
});

test('a writing train refuses a package name npm has never seen, and a dry run lists it', async () => {
    const root = fixtureRepository([{ name: '@crossbind/fixture-new', version: '2.0.0-beta.2', path: 'core/fixture-new', manifest: {} }]);
    const registry = registryWith({ '@crossbind/fixture-new': { exists: false, exactVersion: null, channelVersion: null, provenanceCommit: null } });

    await assert.rejects(
        buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, refuseUnpublishedNames: true }),
        /@crossbind\/fixture-new[\s\S]*bootstrap-npm-packages\.mjs --apply/,
    );
    const logs = [];
    const plan = await buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, log: (message) => logs.push(message) });
    assert.equal(plan.packageCount, 1);
    assert.match(logs.join('\n'), /npm has never published[\s\S]*@crossbind\/fixture-new/);
    fs.rmSync(root, { recursive: true, force: true });
});

// A build makes binaries only for the runtime environments it names, and the multi-platform
// package publishes every binary its platform has.
test('a multi-platform build names every runtime environment of its platform', () => {
    assert.deepEqual(multiPlatformBuildArgs('wasm'), ['build', '-p', 'wasm', '-o', 'browser,edge,node']);
    assert.deepEqual(multiPlatformBuildArgs('wasi'), ['build', '-p', 'wasi', '-o', 'wasi-cli']);
    assert.deepEqual(multiPlatformBuildArgs('ios'), ['build', '-p', 'ios']);
});

// On the desktop platforms a library publishes its archives, which apps link into their own
// Node.js addons and executables.
test('a multi-platform library builds only archives for the desktop platforms, on their runners', () => {
    for (const platform of ['darwin', 'linux', 'linuxmusl', 'win32'])
        assert.deepEqual(multiPlatformBuildArgs(platform), ['build', '-p', { darwin: 'macos', win32: 'windows' }[platform] ?? platform]);
    assert.deepEqual(MULTI_PLATFORM_BUILDS, {
        wasm: ['wasm'],
        android: ['android'],
        wasi: ['wasi'],
        ios: ['ios'],
        macos: ['darwin'],
        'linux-native': ['linux'],
        'linuxmusl-native': ['linuxmusl'],
        'win32-native': ['win32'],
    });
});

test('workspace version command updates only selected packages to one new train version', () => {
    const root = fixtureRepository([
        { path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.1' },
        { path: 'extensions/consumer', name: '@crossbind/consumer', version: '2.0.0-beta.2' },
    ]);
    const preview = setWorkspaceVersion({ root, version: '2.0.0-beta.3', packageNames: ['@crossbind/base'] });
    assert.equal(preview.applied, false);
    assert.equal(discoverPublishablePackages(root)[0].version, '2.0.0-beta.1');
    const result = setWorkspaceVersion({ root, version: '2.0.0-beta.3', packageNames: ['@crossbind/base'], apply: true });
    assert.equal(result.packageCount, 1);
    assert.equal(readTrainVersion(root), '2.0.0-beta.3');
    assert.equal(discoverPublishablePackages(root).find((candidate) => candidate.name === '@crossbind/base').version, '2.0.0-beta.3');
    assert.equal(discoverPublishablePackages(root).find((candidate) => candidate.name === '@crossbind/consumer').version, '2.0.0-beta.2');
});

test('workspace version command releases bridge-tools with crossbind, which pins it at its own version', () => {
    const root = fixtureRepository([
        { path: 'core/crossbind', name: 'crossbind', version: '2.0.0-beta.2' },
        { path: 'tooling/bridge-tools', name: '@crossbind/bridge-tools', version: '2.0.0-beta.1' },
    ]);
    const result = setWorkspaceVersion({ root, version: '2.0.0-beta.3', packageNames: ['crossbind'] });
    assert.deepEqual(
        result.changes.map((change) => `${change.name}@${change.to}`),
        ['crossbind@2.0.0-beta.3', '@crossbind/bridge-tools@2.0.0-beta.3'],
    );
});

test('workspace version command refuses an already-used local version', () => {
    const root = fixtureRepository([{ path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' }]);
    assert.throws(() => setWorkspaceVersion({ root, version: '2.0.0-beta.2', packageNames: ['@crossbind/base'], apply: true }), /must be newer/);
});

test('workspace version command requires an explicit package selection or all', () => {
    const root = fixtureRepository([{ path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' }]);
    assert.throws(() => setWorkspaceVersion({ root, version: '2.0.0-beta.3' }), /--package.*--all/);
});

test('every configured stable product entry point is a real public workspace package', () => {
    const names = new Set(discoverPublishablePackages(ROOT).map((candidate) => candidate.name));
    const configuration = JSON.parse(fs.readFileSync(path.join(ROOT, 'releases', 'npm', 'stable-entrypoints.json'), 'utf8'));
    assert.equal(configuration.schemaVersion, 1);
    assert.ok(configuration.packages.length > 0);
    for (const name of configuration.packages) assert.ok(names.has(name), `${name} is not publishable`);
});

test('supported versions compare in beta, RC and stable order', () => {
    assert.equal(compareSupportedVersions('2.0.0-beta.54', '2.0.0-beta.53'), 1);
    assert.equal(compareSupportedVersions('2.0.0-rc.1', '2.0.0-beta.99'), 1);
    assert.equal(compareSupportedVersions('2.0.0', '2.0.0-rc.9'), 1);
    assert.equal(compareSupportedVersions('2.0.0-beta.53', '2.0.0-beta.53'), 0);
});

test('a beta train selects only version-bumped packages and keeps dependency order', async () => {
    const root = fixtureRepository([
        { path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' },
        {
            path: 'extensions/consumer',
            name: '@crossbind/consumer',
            version: '2.0.0-beta.2',
            manifest: { dependencies: { '@crossbind/base': 'workspace:^' } },
        },
        { path: 'tooling/unchanged', name: '@crossbind/unchanged', version: '2.0.0-beta.1' },
    ]);
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        changedSince: () => false,
        registry: registryWith({
            '@crossbind/base': { exactVersion: null, channelVersion: '2.0.0-beta.1', provenanceCommit: null },
            '@crossbind/consumer': { exactVersion: null, channelVersion: '2.0.0-beta.1', provenanceCommit: null },
        }),
    });
    assert.deepEqual(plan.publishOrder, ['@crossbind/base', '@crossbind/consumer']);
    assert.equal(plan.packageCount, 2);
    assert.deepEqual(plan.buildOrderByRunner.linux, ['@crossbind/base', '@crossbind/consumer']);
});

test('one train cannot publish packages with different target versions', async () => {
    const root = fixtureRepository([
        { path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' },
        { path: 'extensions/consumer', name: '@crossbind/consumer', version: '2.0.0-beta.3' },
    ]);
    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'beta',
            gitCommit: COMMIT,
            registry: registryWith({
                '@crossbind/base': { exactVersion: null, channelVersion: '2.0.0-beta.1', provenanceCommit: null },
                '@crossbind/consumer': { exactVersion: null, channelVersion: '2.0.0-beta.2', provenanceCommit: null },
            }),
        }),
        /Every package selected for one train must use its common target version/,
    );
});

test('the WASI job builds local archives before the standalone commands that link them', async (t) => {
    // Exercise the actual WASI manifests together even when the repository is preparing a partial train.
    const packages = discoverPublishablePackages(ROOT).filter((candidate) => candidate.buildKind === 'wasi');
    const version = '2.0.0-beta.1';
    const root = fixtureRepository(packages.map(({ path, name, manifest }) => ({ path, name, version, manifest: { ...manifest, version } })));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: { status: async () => ({ channelVersion: null, exactVersion: null }) },
    });
    const order = plan.buildOrderByRunner.wasi;
    const command = '@crossbind/extension-curl-standalone-wasi';
    const archive = '@crossbind/extension-openssl-wasi';
    assert.ok(order.includes(command) && order.includes(archive));
    const { wasi } = webBuilds(plan, root);
    assert.ok(wasi.commands.includes(command));
    assert.ok(wasi.inputs.includes(archive));
    assert.ok(wasi.libraries.includes('@crossbind/extension-gdal-wasi'));
    assert.ok(!wasi.inputs.includes('@crossbind/extension-gdal-wasi'));
    assert.deepEqual([...wasi.commands, ...wasi.libraries].sort(), [...order].sort());
    for (const candidate of packages) {
        for (const dependency of Object.keys(candidate.manifest.devDependencies ?? {})) {
            if (plan.workspacePackages[dependency]?.buildKind !== 'wasi') continue;
            assert.ok(
                order.indexOf(dependency) >= 0 && order.indexOf(dependency) < order.indexOf(candidate.name),
                `${dependency} before ${candidate.name}`,
            );
        }
    }
    validateWorkspaceReleasePlan(plan, { root });
    plan.buildOrderByRunner.wasi = [command, ...order.filter((name) => name !== command)];
    assert.throws(() => validateWorkspaceReleasePlan(plan, { root }), /dependency or platform order/);
});

test('a command-only train rebuilds its WASI archives without publishing them', async (t) => {
    const command = '@crossbind/extension-curl-standalone-wasi';
    const archive = '@crossbind/extension-openssl-wasi';
    const root = fixtureRepository([
        {
            path: 'extensions/curl/standalone-wasi',
            name: command,
            version: '2.0.0-beta.2',
            manifest: { scripts: { prepublishOnly: 'crossbind build -p wasi -b release' }, devDependencies: { [archive]: 'workspace:^' } },
        },
        {
            path: 'extensions/openssl/wasi',
            name: archive,
            version: '2.0.0-beta.1',
            manifest: { scripts: { prepublishOnly: 'crossbind build' } },
        },
    ]);
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        changedSince: () => false,
        registry: registryWith({ [command]: { channelVersion: null, exactVersion: null } }),
    });
    assert.deepEqual(plan.buildOrderByRunner.wasi, [archive, command]);
    assert.equal(webBuilds(plan, root).wasi, null);
    assert.deepEqual(plan.publishOrder, [command]);
    assert.deepEqual(plan.packages[0].publishLocalDependencies, []);
    validateWorkspaceReleasePlan(plan, { root });
});

test('a full common-version train builds generated-template dependencies before create-crossbind', async () => {
    const root = fixtureRepository([
        { path: 'extensions/vite', name: '@crossbind/plugin-vite', version: '2.0.0-beta.2' },
        { path: 'tooling/create-app', name: 'create-crossbind', version: '2.0.0-beta.2' },
    ]);
    fs.mkdirSync(path.join(root, 'tooling', 'create-app', 'src'), { recursive: true });
    fs.writeFileSync(
        path.join(root, 'tooling', 'create-app', 'src', 'manifest.json'),
        JSON.stringify([{ key: 'web-react-vite', source: 'examples/web-react-vite' }]),
    );
    fs.mkdirSync(path.join(root, 'examples', 'web-react-vite'), { recursive: true });
    fs.writeFileSync(
        path.join(root, 'examples', 'web-react-vite', 'package.json'),
        JSON.stringify({
            name: '@crossbind/example-web-react-vite',
            private: true,
            version: '0.0.0',
            devDependencies: { '@crossbind/plugin-vite': 'workspace:^' },
        }),
    );
    const behind = { exactVersion: null, channelVersion: '2.0.0-beta.1', provenanceCommit: null };
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: registryWith({ '@crossbind/plugin-vite': behind, 'create-crossbind': behind }),
    });
    assert.equal(plan.trainVersion, '2.0.0-beta.2');
    assert.equal(plan.packageCount, 2);
    const generator = plan.packages.find((candidate) => candidate.name === 'create-crossbind');
    assert.deepEqual(generator.publishLocalDependencies, ['@crossbind/plugin-vite']);
    assert.equal(generator.localDependencies['@crossbind/plugin-vite'].field, 'template.web-react-vite.devDependencies');
    assert.ok(plan.publishOrder.indexOf('@crossbind/plugin-vite') < plan.publishOrder.indexOf('create-crossbind'));
    assert.ok(plan.buildOrderByRunner.linux.indexOf('@crossbind/plugin-vite') < plan.buildOrderByRunner.linux.indexOf('create-crossbind'));
});

test('a train refuses to add packages after the common version belongs to another commit', async () => {
    const root = fixtureRepository([
        { path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' },
        { path: 'extensions/consumer', name: '@crossbind/consumer', version: '2.0.0-beta.2' },
    ]);
    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'beta',
            gitCommit: COMMIT,
            registry: registryWith({
                '@crossbind/base': { exactVersion: null, channelVersion: '2.0.0-beta.1', provenanceCommit: null },
            }),
        }),
        /partially associated with another release commit/,
    );
});

test('a fully published historical train is a clean no-op', async () => {
    const root = fixtureRepository([
        { path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' },
        { path: 'extensions/consumer', name: '@crossbind/consumer', version: '2.0.0-beta.2' },
    ]);
    const plan = await buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry: registryWith(), changedSince: () => false });
    assert.equal(plan.packageCount, 0);
    assert.deepEqual(plan.publishOrder, []);
});

test('a provenance-bound partial run is selected for idempotent resume', async () => {
    const root = fixtureRepository([{ path: 'extensions/resume', name: '@crossbind/resume', version: '2.0.0-beta.2' }]);
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: registryWith({
            '@crossbind/resume': { exactVersion: '2.0.0-beta.2', channelVersion: '2.0.0-beta.2', provenanceCommit: COMMIT },
        }),
    });
    assert.equal(plan.packages[0].name, '@crossbind/resume');
    assert.equal(plan.packages[0].reason, 'resume');
    assert.deepEqual(plan.publishOrder, ['@crossbind/resume']);
});

function withCrossbindNotes(root, version) {
    const notesDirectory = path.join(root, 'releases', 'crossbind');
    fs.mkdirSync(notesDirectory, { recursive: true });
    fs.writeFileSync(
        path.join(notesDirectory, `${version}.md`),
        `---\npackage: crossbind\nversion: ${version}\nsummary: Fixture release.\n---\n\n## Fixes\n\n- Fixture.\n`,
    );
    return root;
}
const bumped = (from) => ({ exactVersion: null, channelVersion: from, provenanceCommit: null });
const nativeTrain = ({ crossbind, jsi }) =>
    withCrossbindNotes(
        fixtureRepository(
            [
                {
                    path: 'core/crossbind',
                    name: 'crossbind',
                    version: crossbind,
                },
                {
                    path: 'core/embind-jsi',
                    name: '@crossbind/core-embind-jsi',
                    version: jsi,
                    manifest: { peerDependencies: { crossbind: 'workspace:^' } },
                },
            ],
            { trainVersion: '2.0.0-beta.3' },
        ),
        '2.0.0-beta.3',
    );

function fixtureGit(root) {
    return (...args) =>
        execFileSync('git', ['-c', 'user.name=fixture', '-c', 'user.email=fixture@example.invalid', '-c', 'commit.gpgsign=false', ...args], {
            cwd: root,
            encoding: 'utf8',
        }).trim();
}

for (const [folder, file] of [
    ['node-addon', 'README.md'],
    ['new-output', 'check.test.js'],
]) {
    test(`a train cannot omit ${folder} when only ${file} changed since its own release`, async (t) => {
        const name = `@crossbind/extension-${folder}`;
        const version = '2.0.0-beta.2';
        const root = fixtureRepository([
            { path: 'extensions/selected', name: '@crossbind/extension-selected', version: '2.0.0-beta.3' },
            { path: `extensions/${folder}`, name, version },
            { path: 'extensions/private', name: 'private', version, manifest: { private: true } },
        ]);
        t.after(() => fs.rmSync(root, { recursive: true, force: true }));
        const git = fixtureGit(root);
        git('init', '-q');
        git('add', '.');
        git('commit', '-qm', 'published');
        const from = git('rev-parse', 'HEAD');
        const registry = registryWith({
            '@crossbind/extension-selected': bumped(version),
            [name]: { ...published(version), provenanceCommit: from },
        });
        const plan = () => buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: git('rev-parse', 'HEAD'), registry });
        fs.writeFileSync(path.join(root, 'extensions/private', file), 'private\n');
        git('add', '.');
        git('commit', '-qm', 'private change');
        assert.deepEqual((await plan()).publishOrder, ['@crossbind/extension-selected']);

        fs.writeFileSync(path.join(root, 'extensions', folder, file), 'changed\n');
        git('add', '.');
        git('commit', '-qm', 'omitted change');
        await assert.rejects(plan(), new RegExp(`--package ${name}`));
    });
}

test('a train lists every omitted change against the commit of that particular package', async (t) => {
    const root = fixtureRepository([
        { path: 'extensions/selected', name: '@crossbind/selected', version: '2.0.0-beta.3' },
        { path: 'extensions/first', name: '@crossbind/first', version: '2.0.0-beta.1' },
        { path: 'tooling/second', name: '@crossbind/second', version: '2.0.0-beta.2' },
        { path: 'core/unknown', name: '@crossbind/unknown', version: '2.0.0-beta.2' },
    ]);
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const second = 'b'.repeat(40);
    const registry = registryWith({
        '@crossbind/selected': bumped('2.0.0-beta.2'),
        '@crossbind/second': { ...published('2.0.0-beta.2'), provenanceCommit: second },
        '@crossbind/unknown': { ...published('2.0.0-beta.2'), provenanceCommit: null },
    });
    const seen = {};
    const changedSince = ({ folder, from, to }) => {
        seen[folder] = { from, to };
        return true;
    };
    await assert.rejects(buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, changedSince }), (error) => {
        for (const name of ['first', 'second', 'unknown']) assert.ok(error.message.includes(`--package @crossbind/${name}`));
        assert.match(error.message, /npm names no commit @crossbind\/unknown/);
        return true;
    });
    assert.deepEqual(seen, { 'extensions/first': { from: RELEASED_AT, to: COMMIT }, 'tooling/second': { from: second, to: COMMIT } });
});

test('a train with crossbind refuses to leave out Embind when it changed since its release', async () => {
    const root = nativeTrain({ crossbind: '2.0.0-beta.3', jsi: '2.0.0-beta.2' });
    const registry = registryWith({ crossbind: bumped('2.0.0-beta.2'), '@crossbind/core-embind-jsi': published('2.0.0-beta.2') });
    const seen = [];
    const changedSince = ({ folder, from, to }) => {
        seen.push(`${folder} ${from === RELEASED_AT} ${to === COMMIT}`);
        return true;
    };

    await assert.rejects(
        buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, changedSince }),
        /@crossbind\/core-embind-jsi changed since its release 2\.0\.0-beta\.2: select it: pnpm release:version --package @crossbind\/core-embind-jsi\./,
    );
    assert.deepEqual(seen, ['core/embind-jsi true true']);
    const plan = await buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, changedSince: () => false });
    assert.deepEqual(plan.publishOrder, ['crossbind']);
});

test('a train with Embind refuses to leave out crossbind when it changed since its release', async () => {
    const root = nativeTrain({ crossbind: '2.0.0-beta.2', jsi: '2.0.0-beta.3' });
    const registry = registryWith({ crossbind: published('2.0.0-beta.2'), '@crossbind/core-embind-jsi': bumped('2.0.0-beta.2') });

    await assert.rejects(
        buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, changedSince: ({ folder }) => folder === 'core/crossbind' }),
        /crossbind changed since its release 2\.0\.0-beta\.2: select it/,
    );
});

test('a train cannot tell a package unchanged without the commit npm says it was published from', async () => {
    const root = nativeTrain({ crossbind: '2.0.0-beta.3', jsi: '2.0.0-beta.2' });
    const registry = registryWith({
        crossbind: bumped('2.0.0-beta.2'),
        '@crossbind/core-embind-jsi': { ...published('2.0.0-beta.2'), provenanceCommit: null },
    });

    await assert.rejects(
        buildWorkspaceReleasePlan({ root, channel: 'beta', gitCommit: COMMIT, registry, changedSince: () => false }),
        /npm names no commit @crossbind\/core-embind-jsi@2\.0\.0-beta\.2 was published from, so this train cannot tell whether it changed: select it: pnpm release:version --package @crossbind\/core-embind-jsi\./,
    );
});

test("a package's folder changed between two commits when git sees a difference in it, and a missing commit stops", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-folder-changed-'));
    const git = fixtureGit(root);
    try {
        git('init', '-q');
        for (const folder of ['core/a', 'core/b']) {
            fs.mkdirSync(path.join(root, folder), { recursive: true });
            fs.writeFileSync(path.join(root, folder, 'x.txt'), 'one\n');
        }
        git('add', '.');
        git('commit', '-q', '-m', 'one');
        const from = git('rev-parse', 'HEAD');
        fs.writeFileSync(path.join(root, 'core/a/x.txt'), 'two\n');
        git('commit', '-q', '-am', 'two');
        const to = git('rev-parse', 'HEAD');

        assert.equal(folderChangedSince({ root, folder: 'core/a', from, to }), true);
        assert.equal(folderChangedSince({ root, folder: 'core/b', from, to }), false);
        assert.throws(() => folderChangedSince({ root, folder: 'core/a', from: 'f'.repeat(40), to }), /Cannot compare core\/a between f{40} and/);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

// npm's caret rule takes no prerelease of another version than its range's own, nor another major: a package's range
// for crossbind leaves such a crossbind out, and npm would install it a crossbind of its own.
test('a train whose crossbind leaves the range of its last release selects every package that names crossbind', async () => {
    const naming = (version) =>
        withCrossbindNotes(
            fixtureRepository(
                [
                    { path: 'core/crossbind', name: 'crossbind', version },
                    {
                        path: 'extensions/menu',
                        name: '@crossbind/extension-menu',
                        version: '2.0.0-beta.5',
                        manifest: { peerDependencies: { crossbind: 'workspace:^' } },
                    },
                    {
                        path: 'extensions/rn',
                        name: '@crossbind/extension-rn',
                        version: '2.0.0-beta.5',
                        manifest: { dependencies: { crossbind: 'workspace:^' } },
                    },
                    { path: 'extensions/other', name: '@crossbind/extension-other', version: '2.0.0-beta.5' },
                ],
                { trainVersion: version },
            ),
            version,
        );
    const registry = registryWith({ crossbind: bumped('2.0.0-beta.5') });

    await assert.rejects(
        buildWorkspaceReleasePlan({ root: naming('2.1.0-beta.1'), channel: 'beta', gitCommit: COMMIT, registry }),
        /crossbind 2\.1\.0-beta\.1 is outside \^2\.0\.0-beta\.5, the range of its last release a package names: select @crossbind\/extension-menu, @crossbind\/extension-rn too: pnpm release:version --package <name>\./,
    );
    const plan = await buildWorkspaceReleasePlan({
        root: naming('2.0.0-beta.6'),
        channel: 'beta',
        gitCommit: COMMIT,
        registry,
        changedSince: () => false,
    });
    assert.deepEqual(plan.publishOrder, ['crossbind']);
});

test('crossbind receives first priority among independent packages', async () => {
    const root = fixtureRepository([
        { path: 'core/crossbind', name: 'crossbind', version: '9.9.9-beta.2' },
        { path: 'tooling/create', name: 'create-crossbind-fixture', version: '9.9.9-beta.2' },
    ]);
    const notesDirectory = path.join(root, 'releases', 'crossbind');
    fs.mkdirSync(notesDirectory, { recursive: true });
    fs.writeFileSync(
        path.join(notesDirectory, '9.9.9-beta.2.md'),
        '---\npackage: crossbind\nversion: 9.9.9-beta.2\nsummary: Fixture release.\n---\n\n## Fixes\n\n- Fixture.\n',
    );
    const plan = await buildWorkspaceReleasePlan({
        root,
        channel: 'beta',
        gitCommit: COMMIT,
        registry: registryWith({
            crossbind: { exactVersion: null, channelVersion: '9.9.9-beta.1', provenanceCommit: null },
            'create-crossbind-fixture': { exactVersion: null, channelVersion: '9.9.9-beta.1', provenanceCommit: null },
        }),
    });
    assert.deepEqual(plan.publishOrder, ['crossbind', 'create-crossbind-fixture']);
});

test('stable publication rejects prerelease workspace dependency closure', async () => {
    const root = fixtureRepository([
        { path: 'core/base', name: '@crossbind/base', version: '2.0.0-beta.2' },
        {
            path: 'extensions/consumer',
            name: '@crossbind/consumer',
            version: '2.0.0',
            manifest: { dependencies: { '@crossbind/base': 'workspace:^' } },
        },
    ]);
    const stableDirectory = path.join(root, 'releases', 'npm');
    fs.mkdirSync(stableDirectory, { recursive: true });
    fs.writeFileSync(
        path.join(stableDirectory, 'stable-entrypoints.json'),
        `${JSON.stringify({ schemaVersion: 1, packages: ['@crossbind/consumer'] })}\n`,
    );
    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'stable',
            gitCommit: COMMIT,
            registry: registryWith({
                '@crossbind/consumer': { exactVersion: null, channelVersion: '1.0.0', provenanceCommit: null },
            }),
        }),
        /cannot depend on prerelease workspace package/,
    );
});

test('a train never moves an npm channel backwards', async () => {
    const root = fixtureRepository([{ path: 'extensions/stale', name: '@crossbind/stale', version: '2.0.0-beta.1' }]);
    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'beta',
            gitCommit: COMMIT,
            registry: registryWith({
                '@crossbind/stale': { exactVersion: '2.0.0-beta.1', channelVersion: '2.0.0-beta.2', provenanceCommit: null },
            }),
        }),
        /older than npm beta/,
    );
});

test('stable train fails while consumer install docs still require beta', async () => {
    const root = fixtureRepository([{ path: 'extensions/stable', name: '@crossbind/stable', version: '2.0.0' }]);
    fs.writeFileSync(path.join(root, 'README.md'), 'npm install @crossbind/stable@beta\n');
    const stableDirectory = path.join(root, 'releases', 'npm');
    fs.mkdirSync(stableDirectory, { recursive: true });
    fs.writeFileSync(
        path.join(stableDirectory, 'stable-entrypoints.json'),
        `${JSON.stringify({ schemaVersion: 1, packages: ['@crossbind/stable'] })}\n`,
    );
    await assert.rejects(
        buildWorkspaceReleasePlan({
            root,
            channel: 'stable',
            gitCommit: COMMIT,
            registry: registryWith({
                '@crossbind/stable': { exactVersion: null, channelVersion: '1.0.0', provenanceCommit: null },
            }),
        }),
        /README\.md still requires the beta\/next npm channel/,
    );
});

test('scoped npm provenance resolves only the canonical workflow commit', () => {
    const statement = {
        predicateType: 'https://slsa.dev/provenance/v1',
        subject: [{ name: 'pkg:npm/%40crossbind/plugin-vite@2.0.0-beta.54', digest: { sha512: 'fixture' } }],
        predicate: {
            buildDefinition: {
                externalParameters: {
                    workflow: {
                        repository: 'https://github.com/crossbind/crossbind',
                        path: '.github/workflows/release-crossbind.yml',
                    },
                },
                resolvedDependencies: [{ digest: { gitCommit: COMMIT } }],
            },
        },
    };
    const bundle = {
        attestations: [{ bundle: { dsseEnvelope: { payload: Buffer.from(JSON.stringify(statement)).toString('base64') } } }],
    };
    assert.equal(provenanceCommitFromBundle(bundle, '@crossbind/plugin-vite', '2.0.0-beta.54'), COMMIT);
    assert.equal(provenanceCommitFromBundle(bundle, '@crossbind/plugin-rollup', '2.0.0-beta.54'), null);
});

test('the plan travels between jobs compressed and stays far below the Linux environment limit', () => {
    const entry = {
        name: '@crossbind/extension-example-android',
        version: '2.0.0-beta.56',
        path: 'extensions/example/android',
        manifestPath: 'extensions/example/android/package.json',
        channel: 'beta',
        npmDistTag: 'beta',
        prerelease: true,
        gitTag: '@crossbind/extension-example-android@2.0.0-beta.56',
        buildKind: 'android',
        prepublishOnly: 'crossbind build -p android',
        localDependencies: { '@crossbind/extension-example': 'workspace:^', crossbind: 'workspace:^' },
        runtimeLocalDependencies: ['@crossbind/extension-example'],
        publishLocalDependencies: ['@crossbind/extension-example', 'crossbind'],
        reason: 'version-bump',
    };
    const packages = Array.from({ length: 250 }, (_, index) => ({ ...entry, name: `${entry.name}-${index}` }));
    const plan = {
        schemaVersion: 1,
        packages,
        publishOrder: packages.map((item) => item.name),
        workspacePackages: Object.fromEntries(packages.map((item) => [item.name, item])),
    };
    const text = `${JSON.stringify(plan, null, 2)}\n`;

    const encoded = encodeWorkspacePlanOutput(text);

    assert.match(encoded, /^[A-Za-z0-9+/]+=*$/);
    assert.ok(encoded.length < 65536, `encoded plan is ${encoded.length} bytes`);
    assert.ok(text.length > 131072, 'the fixture must exceed the raw limit to prove the point');
    assert.equal(decodeWorkspacePlanOutput(encoded).toString('utf8'), text);
});

test('the restore script writes the exact plan bytes from the job output environment', () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-plan-restore-'));
    const target = path.join(directory, 'workspace-release-plan.json');
    const text = '{\n  "schemaVersion": 1\n}\n';
    execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'release', 'restore-workspace-plan.mjs'), target], {
        env: { ...process.env, RELEASE_PLAN_GZIP_BASE64: encodeWorkspacePlanOutput(text) },
    });
    assert.equal(fs.readFileSync(target, 'utf8'), text);
    assert.throws(
        () =>
            execFileSync(process.execPath, [path.join(ROOT, 'scripts', 'release', 'restore-workspace-plan.mjs'), target], {
                env: { ...process.env, RELEASE_PLAN_GZIP_BASE64: '' },
                stdio: 'pipe',
            }),
        /RELEASE_PLAN_GZIP_BASE64/,
    );
    fs.rmSync(directory, { recursive: true, force: true });
});

test('publishLevels groups the train so that each package comes after the train packages it depends on', () => {
    const plan = {
        publishOrder: ['crossbind', 'a', 'b', 'c', 'd'],
        packages: [
            { name: 'crossbind', publishLocalDependencies: [] },
            { name: 'a', publishLocalDependencies: ['crossbind'] },
            { name: 'b', publishLocalDependencies: [] },
            { name: 'c', publishLocalDependencies: ['a', 'not-in-the-train'] },
            { name: 'd', publishLocalDependencies: ['b'] },
        ],
    };
    assert.deepEqual(publishLevels(plan), [['crossbind', 'b'], ['a', 'd'], ['c']]);
});
