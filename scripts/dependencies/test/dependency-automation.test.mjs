import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { compareVersions, decodeProposal, encodeProposal } from '../dependency-lib.mjs';
import { applyWasiPins } from '../apply-dependency-update.mjs';
import { nativeShards } from '../native-plan.mjs';
import { changedDependencyUnits } from '../changed-units.mjs';
import {
    createDependencyPlan,
    dockerFrom,
    nativeTag,
    parseAndroidRepository,
    parseRustStableToml,
    planAndroid,
    planDebian,
} from '../plan-dependency-updates.mjs';
import { pullRequestMetadata } from '../render-dependency-pr.mjs';
import { dependencyPathAllowed } from '../validate-dependency-update.mjs';
import { TARGET_GROUPS } from '../target-groups.mjs';
import { nativeDependencyBuildOrder, nativeValidationSteps, validateNativeFamily, validateNativeTargets } from '../validate-native-family.mjs';
import { classifyBuild } from '../../release/workspace-release.mjs';
import gdal from '../../../extensions/gdal/base/index.js';
import openssl from '../../../extensions/openssl/base/index.js';
import sqlite from '../../../extensions/sqlite3/base/index.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
// A folder's path from root with forward slashes, as the expectations write it on every platform.
const relativeTo = (root, directory) => path.relative(root, directory).split(path.sep).join('/');
const workflowJob = (workflow, name) => workflow.split(/\n(?= {4}[a-z][a-z-]*:\n)/).find((block) => block.startsWith(`    ${name}:\n`)) ?? '';

test('native validation builds the workspace dependency closure in topological order', () => {
    const entry = (name, dependencies = {}) => ({ directory: name, manifest: { name, dependencies } });
    const packages = new Map([
        ['@crossbind/root', entry('@crossbind/root', { '@crossbind/middle': 'workspace:^', crossbind: 'workspace:^', external: '^1.0.0' })],
        ['@crossbind/middle', entry('@crossbind/middle', { '@crossbind/leaf': 'workspace:^' })],
        ['@crossbind/leaf', entry('@crossbind/leaf')],
    ]);
    assert.deepEqual(
        nativeDependencyBuildOrder('@crossbind/root', packages).map((candidate) => candidate.manifest.name),
        ['@crossbind/leaf', '@crossbind/middle', '@crossbind/root'],
    );
});

