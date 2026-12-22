import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { inspectWorkspaceTarball, readApprovedTrain } from '../package-artifact.mjs';
import { writeAggregateDistCMake } from '../workspace-release.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const COMMIT = '1234567890abcdef1234567890abcdef12345678';

test('Linux build and assembly preserve one exact pnpm workspace tarball', () => {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-workspace-artifacts-'));
    const packagePath = 'core/fixture';
    const packageRoot = path.join(fixture, packagePath);
    fs.mkdirSync(packageRoot, { recursive: true });
    fs.writeFileSync(
        path.join(packageRoot, 'package.json'),
        `${JSON.stringify(
            {
                name: '@crossbind/fixture',
                version: '9.9.9-beta.1',
                repository: 'https://github.com/crossbind/crossbind.git',
            },
            null,
            2,
        )}\n`,
    );
    fs.writeFileSync(path.join(packageRoot, 'index.js'), 'export const fixture = true;\n');
    fs.mkdirSync(path.join(fixture, 'releases', 'npm'), { recursive: true });
    fs.writeFileSync(path.join(fixture, 'releases', 'npm', 'VERSION'), '9.9.9-beta.1\n');
    const candidate = {
        name: '@crossbind/fixture',
        version: '9.9.9-beta.1',
        path: packagePath,
        manifestPath: `${packagePath}/package.json`,
        channel: 'beta',
        npmDistTag: 'beta',
        prerelease: true,
        gitTag: '@crossbind/fixture@9.9.9-beta.1',
        buildKind: 'linux',
        prepublishOnly: null,
        localDependencies: {},
        runtimeLocalDependencies: [],
        reason: 'version-bump',
    };
    const plan = {
        schemaVersion: 1,
        gitCommit: COMMIT,
        channel: 'beta',
        trainVersion: '9.9.9-beta.1',
        packageCount: 1,
        publishOrder: [candidate.name],
        buildOrderByRunner: {
            linux: [candidate.name],
            wasm: [],
            android: [],
            wasi: [],
            'linux-native': [],
            'linuxmusl-native': [],
            'win32-native': [],
            ios: [],
            macos: [],
            node: [],
            'node-macos': [],
        },
        linuxShards: ['linux'],
        multiPlatform: [],
        packages: [candidate],
        workspacePackages: { [candidate.name]: candidate },
    };
    const planPath = path.join(fixture, 'plan.json');
    fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
    const linux = path.join(fixture, 'linux');
    const assembled = path.join(fixture, 'assembled');
    execFileSync(
        process.execPath,
        [
            path.join(ROOT, 'scripts/release/build-workspace-artifacts.mjs'),
            '--root',
            fixture,
            '--runner',
            'linux',
            '--plan',
            planPath,
            '--artifact-dir',
            linux,
        ],
        { cwd: ROOT, encoding: 'utf8' },
    );
    execFileSync(
        process.execPath,
        [
            path.join(ROOT, 'scripts/release/assemble-workspace-artifacts.mjs'),
            '--root',
            fixture,
            '--plan',
            planPath,
            '--linux-dir',
            linux,
            '--artifact-dir',
            assembled,
        ],
        { cwd: ROOT, encoding: 'utf8' },
    );
    const manifest = readApprovedTrain(assembled, planPath);
    const changedPlan = path.join(fixture, 'different-plan.json');
    fs.writeFileSync(changedPlan, JSON.stringify({ ...plan, publishOrder: [] }));
    assert.throws(() => readApprovedTrain(assembled, changedPlan), /does not match the approved plan/);
    assert.equal(manifest.artifacts.length, 1);
    const artifact = manifest.artifacts[0];
    const inspected = inspectWorkspaceTarball({
        tarball: path.join(assembled, 'tarballs', artifact.filename),
        expectedName: candidate.name,
        expectedVersion: candidate.version,
    });
    assert.equal(inspected.integrity, artifact.integrity);
    assert.equal(inspected.manifest.name, candidate.name);
});

