import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { pinnedRustVersion, runPinnedLocalSysrootGate } from '../../gate-pinned-local-sysroot.mjs';
import { ACTIONLINT_VERSION, actionlintArchive } from '../actionlint.mjs';
import { VERIFY_NODE_VERSION_FILES } from '../node-packages.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..', '..');
const NODE_ENGINE_PACKAGES = ['package.json', 'e2e/mobile-reactnative-cli/package.json'];
// What an app installs runs on the oldest Node measured to run it, not on the repository's pin: 24.20 runs JSPI by
// default and require()s a bound header from CommonJS; 24.9 does neither. test-core.yml runs the unit tests on it.
const NODE_FLOOR_FILE = 'releases/npm/node-floor.version';
const APP_NODE_ENGINE_PACKAGES = [
    'core/crossbind/package.json',
    'tooling/create-app/package.json',
    'tooling/bridge-tools/package.json',
    'examples/mobile-reactnative-cli/package.json',
];

test('actionlint archives are versioned and SHA-256 pinned', () => {
    const linux = actionlintArchive('linux', 'x64');
    assert.equal(linux.filename, `actionlint_${ACTIONLINT_VERSION}_linux_amd64.tar.gz`);
    assert.match(linux.sha256, /^[0-9a-f]{64}$/);
    assert.equal(linux.url, `https://github.com/rhysd/actionlint/releases/download/v${ACTIONLINT_VERSION}/${linux.filename}`);
});

test('published sysroot validation selects the compiler recorded beside the immutable digest', () => {
    const tablePath = path.join(ROOT, 'extensions', 'rust', 'src', 'toolchain-digests.json');
    const table = JSON.parse(fs.readFileSync(tablePath, 'utf8'));
    assert.match(pinnedRustVersion(table), /^\d+\.\d+\.\d+$/);
    assert.throws(() => pinnedRustVersion({ toolchains: { rust: 'stable' } }), /exact toolchains\.rust/);

    const calls = [];
    const status = runPinnedLocalSysrootGate({
        tablePath,
        args: ['--image', 'example.invalid/sysroot', '--index', `sha256:${'a'.repeat(64)}`],
        spawn(command, args) {
            calls.push([command, args]);
            return { status: 0 };
        },
    });
    assert.equal(status, 0);
    assert.deepEqual(calls[0], ['rustup', ['toolchain', 'install', table.toolchains.rust, '--profile', 'minimal', '--no-self-update']]);
    assert.equal(calls[1][0], 'rustup');
    assert.deepEqual(calls[1][1].slice(0, 3), ['run', table.toolchains.rust, 'node']);
    assert.deepEqual(calls[1][1].slice(-4), ['--image', 'example.invalid/sysroot', '--index', `sha256:${'a'.repeat(64)}`]);

    const rootPackage = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    assert.match(rootPackage.scripts['check:release:toolchain'], /^pnpm run gate:pinned-local-sysroot/);
    assert.match(fs.readFileSync(path.join(ROOT, 'scripts', 'dependencies', 'validate-dependency-update.mjs'), 'utf8'), /gate:pinned-local-sysroot/);
    assert.match(
        fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'publish-images.yml'), 'utf8'),
        /toolchains: \{rust: \$rust, emscripten: \$emscripten,/,
    );
    assert.match(fs.readFileSync(path.join(ROOT, 'scripts', 'pin-docker-image.js'), 'utf8'), /toolchains: \['rust'\],\n\s+builtFor: 'rust',/);
});

test('every Trivy scan uses a real reviewed scanner release', () => {
    const workflowDirectory = path.join(ROOT, '.github', 'workflows');
    let scanSteps = 0;
    let reviewedVersions = 0;
    for (const workflow of fs.readdirSync(workflowDirectory).filter((name) => name.endsWith('.yml'))) {
        const source = fs.readFileSync(path.join(workflowDirectory, workflow), 'utf8');
        scanSteps += source.match(/uses:\s*aquasecurity\/trivy-action@/g)?.length ?? 0;
        reviewedVersions += source.match(/uses:\s*aquasecurity\/trivy-action@[^\n]+\n\s+with:\n\s+version:\s*v0\.74\.0/g)?.length ?? 0;
        assert.doesNotMatch(source, /version:\s*v0\.69\.0/);
    }
    assert.ok(scanSteps > 0);
    assert.equal(reviewedVersions, scanSteps);
});