test('a target group builds each native package once, dependencies first, and packs only the changed families', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-native-group-'));
    const write = (directory, manifest) => {
        fs.mkdirSync(path.join(root, directory), { recursive: true });
        fs.writeFileSync(path.join(root, directory, 'package.json'), JSON.stringify(manifest));
    };
    const scripts = { prepublishOnly: 'crossbind build -p wasm' };
    write('extensions/zlib/base', { name: '@crossbind/extension-zlib' });
    write('extensions/zlib/wasm', { name: '@crossbind/extension-zlib-wasm', scripts, dependencies: { '@crossbind/extension-zlib': 'workspace:^' } });
    write('extensions/curl/base', { name: '@crossbind/extension-curl' });
    write('extensions/curl/wasm', {
        name: '@crossbind/extension-curl-wasm',
        scripts,
        dependencies: { '@crossbind/extension-curl': 'workspace:^', '@crossbind/extension-zlib-wasm': 'workspace:^' },
    });
    write('extensions/gdal/base', { name: '@crossbind/extension-gdal' });
    write('extensions/gdal/wasm', {
        name: '@crossbind/extension-gdal-wasm',
        scripts,
        dependencies: {
            '@crossbind/extension-gdal': 'workspace:^',
            '@crossbind/extension-curl-wasm': 'workspace:^',
            '@crossbind/extension-zlib-wasm': 'workspace:^',
        },
    });
    const steps = (families, targets) =>
        nativeValidationSteps(families, targets, root).map((step) => `${step.type} ${relativeTo(root, step.directory)}`);
    try {
        assert.deepEqual(steps(['curl', 'gdal', 'zlib'], ['wasm']), [
            'build extensions/zlib/wasm',
            'build extensions/curl/wasm',
            'pack extensions/curl/wasm',
            'build extensions/gdal/wasm',
            'pack extensions/gdal/wasm',
            'pack extensions/zlib/wasm',
        ]);
        // A dependency that did not change is built for its dependents but not packed.
        assert.deepEqual(steps(['gdal'], ['base', 'wasm']), [
            'pack extensions/gdal/base',
            'build extensions/zlib/wasm',
            'build extensions/curl/wasm',
            'build extensions/gdal/wasm',
            'pack extensions/gdal/wasm',
        ]);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test("the win32 group builds a port's Windows addons with their build script, after the port they link", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-native-addons-'));
    const write = (directory, manifest) => {
        fs.mkdirSync(path.join(root, directory), { recursive: true });
        fs.writeFileSync(path.join(root, directory, 'package.json'), JSON.stringify(manifest));
    };
    const port = (platform) => ({
        name: `@crossbind/extension-zlib-${platform}`,
        scripts: { prepublishOnly: 'crossbind build' },
        dependencies: { '@crossbind/extension-zlib': 'workspace:^' },
    });
    const addon = (arch) => ({
        name: `@crossbind/extension-zlib-standalone-napi-win32-${arch}`,
        scripts: { build: 'crossbind build && crossbind licenses --package' },
        devDependencies: { '@crossbind/extension-zlib-darwin': 'workspace:^', '@crossbind/extension-zlib-win32': 'workspace:^' },
    });
    write('extensions/zlib/base', { name: '@crossbind/extension-zlib' });
    write('extensions/zlib/darwin', port('darwin'));
    write('extensions/zlib/win32', port('win32'));
    write('extensions/zlib/standalone-napi-win32-x64', addon('x64'));
    write('extensions/zlib/standalone-napi-win32-arm64', addon('arm64'));
    try {
        const steps = nativeValidationSteps(['zlib'], TARGET_GROUPS.linux.win32, root);
        assert.deepEqual(
            steps.map((step) => [step.type, step.script, relativeTo(root, step.directory)].filter(Boolean).join(' ')),
            [
                'build prepublishOnly extensions/zlib/win32',
                'pack extensions/zlib/win32',
                'build build extensions/zlib/standalone-napi-win32-x64',
                'pack extensions/zlib/standalone-napi-win32-x64',
                'build build extensions/zlib/standalone-napi-win32-arm64',
                'pack extensions/zlib/standalone-napi-win32-arm64',
            ],
        );
        // Its ports are dev dependencies: it waits for the one this group builds, so a failed port skips its addons.
        for (const step of steps.filter((candidate) => candidate.type === 'build' && candidate.script === 'build')) {
            assert.deepEqual(step.requires, ['@crossbind/extension-zlib-win32']);
        }
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

// A throwaway extensions tree (zlib: base wasm linux; curl on zlib: base wasm; zstd: base wasm ios; empty: no
// packages; vite and app: crossbind's other extensions, app with a platform-named source folder) and a pnpm stand-in that logs "<directory> <subcommand>" and fails inside PNPM_FAIL_IN.
function nativeFixture() {
    const root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-native-fixture-')));
    const write = (directory, manifest) => {
        fs.mkdirSync(path.join(root, directory), { recursive: true });
        fs.writeFileSync(path.join(root, directory, 'package.json'), JSON.stringify(manifest));
    };
    const scripts = { prepublishOnly: 'crossbind build' };
    const on = (...names) => Object.fromEntries(names.map((name) => [name, 'workspace:^']));
    write('extensions/zlib/base', { name: '@crossbind/extension-zlib' });
    write('extensions/zlib/wasm', { name: '@crossbind/extension-zlib-wasm', scripts, dependencies: on('@crossbind/extension-zlib') });
    write('extensions/zlib/linux', { name: '@crossbind/extension-zlib-linux', scripts, dependencies: on('@crossbind/extension-zlib') });
    write('extensions/curl/base', { name: '@crossbind/extension-curl' });
    write('extensions/curl/wasm', {
        name: '@crossbind/extension-curl-wasm',
        scripts,
        dependencies: on('@crossbind/extension-curl', '@crossbind/extension-zlib-wasm'),
    });
    write('extensions/zstd/base', { name: '@crossbind/extension-zstd' });
    write('extensions/zstd/wasm', { name: '@crossbind/extension-zstd-wasm', scripts, dependencies: on('@crossbind/extension-zstd') });
    write('extensions/zstd/ios', { name: '@crossbind/extension-zstd-ios', scripts, dependencies: on('@crossbind/extension-zstd') });
    fs.writeFileSync(path.join(root, 'extensions/README.md'), '');
    fs.mkdirSync(path.join(root, 'extensions/empty'));
    fs.writeFileSync(path.join(root, 'extensions/empty/README.md'), '');
    write('extensions/vite', { name: '@crossbind/extension-vite' });
    write('extensions/app', { name: '@crossbind/extension-app' });
    fs.mkdirSync(path.join(root, 'extensions/app/android'));
    fs.writeFileSync(path.join(root, 'extensions/app/android/Host.java'), '');
    // A pnpm that logs the folder it runs in and its first argument, and fails in PNPM_FAIL_IN: a script with a launcher
    // for each platform, as pnpm itself is a .cmd on Windows.
    const bin = path.join(root, 'bin');
    fs.mkdirSync(bin);
    fs.writeFileSync(
        path.join(bin, 'pnpm.mjs'),
        [
            "import fs from 'node:fs';",
            "import path from 'node:path';",
            "const dir = path.relative(process.env.FIXTURE_ROOT, fs.realpathSync(process.cwd())).split(path.sep).join('/');",
            'fs.appendFileSync(process.env.PNPM_LOG, `${dir} ${process.argv[2]}\\n`);',
            'process.exitCode = dir === process.env.PNPM_FAIL_IN ? 1 : 0;',
        ].join('\n'),
    );
    fs.writeFileSync(path.join(bin, 'pnpm'), '#!/bin/sh\nexec node "$(dirname "$0")/pnpm.mjs" "$@"\n', { mode: 0o755 });
    fs.writeFileSync(path.join(bin, 'pnpm.cmd'), '@node "%~dp0pnpm.mjs" %*\r\n');
    const log = path.join(root, 'pnpm.log');
    return {
        root,
        env: { PATH: `${bin}${path.delimiter}${process.env.PATH}`, FIXTURE_ROOT: root, PNPM_LOG: log, PNPM_FAIL_IN: '' },
        calls: () => (fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n') : []),
        resetCalls: () => fs.rmSync(log, { force: true }),
        cleanup: () => fs.rmSync(root, { recursive: true, force: true }),
    };
}

test('the target groups follow the packages the changed families actually have', () => {
    const fixture = nativeFixture();
    const groups = (files) => {
        const units = changedDependencyUnits(files, fixture.root);
        return [units.linuxGroups.include.map((entry) => entry.group), units.macosGroups.include.map((entry) => entry.group)];
    };
    try {
        assert.deepEqual(groups(['extensions/zlib/base/build.mjs']), [['wasm', 'linux', 'base'], []]);
        assert.deepEqual(groups(['extensions/zstd/wasm/package.json']), [['wasm', 'base'], ['ios']]);
        assert.deepEqual(groups(['extensions/empty/README.md', 'extensions/README.md']), [[], []]);
        assert.deepEqual(groups(['extensions/vite/src/plugin.js', 'extensions/app/android/Host.java']), [[], []]);
        assert.deepEqual(changedDependencyUnits(['extensions/vite/package.json', 'extensions/zlib/base/build.mjs'], fixture.root).families, ['zlib']);
    } finally {
        fixture.cleanup();
    }
});

test('the bot gate runs every group for its family, and a failed build stops only what depends on it', () => {
    const fixture = nativeFixture();
    const saved = Object.fromEntries(Object.keys(fixture.env).map((key) => [key, process.env[key]]));
    Object.assign(process.env, fixture.env);
    try {
        validateNativeFamily('curl', 'linux', fixture.root);
        assert.deepEqual(fixture.calls(), [
            'extensions/zlib/wasm run',
            'extensions/curl/wasm run',
            'extensions/curl/wasm pack',
            'extensions/curl/base pack',
        ]);

        fixture.resetCalls();
        process.env.PNPM_FAIL_IN = 'extensions/zlib/wasm';
        assert.throws(() => validateNativeTargets(['curl', 'zlib', 'zstd'], ['wasm'], fixture.root), /@crossbind\/extension-zlib-wasm/);
        // curl needs the failed zlib build, zstd does not: zstd still builds and packs.
        assert.deepEqual(fixture.calls(), ['extensions/zlib/wasm run', 'extensions/zstd/wasm run', 'extensions/zstd/wasm pack']);

        assert.throws(() => validateNativeFamily('empty', 'linux', fixture.root), /no Linux native package/);
    } finally {
        for (const [key, value] of Object.entries(saved)) {
            if (value === undefined) delete process.env[key];
            else process.env[key] = value;
        }
        fixture.cleanup();
    }
});

test('the native validation CLI runs one target group and refuses unknown, unsafe or empty work before running pnpm', () => {
    const fixture = nativeFixture();
    const cli = (...args) =>
        spawnSync(process.execPath, [path.join(ROOT, 'scripts/dependencies/validate-native-family.mjs'), ...args], {
            encoding: 'utf8',
            env: { ...process.env, ...fixture.env, CROSSBIND_DEPENDENCY_ROOT: fixture.root },
        });
    try {
        assert.equal(cli('--families', 'zlib,zstd', '--platform', 'linux', '--group', 'wasm').status, 0);
        assert.deepEqual(fixture.calls(), [
            'extensions/zlib/wasm run',
            'extensions/zlib/wasm pack',
            'extensions/zstd/wasm run',
            'extensions/zstd/wasm pack',
        ]);
        fixture.resetCalls();
        const group = ['--families', 'curl,zstd', '--platform', 'linux', '--group', 'wasm', '--shard'];
        assert.equal(cli(...group, '@crossbind/extension-zlib-wasm').status, 0);
        assert.deepEqual(fixture.calls(), ['extensions/zlib/wasm run', 'extensions/curl/wasm run', 'extensions/curl/wasm pack']);
        fixture.resetCalls();
        for (const [args, message] of [
            [[...group, 'unknown'], /Unknown or empty native shard/],
            [['--families', 'zlib', '--platform', 'linux', '--group', '__proto__'], /Unknown linux target group: __proto__/],
            [['--families', 'zlib', '--platform', 'constructor', '--group', 'wasm'], /Unsupported native validation platform: constructor/],
            [['--families', '../extensions/zlib', '--platform', 'linux', '--group', 'wasm'], /native family is not safe/],
            [['--families', 'zlib', '--platform', 'linux', '--group', 'android'], /no linux android package was found/],
            [['--family', 'zlib', '--platform', 'linux'], /Missing --group/],
        ]) {
            const result = cli(...args);
            assert.equal(result.status, 1, args.join(' '));
            assert.match(result.stderr, message, args.join(' '));
        }
        assert.deepEqual(fixture.calls(), []);
    } finally {
        fixture.cleanup();
    }
});

test('the dependency PR workflow hands changed-units outputs and target groups to the matching native jobs', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/validate-dependency-pr.yml'), 'utf8');
    const units = fs.readFileSync(path.join(ROOT, 'scripts/dependencies/changed-units.mjs'), 'utf8');
    const job = (name) => workflowJob(workflow, name);
    const written = [...units.matchAll(/GITHUB_OUTPUT, `([a-z_]+)=/g)].map((match) => match[1]).sort();
    const mapped = [...job('changes').matchAll(/\n {12}([a-z_]+): \$\{\{ steps\.units\.outputs\.([a-z_]+) \}\}/g)];
    assert.deepEqual(mapped.map((match) => match[1]).sort(), written);
    assert.ok(mapped.every((match) => match[1] === match[2]));
    for (const platform of ['linux', 'macos']) {
        const block = job(`native-${platform}`);
        assert.match(block, new RegExp(`\\n {8}if: \\$\\{\\{ needs\\.changes\\.outputs\\.${platform}_group_count != '0' \\}\\}\\n`));
        assert.match(block, new RegExp(`\\n {12}matrix: \\$\\{\\{ fromJSON\\(needs\\.changes\\.outputs\\.${platform}_groups\\) \\}\\}\\n`));
        assert.match(block, /uses: \.\/\.github\/workflows\/validate-native-group\.yml/);
        assert.match(block, /families: \$\{\{ needs\.changes\.outputs\.families \}\}/);
        assert.match(block, /plan: \$\{\{ matrix\.plan \}\}/);
        assert.match(block, /group: \$\{\{ matrix\.group \}\}/);
        assert.ok(block.includes(`platform: ${platform}\n`));
    }
    const group = fs.readFileSync(path.join(ROOT, '.github/workflows/validate-native-group.yml'), 'utf8');
    for (const wave of ['branches', 'shared', 'consumers']) {
        assert.ok(workflowJob(group, wave).includes(`shard: \${{ fromJSON(inputs.plan).${wave} }}`));
    }
    assert.match(group, /--families "\$FAMILIES" --platform "\$PLATFORM" --group "\$GROUP" --shard "\$SHARD"/);
});

test("each Linux group's compiler cache comes from the release shard that builds its first target", () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/validate-dependency-pr.yml'), 'utf8');
    const shards = JSON.parse(/release-sccache-\$\{\{ fromJSON\('(\{[^']*\})'\)\[matrix\.group\] \}\}/.exec(workflow)?.[1] ?? '{}');
    assert.deepEqual(Object.keys(shards).sort(), Object.keys(TARGET_GROUPS.linux).sort());
    for (const [group, [target]] of Object.entries(TARGET_GROUPS.linux)) {
        const family = fs
            .readdirSync(path.join(ROOT, 'extensions'))
            .find((name) => fs.existsSync(path.join(ROOT, 'extensions', name, target, 'package.json')));
        const manifestPath = path.join(ROOT, 'extensions', family, target, 'package.json');
        const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
        assert.equal(shards[group], classifyBuild({ name: manifest.name, manifest, manifestPath, path: `extensions/${family}/${target}` }), group);
    }
});

test('on the real ports tree every target group builds each package once, dependencies first, and no package twice across groups', () => {
    const families = fs
        .readdirSync(path.join(ROOT, 'extensions'), { withFileTypes: true })
        .filter((entry) => fs.existsSync(path.join(ROOT, 'extensions', entry.name, 'base', 'package.json')))
        .map((entry) => entry.name)
        .sort();
    const builtBy = new Map();
    for (const [platform, groups] of Object.entries(TARGET_GROUPS)) {
        for (const [group, targets] of Object.entries(groups)) {
            const steps = nativeValidationSteps(families, targets, ROOT);
            const { waves, byShard } = nativeShards(steps);
            const scheduled = new Set();
            for (const wave of Object.values(waves)) {
                const completed = new Set(scheduled);
                for (const shard of wave) {
                    const local = new Set(completed);
                    for (const step of byShard.get(shard)) {
                        assert.ok(!scheduled.has(step), `duplicate ${step.name}`);
                        for (const dependency of step.requires) {
                            const build = steps.find((other) => other.type === 'build' && other.name === dependency);
                            if (build) assert.ok(local.has(build), `${step.name} needs ${dependency} on this runner or an earlier wave`);
                        }
                        scheduled.add(step);
                        local.add(step);
                    }
                }
            }
            assert.deepEqual(scheduled, new Set(steps));
            if (group !== 'base') assert.ok(waves.branches.length > 1);
            if (group === 'wasi') assert.ok(waves.consumers.length > 1);
            const builds = steps.filter((step) => step.type === 'build');
            const position = new Map(builds.map((step, index) => [step.name, index]));
            assert.equal(position.size, builds.length, `${platform}/${group} builds a package twice`);
            for (const [index, step] of builds.entries()) {
                for (const required of step.requires) {
                    assert.ok(!position.has(required) || position.get(required) < index, `${platform}/${group}: ${step.name} before ${required}`);
                }
                assert.ok(!builtBy.has(step.name), `${step.name} is built by both ${builtBy.get(step.name)} and ${platform}/${group}`);
                builtBy.set(step.name, `${platform}/${group}`);
            }
        }
    }
    assert.ok(builtBy.size > 0);
});

test("openssl's Windows addons link the system libraries its own build lists in libcrypto.pc", () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-openssl-pc-'));
    const flags = (pkg) => {
        const dir = path.join(root, pkg, 'dist/prebuilt', pkg === 'linux' ? 'linux-x64-mt-release' : 'win32-arm64-mt-release');
        return openssl().library.linkFlags({ dir, platform: pkg === 'linux' ? 'linux' : 'windows' });
    };
    const pc = (pkg, target, libs) => {
        const directory = path.join(root, pkg, 'dist/prebuilt', target, 'lib/pkgconfig');
        fs.mkdirSync(directory, { recursive: true });
        fs.writeFileSync(path.join(directory, 'libcrypto.pc'), `Name: OpenSSL-libcrypto\nLibs: -L\${libdir} -lcrypto\nLibs.private: ${libs}\n`);
    };
    // OpenSSL 4.0's list: 4.1.0 added -lbcrypt.
    pc('win32', 'win32-arm64-mt-release', '-lws2_32 -lgdi32 -lcrypt32');
    // Only Windows reads Libs.private for its system libraries.
    pc('linux', 'linux-x64-mt-release', '-ldl -pthread');
    try {
        assert.deepEqual(flags('win32'), ['-lws2_32', '-lgdi32', '-lcrypt32']);
        assert.deepEqual(flags('linux'), []);
        assert.deepEqual(flags('unbuilt'), []);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('native recipes use portable configure entrypoints and the generic WASI cross setup', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-configure-'));
    try {
        const source = path.join(root, 'source');
        fs.mkdirSync(source);
        const commands = [];
        const context = {
            source,
            work: path.join(root, 'work'),
            prefix: '/out',
            platform: 'wasi',
            threading: 'st',
            toolchain: { triple: 'x86_64-pc-linux-gnu' },
            run: (argv) => commands.push(argv),
            args: [],
        };
        openssl().library.recipe.build(context);
        assert.equal(commands[0][0], './Configure');
        commands.length = 0;
        const recipe = sqlite().library.recipe;
        recipe.build({ ...context, args: recipe.args(context) });
        assert.deepEqual(commands[0], ['./configure', '--disable-shared', '--host=x86_64-pc-linux-gnu', '--prefix=/out']);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('the GDAL iOS cross-build does not discover unused host Python bindings', () => {
    const params = gdal().library.recipe.args({ platform: 'ios', features: {}, deps: {} });
    assert.ok(params.includes('-DCMAKE_DISABLE_FIND_PACKAGE_Python=ON'));
    assert.ok(params.includes('-DBUILD_PYTHON_BINDINGS=OFF'));
});

test('version comparison orders patch, minor, major and prerelease values', () => {
    assert.equal(compareVersions('1.2.4', '1.2.3'), 1);
    assert.equal(compareVersions('1.3.0', '1.2.9'), 1);
    assert.equal(compareVersions('2.0.0', '1.99.99'), 1);
    assert.equal(compareVersions('2.0.0', '2.0.0-rc.1'), 1);
});

test('Docker FROM parsing keeps a tag and immutable digest together', () => {
    const digest = `sha256:${'a'.repeat(64)}`;
    assert.deepEqual(dockerFrom(`FROM node:24.20.0-trixie-slim@${digest} AS node\n`, 'node', 'node'), {
        tag: '24.20.0-trixie-slim',
        digest,
        full: `FROM node:24.20.0-trixie-slim@${digest} AS node`,
    });
});

test('Rust stable parsing is scoped to pkg.rust instead of another component', () => {
    const toml = '[pkg.cargo]\nversion = "1.99.0 (x)"\n[pkg.rust]\nversion = "1.98.1 (abc 2026-09-01)"\n';
    assert.equal(parseRustStableToml(toml), '1.98.1');
});

test('Android repository parsing keeps each stable NDK beside its published archive and checksum', () => {
    const ndk = (path, revision, url, sha1) => `
      <remotePackage path="${path}">
        <revision><major>${revision[0]}</major><minor>${revision[1]}</minor><micro>${revision[2]}</micro></revision>
        <archives><archive><host-os>linux</host-os><complete>
          <checksum type="sha-1">${sha1}</checksum>
          <url>${url}</url>
        </complete></archive></archives>
      </remotePackage>`;
    const parsed = parseAndroidRepository(
        ndk('ndk;27.3.13750724', [27, 3, 13750724], 'android-ndk-r27d-linux.zip', 'a'.repeat(40)) +
            ndk('ndk;30.0.16248370', [30, 0, 16248370], 'android-ndk-r30-linux.zip', 'b'.repeat(40)),
    );
    assert.deepEqual(
        parsed.ndks.map((entry) => entry.version),
        ['30.0.16248370', '27.3.13750724'],
    );
    assert.equal(parsed.ndks[0].file, 'android-ndk-r30-linux.zip');
    assert.equal(parsed.ndks[0].archiveRoot, 'android-ndk-r30');
    assert.equal(parsed.ndks[0].sha1, 'b'.repeat(40));
});

test('proposal encoding rejects identities that cannot become branch names', () => {
    const proposal = { id: 'native-zlib-1.3.3', kind: 'native', unit: 'zlib', current: '1.3.2', target: '1.3.3' };
    assert.deepEqual(decodeProposal(encodeProposal(proposal)), proposal);
    assert.throws(() => decodeProposal(Buffer.from(JSON.stringify({ ...proposal, id: '../escape' })).toString('base64url')), /not safe/);
});

test('proposal decoding validates every kind-specific field before any script trusts it', () => {
    const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
    const native = { id: 'native-zlib-1.3.3', kind: 'native', current: '1.3.2', target: '1.3.3' };
    assert.throws(() => decodeProposal(encode({ ...native, unit: '../escape' })), /native family is not safe/);
    assert.throws(() => decodeProposal(encode(native)), /native family/);
    assert.throws(() => decodeProposal(encode({ ...native, kind: 'plugin', unit: 'zlib' })), /unsupported proposal kind/);

    const toolchain = { id: 'toolchain-rust-1.98.1', kind: 'toolchain', component: 'rust', current: '1.98.0', target: '1.98.1' };
    assert.deepEqual(decodeProposal(encodeProposal(toolchain)), toolchain);
    assert.throws(() => decodeProposal(encode({ ...toolchain, component: 'android-ndk-major' })), /unsupported toolchain component/);
    assert.throws(() => decodeProposal(encode({ ...toolchain, component: undefined })), /unsupported toolchain component/);

    assert.throws(() => decodeProposal(encode({ ...toolchain, component: 'android-command-line-tools' })), /unsupported toolchain component/);

    const androidNdk = {
        ...toolchain,
        id: 'toolchain-android-ndk-30.0.16248370',
        component: 'android-ndk',
        current: '27.3.13750724',
        target: '30.0.16248370',
        archiveRoot: 'android-ndk-r30',
    };
    assert.throws(() => decodeProposal(encode({ ...androidNdk, archive: 'evil.zip', sha1: 'a'.repeat(40) })), /archive metadata/);
    assert.throws(() => decodeProposal(encode({ ...androidNdk, archive: 'android-ndk-r30-linux.zip', sha1: 'nope' })), /archive metadata/);
    assert.throws(
        () => decodeProposal(encode({ ...androidNdk, archive: 'android-ndk-r30-linux.zip', sha1: 'a'.repeat(40), archiveRoot: '../escape' })),
        /archive metadata/,
    );
    const validNdk = { ...androidNdk, archive: 'android-ndk-r30-linux.zip', sha1: 'a'.repeat(40) };
    assert.deepEqual(decodeProposal(encodeProposal(validNdk)), validNdk);

    const emscripten = { ...toolchain, id: 'toolchain-emscripten-6.0.10', component: 'emscripten', current: '6.0.9', target: '6.0.10' };
    assert.throws(() => decodeProposal(encode({ ...emscripten, forkRevision: 'main', embindSha256: 'b'.repeat(64) })), /fork revision/);
    const validEmscripten = { ...emscripten, forkRevision: 'c'.repeat(40), embindSha256: 'b'.repeat(64) };
    assert.deepEqual(decodeProposal(encodeProposal(validEmscripten)), validEmscripten);
});

test('native tags are derived from a reviewed identity without duplicating versions', () => {
    assert.equal(nativeTag({ tag: 'curl-{versionUnderscore}' }, '8.22.0'), 'curl-8_22_0');
    assert.equal(nativeTag({ tag: 'v{version}' }, '1.3.2'), 'v1.3.2');
});

test('the SWIG watcher follows the reviewed fork branch rather than an assumed default', () => {
    const policy = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/dependencies/update-policy.json'), 'utf8'));
    assert.equal(policy.toolchains.swig.repository, 'crossbind/swig');
    assert.equal(policy.toolchains.swig.branch, 'add-embind-support');
});

test('native planning selects one coherent PR per outdated family', async () => {
    const plan = await createDependencyPlan({
        dependencies: {
            skipNativeSecurity: true,
            skipToolchains: true,
            nativeInventory: {
                rows: [
                    {
                        package: '@crossbind/extension-zlib',
                        library: 'zlib',
                        nativeVersion: '1.3.2',
                        latestVersion: '1.3.3',
                        status: 'outdated',
                        path: 'extensions/zlib/base/package.json',
                        homepage: 'https://zlib.net/',
                    },
                    {
                        package: '@crossbind/extension-zlib-ios',
                        library: 'zlib',
                        nativeVersion: '1.3.2',
                        latestVersion: '1.3.3',
                        status: 'outdated',
                        path: 'extensions/zlib/ios/package.json',
                        homepage: 'https://zlib.net/',
                    },
                ],
            },
        },
    });
    assert.equal(plan.selected.length, 1);
    assert.equal(plan.selected[0].unit, 'zlib');
    assert.equal(plan.selected[0].macos, true);
});

test('native security priority requires an affected current commit and a checked clean target', async () => {
    const currentCommit = 'a'.repeat(40);
    const targetCommit = 'b'.repeat(40);
    const plan = await createDependencyPlan({
        dependencies: {
            skipToolchains: true,
            nativeInventory: {
                rows: [
                    {
                        package: '@crossbind/extension-curl',
                        library: 'curl',
                        nativeVersion: '8.21.0',
                        latestVersion: '8.22.0',
                        status: 'outdated',
                        path: 'extensions/curl/base/package.json',
                        homepage: 'https://curl.se/',
                    },
                ],
            },
            githubCommitForRef: async (repository, ref) => {
                assert.equal(repository, 'curl/curl');
                return ref.endsWith('curl-8_21_0') ? currentCommit : targetCommit;
            },
            osvCommitVulnerabilities: async (commit) => (commit === currentCommit ? [{ id: 'OSV-TEST-1' }] : []),
        },
    });
    assert.equal(plan.selected.length, 1);
    assert.equal(plan.selected[0].risk, 'security');
    assert.deepEqual(plan.selected[0].advisories, ['OSV-TEST-1']);
});

test('native security fails closed when the proposed target commit is also affected', async () => {
    const plan = await createDependencyPlan({
        dependencies: {
            skipToolchains: true,
            nativeInventory: {
                rows: [
                    {
                        package: '@crossbind/extension-curl',
                        library: 'curl',
                        nativeVersion: '8.21.0',
                        latestVersion: '8.22.0',
                        status: 'outdated',
                        path: 'extensions/curl/base/package.json',
                        homepage: 'https://curl.se/',
                    },
                ],
            },
            githubCommitForRef: async (repository, ref) => (ref.endsWith('curl-8_21_0') ? 'a'.repeat(40) : 'b'.repeat(40)),
            osvCommitVulnerabilities: async () => [{ id: 'OSV-TEST-2' }],
        },
    });
    assert.equal(plan.selected.length, 0);
    assert.match(plan.blockers[0].reason, /No checked clean target is available/);
});

test('native security counts what the recipe patches fix, by id or alias, and blocks only on the rest', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-plan-patches-'));
    const recipe = (library, advisories) => {
        fs.mkdirSync(path.join(root, 'extensions', library, 'base'), { recursive: true });
        fs.writeFileSync(
            path.join(root, 'extensions', library, 'base', 'build.mjs'),
            `export default { patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ${JSON.stringify(advisories)} }] };\n`,
        );
    };
    const row = (library, nativeVersion) => ({
        package: `@crossbind/extension-${library}`,
        library,
        nativeVersion,
        latestVersion: nativeVersion,
        status: 'up-to-date',
        path: `extensions/${library}/base/package.json`,
        homepage: `https://example.invalid/${library}`,
    });
    try {
        recipe('zlib', ['CVE-TEST-1', 'GHSA-test']);
        recipe('expat', ['CVE-TEST-3']);
        const plan = await createDependencyPlan({
            root,
            dependencies: {
                skipToolchains: true,
                nativeInventory: { rows: [row('zlib', '1.3.2'), row('expat', '2.9.0')] },
                githubCommitForRef: async (repository) => (repository === 'madler/zlib' ? 'a'.repeat(40) : 'b'.repeat(40)),
                osvCommitVulnerabilities: async (commit) =>
                    commit === 'a'.repeat(40)
                        ? [{ id: 'CVE-TEST-1' }, { id: 'OSV-TEST-2', aliases: ['GHSA-test'] }]
                        : [{ id: 'CVE-TEST-3' }, { id: 'CVE-TEST-4' }],
            },
        });
        assert.deepEqual(plan.errors, []);
        assert.deepEqual(
            plan.notices.map((notice) => [notice.component, notice.target]),
            [['native-security-zlib', 'patched']],
        );
        assert.match(plan.notices[0].reason, /CVE-TEST-1, OSV-TEST-2/);
        assert.deepEqual(
            plan.blockers.map((blocker) => blocker.component),
            ['native-security-expat'],
        );
        assert.match(plan.blockers[0].reason, /affected: CVE-TEST-4\./);
        assert.match(plan.blockers[0].reason, /patches fix CVE-TEST-3/);
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('a family whose recipe carries patches is updated by hand, since the gate cannot drop a patch the release includes', async () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-plan-patched-update-'));
    const recipe = (library, advisories) => {
        fs.mkdirSync(path.join(root, 'extensions', library, 'base'), { recursive: true });
        fs.writeFileSync(
            path.join(root, 'extensions', library, 'base', 'build.mjs'),
            `export default { patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ${JSON.stringify(advisories)} }] };\n`,
        );
    };
    const row = (library, nativeVersion, latestVersion) => ({
        package: `@crossbind/extension-${library}`,
        library,
        nativeVersion,
        latestVersion,
        status: 'outdated',
        path: `extensions/${library}/base/package.json`,
        homepage: `https://example.invalid/${library}`,
    });
    try {
        recipe('zlib', ['CVE-TEST-1']);
        recipe('expat', ['CVE-TEST-3']);
        const current = { 'tags/v1.3.2': 'a'.repeat(40), 'tags/R_2_9_0': 'b'.repeat(40) };
        const plan = await createDependencyPlan({
            root,
            dependencies: {
                skipToolchains: true,
                nativeInventory: { rows: [row('zlib', '1.3.2', '1.3.3'), row('expat', '2.9.0', '2.9.1')] },
                githubCommitForRef: async (repository, ref) => current[ref] ?? 'c'.repeat(40),
                osvCommitVulnerabilities: async (commit) => {
                    if (commit === 'a'.repeat(40)) return [{ id: 'CVE-TEST-1' }];
                    if (commit === 'b'.repeat(40)) return [{ id: 'CVE-TEST-3' }, { id: 'CVE-TEST-4' }];
                    return [];
                },
            },
        });
        assert.deepEqual(plan.errors, []);
        assert.deepEqual(plan.selected, []);
        const blockers = Object.fromEntries(plan.blockers.map((blocker) => [blocker.component, blocker]));
        assert.deepEqual(Object.keys(blockers).sort(), ['native-expat', 'native-security-expat', 'native-zlib']);
        assert.equal(blockers['native-zlib'].target, '1.3.3');
        assert.match(blockers['native-zlib'].reason, /patches.*manual/);
        assert.match(blockers['native-security-expat'].reason, /affected: CVE-TEST-4\. Updating to 2\.9\.1 is manual/);
        assert.deepEqual(
            plan.notices.map((notice) => [notice.component, notice.target, notice.sourceUrl]),
            [['native-security-zlib', 'patched', 'https://osv.dev/list?q=CVE-TEST-1']],
        );
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('a reviewed manual library stands as a notice instead of blocking every run', async () => {
    const plan = await createDependencyPlan({
        dependencies: {
            skipToolchains: true,
            nativeInventory: {
                rows: [
                    {
                        package: '@crossbind/extension-iconv',
                        library: 'iconv',
                        nativeVersion: '1.19',
                        latestVersion: '1.20',
                        status: 'outdated',
                        path: 'extensions/iconv/base/package.json',
                        homepage: 'https://www.gnu.org/software/libiconv/',
                    },
                ],
            },
        },
    });
    assert.equal(plan.selected.length, 0);
    assert.deepEqual(plan.blockers, []);
    assert.deepEqual(plan.errors, []);
    assert.equal(plan.notices[0].component, 'native-security-iconv');
});

test('a library with no reviewed commit identity blocks until one is configured', async () => {
    const plan = await createDependencyPlan({
        dependencies: {
            skipToolchains: true,
            nativeInventory: {
                rows: [
                    {
                        package: '@crossbind/extension-freetype',
                        library: 'freetype',
                        nativeVersion: '2.13.3',
                        latestVersion: '2.14.0',
                        status: 'outdated',
                        path: 'extensions/freetype/base/package.json',
                        homepage: 'https://freetype.org/',
                    },
                ],
            },
        },
    });
    assert.equal(plan.selected.length, 0);
    assert.deepEqual(plan.notices, []);
    assert.equal(plan.blockers[0].component, 'native-security-freetype');
});

test('an unreviewed NDK major stands as a notice instead of blocking every run', async () => {
    const ndk = (path, revision, url, sha1) => `
      <remotePackage path="${path}">
        <revision><major>${revision[0]}</major><minor>${revision[1]}</minor><micro>${revision[2]}</micro></revision>
        <archives><archive><host-os>linux</host-os><complete>
          <checksum type="sha-1">${sha1}</checksum>
          <url>${url}</url>
        </complete></archive></archives>
      </remotePackage>`;
    const xml =
        ndk('ndk;27.3.13750724', [27, 3, 13750724], 'android-ndk-r27d-linux.zip', 'a'.repeat(40)) +
        ndk('ndk;30.0.16248370', [30, 0, 16248370], 'android-ndk-r30-linux.zip', 'b'.repeat(40));
    const proposals = [];
    const notices = [];
    await planAndroid(ROOT, { repositoryXml: 'https://example.invalid/repository2-3.xml', ndkTrackMajor: 27 }, proposals, notices, {
        fetchText: async () => xml,
    });
    assert.equal(notices[0].component, 'android-ndk-major');
    assert.equal(notices[0].target, '30.0.16248370');
});

test('an NDK bump touches the Android image alone: the pages read the NDK of the pinned images', () => {
    const ndk = { kind: 'toolchain', component: 'android-ndk', current: '27.3.13750724', target: '30.0.16248370' };
    assert.equal(dependencyPathAllowed(ndk, 'tooling/docker/android.Dockerfile'), true);
    assert.equal(dependencyPathAllowed(ndk, 'landing/src/reference/pages/config/build-state.js'), false);
    assert.equal(dependencyPathAllowed(ndk, 'core/crossbind/src/bin.js'), false);
    // The CLI names ndk/current, so a bump has no reason to touch it.
    assert.equal(dependencyPathAllowed(ndk, 'core/crossbind/src/actions/run.js'), false);
});

test('the Debian base moves by digest because its tag never does', async () => {
    const target = `sha256:${'b'.repeat(64)}`;
    const proposals = [];
    await planDebian(ROOT, { dockerImage: 'debian' }, proposals, { dockerHubDigest: async () => target });
    assert.equal(proposals[0].component, 'debian');
    assert.equal(proposals[0].valueType, 'digest');
    assert.equal(proposals[0].target, target);
    assert.equal(proposals[0].risk, 'digest');
    assert.match(proposals[0].current, /^sha256:[0-9a-f]{64}$/);
});

test('an unchanged Debian digest proposes nothing', async () => {
    const proposals = [];
    const current = /^FROM debian:[^@]+@(sha256:[0-9a-f]{64})/m.exec(fs.readFileSync(path.join(ROOT, 'tooling/docker/base.Dockerfile'), 'utf8'))[1];
    await planDebian(ROOT, { dockerImage: 'debian' }, proposals, { dockerHubDigest: async () => current });
    assert.deepEqual(proposals, []);
});

test('a digest proposal is rejected unless both ends are real digests', () => {
    const encode = (value) => Buffer.from(JSON.stringify(value)).toString('base64url');
    const debian = {
        id: 'toolchain-debian-abc123',
        kind: 'toolchain',
        component: 'debian',
        valueType: 'digest',
        current: `sha256:${'a'.repeat(64)}`,
        target: `sha256:${'b'.repeat(64)}`,
    };
    assert.deepEqual(decodeProposal(encodeProposal(debian)), debian);
    assert.throws(() => decodeProposal(encode({ ...debian, target: 'trixie-slim' })), /image digests/);
    assert.throws(() => decodeProposal(encode({ ...debian, current: 'latest' })), /image digests/);
});

test('a Debian refresh may touch only the files that pin it', () => {
    const debian = { kind: 'toolchain', component: 'debian', current: 'a', target: 'b' };
    assert.equal(dependencyPathAllowed(debian, 'tooling/docker/base.Dockerfile'), true);
    assert.equal(dependencyPathAllowed(debian, 'tooling/docker/linux.Dockerfile'), true);
    assert.equal(dependencyPathAllowed(debian, 'tooling/docker/web.Dockerfile'), false);
    assert.equal(dependencyPathAllowed(debian, '.nvmrc'), false);
});

test('a Debian refresh moves every Dockerfile that pins the digest', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-debian-digest-'));
    const currentDigest = `sha256:${'a'.repeat(64)}`;
    const targetDigest = `sha256:${'b'.repeat(64)}`;
    try {
        fs.mkdirSync(path.join(root, 'tooling/docker'), { recursive: true });
        fs.writeFileSync(path.join(root, 'tooling/docker/base.Dockerfile'), `FROM debian:trixie-slim@${currentDigest} AS os\n`);
        fs.writeFileSync(
            path.join(root, 'tooling/docker/linux.Dockerfile'),
            `FROM --platform=$BUILDPLATFORM debian:trixie-slim@${currentDigest} AS sysroots\n`,
        );
        const proposal = encodeProposal({
            id: 'toolchain-debian-bbbbbbbbbbbb',
            kind: 'toolchain',
            component: 'debian',
            valueType: 'digest',
            current: currentDigest,
            target: targetDigest,
        });
        execFileSync(process.execPath, [path.join(ROOT, 'scripts/dependencies/apply-dependency-update.mjs'), '--proposal', proposal], {
            cwd: root,
            env: { ...process.env, CROSSBIND_DEPENDENCY_ROOT: root },
        });
        for (const file of ['base.Dockerfile', 'linux.Dockerfile']) {
            const text = fs.readFileSync(path.join(root, 'tooling/docker', file), 'utf8');
            assert.match(text, new RegExp(targetDigest), file);
            assert.doesNotMatch(text, new RegExp(currentDigest), file);
        }
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('a wasi-sdk update keeps unchanged licenses and moves the image, Linux probe and license sources together', () => {
    const web = 'tooling/docker/web.Dockerfile';
    const linux = '.github/workflows/build-linux.yml';
    const licenses = 'tooling/docker/licenses-README.md';
    const files = Object.fromEntries([web, linux, licenses].map((file) => [file, fs.readFileSync(path.join(ROOT, file), 'utf8')]));
    const current = /^ARG WASI_SDK_VERSION=(\d+)$/m.exec(files[web])[1];
    const target = String(Number(current) + 1);
    const hashes = Object.fromEntries([...files[web].matchAll(/"([0-9a-f]{64}) {2}([\w.-]+LICENSE[\w.-]*)"/g)].map(([, hash, name]) => [name, hash]));
    assert.ok(hashes['wasi-sdk-LICENSE']);
    const metadata = {
        arm64: 'a'.repeat(64),
        x86_64: 'b'.repeat(64),
        llvm: 'c'.repeat(40),
        wasiLibc: 'd'.repeat(40),
        licenses: { ...hashes, 'llvm-LICENSE.TXT': 'e'.repeat(64) },
    };
    const update = (file, transform) => {
        files[file] = transform(files[file]);
    };
    applyWasiPins({ current, target }, metadata, update);
    assert.ok(files[web].includes(`ARG WASI_SDK_VERSION=${target}\n`));
    for (const pin of [metadata.arm64, metadata.x86_64, metadata.llvm, metadata.wasiLibc]) assert.ok(files[web].includes(pin));
    for (const [name, hash] of Object.entries(metadata.licenses)) assert.ok(files[web].includes(`"${hash}  ${name}"`));
    assert.ok(files[linux].includes(`/wasi-sdk-${target}/wasi-sdk-${target}.0-x86_64-linux.tar.gz`));
    assert.ok(files[linux].includes(`runner.temp }}/wasi-sdk-${target}.0-x86_64-linux`));
    assert.ok(files[linux].includes(`"${metadata.x86_64}  $RUNNER_TEMP/wasi-sdk.tar.gz"`));
    for (const pin of [`wasi-sdk-${target}`, metadata.llvm.slice(0, 12), metadata.wasiLibc.slice(0, 12)]) assert.ok(files[licenses].includes(pin));
});

test('a wasi-sdk update rejects missing, duplicate and malformed license pins even for unchanged licenses', () => {
    const web = fs.readFileSync(path.join(ROOT, 'tooling/docker/web.Dockerfile'), 'utf8');
    const current = /^ARG WASI_SDK_VERSION=(\d+)$/m.exec(web)[1];
    const pin = /"([0-9a-f]{64}) {2}wasi-sdk-LICENSE"/.exec(web);
    const apply = (text, hash) => {
        const metadata = { arm64: 'a'.repeat(64), x86_64: 'b'.repeat(64), llvm: 'c'.repeat(40), wasiLibc: 'd'.repeat(40) };
        const licenses = { 'wasi-sdk-LICENSE': hash };
        applyWasiPins({ current, target: String(Number(current) + 1) }, { ...metadata, licenses }, (_, transform) => transform(text));
    };
    assert.throws(() => apply(web.replace(pin[0], ''), pin[1]), /wasi-sdk-LICENSE license hash: expected exactly one match, found 0/);
    assert.throws(() => apply(web + pin[0], pin[1]), /wasi-sdk-LICENSE license hash: expected exactly one match, found 2/);
    assert.throws(() => apply(web, 'invalid'), /wasi-sdk-LICENSE: invalid generated SHA-256/);
});

test('proposal changed-file policies reject unrelated files', () => {
    const node = { kind: 'toolchain', component: 'node', current: '24.20.0', target: '24.20.1' };
    assert.equal(dependencyPathAllowed(node, '.nvmrc'), true);
    assert.equal(dependencyPathAllowed(node, 'core/crossbind/src/bin.js'), false);
    assert.equal(dependencyPathAllowed(node, 'core/crossbind/package.json'), false);

    const nodeMajor = { ...node, target: '26.0.0' };
    assert.equal(dependencyPathAllowed(nodeMajor, 'core/crossbind/package.json'), true);
    assert.equal(dependencyPathAllowed(nodeMajor, 'core/crossbind/src/bin.js'), false);

    assert.equal(dependencyPathAllowed({ kind: 'native', unit: 'zlib' }, 'extensions/zlib/ios/package.json'), true);
    assert.equal(dependencyPathAllowed({ kind: 'native', unit: 'zlib' }, 'extensions/curl/base/package.json'), false);
    assert.equal(dependencyPathAllowed({ kind: 'native', unit: 'zlib' }, 'agents/skills/crossbind/references/ports.json'), true);
    assert.equal(dependencyPathAllowed({ kind: 'native', unit: 'zlib' }, 'agents/skills/crossbind/references/manifest.json'), true);
    assert.equal(dependencyPathAllowed({ kind: 'native', unit: 'zlib' }, 'agents/skills/crossbind/SKILL.md'), false);
});

test('a Node digest-only proposal updates only the exact Docker base reference', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-node-digest-'));
    const currentDigest = `sha256:${'a'.repeat(64)}`;
    const targetDigest = `sha256:${'b'.repeat(64)}`;
    try {
        fs.mkdirSync(path.join(root, 'tooling/docker'), { recursive: true });
        fs.mkdirSync(path.join(root, 'docs/playbooks'), { recursive: true });
        fs.writeFileSync(path.join(root, '.nvmrc'), '24.20.0\n');
        fs.writeFileSync(path.join(root, 'tooling/docker/base.Dockerfile'), `FROM node:24.20.0-trixie-slim@${currentDigest} AS node\n`);
        fs.writeFileSync(path.join(root, 'tooling/docker/licenses-README.md'), 'node:24.20.0-trixie-slim\n');
        fs.writeFileSync(path.join(root, 'docs/playbooks/releasing-crossbind.md'), 'Node 24.20.0 LTS\n');
        const proposal = encodeProposal({
            id: 'toolchain-node-24.20.0-digest',
            kind: 'toolchain',
            component: 'node',
            current: '24.20.0',
            target: '24.20.0',
            currentDigest,
            targetDigest,
            targetTag: '24.20.0-trixie-slim',
        });
        execFileSync(process.execPath, [path.join(ROOT, 'scripts/dependencies/apply-dependency-update.mjs'), '--proposal', proposal], {
            cwd: root,
            env: { ...process.env, CROSSBIND_DEPENDENCY_ROOT: root },
        });
        assert.match(fs.readFileSync(path.join(root, 'tooling/docker/base.Dockerfile'), 'utf8'), new RegExp(targetDigest));
        assert.equal(fs.readFileSync(path.join(root, '.nvmrc'), 'utf8'), '24.20.0\n');
        assert.equal(fs.readFileSync(path.join(root, 'tooling/docker/licenses-README.md'), 'utf8'), 'node:24.20.0-trixie-slim\n');
    } finally {
        fs.rmSync(root, { recursive: true, force: true });
    }
});

test('generated dependency PRs are draft-reviewable release-neutral changes', () => {
    const metadata = pullRequestMetadata({
        id: 'native-zlib-1.3.3',
        kind: 'native',
        unit: 'zlib',
        current: '1.3.2',
        target: '1.3.3',
        risk: 'patch',
        reason: 'new-upstream-stable',
        macos: true,
    });
    assert.equal(metadata.branch, 'chore/extension-zlib/update-zlib-to-1.3.3');
    assert.match(metadata.title, /^chore\(extension-zlib\):/);
    assert.match(metadata.body, /does not publish packages or images/);
});

test('pull-request validation derives native families and toolchain impact from paths', () => {
    const units = changedDependencyUnits(['extensions/zlib/base/build.mjs', 'extensions/zlib/wasm/package.json', 'tooling/docker/base.Dockerfile']);
    assert.equal(units.toolchain, 'build');
    assert.deepEqual(units.families, ['zlib']);
    assert.deepEqual(
        units.linuxGroups.include.map((entry) => entry.group),
        Object.keys(TARGET_GROUPS.linux),
    );
    assert.deepEqual(
        units.macosGroups.include.map((entry) => entry.group),
        ['ios', 'darwin'],
    );
    const toolchainOnly = changedDependencyUnits(['tooling/docker/base.Dockerfile']);
    assert.deepEqual(toolchainOnly.families, []);
    assert.deepEqual(toolchainOnly.linuxGroups.include, []);
    assert.deepEqual(toolchainOnly.macosGroups.include, []);
});

test('a change to the CLI that drives the images is checked on the pinned images, without a rebuild', () => {
    for (const file of [
        'core/crossbind/src/actions/run.js',
        'extensions/linux/index.js',
        'extensions/linuxmusl/index.js',
        'extensions/windows/index.js',
        'core/crossbind/src/run/step.js',
        'extensions/docker/index.js',
        'extensions/docker-exec/index.js',
        '.github/workflows/build-linux.yml',
    ]) {
        assert.equal(changedDependencyUnits([file]).toolchain, 'pinned', file);
    }
    assert.equal(changedDependencyUnits(['core/crossbind/src/actions/run.js', 'tooling/docker/base.Dockerfile']).toolchain, 'build');
});

test('shared Trivy setup changes select toolchain validation', () => {
    assert.equal(changedDependencyUnits(['.github/actions/setup-trivy/action.yml']).toolchain, 'build');
    assert.equal(changedDependencyUnits(['.github/actions/unrelated/action.yml']).toolchain, '');
});

test("the Node version the images must carry and the toolchain gate's own workflow rebuild the family", () => {
    assert.equal(changedDependencyUnits(['.nvmrc']).toolchain, 'build');
    assert.equal(changedDependencyUnits(['.github/workflows/validate-dependency-pr.yml']).toolchain, 'build');
});

test('docker docs that no image copies do not select toolchain validation', () => {
    assert.equal(changedDependencyUnits(['tooling/docker/CHANGELOG.md', 'tooling/docker/README.md']).toolchain, '');
    assert.equal(changedDependencyUnits(['tooling/docker/licenses-README.md']).toolchain, 'build');
});

// The *_IMAGE arguments a Dockerfile's target starts from: those its stage and every stage it reaches by FROM or
// COPY --from name, as BuildKit builds no other.
function imagesOfTarget(dockerfile, target) {
    const stages = new Map();
    let stage = null;
    for (const line of dockerfile.split('\n')) {
        const from = /^FROM (?:--platform=\S+ )?(\S+)(?: AS (\S+))?$/.exec(line);
        if (from) {
            stage = { base: from[1], copies: [] };
            if (from[2]) stages.set(from[2], stage);
        } else if (stage) {
            stage.copies.push(...[...line.matchAll(/--from=(\S+)/g)].map((match) => match[1]));
        }
    }
    const images = new Set();
    const seen = new Set();
    const walk = (name) => {
        if (seen.has(name) || !stages.has(name)) return;
        seen.add(name);
        const { base, copies } = stages.get(name);
        const argument = /^\$\{([A-Z_]+_IMAGE)\}$/.exec(base)?.[1];
        if (argument) images.add(argument);
        [base, ...copies].forEach(walk);
    };
    walk(target);
    return images;
}

test('the toolchain gate builds, smoke-tests and scans each image of the family in a job of its own', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/validate-dependency-pr.yml'), 'utf8');
    const smoke = fs.readFileSync(path.join(ROOT, 'scripts/smoke-images.js'), 'utf8');
    const { scripts } = JSON.parse(fs.readFileSync(path.join(ROOT, 'tooling/docker/package.json'), 'utf8'));
    const build = workflowJob(workflow, 'toolchain');
    const smokeEntries = [
        ...smoke.matchAll(
            /\{\s*name: '([a-z-]+)',\s*ref: refFor\('\1', '([^']+)'\),\s*arch: 'amd64',?(?:\s*rust: refFor\('rust-[a-z]+', '([^']+)'\))?/g,
        ),
    ];
    const smokeTags = Object.fromEntries(smokeEntries.map((match) => [match[1], match[2]]));
    const smokeTools = Object.fromEntries(smokeEntries.filter((match) => match[3]).map((match) => [match[1], match[3]]));
    const legs = [...build.matchAll(/- image: ([a-z-]+)\n\s+builds: ([^\n]+)\n\s+tag: ([^\n]+)\n/g)].map((match) => ({
        image: match[1],
        builds: match[2].split(' '),
        tag: match[3],
    }));
    const tagOf = (script) => / -t (\S+)/.exec(scripts[script] ?? '')?.[1];
    assert.deepEqual(legs.map((leg) => leg.image).sort(), Object.keys(smokeTags).sort());
    for (const leg of legs) {
        assert.equal(leg.tag, smokeTags[leg.image], `${leg.image}: the job scans what the smoke test checks`);
        assert.equal(tagOf(leg.builds.at(-1)), leg.tag, `${leg.image}: the last build makes the image the job tests`);
        if (smokeTools[leg.image]) {
            assert.ok(leg.builds.map(tagOf).includes(smokeTools[leg.image]), `${leg.image}: the job builds the Rust tool image its smoke mounts`);
        }
        leg.builds.forEach((script, index) => {
            assert.ok(scripts[script], `${leg.image}: tooling/docker has no ${script} script`);
            const made = leg.builds.slice(0, index).map(tagOf);
            const dockerfile = fs.readFileSync(path.join(ROOT, 'tooling/docker', / -f (\S+)/.exec(scripts[script])[1]), 'utf8');
            const used = imagesOfTarget(dockerfile, / --target (\S+)/.exec(scripts[script])[1]);
            for (const [, name, fallback] of dockerfile.matchAll(/^ARG ([A-Z_]+_IMAGE)=(\S+)$/gm)) {
                if (!used.has(name)) continue;
                const needed = new RegExp(`--build-arg ${name}=(\\S+)`).exec(scripts[script])?.[1] ?? fallback;
                assert.ok(made.includes(needed), `${leg.image}: ${script} starts from ${needed}, which no earlier build makes`);
            }
        });
    }
    const steps = build.split(/\n(?= {12}- )/);
    const buildSteps = steps.filter((step) => step.includes('for script in $BUILDS'));
    const cliSteps = steps.filter((step) => step.includes('pnpm run check:release:web'));
    assert.equal(buildSteps.length, 1);
    assert.equal(cliSteps.length, 1);
    assert.doesNotMatch(buildSteps[0], /\n {14}if:/);
    assert.match(buildSteps[0], /node scripts\/smoke-images\.js "\$IMAGE:amd64"/);
    assert.match(cliSteps[0], /\n {14}if: \$\{\{ matrix\.image == 'web' \}\}\n/);
    assert.match(cliSteps[0], /\n {18}CROSSBIND_IMAGE_WEB: crossbind\/web:dev-amd64\n/);
    assert.match(cliSteps[0], /\n {18}CROSSBIND_TOOL_RUST_WEB: crossbind\/rust-web:dev-amd64\n/);
    assert.match(build, /\n {8}if: \$\{\{ needs\.changes\.outputs\.toolchain == 'build' \}\}\n/);
    assert.match(build, /\n {12}fail-fast: false\n/);
    assert.match(build, /scan-ref: \$\{\{ matrix\.tag \}\}/);
});

test('the pinned-image check builds nothing and runs only when no image input changed', () => {
    const workflow = fs.readFileSync(path.join(ROOT, '.github/workflows/validate-dependency-pr.yml'), 'utf8');
    const pinned = workflowJob(workflow, 'toolchain-pinned');
    assert.match(pinned, /\n {8}if: \$\{\{ needs\.changes\.outputs\.toolchain == 'pinned' \}\}\n/);
    assert.match(pinned, /pnpm run gate:pinned-local-sysroot\n\s+pnpm run check:release:web\n/);
    assert.doesNotMatch(pinned, /docker build|tooling\/docker|smoke-images|CROSSBIND_IMAGE_/);
});

test('the daily plan installs the library recipes and their workspace dependencies before importing them', () => {
    const plan = workflowJob(fs.readFileSync(path.join(ROOT, '.github/workflows/dependency-watch.yml'), 'utf8'), 'plan');
    const setup = plan.indexOf('pnpm/action-setup@');
    const install = plan.indexOf("pnpm --filter '{./extensions/*/base}...' install --frozen-lockfile --ignore-scripts");
    const run = plan.indexOf('node scripts/dependencies/plan-dependency-updates.mjs');
    assert.ok(setup >= 0 && setup < install && install < run);
});

test('daily workflows keep write authority after validation and pin every action', () => {
    const watch = fs.readFileSync(path.join(ROOT, '.github/workflows/dependency-watch.yml'), 'utf8');
    const candidate = fs.readFileSync(path.join(ROOT, '.github/workflows/dependency-update-candidate.yml'), 'utf8');
    const scan = fs.readFileSync(path.join(ROOT, '.github/workflows/scan-toolchain-images.yml'), 'utf8');
    const pullRequestValidation = fs.readFileSync(path.join(ROOT, '.github/workflows/validate-dependency-pr.yml'), 'utf8');
    const dependabot = fs.readFileSync(path.join(ROOT, '.github/dependabot.yml'), 'utf8');
    assert.match(watch, /schedule:[\s\S]*cron: '43 2 \* \* \*'/);
    assert.match(watch, /dry_run:[\s\S]*default: true/);
    assert.doesNotMatch(watch, /max-parallel:/);
    assert.ok(candidate.indexOf('validate-linux:') < candidate.indexOf('id: app-token'));
    assert.match(candidate, /actions\/create-github-app-token@[0-9a-f]{40}/);
    assert.match(candidate, /existing_tree.*expected_tree/s);
    // The bot proposes and never merges: draft is the mechanical half of that contract.
    assert.match(candidate, /gh pr create --draft --base main/);
    assert.match(candidate, /--label dependencies --label automated-dependency-update/);
    assert.doesNotMatch(candidate, /npm publish|docker push|gh release create/);
    assert.doesNotMatch(watch, /secrets: inherit/);
    assert.match(watch, /report\.notices/);
    assert.match(scan, /published toolchain image scan failed/);
    assert.match(pullRequestValidation, /for script in \$BUILDS; do pnpm --dir tooling\/docker run "\$script"; done/);
    assert.match(pullRequestValidation, /CROSSBIND_IMAGE_WEB: crossbind\/web:dev-amd64/);
    assert.match(pullRequestValidation, /pnpm run check:release:web/);
    assert.doesNotMatch(pullRequestValidation, /max-parallel:/);
    assert.match(dependabot, /package-ecosystem: npm/);
    assert.match(dependabot, /package-ecosystem: github-actions/);
    assert.match(dependabot, /package-ecosystem: docker/);
    assert.match(dependabot, /groups:\n\s+(#[^\n]*\n\s+)*vitest:\n\s+applies-to: version-updates\n\s+patterns:\n\s+- vitest\n\s+- '@vitest\/\*'/);
    assert.match(
        dependabot,
        /react-native:\n\s+applies-to: version-updates\n\s+patterns:\n\s+- react-native\n\s+- '@react-native\/\*'\n\s+- '@react-native-community\/\*'/,
    );
    assert.match(dependabot, /exclude-paths:\n\s+- examples\/mobile-reactnative-expo\/\*\*/);
    assert.match(dependabot, /cooldown:\n\s+default-days: 1\n/);
});

test('a rejected candidate becomes a reported finding instead of a failed watch', () => {
    const watch = fs.readFileSync(path.join(ROOT, '.github/workflows/dependency-watch.yml'), 'utf8');
    const candidate = fs.readFileSync(path.join(ROOT, '.github/workflows/dependency-update-candidate.yml'), 'utf8');
    assert.equal(candidate.match(/continue-on-error: true/g).length, 4);
    assert.match(candidate, /ready: \$\{\{ steps\.verdict\.outputs\.ready \}\}/);
    assert.match(candidate, /passed: \$\{\{ steps\.verdict\.outputs\.passed \}\}/);
    assert.match(candidate, /opened: \$\{\{ steps\.verdict\.outputs\.opened \}\}/);
    // A continue-on-error job reports success through `needs`, so the gate has to be an explicit verdict.
    assert.match(candidate, /needs\.validate-linux\.outputs\.passed == 'true'/);
    assert.doesNotMatch(candidate, /needs\.validate-linux\.result == 'success'/);
    assert.match(candidate, /name: dependency-rejection-/);
    assert.match(watch, /pattern: dependency-rejection-\*/);
    assert.match(watch, /process\.stdout\.write\("open"\)/);
    assert.match(watch, /process\.stdout\.write\("close"\)/);
});

test('native updater changes every nested nativeVersion field together', () => {
    const source = fs.readFileSync(path.join(ROOT, 'scripts/check-native-versions.js'), 'utf8');
    assert.match(source, /nativeVersion.*\)\(\[\^"\]\*\)\(.*\/g/);
    // Every target is validated in exactly one group, and standalone-wasi shares a runner with the wasi packages it wraps,
    // a Windows addon with the win32 port it links.
    const linuxTargets = Object.values(TARGET_GROUPS.linux).flat();
    assert.deepEqual([...linuxTargets].sort(), [
        'android',
        'base',
        'linux',
        'linuxmusl',
        'standalone-napi-win32-arm64',
        'standalone-napi-win32-x64',
        'standalone-wasi',
        'wasi',
        'wasm',
        'win32',
    ]);
    assert.ok(Object.values(TARGET_GROUPS.linux).some((targets) => targets.includes('wasi') && targets.includes('standalone-wasi')));
    assert.deepEqual(TARGET_GROUPS.linux.win32, ['win32', 'standalone-napi-win32-x64', 'standalone-napi-win32-arm64']);
    assert.deepEqual(Object.values(TARGET_GROUPS.macos).flat(), ['ios', 'darwin']);
});
