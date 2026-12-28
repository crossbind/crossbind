// Build standalone Fastly Compute HTTP handlers with WASI SDK 35 or Rust 1.99.1.
// Keep the preview 1 sysroot and Cargo cache separate from every crossbind target.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { homedir } from 'node:os';
import { basename, dirname, isAbsolute, join, relative } from 'node:path';
import { rootCertificates } from 'node:tls';
import { normalizePackage } from './archive.js';
import sources from './sources.json' with { type: 'json' };

export const cache = process.env.CROSSBIND_FASTLY_CACHE ?? join(homedir(), '.crossbind', 'cache', 'fastly');
export const tools = join(cache, process.platform + '-' + process.arch);
const run = (command, args, env = process.env) => execFileSync(command, args, { cwd: import.meta.dirname, env, encoding: 'utf8' }).trim();

function cacheDirectories(...dirs) {
    if (!isAbsolute(cache)) throw new Error('CROSSBIND_FASTLY_CACHE must be an absolute path.');
    for (const dir of [cache, ...dirs]) {
        fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
        if (!fs.lstatSync(dir).isDirectory()) throw new Error('Expected a Fastly cache directory without symlinks at ' + dir);
    }
}

export function hostTool(name, platform = process.platform, arch = process.arch) {
    const host = name === 'wasiSdk'
        ? (arch === 'x64' ? 'x86_64' : arch) + '-' + (platform === 'darwin' ? 'macos' : platform)
        : platform + '-' + (arch === 'x64' ? 'amd64' : arch);
    const { url, license, sha256 } = sources[name];
    if (!Object.hasOwn(sha256, host)) throw new Error('No pinned ' + name + ' release for ' + host);
    return { url: url.replace('{host}', host), license, sha256: sha256[host] };
}

// No caller credentials, profiles or external backends for either command.
export function cliEnv(home) {
    // Viceroy needs a trust store even for loopback HTTP. Minimal Linux images
    // may omit the system bundle, so use Node's built-in public certificates.
    const certificates = join(home, 'roots.pem');
    fs.writeFileSync(certificates, rootCertificates.join('\n'), { flag: 'wx' });
    return {
        PATH: '/usr/bin:/bin', HOME: home, TMPDIR: join(tools, 'build-tmp'),
        SSL_CERT_FILE: certificates,
        HTTP_PROXY: 'http://127.0.0.1:1', HTTPS_PROXY: 'http://127.0.0.1:1', NO_PROXY: '127.0.0.1', FASTLY_WASM_METADATA_DISABLE: 'true',
    };
}

export function checkHandler(bytes) {
    if (!WebAssembly.validate(bytes)) throw new Error('Fastly needs a core Wasm module, not a WASI component.');
    const module = new WebAssembly.Module(bytes);
    const entry = WebAssembly.Module.exports(module).some(item => item.kind === 'function' && item.name === '_start');
    const reply = WebAssembly.Module.imports(module).some(item =>
        item.kind === 'function' && item.module === 'fastly_http_resp' && item.name === 'send_downstream');
    if (!entry || !reply) throw new Error('Fastly needs _start and the send_downstream HTTP hostcall.');
}

function pack(output, language, { root, name }, binary) {
    const bytes = fs.readFileSync(binary);
    checkHandler(bytes);
    const project = fs.mkdtempSync(join(output, '.package-'));
    try {
        const wasm = join(project, language + '.wasm');
        fs.writeFileSync(wasm, bytes, { mode: 0o644 });
        fs.copyFileSync(join(root, 'fastly.toml'), join(project, 'fastly.toml'));
        // Keep the executable private to this invocation so concurrent packagers never replace an active CLI.
        install('fastly', project);
        execFileSync(join(project, 'fastly'), ['compute', 'pack', '--wasm-binary=' + wasm], {
            cwd: project, env: { ...cliEnv(project), TMPDIR: project },
        });
        const archive = join(project, 'pkg', name + '.tar.gz');
        const manifest = fs.readFileSync(join(root, 'fastly.toml'));
        const packed = normalizePackage(fs.readFileSync(archive), name, bytes, manifest);
        const embedded = execFileSync('tar', ['-xzOf', '-', name + '/bin/main.wasm'], { input: packed, maxBuffer: bytes.length + 1 });
        if (!embedded.equals(bytes)) throw new Error('Compute package has unexpected Wasm bytes.');
        // Keep generated guest files non-executable. Replace previous outputs
        // only after checking the complete archive, without following links.
        const tar = join(project, language + '.tar.gz');
        fs.writeFileSync(tar, packed, { mode: 0o644 });
        for (const file of [wasm, tar]) fs.renameSync(file, join(output, basename(file)));
    } finally {
        fs.rmSync(project, { recursive: true, force: true });
    }
}