test('Trivy is installed once before each job scans and scanner failures remain fatal', () => {
    const workflowDirectory = path.join(ROOT, '.github', 'workflows');
    const scanInputs = (step) => step.match(/^ {14}with:\n(?: {18}.*\n)+/m)?.[0];
    let jobs = 0;
    for (const workflow of fs.readdirSync(workflowDirectory).filter((name) => name.endsWith('.yml'))) {
        const source = fs.readFileSync(path.join(workflowDirectory, workflow), 'utf8');
        for (const job of source.split(/^(?= {4}[\w-]+:\s*$)/m)) {
            if (!job.includes('uses: aquasecurity/trivy-action@')) continue;
            jobs += 1;
            const steps = job.split(/^(?= {12}- )/m);
            const setup = steps.filter((step) => step.includes('uses: ./.github/actions/setup-trivy'));
            assert.equal(setup.length, 1, `${workflow}: install the scanner once per job`);
            assert.match(setup[0], /timeout-minutes: 10/);
            assert.match(setup[0], /version: v0\.74\.0/);
            assert.doesNotMatch(setup[0], /continue-on-error:/);
            assert.ok(job.indexOf('uses: ./.github/actions/setup-trivy') < job.indexOf('uses: aquasecurity/trivy-action@'));
            const scans = steps.filter((step) => step.includes('uses: aquasecurity/trivy-action@'));
            for (const [index, scan] of scans.entries()) {
                assert.match(scan, /skip-setup-trivy: true/);
                assert.match(scan, /severity: HIGH,CRITICAL/);
                assert.match(scan, /ignore-unfixed: true/);
                assert.match(scan, /exit-code: 1/);
                if (!scan.includes('continue-on-error:')) continue;
                const id = scan.match(/^ {14}id: ([\w-]+)$/m)?.[1];
                const retry = scans[index + 1] ?? '';
                assert.ok(
                    id && scan.includes('\n              continue-on-error: true\n'),
                    `${workflow}: a scan that may fail is a first attempt with an id`,
                );
                assert.ok(
                    retry.includes(`\n              if: \${{ steps.${id}.outcome == 'failure' }}\n`),
                    `${workflow}: a second attempt runs when ${id} fails`,
                );
                assert.equal(scanInputs(retry), scanInputs(scan), `${workflow}: the second attempt repeats ${id}'s scan`);
                assert.doesNotMatch(retry, /continue-on-error:/, `${workflow}: the second attempt's failure fails the job`);
            }
        }
    }
    assert.ok(jobs > 0);

    const setup = fs.readFileSync(path.join(ROOT, '.github/actions/setup-trivy/action.yml'), 'utf8');
    const installs = setup.split(/^(?= {8}- )/m).filter((step) => step.includes('uses: aquasecurity/setup-trivy@'));
    assert.equal(installs.length, 3);
    for (const install of installs) {
        assert.match(install, /aquasecurity\/setup-trivy@3fb12ec12f41e471780db15c232d5dd185dcb514/);
        assert.match(install, /cache: false/);
        assert.match(install, /version: \$\{\{ inputs\.version \}\}/);
    }
    assert.match(installs[0], /continue-on-error: true/);
    assert.match(installs[1], /steps\.first\.outcome == 'failure'/);
    assert.match(installs[1], /continue-on-error: true/);
    assert.match(installs[2], /steps\.second\.outcome == 'failure'/);
    assert.doesNotMatch(installs[2], /continue-on-error:/);
    assert.match(setup, /actual=\$\(trivy --version/);
});

test('the release workflow uses OIDC without stored npm credentials or post-publish dist-tag writes', () => {
    const source = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release-crossbind.yml'), 'utf8');
    assert.match(source, /id-token:\s*write/);
    assert.doesNotMatch(source, /NPM_TOKEN|NODE_AUTH_TOKEN|npm\s+dist-tag/);
    assert.doesNotMatch(source, /pnpm run release:(?:dry-run|manifest) --(?:\s|\\)/);
    assert.match(source, /node-version-file: \.nvmrc/);
    assert.match(source, /npm@12\.0\.2/);
    assert.doesNotMatch(source, /runs-on:\s*ubuntu-latest/);
    assert.match(source, /name: Release npm package train/);
    assert.match(source, /runs-on: macos-15/);
    assert.match(source, /build_linux:[\s\S]*build_macos:[\s\S]*assemble:[\s\S]*publish:/);
    assert.match(source, /npm-release/);
    assert.match(source, /plan-workspace-release\.mjs/);
    assert.match(source, /publish-workspace-release\.mjs --apply/);

    const registry = fs.readFileSync(path.join(ROOT, 'scripts', 'release', 'npm-registry.mjs'), 'utf8');
    assert.match(registry, /\['publish', tarball, '--tag', distTag, '--access', 'public', '--provenance'\]/);
});

test('every GitHub Actions Node job uses the exact repository pin or the app-facing floor', () => {
    assert.match(fs.readFileSync(path.join(ROOT, '.nvmrc'), 'utf8').trim(), /^\d+\.\d+\.\d+$/);

    const workflowDirectory = path.join(ROOT, '.github', 'workflows');
    for (const workflow of fs.readdirSync(workflowDirectory).filter((name) => name.endsWith('.yml'))) {
        const source = fs.readFileSync(path.join(workflowDirectory, workflow), 'utf8');
        const setupNodeSteps = source.match(/uses:\s*actions\/setup-node@/g)?.length ?? 0;
        // A job may check the repository out into a directory of its own.
        const repositoryPins = source.match(/node-version-file:\s*(?:(?:\S+\/)?\.nvmrc|\$\{\{ matrix\.node-version-file \}\})/g)?.length ?? 0;
        const floorPins = source.split(`node-version-file: ${NODE_FLOOR_FILE}`).length - 1;

        assert.equal(repositoryPins + floorPins, setupNodeSteps, `${workflow} must read every Node version from .nvmrc or ${NODE_FLOOR_FILE}`);
        assert.doesNotMatch(source, /\bnode-version:/, `${workflow} must not carry a second Node version`);
        if (workflow !== 'release-crossbind.yml') assert.doesNotMatch(source, /matrix\.node-version-file/, workflow);
        // Measured on 19 macOS jobs, restoring pnpm's store took longer than installing without it, and saving it over a minute.
        assert.doesNotMatch(source, /\bcache: '?pnpm/, `${workflow} must install from the registry`);
    }
});

test('the train verifies standalone Node-API packages with exact Node.js pins only', () => {
    const source = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release-crossbind.yml'), 'utf8');
    const matrix = /\n\s+node-version-file: \[([^\]]+)\]/
        .exec(source)?.[1]
        .split(',')
        .map((file) => file.trim());

    assert.deepEqual(matrix, VERIFY_NODE_VERSION_FILES);
    for (const file of VERIFY_NODE_VERSION_FILES) assert.match(fs.readFileSync(path.join(ROOT, file), 'utf8').trim(), /^\d+\.\d+\.\d+$/, file);
});

test('repository engines match the exact Node LTS major, and app-facing ones the measured floor', () => {
    const nodeVersion = fs.readFileSync(path.join(ROOT, '.nvmrc'), 'utf8').trim();
    const nodeMajor = nodeVersion.split('.')[0];
    const enginesOf = (packagePath) => JSON.parse(fs.readFileSync(path.join(ROOT, packagePath), 'utf8')).engines?.node;
    for (const packagePath of NODE_ENGINE_PACKAGES) {
        assert.equal(enginesOf(packagePath), `>=${nodeMajor}`, `${packagePath} must require the pinned Node LTS major`);
    }
    const floor = fs.readFileSync(path.join(ROOT, NODE_FLOOR_FILE), 'utf8').trim();
    assert.match(floor, /^\d+\.\d+\.\d+$/, NODE_FLOOR_FILE);
    for (const packagePath of APP_NODE_ENGINE_PACKAGES) {
        assert.equal(enginesOf(packagePath), `>=${floor}`, `${packagePath} must require the Node of ${NODE_FLOOR_FILE}`);
    }

    const dockerfile = fs.readFileSync(path.join(ROOT, 'tooling', 'docker', 'base.Dockerfile'), 'utf8');
    assert.match(dockerfile, new RegExp(`^FROM node:${nodeVersion.replaceAll('.', '\\.')}\\-trixie-slim@sha256:[0-9a-f]{64} AS node$`, 'm'));
});

test('the unpublished toolchain image train uses the reviewed stable versions', () => {
    const dockerDirectory = path.join(ROOT, 'tooling', 'docker');
    const base = fs.readFileSync(path.join(dockerDirectory, 'base.Dockerfile'), 'utf8');
    const rust = fs.readFileSync(path.join(dockerDirectory, 'rust.Dockerfile'), 'utf8');
    const sysroot = fs.readFileSync(path.join(dockerDirectory, 'rust-sysroot.Dockerfile'), 'utf8');
    const web = fs.readFileSync(path.join(dockerDirectory, 'web.Dockerfile'), 'utf8');
    const android = fs.readFileSync(path.join(dockerDirectory, 'android.Dockerfile'), 'utf8');
    const linuxWorkflow = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'build-linux.yml'), 'utf8');

    const rustVersion = /^ARG RUST_VERSION=(\d+\.\d+\.\d+)$/m.exec(rust)?.[1];
    const emsdkVersion = /^ARG EMSDK_VERSION=(\d+\.\d+\.\d+)$/m.exec(web)?.[1];
    const wasiVersion = /^ARG WASI_SDK_VERSION=(\d+)$/m.exec(web)?.[1];
    const ndkVersion = /^ENV NDK_VERSION=(\d+\.\d+\.\d+)$/m.exec(android)?.[1];
    assert.ok(rustVersion);
    assert.ok(emsdkVersion);
    assert.ok(wasiVersion);
    assert.ok(ndkVersion);
    assert.match(sysroot, new RegExp(`^ARG RUST_VERSION=${rustVersion.replaceAll('.', '\\.')}$`, 'm'));
    // Both bootstrap the toolchain from one digest-pinned image, so the sysroots' compiler is the tool images'.
    const bootstrap = /^FROM (rust:\S+@sha256:[0-9a-f]{64}) AS builder$/m;
    assert.ok(bootstrap.exec(rust)?.[1]);
    assert.equal(bootstrap.exec(rust)?.[1], bootstrap.exec(sysroot)?.[1]);
    assert.match(sysroot, new RegExp(`^ARG EMSDK_VERSION=${emsdkVersion.replaceAll('.', '\\.')}$`, 'm'));
    assert.match(web, /^FROM emscripten\/emsdk:\$\{EMSDK_VERSION\}@sha256:[0-9a-f]{64} AS emsdk$/m);
    assert.match(web, /^ARG CROSSBIND_EMSCRIPTEN_REV=[0-9a-f]{40}$/m);
    assert.match(web, /^ARG CROSSBIND_EMBIND_SHA256=[0-9a-f]{64}$/m);
    assert.doesNotMatch(web, new RegExp(`wasi-sdk-${wasiVersion}-rc|${wasiVersion}\\.0-rc`));
    assert.match(linuxWorkflow, new RegExp(`wasi-sdk-${wasiVersion}(?:/|\\.0-)`));
    assert.doesNotMatch(linuxWorkflow, new RegExp(`wasi-sdk-${wasiVersion}-rc|${wasiVersion}\\.0-rc`));
    assert.match(android, /^ARG NDK_ARCHIVE=android-ndk-r\d+[a-z]?-linux\.zip$/m);
    assert.match(android, /^ARG NDK_ARCHIVE_ROOT=android-ndk-r\d+[a-z]?$/m);
    assert.match(android, /^ARG NDK_SHA1=[0-9a-f]{40}$/m);
    assert.match(android, /^ARG NDK_SHA256=[0-9a-f]{64}$/m);
    assert.match(android, /\$\{NDK_SHA1\}.*sha1sum -c -/);
    assert.match(android, /\$\{NDK_SHA256\}.*sha256sum -c -/);
    // The image provisions the NDK from its own archive; no SDK manager fetches anything at build
    // time. Comments are dropped so the assertion reads instructions, not the prose explaining them.
    const androidInstructions = android
        .split('\n')
        .filter((line) => !line.trimStart().startsWith('#'))
        .join('\n');
    assert.doesNotMatch(androidInstructions, /sdkmanager|cmdline-tools|openjdk/);
    // A stable path lets the CLI survive an NDK bump without moving in the same commit as the image.
    assert.match(android, /ln -s "\$\{NDK_VERSION\}" "\$\{ANDROID_SDK_ROOT\}\/ndk\/current"/);
    // The CLI names the stable path, so an NDK bump moves the image alone.
    const androidToolchain = fs.readFileSync(path.join(ROOT, 'core/crossbind/src/utils/androidToolchain.js'), 'utf8');
    assert.match(androidToolchain, /\/opt\/android-sdk\/ndk\/current/);
    assert.doesNotMatch(androidToolchain, new RegExp(`/opt/android-sdk/ndk/${ndkVersion.replaceAll('.', '\\.')}`));
    // A React Native app builds with the image's NDK, whose libc++_shared.so crossbind's Android libraries need: the
    // plugin names it, and the React Native CLI apps build with it.
    const ndkPin = `['"]${ndkVersion.replaceAll('.', '\\.')}['"]`;
    assert.match(fs.readFileSync(path.join(ROOT, 'extensions', 'react-native', 'ndk.cjs'), 'utf8'), new RegExp(ndkPin));
    for (const app of ['examples/mobile-reactnative-cli', 'e2e/mobile-reactnative-cli']) {
        assert.match(fs.readFileSync(path.join(ROOT, app, 'android', 'build.gradle'), 'utf8'), new RegExp(`ndkVersion = ${ndkPin}`));
    }
    assert.match(base, /^USER 10001:10001$/m);
    assert.match(web, /^USER 10001:10001$/m);
    assert.match(android, /^USER 10001:10001$/m);
    // The images carry Node without npm: base takes only the binary out of the Node image.
    assert.match(base, /^COPY --from=node \/usr\/local\/bin\/node \/usr\/local\/bin\/node$/m);
    assert.doesNotMatch(base, /node_modules|npm-cli|npx-cli/);
    // sccache comes from the release archive of each architecture, checked against its pinned digest.
    assert.match(base, /^ARG SCCACHE_VERSION=\d+\.\d+\.\d+$/m);
    assert.match(base, /^ARG SCCACHE_SHA256_AMD64=[0-9a-f]{64}$/m);
    assert.match(base, /^ARG SCCACHE_SHA256_ARM64=[0-9a-f]{64}$/m);
    assert.match(base, /\$\{sha256\} {2}\/tmp\/sccache\.tar\.gz" \| sha256sum -c -/);

    // The addon toolchains download nothing they do not check against a pinned digest.
    const linux = fs.readFileSync(path.join(dockerDirectory, 'linux.Dockerfile'), 'utf8');
    const windows = fs.readFileSync(path.join(dockerDirectory, 'windows.Dockerfile'), 'utf8');
    // The digest table records these with emscripten's and the NDK's, for a build to compare with what a tool image was
    // built for.
    assert.match(linux, /^ARG LLVM_VERSION=\d+\.\d+\.\d+$/m);
    assert.match(windows, /^ARG LLVM_MINGW_VERSION=\d{8}$/m);
    const sysrootPackages = fs
        .readFileSync(path.join(dockerDirectory, 'linux-sysroot.txt'), 'utf8')
        .split('\n')
        .filter((line) => line && !line.startsWith('#'));
    assert.ok(sysrootPackages.length > 0);
    for (const line of sysrootPackages) assert.match(line, /^(amd64|arm64) pool\/\S+\.deb [0-9a-f]{64}$/);
    const muslSysrootPackages = fs
        .readFileSync(path.join(dockerDirectory, 'linuxmusl-sysroot.txt'), 'utf8')
        .split('\n')
        .filter((line) => line && !line.startsWith('#'));
    assert.ok(muslSysrootPackages.length > 0);
    const notice = fs.readFileSync(path.join(dockerDirectory, 'musl-COPYRIGHT'));
    const digest = createHash('sha256').update(notice).digest('hex');
    assert.ok(linux.includes(`${digest}  musl-COPYRIGHT`));
    assert.match(linux, /^COPY --chmod=644 musl-COPYRIGHT \/opt\/licenses\/linux-sysroot\/musl\/musl-COPYRIGHT$/m);
    for (const line of muslSysrootPackages) assert.match(line, /^(x86_64|aarch64) v[0-9.]+\/main\/\1\/\S+\.apk [0-9a-f]{64}$/);
    assert.match(linux, /^FROM --platform=\$BUILDPLATFORM debian:trixie-slim@sha256:[0-9a-f]{64} AS sysroots$/m);
    assert.match(linux, /^ARG LLVM_SHA256=[0-9a-f]{64}$/m);
    assert.match(linux, /\$\{LLVM_SHA256\}.*sha256sum -c -/);
    assert.match(linux, /\$\{sha256\}.*sha256sum -c -/);
    assert.match(windows, /^ARG LLVM_MINGW_SHA256_AMD64=[0-9a-f]{64}$/m);
    assert.match(windows, /^ARG LLVM_MINGW_SHA256_ARM64=[0-9a-f]{64}$/m);
    assert.match(windows, /\$\{sha256\}.*sha256sum -c -/);
    assert.match(linux, /^USER 10001:10001$/m);
    assert.match(windows, /^USER 10001:10001$/m);

    // So do the app toolchains, and their Hermes is the release the CLI pins.
    const androidApp = fs.readFileSync(path.join(dockerDirectory, 'android-app.Dockerfile'), 'utf8');
    assert.match(androidApp, /^FROM \$\{BASE_IMAGE\} AS android-app$/m);
    for (const [archive, sha1, sha256] of [
        ['PLATFORM_ARCHIVE', 'PLATFORM_SHA1', 'PLATFORM_SHA256'],
        ['BUILD_TOOLS_ARCHIVE', 'BUILD_TOOLS_SHA1', 'BUILD_TOOLS_SHA256'],
    ]) {
        assert.match(androidApp, new RegExp(`^ARG ${sha1}=[0-9a-f]{40}$`, 'm'));
        assert.match(androidApp, new RegExp(`^ARG ${sha256}=[0-9a-f]{64}$`, 'm'));
        assert.match(androidApp, new RegExp(`unpack "\\$\\{${archive}\\}" "\\$\\{${sha1}\\}" "\\$\\{${sha256}\\}"`));
    }
    assert.match(androidApp, /echo "\$2 {2}\/tmp\/\$1" \| sha1sum -c -/);
    assert.match(androidApp, /echo "\$3 {2}\/tmp\/\$1" \| sha256sum -c -/);
    for (const pin of ['GRADLE_SHA256', 'HERMES_ANDROID_SHA256', 'HERMES_COMPILER_SHA256', 'HERMES_LICENSE_SHA256']) {
        assert.match(androidApp, new RegExp(`^ARG ${pin}=[0-9a-f]{64}$`, 'm'));
        assert.match(androidApp, new RegExp(`\\$\\{${pin}\\}.*sha256sum -c -`));
    }
    assert.match(androidApp, /^USER 10001:10001$/m);
    assert.match(linux, /^ARG HERMES_SHA256=[0-9a-f]{64}$/m);
    assert.match(linux, /\$\{HERMES_SHA256\}.*sha256sum -c -/);
    const webkitgtkPackages = fs
        .readFileSync(path.join(dockerDirectory, 'webkitgtk-sysroot.txt'), 'utf8')
        .split('\n')
        .filter((line) => line && !line.startsWith('#'));
    assert.ok(webkitgtkPackages.length > 0);
    for (const line of webkitgtkPackages) assert.match(line, /^(amd64|arm64) (main|universe)\/\w+\/[\w.+-]+\/[\w.+-]+\.deb [0-9a-f]{64}$/);
    assert.ok(linux.includes('https://snapshot.ubuntu.com/ubuntu/20261019T000000Z/pool/${pool}'));
    assert.ok(linux.includes('https://launchpad.net/ubuntu/+archive/primary/+files/${file}'));
    assert.match(linux, /echo "\$\{sha256\} {2}\/tmp\/\$\{file\}" \| sha256sum -c -/);
    // The CLI finds the images' Hermes under the version it pins, and reports its origin by these sha256s.
    const hermes = fs.readFileSync(path.join(ROOT, 'extensions/app/src/utils/hermes.js'), 'utf8');
    const pinned = (name) => new RegExp(`export const ${name} = \\{.*?sha256: '([0-9a-f]{64})'`, 's').exec(hermes)?.[1];
    const hermesVersion = /version: '([^']+)'/.exec(hermes)?.[1];
    assert.ok(hermesVersion);
    assert.match(androidApp, new RegExp(`^ARG HERMES_VERSION=${hermesVersion.replaceAll('.', '\\.')}$`, 'm'));
    assert.match(linux, new RegExp(`^ARG HERMES_VERSION=${hermesVersion.replaceAll('.', '\\.')}$`, 'm'));
    assert.match(androidApp, new RegExp(`^ARG HERMES_ANDROID_SHA256=${pinned('HERMES_ANDROID')}$`, 'm'));
    assert.match(linux, new RegExp(`^ARG HERMES_SHA256=${pinned('HERMES_SOURCE')}$`, 'm'));
    assert.match(windows, new RegExp(`^ARG HERMES_VERSION=${hermesVersion.replaceAll('.', '\\.')}$`, 'm'));
    assert.match(windows, new RegExp(`^ARG HERMES_SHA256=${pinned('HERMES_SOURCE')}$`, 'm'));
    assert.match(windows, /\$\{HERMES_SHA256\}.*sha256sum -c -/);
    assert.match(windows, /^ARG WEBVIEW2_SHA256=[0-9a-f]{64}$/m);
    assert.match(windows, /\$\{WEBVIEW2_SHA256\}.*sha256sum -c -/);
    // A Windows app's licenses name the WebView2 SDK the image carries.
    const licenses = fs.readFileSync(path.join(ROOT, 'extensions/app/src/actions/appLicenses.js'), 'utf8');
    const [, webview2Version, webview2Sha256] = /const WEBVIEW2_SDK = \{ version: '([^']+)', sha256: '([0-9a-f]{64})' \}/.exec(licenses) ?? [];
    assert.ok(webview2Version);
    assert.match(windows, new RegExp(`^ARG WEBVIEW2_VERSION=${webview2Version.replaceAll('.', '\\.')}$`, 'm'));
    assert.match(windows, new RegExp(`^ARG WEBVIEW2_SHA256=${webview2Sha256}$`, 'm'));
});