// Use the template that buildLib.js fills in for a library, including the archive list for each host.
function libraryCMake(targets) {
    return fs
        .readFileSync(path.join(ROOT, 'core/crossbind/src/assets/cmake/library.cmake'), 'utf8')
        .replace('___PROJECT_HOST___', targets.join(';'))
        .replace('___PROJECT_NAME___', 'matrix')
        .replace('___PROJECT_FILES___', targets.map((target) => `    set(CROSSBIND_FILES_${target} "${libraryFiles(target)}")`).join('\n'));
}

function libraryFiles(target) {
    return target.startsWith('android-') ? 'libmatrix.so' : 'libmatrix.a;libhelper.a';
}

test('merging library CMake rejects inconsistent archives, missing declarations and changes to shared code', (t) => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-aggregate-cmake-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const host = 'linux-x64-mt-release';
    const lib = path.join(root, 'dist/prebuilt', host, 'lib');
    fs.mkdirSync(lib, { recursive: true });
    for (const name of libraryFiles(host).split(';')) fs.writeFileSync(path.join(lib, name), '');
    const first = path.join(root, 'first.cmake');
    const second = path.join(root, 'second.cmake');
    const cmake = libraryCMake([host]);
    fs.writeFileSync(first, cmake);
    fs.writeFileSync(second, cmake.replace(libraryFiles(host), 'libhelper.a;libmatrix.a'));
    assert.throws(() => writeAggregateDistCMake(root, [first, second]), /conflicting.*linux-x64-mt-release/);
    fs.writeFileSync(second, cmake.replace(/^ {4}set\(CROSSBIND_FILES_.*$/m, ''));
    assert.throws(() => writeAggregateDistCMake(root, [second]), /missing.*linux-x64-mt-release/);
    fs.writeFileSync(second, cmake.replace('INTERFACE', 'STATIC'));
    assert.throws(() => writeAggregateDistCMake(root, [first, second]), /generated CMake content conflicts/);
});

