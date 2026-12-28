import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { groupFor, platformFiles } from '../platform-tests.mjs';

const root = path.resolve(import.meta.dirname, '../../..');
const workflow = fs.readFileSync(path.join(root, '.github/workflows/test-platforms.yml'), 'utf8');
const windows = fs.readFileSync(path.join(root, '.github/workflows/test-platform-windows.yml'), 'utf8');
const godot = fs.readFileSync(path.join(root, '.github/workflows/test-godot-desktop.yml'), 'utf8');
const android = fs.readFileSync(path.join(root, '.github/workflows/test-godot-android.yml'), 'utf8');

function checkTriggers(file, inputs) {
    const lists = [...file.matchAll(/^ +paths:\n((?: +- .+\n)+)/gm)];
    assert.equal(lists.length, file === godot || file === android ? 1 : 2, 'each branch event needs a path filter');
    for (const [, paths] of lists) {
        const globs = [...paths.matchAll(/^ +- (.+)$/gm)].map(([, glob]) => glob);
        const missing = inputs.filter((input) => !globs.some((glob) => path.posix.matchesGlob(input, glob)));
        assert.deepEqual(missing, [], 'paths missing from a workflow trigger');
    }
}

test('the platform matrix runs every discovered group once with its prerequisites', () => {
    const jobs = [...workflow.matchAll(/- group: (\w+)\s+runner: (\S+)/g)].map(([, group, runner]) => [group, runner]);
    const files = platformFiles();
    assert.equal(files.length, new Set(files).size);
    assert.deepEqual([...jobs.map(([name]) => name), 'win64'].sort(), [...new Set(files.map(groupFor))].sort());
    const runners = Object.fromEntries(jobs);
    assert.ok(files.includes('e2e/platform-apple/check.mjs'));
    for (const [file, group] of [
        ['core/mobile/test/apple-archive.test.js', 'darwin'],
        ['core/mobile/test/swiftui.test.js', 'darwin'],
        ['extensions/android-tv/test/package.test.js', 'portable'],
        ['extensions/app/test/devices.test.js', 'portable'],
        ['extensions/cocos/test/package.test.js', 'darwin'],
        ['extensions/defold/test/package.test.js', 'darwin'],
        ['extensions/figma/test/package.test.js', 'web'],
        ['extensions/freebsd/test/package.test.js', 'portable'],
        ['extensions/harmonyos/test/build.test.js', 'portable'],
        ['extensions/harmonyos/test/package.test.js', 'portable'],
        ['extensions/lambda/test/package.test.js', 'native'],
        ['extensions/obsidian/test/package.test.js', 'web'],
        ['extensions/quickjs/test/source.test.mjs', 'darwin'],
        ['extensions/raspberry-pi/test/package.test.js', 'portable'],
        ['extensions/steam-deck/test/package.test.js', 'portable'],
        ['extensions/tv/test/package.test.js', 'web'],
        ['extensions/tvos/test/package.test.js', 'darwin'],
        ['extensions/unity/test/package.test.js', 'darwin'],
        ['extensions/unreal/test/package.test.js', 'native'],
        ['extensions/uxp/test/native.test.js', 'darwin'],
        ['extensions/uxp/test/package.test.js', 'darwin'],
        ['extensions/vercel/test/package.test.js', 'native'],
        ['extensions/visionos/test/package.test.js', 'darwin'],
        ['extensions/vscode/test/package.test.js', 'native'],
        ['extensions/watchos/test/package.test.js', 'darwin'],
        ['extensions/wear-os/test/package.test.js', 'portable'],
        ['extensions/web-extension/test/package.test.js', 'web'],
        ['e2e/platform-fastly/fastly.test.mjs', 'portable'],
        ['e2e/platform-harmony/harmony.test.mjs', 'portable'],
        ['e2e/platform-lambda/prebuilt.test.mjs', 'native'],
        ['e2e/platform-uxp/run.test.mjs', 'darwin'],
        ['e2e/platform-uxp/sdk.test.mjs', 'portable'],
        ['e2e/platform-vercel/package.test.mjs', 'native'],
    ]) {
        assert.ok(files.includes(file), file);
        assert.equal(groupFor(file), group);
    }
    for (const fixture of ['apple', 'cocos', 'defold', 'quickjs', 'steam', 'unity']) {
        assert.match(runners[groupFor('e2e/platform-' + fixture + '/probe.test.mjs')], /^macos-/);
    }
    assert.equal(groupFor('e2e/platform-web/tv/packages.test.mjs'), 'web');
    assert.equal(groupFor('e2e/platform-lambda/package.test.mjs'), 'native');
    assert.equal(groupFor('e2e/platform-vscode/extension.test.mjs'), 'native');
    assert.match(runners.portable, /^ubuntu-/);
    assert.match(runners.native, /^ubuntu-/);
    assert.match(workflow, /node scripts\/ci\/platform-tests\.mjs \$\{\{ matrix\.group \}\}/);
});