test('Rust is a tool image of its own: no platform image installs it, and every tool image builds on rust', () => {
    const dockerDirectory = path.join(ROOT, 'tooling', 'docker');
    for (const image of ['base', 'web', 'android', 'android-app', 'linux', 'windows']) {
        const instructions = fs
            .readFileSync(path.join(dockerDirectory, `${image}.Dockerfile`), 'utf8')
            .split('\n')
            .filter((line) => !line.trimStart().startsWith('#'))
            .join('\n');
        assert.doesNotMatch(instructions, /rustup|RUSTUP_HOME|\/usr\/local\/cargo|RUST_SYSROOT_IMAGE/, `${image}.Dockerfile installs Rust`);
    }
    const rust = fs.readFileSync(path.join(dockerDirectory, 'rust.Dockerfile'), 'utf8');
    assert.match(rust, /^FROM scratch AS rust$/m);
    for (const tool of ['rust-web', 'rust-android', 'rust-linux', 'rust-windows']) {
        assert.match(rust, new RegExp(`^FROM \\$\\{RUST_IMAGE\\} AS ${tool}$`, 'm'));
    }
});

test('legacy package scripts cannot publish with a stored npm credential', () => {
    const rootPackage = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    for (const name of ['publish:examples', 'publish:plugins', 'publish:create', 'publish:all', 'publish:beta']) {
        assert.equal(rootPackage.scripts[name], 'node scripts/release/refuse-legacy-npm-publish.mjs');
    }
    assert.equal(rootPackage.scripts['publish:core'], 'node scripts/release/refuse-direct-crossbind-publish.mjs');
});

