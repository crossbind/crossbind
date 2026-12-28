// Xcode and XcodeGen. Run with node e2e/platform-apple/app.mjs [watchos watchsimulator appletvos appletvsimulator xros xrsimulator]
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { buildArchive, outputDir, run, selectSDKs, verifyMachine } from './probe.mjs';
import { engineArchive, quickjsSource } from './quickjs.mjs';

const apps = {
    watchos: ['WatchProbe', 'watchOS', 'WatchOS'],
    watchsimulator: ['WatchProbe', 'watchOS Simulator', 'WatchSimulator'],
    appletvos: ['TVProbe', 'tvOS', 'AppleTVOS'],
    appletvsimulator: ['TVProbe', 'tvOS Simulator', 'AppleTVSimulator'],
    xros: ['VisionProbe', 'visionOS', 'XROS'],
    xrsimulator: ['VisionProbe', 'visionOS Simulator', 'XRSimulator'],
    phoneEngine: ['PhoneEngineProbe', 'iOS Simulator', 'iPhoneSimulator', 'iphonesimulator'],
    phonePage: ['PhonePageProbe', 'iOS Simulator', 'iPhoneSimulator', 'iphonesimulator'],
};

const isPage = name => ['xros', 'xrsimulator', 'phonePage'].includes(name);

export function buildApps(selected, deployment, { work, ...sources } = {}) {
    const out = outputDir(work);
    const quickjs = selected.some(sdk => !isPage(sdk)) && quickjsSource();
    if (quickjs) cpSync(join(quickjs, 'LICENSE'), join(out, 'QuickJS-LICENSE.txt'));
    for (const source of ['Probe.swift', 'Engine.swift', 'VisionProbe.swift', 'SimulatorReport.swift', 'web']) {
        cpSync(join(import.meta.dirname, source), join(out, source), { recursive: true });
    }
    execFileSync('xcodegen', ['generate', '--quiet', '--spec', join(import.meta.dirname, 'project.yml'), '--project', out]);

    function build(name) {
        const [scheme, destination, bundlePlatform, sdk = name] = apps[name];
        const target = buildArchive(out, sdk, 'arm64', deployment, sources);
        const archive = isPage(name) ? target.archive : engineArchive(quickjs, sdk, target.triple, target.archive);
        const derived = join(out, 'DerivedData', name);
        // An arm64 simulator launch uses the linker's local ad hoc signature.
        // Device and build-only checks continue to require unsigned binaries.
        const launching = Boolean(deployment) && sdk.endsWith('simulator');
        execFileSync('xcodebuild', [
            '-quiet', '-jobs', '2', '-project', join(out, 'Probe.xcodeproj'), '-scheme', scheme, '-configuration', 'Release',
            '-destination', 'generic/platform=' + destination, '-sdk', sdk, '-derivedDataPath', derived,
            'ARCHS=' + target.arch, (target.os === 'ios' ? 'IPHONEOS' : target.os.toUpperCase()) + '_DEPLOYMENT_TARGET=' + target.version,
            'SWIFT_OBJC_BRIDGING_HEADER=' + join(import.meta.dirname, 'probe.h'), 'PROBE_ARCHIVE=' + archive,
            ...(launching ? ['PROBE_SIGNATURE=-adhoc_codesign'] : []),
            'build',
        ], { cwd: out, stdio: 'inherit' });
        const bundle = join(derived, 'Build', 'Products', 'Release-' + sdk, scheme + '.app');
        const info = JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', join(bundle, 'Info.plist')]));
        assert.equal(info.CFBundleExecutable, scheme);
        assert.deepEqual(info.CFBundleSupportedPlatforms, [bundlePlatform]);
        assert.equal(info.DTPlatformName, sdk);
        if (target.os === 'watchos') {
            assert.equal(info.WKApplication, true);
            assert.equal(info.WKWatchOnly, true);
        }
        const binary = join(bundle, scheme);
        const headers = verifyMachine(binary, target);
        assert.equal(headers.includes('LC_CODE_SIGNATURE'), launching);
        assert.equal(existsSync(join(bundle, '_CodeSignature')), false);
        assert.equal(existsSync(join(bundle, 'embedded.mobileprovision')), false);
        assert.match(run('nm', '-U', binary), /\b[Tt] _crossbind_probe$/m);
        assert.match(run('nm', '-U', binary), /\b[Tt] _crossbind_rust_probe$/m);
        const frameworks = run('otool', '-L', binary);
        assert.match(frameworks, /\/SwiftUI\.framework\//);
        assert.equal(/\/WebKit\.framework\//.test(frameworks), isPage(name));
        if (isPage(name)) {
            const calls = run('otool', '-tvV', binary);
            assert.match(calls, /\bbl\s+_crossbind_probe\b/);
            assert.match(calls, /\bbl\s+_crossbind_rust_probe\b/);
            assert.equal(existsSync(join(bundle, 'QuickJS-LICENSE.txt')), false);
            for (const name of ['index.html', 'probe.js']) {
                assert.deepEqual(readFileSync(join(bundle, 'web', name)), readFileSync(join(import.meta.dirname, 'web', name)));
            }
        } else {
            assert.equal(existsSync(join(bundle, 'web')), false);
            assert.deepEqual(readFileSync(join(bundle, 'QuickJS-LICENSE.txt')), readFileSync(join(quickjs, 'LICENSE')));
            const calls = run('llvm-objdump', '--disassemble-symbols=_native_probe,_probe_engine_call', binary);
            assert.match(calls, /\bbl\s+.*<_crossbind_probe>/);
            assert.match(calls, /\bbl\s+.*<_crossbind_rust_probe>/);
            assert.match(calls, /\bbl\s+.*<_JS_Call>/);
        }
        console.log(`Verified ${launching ? 'simulator' : 'unsigned'} ${relative(process.cwd(), bundle)}`);
        return { bundle, archive: target.archive, id: info.CFBundleIdentifier, page: isPage(name) };
    }
    const built = [];
    for (const name of selected) {
        try {
            built.push(build(name));
        } catch (error) {
            if (!import.meta.main) throw error;
            console.error(`${name}: ${error.message}`);
            process.exitCode = 1;
        }
    }
    return built;
}

if (import.meta.main) buildApps(selectSDKs(process.argv.slice(2)));
