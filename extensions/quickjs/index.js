import { execFileSync } from 'node:child_process';
import { copyFileSync, lstatSync, mkdirSync, mkdtempDisposableSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import docker from '@crossbind/extension-docker';
import linux from '@crossbind/extension-linux';
import { cargoTripleFor, rustStdLibsFor } from '@crossbind/extension-rust/src/cargoTarget.js';
import { RUST_DIGESTS, RUST_TOOL_BIN, RUST_TOOL_ROOT } from '@crossbind/extension-rust/src/rustTool.js';
import { license, licenseText, quickjsSource, sha256, sources, sourceUrl, version } from './src/source.mjs';
import { cppFunctions, generate, rustFunctions } from './src/generate.mjs';

const root = import.meta.dirname;
const src = join(root, 'src');
const read = file => readFileSync(file, 'utf8');
const linuxImage = linux().platform.image;
// The Rust language extension need not be configured for a standalone Rust input.
const linuxRust = {
    name: 'rust-linux', image: RUST_DIGESTS.registry + '/rust-linux',
    ...RUST_DIGESTS.images['rust-linux'],
};

function compileRust(work, target, machine) {
    const args = ['--edition=2024', '--crate-type=staticlib', '-O', 'bindings.rs', '-o', 'libbindings.a'];
    if (target.platform === 'linux') {
        // Use the same native tool mount as the Rust extension, without running Cargo or a JS registration bridge.
        const [tool, ...params] = docker().runner({
            image: linuxImage, architecture: 'linux/arm64', hasNetwork: false, env: {},
            mounts: [{ host: work, container: '/build' }], cwd: '/build',
            tools: [{ pin: linuxRust, root: RUST_TOOL_ROOT, bins: [RUST_TOOL_BIN] }],
            argv: ['rustc', '--target', cargoTripleFor(target), ...args],
        });
        execFileSync(tool, params, { stdio: 'inherit' });
    } else {
        execFileSync('rustc', args, { cwd: work, stdio: 'inherit', env: { ...process.env, MACOSX_DEPLOYMENT_TARGET: machine.version } });
    }
}

function sourcePath(file, suffix) {
    if (file === undefined) return;
    if (typeof file !== 'string' || isAbsolute(file) || !suffix.test(file) || /[\\:\0\r\n]/.test(file) ||
        file.split('/').some(part => !part || part === '..')) {
        throw new Error('Invalid QuickJS source path: ' + String(file));
    }
    return file.split('/').filter(part => part !== '.').join('/');
}

// Reject links at every level, including directories, before cache lookup and compilation.
function input(root, file, optional = false) {
    if (file === undefined) return;
    const parts = file.split('/');
    let path = root;
    for (const [i, part] of parts.entries()) {
        path = join(path, part);
        const stat = lstatSync(path, { throwIfNoEntry: false });
        if (optional && !stat) return;
        if (i === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) {
            throw new Error('QuickJS needs a regular project file: ' + file);
        }
    }
    return path;
}

// Inline definitions are compiled into the host, so editing an included file
// can change the executable without changing the linked project archive.
function headerInputs(root, header) {
    const files = new Set([header]);
    for (const file of files) {
        for (const [, name] of read(file).matchAll(/^[ \t]*#[ \t]*(?:include|import)[ \t]*"([^"\r\n]+)"/gm)) {
            const path = relative(root, resolve(dirname(file), name));
            if (!path || isAbsolute(path) || path === '..' || path.startsWith('..' + sep)) continue;
            const dependency = input(root, path.split(sep).join('/'), true);
            if (dependency) files.add(dependency);
        }
    }
    return files;
}

const output = (headerFile, rustFile) => ({
    compiles: headerFile === undefined,
    bundled: [{
        name: 'quickjs', npmName: null, version: null, nativeVersion: version, license, licenseText, sha256, sourceUrl,
        licenseNotes: 'QuickJS engine embedded in the executable', isRuntime: true,
    }],
    runsOn: ({ platform, arch, buildType }) =>
        buildType === 'release' && ((platform === 'linux' && arch === 'arm64') ||
            (process.platform === 'darwin' && platform === 'macos' && arch === process.arch)),
    inputs({ project, platform, work }) {
        if (!headerFile && !rustFile) throw new Error('QuickJS needs a C++ header or Rust source.');
        const header = input(project.root, headerFile);
        const rust = input(project.root, rustFile);
        const files = [src];
        if (header) {
            files.push(...headerInputs(project.root, header));
            // Keep the existing directory fallback for macro includes, but never hash the entire project.
            if (dirname(header) !== project.root) files.push(dirname(header));
        }
        if (rust) {
            files.push(rust, fileURLToPath(import.meta.resolve('@crossbind/extension-rust/src/rustBridgeGen.js')));
            if (platform === 'linux') {
                files.push(fileURLToPath(import.meta.resolve('@crossbind/extension-rust/src/toolchain-digests.json')));
            } else if (platform === 'macos') {
                // A compiler change must also invalidate Rust-only builds that have no native project archive.
                const stamp = join(work, 'rustc-version.txt');
                mkdirSync(work, { recursive: true });
                rmSync(stamp, { force: true });
                writeFileSync(stamp, execFileSync('rustc', ['-vV']), { flag: 'wx' });
                files.push(stamp);
            }
        }
        return files;
    },
    build({ project, machine, platform, arch, toolchain, work, link = [], run }) {
        const target = { platform, arch };
        const { CC, CXX } = toolchain.buildEnv;
        const header = input(project.root, headerFile);
        const rust = input(project.root, rustFile);
        const bridge = generate([
            ...(header ? cppFunctions(header, CXX, toolchain.compileFlags, run) : []),
            ...(rust ? rustFunctions(read(rust)) : []),
        ]);
        using scratch = mkdtempDisposableSync(join(work, 'engine-'));
        const source = quickjsSource(scratch.path);
        writeFileSync(join(work, 'bindings.inc'), bridge.cpp);
        if (rust) {
            copyFileSync(rust, join(work, 'source.rs'));
            writeFileSync(join(work, 'bindings.rs'), read(join(src, 'bridge.rs')) + '\nmod source;\n' + bridge.rust);
            compileRust(work, target, machine);
        }
        run([CC, ...toolchain.compileFlags, '-O2', '-std=gnu11', '-fwrapv', '-D_GNU_SOURCE', `-DCONFIG_VERSION="${version}"`,
            '-c', ...sources.map(file => join(source, file))], { hasNetwork: false });
        const file = 'quickjs.' + machine.name;
        // The engine's VERSION file would shadow libc++'s <version> on case-insensitive volumes.
        run([CXX, ...toolchain.compileFlags, '-O2', '-std=c++20', '-iquote', source, '-iquote', work,
            ...(header ? ['-include', header] : []), join(src, 'host.cpp'),
            ...sources.map(file => file.replace(/\.c$/, '.o')), ...(rust ? ['libbindings.a'] : []), ...link,
            ...(rust ? rustStdLibsFor(target) : []),
            ...toolchain.linkFlags, '-o', file], { hasNetwork: false });
        copyFileSync(join(source, 'LICENSE'), join(work, file + '.quickjs.LICENSE'));
        return [file, file + '.quickjs.LICENSE'];
    },
});

export default function quickjs(options = {}) {
    if (!options || typeof options !== 'object' || Array.isArray(options)) throw new Error('QuickJS expects an options object.');
    const unknown = Object.keys(options).find(key => !['header', 'rust'].includes(key));
    if (unknown !== undefined) throw new Error('Unknown QuickJS option: ' + unknown);
    const header = sourcePath(options.header, /\.h(pp)?$/);
    const rust = sourcePath(options.rust, /\.rs$/);
    const selected = {};
    if (header) selected.header = header;
    if (rust) selected.rust = rust;
    return { name: 'quickjs', contract: 13, root, outputs: { quickjs: output(header, rust) }, options: selected };
}