test('the toolchain release is GHCR-only, attested and write-free by default', () => {
    const release = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'publish-images.yml'), 'utf8');
    const reusable = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'publish-image.yml'), 'utf8');
    assert.doesNotMatch(release, /DOCKERHUB_|docker\.io/);
    assert.match(release, /dry_run:[\s\S]*default:\s*true/);
    assert.match(release, /environment:\s*toolchain-release/);
    assert.match(release, /Scan local base image[\s\S]*cache:\s*false/);
    assert.match(reusable, /provenance:\s*mode=max/);
    assert.match(reusable, /sbom:\s*true/);
});

test('unsupported actionlint platforms fail instead of downloading an unpinned binary', () => {
    assert.throws(() => actionlintArchive('plan9', 'mips'), /no pinned archive/);
});

test('every external action in every repository workflow is pinned to a full commit SHA', () => {
    const workflowDirectory = path.join(ROOT, '.github', 'workflows');
    let validated = 0;
    const files = fs
        .readdirSync(workflowDirectory)
        .filter((name) => /\.ya?ml$/.test(name))
        .map((name) => path.join(workflowDirectory, name));
    const actionDirectory = path.join(ROOT, '.github', 'actions');
    files.push(
        ...fs
            .readdirSync(actionDirectory, { recursive: true })
            .filter((name) => /(?:^|[/\\])action\.ya?ml$/.test(name))
            .map((name) => path.join(actionDirectory, name)),
    );
    for (const workflow of files) {
        const source = fs.readFileSync(workflow, 'utf8');
        const actions = [...source.matchAll(/^\s*-?\s*uses:\s*([^\s#]+)/gm)].map((match) => match[1]).filter((action) => !action.startsWith('./'));
        for (const action of actions) assert.match(action, /^[^@\s]+@[0-9a-f]{40}$/, `${workflow}: ${action} is not commit-pinned`);
        validated += actions.length;
    }
    assert.ok(validated > 0, 'no workflow has external actions to validate');
});

test('every job that runs Trivy checks out the repository first, as Trivy reads .trivyignore from the working directory', () => {
    const workflowDirectory = path.join(ROOT, '.github', 'workflows');
    const scanJobs = fs
        .readdirSync(workflowDirectory)
        .filter((name) => /\.ya?ml$/.test(name))
        .flatMap((workflow) =>
            fs
                .readFileSync(path.join(workflowDirectory, workflow), 'utf8')
                .split(/^(?= {4}[\w-]+:\s*$)/m)
                .filter((job) => job.includes('aquasecurity/trivy-action@'))
                .map((job) => ({ id: `${workflow}: ${job.trim().split(':')[0]}`, job })),
        );
    assert.ok(scanJobs.length > 0, 'no workflow runs Trivy');
    const withoutCheckout = scanJobs.filter(({ job }) => !/actions\/checkout@[\s\S]*aquasecurity\/trivy-action@/.test(job)).map(({ id }) => id);
    assert.deepEqual(withoutCheckout, []);
});

test('every workflow a workflow_run waits for exists under that name', () => {
    const workflowDirectory = path.join(ROOT, '.github', 'workflows');
    const sources = fs
        .readdirSync(workflowDirectory)
        .filter((name) => /\.ya?ml$/.test(name))
        .map((name) => [name, fs.readFileSync(path.join(workflowDirectory, name), 'utf8')]);
    const names = new Set(sources.map(([, source]) => source.match(/^name: (.+)$/m)?.[1]));
    for (const [workflow, source] of sources) {
        const listed = source.match(/^ {4}workflow_run:\n {8}workflows:\n((?: {12}- .+\n)+)/m)?.[1] ?? '';
        for (const [, name] of listed.matchAll(/- (.+)/g)) assert.ok(names.has(name), `${workflow} waits for ${name}, which no workflow is named`);
    }
});

test('the release workflow hands the plan to every job through the compressed output', () => {
    const source = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release-crossbind.yml'), 'utf8');
    assert.doesNotMatch(source, /planBase64|RELEASE_PLAN_BASE64/);
    assert.match(source, /planGzipBase64: \$\{\{ steps\.plan\.outputs\.planGzipBase64 \}\}/);
    assert.equal(source.match(/RELEASE_PLAN_GZIP_BASE64: \$\{\{ needs\.plan\.outputs\.planGzipBase64 \}\}/g)?.length, 6);
    assert.equal(source.match(/node scripts\/release\/restore-workspace-plan\.mjs "\$RUNNER_TEMP\/workspace-release-plan\.json"/g)?.length, 6);
});

test('the macOS sample workflows survive Dependabot runs and refuse React Native source fallbacks', () => {
    for (const name of ['test-ios-sample.yml', 'build-macos.yml']) {
        const source = fs.readFileSync(path.join(ROOT, '.github', 'workflows', name), 'utf8');
        assert.match(source, /HAS_SIGNING_SECRETS: \$\{\{ secrets\.BUILD_CERTIFICATE_BASE64 != '' \}\}/, name);
        assert.match(
            source,
            /name: Install the Apple certificate and provisioning profile\n\s+if: \$\{\{ env\.HAS_SIGNING_SECRETS == 'true' \}\}/,
            name,
        );
    }
    const ios = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'test-ios-sample.yml'), 'utf8');
    assert.match(ios, /MAESTRO_DRIVER_STARTUP_TIMEOUT: '\d{6}'/);
    assert.match(ios, /No prebuilt artifacts found\|\\\[Hermes\\\] Using the latest commit/);
});

function releaseJob(name) {
    const source = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'release-crossbind.yml'), 'utf8');
    return source.split(`\n    ${name}:\n`)[1].split(/\n {4}[\w-]+:\n/)[0];
}