test('kit and package changes trigger platform tests with the required packaging tools on PATH', () => {
    checkTriggers(workflow, [
        'core/crossbind/src/kit/index.js',
        'e2e/platform-abi/producer.rs',
        'e2e/platform-harmony/Probe.ets',
        'e2e/platform-uxp/addon.cpp',
        'extensions/harmonyos/src/module.cmake',
        'extensions/uxp/src/native.js',
        ...platformFiles(),
    ]);
    const archives = workflow.split('- name:').find((step) => /apt-get install .*\bzip unzip\b/.test(step));
    assert.ok(archives?.includes("matrix.group == 'native'"), 'native function packages need zip and unzip');
    for (const [tool, group] of [
        ['@webos-tools/cli', 'web'],
        ['@vscode/vsce', 'native'],
    ]) {
        const setup = workflow.split('- name:').find((step) => step.includes(tool));
        assert.ok(setup?.includes(`if: matrix.group == '${group}'`), tool);
        assert.ok(setup.includes('echo "$tools/node_modules/.bin" >> "$GITHUB_PATH"'), tool);
    }
});

test('Darwin selects a watchOS 26+ SDK before running the arm64 device probe', () => {
    const setup = workflow.slice(workflow.indexOf('export DEVELOPER_DIR'), workflow.indexOf('toolchain=nightly'));
    assert.match(setup, /^export DEVELOPER_DIR=\/Applications\/Xcode_\d+\.\d+\.app\/Contents\/Developer/);
    assert.match(setup, /xcrun --sdk watchos --show-sdk-version[\s\S]*< 26[\s\S]*exit 1/);
    assert.match(setup, /echo "DEVELOPER_DIR=\$DEVELOPER_DIR" >> "\$GITHUB_ENV"/);
});

const buildInputs = [
    '.nvmrc',
    'core/crossbind/src/build/link.js',
    'core/crossbind/src/build/output.js',
    'core/crossbind/src/config/platforms.js',
    'core/crossbind/src/config/targets.js',
    'core/crossbind/src/kit/recipe.js',
];

test('Linux and Windows runtime probes follow the shared build, native addon and Wasm inputs', () => {
    for (const file of [workflow, windows]) {
        checkTriggers(file, [
            ...buildInputs,
            'core/embind-jsi/cpp/src/emscripten/bind.h',
            'core/embind-napi/cpp/src/node_api_module.cpp',
            'e2e/conformance/native/conformance.h',
            'e2e/conformance-rust/src/lib.rs',
            'e2e/embind-rust-demo/src/lib.rs',
            'examples/lib-prebuilt-matrix/src/native/Matrix.cpp',
            'extensions/cargo/index.js',
            'extensions/cpp/index.js',
            'extensions/node/index.js',
            'extensions/node-addon/index.js',
            'extensions/rust/src/cargoTarget.js',
            'extensions/wasm/link.js',
        ]);
    }
});

test('both Godot exports follow the Linux editor build and each target toolchain', () => {
    for (const file of [godot, android]) {
        checkTriggers(file, [...buildInputs, 'extensions/godot/test/desktop/profile.json', 'extensions/linux/image.json']);
    }
    checkTriggers(godot, ['extensions/windows/image.json']);
    checkTriggers(android, [
        'extensions/android/index.js',
        'extensions/android-key/signing.js',
        'extensions/google-play/index.js',
        'e2e/platform-godot-android/bundletool.lock',
        'tooling/docker/retry-network.sh',
    ]);
});