// A multi-platform library as each runner stages it; nodeInputs are the node runners' jobs, each with the files it stages.
function assembleMultiPlatform(nodeInputs, wasiParts) {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-workspace-multi-'));
    const packagePath = 'examples/lib-prebuilt-matrix';
    const packageRoot = path.join(fixture, packagePath);
    fs.mkdirSync(packageRoot, { recursive: true });
    fs.writeFileSync(path.join(fixture, 'README.md'), '# Fixture\n');
    fs.writeFileSync(
        path.join(packageRoot, 'package.json'),
        `${JSON.stringify(
            {
                name: '@crossbind/example-lib-prebuilt-matrix',
                version: '9.9.9-beta.1',
                repository: 'https://github.com/crossbind/crossbind.git',
                scripts: { prepublishOnly: 'crossbind build' },
            },
            null,
            2,
        )}\n`,
    );
    fs.mkdirSync(path.join(fixture, 'releases', 'npm'), { recursive: true });
    fs.writeFileSync(path.join(fixture, 'releases', 'npm', 'VERSION'), '9.9.9-beta.1\n');
    const candidate = {
        name: '@crossbind/example-lib-prebuilt-matrix',
        version: '9.9.9-beta.1',
        path: packagePath,
        manifestPath: `${packagePath}/package.json`,
        channel: 'beta',
        npmDistTag: 'beta',
        prerelease: true,
        gitTag: '@crossbind/example-lib-prebuilt-matrix@9.9.9-beta.1',
        buildKind: 'multi-platform',
        prepublishOnly: 'crossbind build',
        localDependencies: {},
        runtimeLocalDependencies: [],
        reason: 'version-bump',
    };
    const plan = {
        schemaVersion: 1,
        gitCommit: COMMIT,
        channel: 'beta',
        trainVersion: '9.9.9-beta.1',
        packageCount: 1,
        publishOrder: [candidate.name],
        buildOrderByRunner: {
            linux: [],
            wasm: [],
            android: [],
            wasi: [],
            'linux-native': [],
            'linuxmusl-native': [],
            'win32-native': [],
            ios: [],
            macos: [],
            node: [],
            'node-macos': [],
        },
        linuxShards: ['wasm', 'android', 'wasi', 'linux-native', 'linuxmusl-native', 'win32-native'],
        multiPlatform: [candidate.name],
        packages: [candidate],
        workspacePackages: { [candidate.name]: { ...candidate, reason: null } },
    };
    const planPath = path.join(fixture, 'plan.json');
    fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`);
    const inputs = path.join(fixture, 'inputs');
    const targets = {
        wasm: ['wasm-wasm32-st-release'],
        android: ['android-arm64-v8a-mt-release'],
        wasi: ['wasi-wasm32-st-release'],
        ios: ['ios-iphoneos-mt-release'],
        macos: ['darwin-arm64-mt-release'],
        'linux-native': ['linux-x64-mt-release'],
        'linuxmusl-native': ['linuxmusl-x64-mt-release'],
        'win32-native': ['win32-x64-mt-release'],
    };
    for (const [runner, runnerTargets] of Object.entries(targets)) {
        const runnerRoot = path.join(inputs, runner);
        fs.mkdirSync(runnerRoot, { recursive: true });
        const parts = runner === 'wasi' && wasiParts ? wasiParts : [undefined];
        for (const [i, part] of parts.entries()) {
            const dir = i === 0 ? runnerRoot : path.join(inputs, `${runner}-${i}`);
            fs.mkdirSync(dir, { recursive: true });
            const manifest = { schemaVersion: 1, runner, part, gitCommit: COMMIT, artifacts: [], stagedMultiPlatform: i ? [] : [candidate.name] };
            fs.writeFileSync(path.join(dir, `build-${runner}.json`), JSON.stringify(manifest));
        }
        const prebuilt = path.join(runnerRoot, 'multi', runner, packagePath, 'dist', 'prebuilt');
        for (const target of runnerTargets) {
            fs.mkdirSync(path.join(prebuilt, target, 'lib'), { recursive: true });
            for (const name of libraryFiles(target).split(';')) fs.writeFileSync(path.join(prebuilt, target, 'lib', name), `${runner} ${target}`);
        }
        fs.writeFileSync(path.join(prebuilt, 'CMakeLists.txt'), libraryCMake(runnerTargets));
    }
    for (const { directory, runner, platform, files } of nodeInputs) {
        const runnerRoot = path.join(inputs, directory);
        fs.mkdirSync(runnerRoot, { recursive: true });
        fs.writeFileSync(
            path.join(runnerRoot, `build-${runner}.json`),
            `${JSON.stringify({ schemaVersion: 1, runner, ...(platform ? { platform } : {}), gitCommit: COMMIT, artifacts: [], stagedMultiPlatform: [candidate.name] })}\n`,
        );
        for (const file of files) {
            const staged = path.join(runnerRoot, 'multi', runner, packagePath, 'dist', file);
            fs.mkdirSync(path.dirname(staged), { recursive: true });
            fs.writeFileSync(staged, `${runner} ${file}`);
        }
    }
    const assembled = path.join(fixture, 'assembled');
    execFileSync(
        process.execPath,
        [
            path.join(ROOT, 'scripts/release/assemble-workspace-artifacts.mjs'),
            '--root',
            fixture,
            '--plan',
            planPath,
            '--input-root',
            inputs,
            '--artifact-dir',
            assembled,
        ],
        { cwd: ROOT, encoding: 'utf8' },
    );
    return { assembled };
}

test('multi-platform assembly merges exact outputs and regenerates one deterministic CMake host list', () => {
    // The node runners stage the library's addons, and one of them their loader and entry.
    const { assembled } = assembleMultiPlatform([
        { directory: 'node', runner: 'node', files: ['m.linux-x64.node', 'm.native.cjs', 'node/napi.mjs'] },
        { directory: 'node-macos', runner: 'node-macos', files: ['m.darwin-arm64.node'] },
    ]);
    const manifest = JSON.parse(fs.readFileSync(path.join(assembled, 'workspace-release-artifacts.json'), 'utf8'));
    const tarball = path.join(assembled, 'tarballs', manifest.artifacts[0].filename);
    const cmake = execFileSync('tar', ['-xOf', tarball, 'package/dist/prebuilt/CMakeLists.txt'], { encoding: 'utf8' });
    assert.equal(
        cmake,
        libraryCMake([
            'android-arm64-v8a-mt-release',
            'darwin-arm64-mt-release',
            'ios-iphoneos-mt-release',
            'linux-x64-mt-release',
            'linuxmusl-x64-mt-release',
            'wasi-wasm32-st-release',
            'wasm-wasm32-st-release',
            'win32-x64-mt-release',
        ]),
    );
    // Windows' tar ends each line of its list with CRLF.
    const packed = execFileSync('tar', ['-tzf', tarball], { encoding: 'utf8' }).split(/\r?\n/);
    for (const file of ['dist/m.darwin-arm64.node', 'dist/m.linux-x64.node', 'dist/m.native.cjs', 'dist/node/napi.mjs']) {
        assert.ok(packed.includes(`package/${file}`), `${file} is in the assembled package`);
    }
});

test('the ready-made Node packages built in a job per platform assemble into one package', () => {
    // The linux job builds every node addon of the multi-platform library and its loader; the others stage none of it.
    const { assembled } = assembleMultiPlatform([
        {
            directory: 'node-linux',
            runner: 'node',
            platform: 'linux',
            files: ['m.linux-x64.node', 'm.linuxmusl-x64.node', 'm.win32-x64.node', 'm.native.cjs', 'node/napi.mjs'],
        },
        { directory: 'node-linuxmusl', runner: 'node', platform: 'linuxmusl', files: [] },
        { directory: 'node-win32', runner: 'node', platform: 'win32', files: [] },
        { directory: 'node-macos', runner: 'node-macos', files: ['m.darwin-arm64.node'] },
    ]);
    const manifest = JSON.parse(fs.readFileSync(path.join(assembled, 'workspace-release-artifacts.json'), 'utf8'));
    const packed = execFileSync('tar', ['-tzf', path.join(assembled, 'tarballs', manifest.artifacts[0].filename)], { encoding: 'utf8' }).split(
        /\r?\n/,
    );
    for (const file of [
        'dist/m.linux-x64.node',
        'dist/m.linuxmusl-x64.node',
        'dist/m.win32-x64.node',
        'dist/m.darwin-arm64.node',
        'dist/m.native.cjs',
    ]) {
        assert.ok(packed.includes(`package/${file}`), `${file} is in the assembled package`);
    }
});

test('assembly requires both WASI parts exactly once, with the example staged by the library job alone', () => {
    const addons = [
        { directory: 'node', runner: 'node', files: ['m.linux-x64.node'] },
        { directory: 'node-macos', runner: 'node-macos', files: ['m.darwin-arm64.node'] },
    ];
    assert.throws(() => assembleMultiPlatform(addons, ['libraries']), /wasi jobs built libraries instead of commands, libraries/);
    assert.throws(() => assembleMultiPlatform(addons, ['libraries', 'libraries']), /wasi jobs built libraries, libraries instead/);
    assert.ok(assembleMultiPlatform(addons, ['libraries', 'commands']).assembled);
});

test('a train whose node jobs leave out a platform, or build one twice, is refused', () => {
    const linux = { directory: 'node-linux', runner: 'node', platform: 'linux', files: ['m.linux-x64.node'] };
    const macos = { directory: 'node-macos', runner: 'node-macos', files: ['m.darwin-arm64.node'] };
    assert.throws(() => assembleMultiPlatform([linux, macos]), /node jobs built linux instead of linux, linuxmusl, win32/);
    assert.throws(
        () => assembleMultiPlatform([linux, { directory: 'node-win32', runner: 'node', platform: 'win32', files: [] }, macos]),
        /node jobs built linux, win32 instead of linux, linuxmusl, win32/,
    );
    assert.throws(
        () =>
            assembleMultiPlatform([
                linux,
                { ...linux, directory: 'node-linux-again' },
                { directory: 'node-win32', runner: 'node', platform: 'win32', files: [] },
                macos,
            ]),
        /node jobs built linux, linux, win32 instead of linux, linuxmusl, win32/,
    );
});