test('release checks run alongside builds and must all pass before assembly', () => {
    const validate = releaseJob('validate');
    assert.match(validate, /needs: plan/);
    assert.match(validate, /hasCrossbind == 'true' && '\["hygiene","core","toolchain"\]' \|\| '\["hygiene"\]'/);
    assert.match(validate, /if: matrix\.suite == 'hygiene'\s+run: pnpm run check:publish/);
    assert.match(validate, /if: matrix\.suite == 'core'\s+run: pnpm --filter crossbind test/);
    assert.match(validate, /if: matrix\.suite == 'toolchain'\s+run: pnpm run check:release:toolchain/);
    for (const build of ['build_linux', 'build_native', 'build_macos']) assert.match(releaseJob(build), /needs: plan/);
    const assemble = releaseJob('assemble');
    assert.match(assemble, /- validate\n/);
    assert.match(assemble, /needs\.validate\.result == 'success' &&/);
    assert.doesNotMatch(assemble, /needs\.validate\.result == 'skipped'/);
});

test('Node jobs wait for the native matrix and assembly still waits for both Linux matrices', () => {
    const assemble = releaseJob('assemble');
    for (const [build, group] of [
        ['build_linux', 'other'],
        ['build_native', 'native'],
    ]) {
        const job = releaseJob(build);
        const matrix = `fromJSON(needs.plan.outputs.linuxBuilds).${group}`;
        assert.ok(job.includes(`${matrix}[0] != null`));
        assert.ok(job.includes(`shard: \${{ ${matrix} }}`));
        assert.ok(assemble.includes(`- ${build}\n`));
        assert.ok(assemble.includes(`(needs.${build}.result == 'success' || needs.${build}.result == 'skipped')`));
    }
    for (const job of [releaseJob('build_node'), releaseJob('build_node_macos')]) {
        assert.match(job, /- build_native\n/);
        assert.match(job, /needs\.build_native\.result == 'success'/);
        assert.doesNotMatch(job, /build_linux/);
    }
    assert.match(releaseJob('build_node_macos'), /needs\.build_macos\.result == 'success'/);
    assert.match(releaseJob('build_node_macos'), /needs\.bridge_tools\.result == 'success'/);
});

