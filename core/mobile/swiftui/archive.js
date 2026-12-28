import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

// The Mach-O platform name distinguishes device archives from arm64 simulator archives.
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

export function outputDir(work) {
    mkdirSync(work, { recursive: true });
    return mkdtempSync(resolve(work, 'swiftui-'));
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

function machineFor(sdk, arch) {
    if (sdk === 'macosx' && (arch === 'arm64' || arch === 'x86_64')) return ['macos', 'MACOS'];
    if (!Object.hasOwn(targets, sdk) && sdk !== 'iphonesimulator') throw new Error('Unknown SDK ' + sdk);
    if (arch !== 'arm64' && !(arch === 'arm64_32' && sdk === 'watchos')) {
        throw new Error(`Unsupported architecture ${arch} for ${sdk}.`);
    }
    return sdk === 'iphonesimulator' ? ['ios', 'IOSSIMULATOR'] : targets[sdk];
}

export function rustTarget({ sdk, arch }) {
    const [os] = machineFor(sdk, arch);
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

export function rustObject(out, machine, rust) {
    const { os, version } = machine;
    const target = rustTarget(machine);
    const object = resolve(out, target + '.o');
    const env = { ...process.env, RUSTUP_AUTO_INSTALL: '0' };
    const sysroot = execFileSync('rustup', ['run', rustToolchain, 'rustc', '--print', 'sysroot'], { encoding: 'utf8', env }).trim();
    const vendor = rustVendor(sysroot);
    const cache = resolve(out, '.cargo-build');
    const variable = { ios: 'IPHONEOS', macos: 'MACOSX' }[os] ?? os.toUpperCase();
    execFileSync('rustup', [
        'run', rustToolchain, 'cargo', 'rustc', '--frozen', '-j', '2', '-Zbuild-std=core', '--release', '--target', target,
        '--config', 'source.crates-io.replace-with="rust-src"',
        '--config', 'source.rust-src.directory=' + JSON.stringify(vendor),
        '--target-dir', cache, '--', '--emit=obj=' + object,
    ], {
        cwd: rust, stdio: 'inherit',
        env: { ...env, CARGO_HOME: join(cache, 'cargo'), [variable + '_DEPLOYMENT_TARGET']: version },
    });
    assert.equal(run('nm', '-u', object), '', 'The no_std object must not import any runtime symbols.');
    return object;
}

export function sdkTarget(sdk, arch, deployment, installed) {
    const [os, platform] = machineFor(sdk, arch);
    installed ??= run('--sdk', sdk, '--show-sdk-version');
    let version = deployment ?? installed;
    for (const number of [version, installed]) {
        if (typeof number !== 'string' || !/^\d+\.\d+(?:\.\d+)?$/.test(number)) {
            throw new Error('Expected an Apple SDK or deployment version such as 26.0.');
        }
    }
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

export function buildArchive(out, sdk, arch, deployment, { cpp, rust, header, headers = [] }) {
    const target = sdkTarget(sdk, arch, deployment);
    const name = `${sdk}-${arch}`;
    const archive = resolve(out, `lib${name}.a`);
    const object = resolve(out, name + '.o');
    const includes = new Set([header, ...headers].filter(Boolean).map(file => dirname(resolve(file))));
    run('--sdk', sdk, 'clang++', '-target', target.triple, '-std=c++20',
        ...Array.from(includes, dir => '-iquote' + dir), '-c', resolve(cpp), '-o', object);
    const objects = [object];
    if (rust) objects.push(rustObject(out, target, rust));
    run('libtool', '-static', '-o', archive, ...objects);
    verifyMachine(archive, target, objects.length);
    return { ...target, archive };
}