// Package an existing Compute HTTP module without running Cargo, a C++ compiler or a linker.
export function packPrebuilt({ work, project, inputs }) {
    pack(work, 'handler', project, inputs[1]);
    return ['handler.wasm', 'handler.tar.gz'];
}

export function verifiedArchive(pin, name) {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_.-]*$/.test(name)) throw new Error('Unsafe archive name');
    cacheDirectories();
    const archive = join(cache, name);
    function verify(file) {
        const [hash, encoding, expected] = pin.sha512 ? ['sha512', 'base64', pin.sha512] : ['sha256', 'hex', pin.sha256];
        if (!fs.lstatSync(file).isFile()) throw new Error('Expected a regular archive ' + name);
        const digest = createHash(hash);
        const buffer = Buffer.allocUnsafe(1024 * 1024);
        const fd = fs.openSync(file, 'r');
        try {
            let bytes;
            while ((bytes = fs.readSync(fd, buffer))) digest.update(buffer.subarray(0, bytes));
        } finally {
            fs.closeSync(fd);
        }
        if (digest.digest(encoding) !== expected) {
            throw new Error('Invalid ' + hash + ' for ' + name);
        }
    }
    if (fs.lstatSync(archive, { throwIfNoEntry: false })) {
        verify(archive);
        return archive;
    }
    if (process.env.CROSSBIND_FASTLY_OFFLINE === '1') throw new Error('Missing offline Fastly archive ' + name);
    console.warn(`crossbind: Downloading ${basename(pin.url)} to ${archive} for Fastly. The archive will be verified before use.`);
    const work = fs.mkdtempSync(join(cache, '.download-'));
    try {
        const temp = join(work, name);
        run('curl', ['--disable', '-fsSL', '--proto', '=https', '--retry', '2', '-o', temp, pin.url]);
        verify(temp);
        fs.renameSync(temp, archive);
        return archive;
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

function install(name, destination = tools) {
    const archive = toolArchive(name);
    run('tar', ['--no-same-owner', '-xf', archive, '-C', destination, name]);
}

// Pre-fetch another host's verified archives for network-isolated serving.
export function toolArchive(name, platform, arch) {
    const pin = hostTool(name, platform, arch);
    return verifiedArchive(pin, basename(pin.url));
}

export function prepareServer() {
    cacheDirectories(tools, join(tools, 'build-tmp'));
    install('fastly');
    install('viceroy');
}

// Use the SDK's paired Clang and LLD on every host. The handler is freestanding,
// so only the binaries and their shared libraries are needed from the SDK.
function compileCpp(temp, project, { buildEnv, compileFlags, linkFlags }, execute) {
    const archive = toolArchive('wasiSdk');
    const sdk = basename(archive, '.tar.gz');
    const files = ['lib', 'bin/clang', 'bin/clang-23', 'bin/clang++', 'bin/lld', 'bin/wasm-ld'];
    run('tar', ['--no-same-owner', '-xf', archive, '-C', temp, ...files.map(file => sdk + '/' + file)]);
    const bin = join(temp, sdk, 'bin');
    const object = join(temp, 'cpp.o');
    const wasm = join(temp, 'cpp.wasm');
    execute([join(bin, buildEnv.CXX), ...compileFlags, '-ffile-prefix-map=' + project.root + '=/fastly/handler',
        '-c', project.source, '-o', object], { env: { TMPDIR: temp } });
    execute([join(bin, buildEnv.LD), ...linkFlags, object, '-o', wasm]);
    return wasm;
}

// Ask Cargo for the actual binary, including its implicit src/main.rs target.
// Metadata resolution here needs neither dependency downloads nor build scripts.
function rustBinary(project, bin) {
    const result = execFileSync(join(bin, 'cargo'), ['metadata', '--format-version=1', '--no-deps', '--offline', '--locked'], {
        cwd: project.root, encoding: 'utf8',
        env: { PATH: process.env.PATH, CARGO_HOME: join(cache, 'cargo'), RUSTC: join(bin, 'rustc') },
    });
    const names = JSON.parse(result).packages.flatMap(pkg => pkg.targets)
        .filter(target => target.kind.includes('bin') && target.src_path === project.source)
        .map(target => target.name);
    if (names.length !== 1 || !/^[\w-]+$/.test(names[0])) {
        throw new Error('Cargo.toml must define one Rust binary for ' + relative(project.root, project.source));
    }
    return names[0];
}

function compileRust(temp, project, { toolchain, run: execute }) {
    if (!run('rustc', ['--version']).startsWith('rustc 1.99.1 ')) {
        throw new Error('The pinned Fastly Rust sysroot requires Rust 1.99.1.');
    }
    // The build runner clears rustup's environment. Invoke the selected binaries directly.
    cacheDirectories(join(cache, 'cargo'));
    const bin = join(run('rustc', ['--print', 'sysroot']), 'bin');
    const binary = rustBinary(project, bin);
    const linker = join(run('rustc', ['--print', 'target-libdir']), '../bin/rust-lld');
    run('tar', ['--no-same-owner', '-xf', verifiedArchive(sources.rustStd, 'rust-std.tar.xz'), '-C', temp]);
    const wrapper = join(temp, 'rustc.sh');
    fs.copyFileSync(join(import.meta.dirname, 'rustc.sh'), wrapper);
    fs.chmodSync(wrapper, 0o700);
    const target = join(temp, 'target');
    const lock = process.env.CROSSBIND_FASTLY_OFFLINE === '1' || process.env.CARGO_NET_OFFLINE === 'true' ? '--frozen' : '--locked';
    execute([join(bin, 'cargo'), 'build', lock, '--bin', binary, '--target', toolchain.triple, '--release', '-j', '2'], {
        in: project.root,
        env: {
            TMPDIR: temp, CARGO_HOME: join(cache, 'cargo'), CARGO_TARGET_DIR: target, RUSTC: join(bin, 'rustc'),
            RUSTC_WRAPPER: wrapper,
            CARGO_ENCODED_RUSTFLAGS: [
                '--sysroot=' + join(temp, 'rust-std-1.99.1-wasm32-wasip1', 'rust-std-wasm32-wasip1'),
                '--remap-path-prefix=' + cache + '=/fastly/cache',
                '--remap-path-prefix=' + temp + '=/fastly/cache',
                '--remap-path-prefix=' + project.root + '=/fastly/handler',
            ].join('\x1f'),
            CARGO_TARGET_WASM32_WASIP1_LINKER: linker,
        },
    });
    return join(target, toolchain.triple, 'release', binary + '.wasm');
}

export function compile(language, context) {
    const { work, project, inputs, toolchain, run: execute } = context;
    cacheDirectories(tools);
    const temp = fs.mkdtempSync(join(tools, '.build-'));
    try {
        // Expose only files covered by the output fingerprint, preserving relative includes.
        const root = join(temp, 'source');
        const staged = inputs.map(file => {
            const path = relative(project.root, file);
            if (isAbsolute(path) || path.startsWith('..')) throw new Error('Invalid Fastly input path ' + path);
            const to = join(root, path);
            fs.mkdirSync(dirname(to), { recursive: true });
            fs.copyFileSync(file, to, fs.constants.COPYFILE_EXCL);
            return to;
        });
        const source = { root, source: staged[1], name: project.name };
        const binary = language === 'cpp' ? compileCpp(temp, source, toolchain, execute) : compileRust(temp, source, context);
        pack(work, language, source, binary);
        return [language + '.wasm', language + '.tar.gz'];
    } finally {
        fs.rmSync(temp, { recursive: true, force: true });
    }
}