test('parallel Web and Apple builds gate assembly only when the plan requires them', () => {
    const assemble = releaseJob('assemble');
    assert.match(releaseJob('prepare_wasm'), /needs: plan/);
    assert.match(releaseJob('join_wasm'), /needs: \[plan, prepare_wasm\]/);
    const pack = releaseJob('pack_wasm');
    assert.match(pack, /needs\.prepare_wasm\.result == 'success'/);
    assert.match(pack, /needs\.join_wasm\.result == 'success' \|\| fromJSON\(needs.plan.outputs.webBuilds\).joins\[0\] == null/);
    assert.match(releaseJob('build_wasi'), /needs\.prepare_wasi\.result == 'success' \|\| !fromJSON\(needs.plan.outputs.webBuilds\).prepareWasi/);
    assert.match(releaseJob('build_ios'), /needs: plan/);
    assert.doesNotMatch(releaseJob('build_node_macos'), /build_ios/);
    for (const job of ['pack_wasm', 'build_wasi', 'build_ios']) {
        assert.ok(assemble.includes(`- ${job}\n`));
        assert.ok(assemble.includes(`needs.${job}.result == 'success'`));
        assert.ok(!assemble.includes(`needs.${job}.result == 'skipped'`));
    }
});

test('only a writing plan on main requests approval, before the parallel builds finish', () => {
    const publish = releaseJob('publish');
    assert.match(publish, /needs: plan\s+if: \$\{\{ !inputs\.dry_run && github\.ref == 'refs\/heads\/main'/);
    assert.match(publish, /needs\.plan\.result == 'success' && needs\.plan\.outputs\.packageCount != '0'/);
    assert.match(publish, /environment: npm-release/);
    assert.match(publish, /actions: read\s+contents: write\s+id-token: write/);
    const wait = publish.indexOf('node scripts/release/wait-for-verified-train.mjs');
    assert.ok(wait > 0 && wait < publish.indexOf('pnpm install'));
    assert.match(publish, /timeout-minutes: 180/);
    assert.ok(releaseJob('plan').includes('planAttempt: ${{ github.run_attempt }}'));
    assert.ok(publish.includes('PLAN_ATTEMPT: ${{ needs.plan.outputs.planAttempt }}'));
    assert.ok(publish.includes('run-id: ${{ github.run_id }}'));
    assert.match(publish, /digest-mismatch: error/);
    assert.match(releaseJob('assemble'), /id: train[\s\S]*?retention-days: 7/);
    const download = publish.indexOf('artifact-ids: ${{ steps.verified.outputs.artifact-id }}');
    assert.ok(wait < download && download < publish.indexOf('publish-workspace-release.mjs --apply'));
});

test('only crossbind releases require VR downloads and restore the exact approved artifact before publishing', () => {
    const build = releaseJob('vr_examples');
    assert.ok(build.includes("needs.plan.outputs.hasCrossbind == 'true'"));
    assert.ok(build.includes('uses: ./.github/workflows/package-xr.yml'));
    const assemble = releaseJob('assemble');
    assert.ok(assemble.includes("needs.vr_examples.result == 'success' && needs.vr_examples.outputs.artifactId != ''"));
    assert.ok(assemble.includes("needs.plan.outputs.hasCrossbind == 'false' && needs.vr_examples.result == 'skipped'"));
    assert.match(assemble, /needs\.vr_examples\.outputs\.artifactId[\s\S]*workspace-release-artifacts\/vr-artifact-id[\s\S]*id: train/);
    const publish = releaseJob('publish');
    assert.match(publish, /vr-artifact-id[\s\S]*artifact-ids: \$\{\{ steps\.vr\.outputs\.id \}\}[\s\S]*digest-mismatch: error/);
    assert.match(publish, /vr-assets\.mjs[\s\S]*publish-workspace-release\.mjs --apply[\s\S]*create-github-release\.mjs --apply[\s\S]*--vr-dir/);
});

test('assembly and both required Node matrices guard the exact train artifact', () => {
    const verified = releaseJob('verified');
    const condition = /if: >-\n\s+\$\{\{ (.*?) \}\}/s.exec(verified)?.[1] ?? '';
    assert.match(verified, /permissions: \{\}/);
    assert.ok(verified.includes('name: Verified npm train (artifact ${{ needs.assemble.outputs.trainArtifactId }})'));
    assert.ok(releaseJob('assemble').includes('trainArtifactId: ${{ steps.train.outputs.artifact-id }}'));
    assert.match(condition, /^!cancelled\(\) && !inputs\.dry_run/);
    assert.match(condition, /needs\.assemble\.result == 'success'/);
    assert.match(condition, /needs\.assemble\.outputs\.trainArtifactId != ''/);
    for (const job of ['verify_node', 'verify_node_musl']) {
        assert.ok(verified.includes(`- ${job}\n`));
        assert.ok(releaseJob(job).includes('artifact-ids: ${{ needs.assemble.outputs.trainArtifactId }}'));
    }
    for (const [required, result] of [
        ['true', 'success'],
        ['false', 'skipped'],
    ]) {
        assert.ok(
            condition.includes(
                `hasNodePackages == '${required}' && needs.verify_node.result == '${result}' && needs.verify_node_musl.result == '${result}'`,
            ),
        );
    }
});
