// Local proof with WASI SDK 35, Rust 1.99.1 and Cargo.
// Keep the preview 1 sysroot and Cargo cache separate from every crossbind target.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { basename, join, resolve } from 'node:path';
import { rootCertificates } from 'node:tls';
import { normalizePackage } from './archive.mjs';
import sources from './sources.json' with { type: 'json' };

export const cache = resolve(import.meta.dirname, '../../../.chatgpt/validation/fastly');
export const tools = join(cache, process.platform + '-' + process.arch);
const run = (command, args, env = process.env) => execFileSync(command, args, { cwd: import.meta.dirname, env, encoding: 'utf8' }).trim();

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

function pack(output, language, { root, name }, prebuilt) {
    const project = fs.mkdtempSync(join(output, '.package-'));
    try {
        const wasm = join(output, language + '.wasm');
        const bytes = fs.readFileSync(prebuilt ?? wasm);
        checkHandler(bytes);
        if (prebuilt) fs.writeFileSync(wasm, bytes);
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
        fs.writeFileSync(join(output, language + '.tar.gz'), packed);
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
    const work = fs.mkdtempSync(join(cache, '.download-'));
    try {
        const temp = join(work, name);
        run('curl', ['-fsSL', '--proto', '=https', '--retry', '2', '-o', temp, pin.url]);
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
    fs.mkdirSync(cache, { recursive: true });
    return verifiedArchive(pin, basename(pin.url));
}

export function prepareServer() {
    fs.mkdirSync(join(tools, 'build-tmp'), { recursive: true });
    install('fastly');
    install('viceroy');
}

// Use the SDK's paired Clang and LLD on every host. The handler is freestanding,
// so only the binaries and their shared libraries are needed from the SDK.
function compileCpp(temp, project, { buildEnv, compileFlags, linkFlags }, execute) {
    const archive = toolArchive('wasiSdk');
    const stage = fs.mkdtempSync(join(tools, '.wasi-sdk-'));
    try {
        const sdk = basename(archive, '.tar.gz');
        const files = ['lib', 'bin/clang', 'bin/clang-23', 'bin/clang++', 'bin/lld', 'bin/wasm-ld'];
        run('tar', ['--no-same-owner', '-xf', archive, '-C', stage, ...files.map(file => sdk + '/' + file)]);
        const bin = join(stage, sdk, 'bin');
        execute([join(bin, buildEnv.CXX), ...compileFlags, '-c', join(project.root, 'main.cpp'), '-o', 'cpp.o'], { env: { TMPDIR: temp } });
        execute([join(bin, buildEnv.LD), ...linkFlags, 'cpp.o', '-o', 'cpp.wasm']);
    } finally {
        fs.rmSync(stage, { recursive: true, force: true });
    }
}

export function compile(language, { work, project, toolchain, run: execute }) {
    const temp = join(tools, 'build-tmp');
    fs.mkdirSync(temp, { recursive: true });
    if (language === 'rust' && !run('rustc', ['--version']).startsWith('rustc 1.99.1 ')) {
        throw new Error('The pinned Fastly Rust sysroot requires Rust 1.99.1.');
    }
    if (language === 'cpp') {
        compileCpp(temp, project, toolchain, execute);
    } else {
        const linker = join(run('rustc', ['--print', 'target-libdir']), '../bin/rust-lld');
        // The WASI target sysroot is shared by all hosts. Its path participates
        // in Cargo's crate identity, so keep the host CPU out of that path.
        run('tar', ['--no-same-owner', '-xf', verifiedArchive(sources.rustStd, 'rust-std.tar.xz'), '-C', cache]);
        const wrapper = join(work, 'rustc.sh');
        fs.copyFileSync(join(import.meta.dirname, 'rustc.sh'), wrapper);
        fs.chmodSync(wrapper, 0o755);
        const target = join(work, 'target', createHash('sha256').update(fs.readFileSync(wrapper)).digest('hex').slice(0, 16));
        // The build runner clears rustup's environment. Resolve the selected toolchain
        // once and invoke its binaries directly, including the compiler Cargo starts.
        const bin = join(run('rustc', ['--print', 'sysroot']), 'bin');
        const lock = process.env.CARGO_NET_OFFLINE === 'true' ? '--frozen' : '--locked';
        execute([join(bin, 'cargo'), 'build', lock, '--target', toolchain.triple, '--release', '-j', '2'], {
            in: project.root,
            env: {
                TMPDIR: temp, CARGO_HOME: join(cache, 'cargo'), CARGO_TARGET_DIR: target, RUSTC: join(bin, 'rustc'),
                RUSTC_WRAPPER: wrapper,
                CARGO_ENCODED_RUSTFLAGS: [
                    '--sysroot=' + join(cache, 'rust-std-1.99.1-wasm32-wasip1', 'rust-std-wasm32-wasip1'),
                    '--remap-path-prefix=' + cache + '=/fastly/cache',
                    '--remap-path-prefix=' + project.root + '=/fastly/handler',
                ].join('\x1f'),
                CARGO_TARGET_WASM32_WASIP1_LINKER: linker,
            },
        });
        fs.copyFileSync(join(target, toolchain.triple, 'release/rust.wasm'), join(work, 'rust.wasm'));
    }
    pack(work, language, project);
    return [language + '.wasm', language + '.tar.gz'];
}
