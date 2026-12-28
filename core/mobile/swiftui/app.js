import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempDisposableSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, join, posix, relative, resolve } from 'node:path';
import { buildArchive, verifyMachine } from './archive.js';
import { stageInputs } from './inputs.js';

const schemes = {
    watchos: ['watchOS', 'WatchOS', 'WatchSimulator'],
    tvos: ['tvOS', 'AppleTVOS', 'AppleTVSimulator'],
    xros: ['visionOS', 'XROS', 'XRSimulator'],
};

export function project({ name, id, swift, resources, header, headers = [] }, target, platform) {
    // Swift's importer needs the same quoted include paths as the C++ archive.
    const includes = new Set([header, ...headers].map(file => posix.dirname('$(SRCROOT)/inputs/' + file)));
    // ARM64 simulator executables need a local signature. The device app stays unsigned.
    const signature = target.sdk.endsWith('simulator') ? '-adhoc_codesign' : '-no_adhoc_codesign';
    const settings = {
        PRODUCT_BUNDLE_IDENTIFIER: id, GENERATE_INFOPLIST_FILE: 'YES',
        MARKETING_VERSION: '1.0', CURRENT_PROJECT_VERSION: '1',
        CODE_SIGNING_ALLOWED: 'NO', CODE_SIGNING_REQUIRED: 'NO',
        SWIFT_VERSION: '5.0', SWIFT_OBJC_BRIDGING_HEADER: '$(SRCROOT)/inputs/' + header,
        USER_HEADER_SEARCH_PATHS: ['$(inherited)', ...Array.from(includes, path => '"' + path + '"')],
        OTHER_LDFLAGS: '$(inherited) "$(SRCROOT)/' + basename(target.archive) + '" -lc++ -Xlinker ' + signature,
    };
    if (platform === 'watchOS') settings.INFOPLIST_KEY_WKWatchOnly = 'YES';
    if (platform === 'visionOS') settings.INFOPLIST_KEY_UIApplicationSceneManifest_Generation = 'YES';
    const sources = [
        ...swift.map(file => 'inputs/' + file),
        ...resources.map(file => ({ path: 'inputs/' + file, buildPhase: 'resources' })),
    ];
    return { name, targets: { [name]: { type: 'application', platform, settings, sources } } };
}

function compile(out, sdk, options, files) {
    const inputs = join(out, 'inputs');
    stageInputs(options.root, inputs, files);
    const { name, cpp, header, headers, rust, deployment } = options;
    const target = buildArchive(out, sdk, 'arm64', deployment, {
        cpp: join(inputs, cpp), header: join(inputs, header), headers: headers.map(file => join(inputs, file)),
        rust: rust && join(inputs, rust),
    });
    const [platform, device, simulator] = schemes[target.os];
    const isSimulator = sdk.endsWith('simulator');
    const destination = platform + (isSimulator ? ' Simulator' : '');
    const spec = join(out, 'project.json');
    writeFileSync(spec, JSON.stringify(project(options, target, platform)), { flag: 'wx' });
    execFileSync('xcodegen', ['generate', '--quiet', '--spec', spec], { cwd: out, stdio: 'inherit' });
    const derived = join(out, 'DerivedData');
    execFileSync('xcodebuild', [
        '-quiet', '-jobs', '2', '-project', join(out, name + '.xcodeproj'), '-scheme', name, '-configuration', 'Release',
        '-destination', 'generic/platform=' + destination, '-sdk', sdk, '-derivedDataPath', derived,
        'ARCHS=arm64', target.os.toUpperCase() + '_DEPLOYMENT_TARGET=' + target.version, 'build',
    ], { cwd: out, stdio: 'inherit' });

    const bundle = join(derived, 'Build', 'Products', 'Release-' + sdk, name + '.app');
    const info = JSON.parse(execFileSync('plutil', ['-convert', 'json', '-o', '-', join(bundle, 'Info.plist')]));
    assert.equal(info.CFBundleExecutable, name);
    assert.equal(info.CFBundleIdentifier, options.id);
    assert.deepEqual(info.CFBundleSupportedPlatforms, [isSimulator ? simulator : device]);
    assert.equal(info.DTPlatformName, sdk);
    if (platform === 'watchOS') {
        assert.equal(info.WKApplication, true);
        assert.equal(info.WKWatchOnly, true);
    }
    const commands = verifyMachine(join(bundle, name), target);
    assert.equal(commands.includes('LC_CODE_SIGNATURE'), isSimulator, 'Unexpected linker signature for ' + sdk);
    for (const file of ['_CodeSignature', 'embedded.mobileprovision']) assert.ok(!existsSync(join(bundle, file)));
    for (const file of options.resources) assert.ok(existsSync(join(bundle, basename(file))), 'Missing SwiftUI resource ' + file);
    return { bundle, archive: target.archive };
}

// Each target has its own work folder. Replace only its verified pair after a
// successful compile. DerivedData, sources and Cargo files are per-attempt.
export function buildApp(work, sdk, options, files) {
    mkdirSync(work, { recursive: true });
    using scratch = mkdtempDisposableSync(resolve(work, 'swiftui-'));
    const built = compile(scratch.path, sdk, options, files);
    const staged = join(scratch.path, 'products');
    mkdirSync(staged);
    for (const file of [built.bundle, built.archive]) renameSync(file, join(staged, basename(file)));
    const result = resolve(work, 'swiftui');
    rmSync(result, { recursive: true, force: true });
    renameSync(staged, result);
    const bundle = join(result, basename(built.bundle));
    const kind = sdk.endsWith('simulator') ? 'simulator' : 'unsigned';
    console.log('Verified ' + kind + ' ' + relative(process.cwd(), bundle));
    return { bundle, archive: join(result, basename(built.archive)) };
}
