import { execFileSync } from 'node:child_process';
import { copyFileSync, lstatSync, mkdtempDisposableSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import docker from '../../../extensions/docker/index.js';
import linuxImage from '../../../extensions/linux/image.json' with { type: 'json' };
import { cargoTripleFor, rustStdLibsFor } from '../../../extensions/rust/src/cargoTarget.js';
import { RUST_DIGESTS, RUST_TOOL_BIN, RUST_TOOL_ROOT } from '../../../extensions/rust/src/rustTool.js';
import { quickjsSource, sources, version } from '../source.mjs';
import { cppFunctions, generate, rustFunctions } from './generate.mjs';

const root = import.meta.dirname;
const read = file => readFileSync(file, 'utf8');
// The fixture loads before the Rust language service connects. Read its published tool pin directly.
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

// Each input is an explicit project-relative file. Reject links at every level, including directories.
function input(root, file, suffix) {
    if (file === undefined) return;
    if (typeof file !== 'string' || isAbsolute(file) || !suffix.test(file) || /[\\:\0]/.test(file)) {
        throw new Error('Invalid QuickJS source path: ' + file);
    }
    const parts = file.split('/');
    let path = root;
    for (const [i, part] of parts.entries()) {
        if (!part || part === '..') throw new Error('Invalid QuickJS source path: ' + file);
        path = join(path, part);
        const stat = lstatSync(path, { throwIfNoEntry: false });
        if (i === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) {
            throw new Error('QuickJS needs a regular project file: ' + file);
        }
    }
    return path;
}

const output = (headerFile, rustFile) => ({
    compiles: headerFile === undefined,
    runsOn: ({ platform, arch, buildType }) =>
        buildType === 'release' && ((platform === 'linux' && arch === 'arm64') ||
            (process.platform === 'darwin' && platform === 'macos' && arch === process.arch)),
    inputs({ project }) {
        const header = input(project.root, headerFile, /\.h(pp)?$/);
        const rust = input(project.root, rustFile, /\.rs$/);
        const files = [root, join(root, '../source.mjs')];
        if (header) {
            files.push(header);
            // An inline definition can depend on a sibling header without altering the linked archive.
            if (dirname(header) !== project.root) files.push(dirname(header));
        }
        if (rust) files.push(rust, resolve(root, '../../../extensions/rust/src/rustBridgeGen.js'));
        return files;
    },
    build({ project, machine, platform, arch, toolchain, work, link = [], run }) {
        const target = { platform, arch };
        const { CC, CXX } = toolchain.buildEnv;
        const header = input(project.root, headerFile, /\.h(pp)?$/);
        const rust = input(project.root, rustFile, /\.rs$/);
        const bridge = generate([
            ...(header ? cppFunctions(header, CXX, toolchain.compileFlags, run) : []),
            ...(rust ? rustFunctions(read(rust)) : []),
        ]);
        using scratch = mkdtempDisposableSync(join(work, 'engine-'));
        const source = quickjsSource(scratch.path);
        writeFileSync(join(work, 'bindings.inc'), bridge.cpp);
        if (rust) {
            copyFileSync(rust, join(work, 'source.rs'));
            writeFileSync(join(work, 'bindings.rs'), read(join(root, 'bridge.rs')) + '\nmod source;\n' + bridge.rust);
            compileRust(work, target, machine);
        }
        run([CC, ...toolchain.compileFlags, '-std=gnu11', '-fwrapv', '-D_GNU_SOURCE', `-DCONFIG_VERSION="${version}"`,
            '-c', ...sources.map(file => join(source, file))], { hasNetwork: false });
        const file = 'quickjs.' + machine.name;
        // The engine's VERSION file would shadow libc++'s <version> on case-insensitive volumes.
        run([CXX, ...toolchain.compileFlags, '-std=c++20', '-iquote', source, '-iquote', work,
            ...(header ? ['-include', header] : []), join(root, 'host.cpp'),
            ...sources.map(file => file.replace(/\.c$/, '.o')), ...(rust ? ['libbindings.a'] : []), ...link,
            ...(rust ? rustStdLibsFor(target) : []),
            ...toolchain.linkFlags, '-o', file], { hasNetwork: false });
        copyFileSync(join(source, 'LICENSE'), join(work, file + '.quickjs.LICENSE'));
        return [file, file + '.quickjs.LICENSE'];
    },
});

export default function quickjs(platform, { header, rust } = { header: 'native/api.hpp', rust: 'functions.rs' }) {
    if (header === undefined && rust === undefined) throw new Error('QuickJS needs a C++ header or Rust source.');
    const options = {};
    if (header !== undefined) options.header = header;
    if (rust !== undefined) options.rust = rust;
    if (platform === 'linux') options.image = linuxImage;
    if (rust !== undefined) options.rustc = platform === 'linux' ? linuxRust : execFileSync('rustc', ['-vV'], { encoding: 'utf8' });
    return { name: 'quickjs', contract: 13, root, outputs: { quickjs: output(header, rust) }, options };
}
