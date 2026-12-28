// node e2e/platform-apple/probe.mjs [xros xrsimulator ...]
// Probe Xcode's SDKs without an app, a signing identity or a running simulator.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const targets = {
    xros: ['xros', 'VISIONOS'],
    xrsimulator: ['xros', 'VISIONOSSIMULATOR'],
    appletvos: ['tvos', 'TVOS'],
    appletvsimulator: ['tvos', 'TVOSSIMULATOR'],
    watchos: ['watchos', 'WATCHOS'],
    watchsimulator: ['watchos', 'WATCHOSSIMULATOR'],
};
export const rustToolchain = process.env.CROSSBIND_APPLE_RUST_TOOLCHAIN || 'nightly';

export function selectSDKs(selected, available = Object.keys(targets)) {
    for (const sdk of selected) {
        if (!available.includes(sdk)) throw Error(`Unknown SDK ${sdk}. Choose from ${available.join(', ')}.`);
    }
    return [...new Set(selected.length ? selected : available)];
}

export function outputDir(dist = join(import.meta.dirname, 'dist')) {
    mkdirSync(dist, { recursive: true });
    return mkdtempSync(join(dist, 'probe-'));
}

export const run = (...args) => execFileSync('xcrun', args, { encoding: 'utf8', stdio: 'pipe' }).trim();

export function verifyMachine(file, { arch, platform, version }, members = 1) {
    assert.equal(run('lipo', '-archs', file), arch, `Wrong architecture for ${file}, expected ${arch}`);
    // Device and simulator archives can both be arm64. Inspect the Mach-O load command as well.
    const headers = run('otool', '-lv', file);
    assert.deepEqual([...headers.matchAll(/^\s*platform\s+(\S+)/gm)].map(match => match[1]), Array(members).fill(platform),
        `Wrong platform for ${file}, expected ${platform}`);
    if (version) {
        assert.deepEqual([...headers.matchAll(/^\s*minos\s+(\S+)/gm)].map(match => match[1]), Array(members).fill(version),
            `Wrong deployment target for ${file}, expected ${version}`);
    }
    return headers;
}

export function rustTarget({ sdk, os = targets[sdk][0], arch }) {
    const cpu = arch === 'arm64' ? 'aarch64' : arch;
    const platform = { xros: 'visionos', macos: 'darwin' }[os] ?? os;
    return cpu + '-apple-' + platform + (sdk.endsWith('simulator') ? '-sim' : '');
}

// Nightly and rust-src supply core and its vendored dependencies for targets
// without prebuilt std. Keep the Cargo cache local and never install a target.
export function rustVendor(sysroot) {
    const library = join(sysroot, 'lib', 'rustlib', 'src', 'rust', 'library');
    const vendor = join(library, 'vendor');
    if (!existsSync(join(library, 'core', 'Cargo.toml')) || !statSync(vendor, { throwIfNoEntry: false })?.isDirectory()) {
        throw new Error(`Missing core or vendor sources. Run rustup component add rust-src --toolchain ${rustToolchain}.`);
    }
    return vendor;
}

export function rustObject(out, machine, rust = join(import.meta.dirname, 'rust')) {
    const { os, version } = machine;
    const target = rustTarget(machine);
    const object = join(out, target + '.o');
    const sysroot = execFileSync('rustup', ['run', rustToolchain, 'rustc', '--print', 'sysroot'], { encoding: 'utf8' }).trim();
    const vendor = rustVendor(sysroot);
    const cache = join(import.meta.dirname, 'dist', 'rust');
    const variable = { ios: 'IPHONEOS', macos: 'MACOSX' }[os] ?? os.toUpperCase();
    execFileSync('rustup', [
        'run', rustToolchain, 'cargo', 'rustc', '--frozen', '-j', '2', '-Zbuild-std=core', '--release', '--target', target,
        '--config', 'source.crates-io.replace-with="rust-src"',
        '--config', 'source.rust-src.directory=' + JSON.stringify(vendor),
        '--target-dir', cache, '--', '--emit=obj=' + object,
    ], {
        cwd: rust, stdio: 'inherit',
        env: { ...process.env, CARGO_HOME: join(cache, 'cargo'), [variable + '_DEPLOYMENT_TARGET']: version },
    });
    assert.match(run('nm', '-gU', object), /\bT _crossbind_rust_probe$/m);
    assert.equal(run('nm', '-u', object), '', 'The no_std object must not import any runtime symbols.');
    return object;
}

export function sdkTarget(sdk, arch, deployment, installed = run('--sdk', sdk, '--show-sdk-version')) {
    const [os, platform] = sdk === 'iphonesimulator' ? ['ios', 'IOSSIMULATOR'] : targets[sdk];
    let version = deployment ?? installed;
    // rustc --print deployment-target floors aarch64-apple-watchos at 26.0.
    // The arm64_32 device and arm64 simulator have different deployment ranges.
    if (sdk === 'watchos' && arch === 'arm64') {
        if (Number(installed.split('.')[0]) < 26) {
            throw new Error(`watchOS arm64 needs SDK 26.0 or later, found ${installed}. Select Xcode 26+ with DEVELOPER_DIR.`);
        }
        if (Number(version.split('.')[0]) < 26) version = '26.0';
    }
    const triple = `${arch}-apple-${os}${version}${sdk.endsWith('simulator') ? '-simulator' : ''}`;
    return { sdk, os, arch, platform, version, triple };
}

export function buildArchive(out, sdk, arch, deployment, { cpp = join(import.meta.dirname, 'probe.cpp'), rust } = {}) {
    const target = sdkTarget(sdk, arch, deployment);
    const name = `${sdk}-${arch}`;
    const archive = join(out, `lib${name}.a`);
    const object = join(out, name + '.o');
    run('--sdk', sdk, 'clang++', '-target', target.triple, '-std=c++20', '-iquote', import.meta.dirname, '-c', cpp, '-o', object);
    run('libtool', '-static', '-o', archive, object, rustObject(out, target, rust));
    verifyMachine(archive, target, 2);
    const symbols = run('nm', '-gU', archive);
    assert.match(symbols, /\bT _crossbind_probe$/m);
    assert.match(symbols, /\bT _crossbind_rust_probe$/m);
    console.log(`${target.triple} ${target.platform} ${relative(process.cwd(), archive)} (${statSync(archive).size} bytes)`);
    return { ...target, archive };
}

if (import.meta.main) {
    const selected = selectSDKs(process.argv.slice(2));
    const out = outputDir();
    for (const sdk of selected) {
        for (const arch of sdk === 'watchos' ? ['arm64', 'arm64_32'] : ['arm64']) {
            try {
                buildArchive(out, sdk, arch);
            } catch (error) {
                console.error(`${sdk}-${arch}: ${error.message}`);
                process.exitCode = 1;
            }
        }
    }
}