test('Android TV and Wear OS prepare an empty Gradle cache before testing the CLI packages', () => {
    const file = fs.readFileSync(path.join(root, '.github/workflows/test-android-devices.yml'), 'utf8');
    checkTriggers(file, [
        '.github/workflows/test-android-devices.yml',
        'extensions/android/index.js',
        'extensions/android-tv/index.js',
        'extensions/wear-os/index.js',
        'extensions/app/src/devices/build.js',
        'extensions/app/src/utils/hermes.js',
        'extensions/app/android/gradle/wrapper/gradle-wrapper.properties',
        'extensions/app/android-verification-metadata.xml',
        'e2e/platform-android/cli.mjs',
        'e2e/platform-abi/producer.cpp',
        'e2e/platform-web/tv/index.html',
    ]);
    assert.match(file, /runs-on: ubuntu-/);
    const setup = file.split('node e2e/platform-android/cli.mjs')[0];
    for (const tool of ['platforms;android-36', 'ndk;30.0.16248370', 'build-tools;37.0.0']) assert.ok(setup.includes(tool), tool);
    assert.match(setup, /gradlew --version[\s\S]*for target in android-tv wear-os;[\s\S]*prepare\(\)/);
    assert.match(file, /^ +node e2e\/platform-android\/cli\.mjs$/m);
});

test('SwiftUI builds the standalone device and simulator example for all three platforms', () => {
    const file = fs.readFileSync(path.join(root, '.github/workflows/test-swiftui.yml'), 'utf8');
    checkTriggers(file, [
        '.github/workflows/test-swiftui.yml',
        'core/mobile/swiftui/app.js',
        'e2e/platform-apple/packages.mjs',
        'e2e/platform-apple/counter/Counter.swift',
        'extensions/watchos/index.js',
        'extensions/tvos/index.js',
        'extensions/visionos/index.js',
    ]);
    assert.match(file, /runs-on: macos-/);
    assert.match(file, /CROSSBIND_APPLE_RUST_TOOLCHAIN: nightly-[\d-]+[\s\S]*--component rust-src/);
    assert.match(file, /xcodegen --version[\s\S]*node e2e\/platform-apple\/packages\.mjs$/m);
});

test('game workflows keep manual and main pull request runs, with main pushes only for Windows', () => {
    for (const file of [windows, godot, android]) {
        assert.match(file, /^ {4}workflow_dispatch:/m);
        assert.match(file, /^ {4}pull_request:\n {8}branches: \[main\]$/m);
    }
    for (const file of [godot, android]) assert.doesNotMatch(file, /^ {4}push:/m);
    assert.match(windows, /^ {4}push:\n {8}branches: \[main\]$/m);
});

test('game extension changes trigger their native artifact checks', () => {
    checkTriggers(windows, ['extensions/unreal/index.js', 'e2e/platform-unreal/run.mjs', 'core/crossbind/src/kit/page.js']);
    checkTriggers(godot, ['extensions/steam-deck/index.js', 'e2e/platform-steam/run.mjs', 'core/crossbind/src/kit/elf.js']);
    assert.match(godot, /node e2e\/platform-steam\/run\.mjs\s+sh e2e\/platform-steam\/deck-session\.sh/);
});

test('the Windows workflow verifies the already built Unreal ZIP before upload', () => {
    assert.equal(groupFor('e2e/platform-unreal/verify.test.mjs'), 'win64');
    assert.match(windows, /build -p windows -o unreal[\s\S]*node scripts\/ci\/platform-tests\.mjs win64[\s\S]*actions\/upload-artifact@/);
    for (const name of ['CrossbindProbe-Win64.zip', 'CrossbindProbeHost.exe']) {
        assert.ok(windows.includes(`e2e/platform-unreal/dist/${name}\n`), name);
    }
    for (const file of [workflow, windows]) {
        checkTriggers(file, ['.github/workflows/test-platforms.yml', '.github/workflows/test-platform-windows.yml', 'scripts/ci/platform-tests.mjs']);
    }
});

test('a new nested platform runs automatically and a skip, failure or empty job fails CI', (t) => {
    const cwd = fs.mkdtempSync(path.join(import.meta.dirname, 'platform-run-'));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    const file = path.join(cwd, 'e2e/platform-new/nested/device.test.mjs');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    const check = (group, body) => {
        fs.writeFileSync(file, `import test from 'node:test';\n${body}\n`);
        return spawnSync(process.execPath, [path.join(root, 'scripts/ci/platform-tests.mjs'), group], {
            cwd,
            encoding: 'utf8',
            env: { ...process.env, NODE_TEST_CONTEXT: undefined },
            timeout: 10000,
        });
    };
    const pass = check('portable', "test('device', () => {});");
    assert.equal(pass.status, 0, pass.stderr);
    assert.match(pass.stdout, /nested\/device\.test\.mjs/);
    assert.equal(check('portable', "test.skip('device', () => {});").status, 1);
    assert.equal(check('portable', "test('device', () => { throw Error('bad'); });").status, 1);
    assert.equal(check('web', '').status, 1);
});
