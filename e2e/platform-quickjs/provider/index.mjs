import { execFileSync } from 'node:child_process';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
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

const quickjs = {
    runsOn: ({ platform, arch, buildType }) =>
        buildType === 'release' && ((platform === 'linux' && arch === 'arm64') ||
            (process.platform === 'darwin' && platform === 'macos' && arch === process.arch)),
    inputs({ project }) {
        return [root, join(root, '../source.mjs'), resolve(root, '../../../extensions/rust/src/rustBridgeGen.js'),
            join(project.root, 'native'), join(project.root, 'functions.rs')];
    },
    build({ project, machine, platform, arch, toolchain, work, link, run }) {
        const target = { platform, arch };
        const { CC, CXX } = toolchain.buildEnv;
        const native = join(project.root, 'native');
        const rust = join(project.root, 'functions.rs');
        const bridge = generate([
            ...cppFunctions(join(native, 'api.hpp'), CXX, toolchain.compileFlags, run),
            ...rustFunctions(read(rust)),
        ]);
        const source = quickjsSource();
        writeFileSync(join(work, 'bindings.inc'), bridge.cpp);
        copyFileSync(rust, join(work, 'source.rs'));
        writeFileSync(join(work, 'bindings.rs'), read(join(root, 'bridge.rs')) + '\nmod source;\n' + bridge.rust);
        compileRust(work, target, machine);
        run([CC, ...toolchain.compileFlags, '-std=gnu11', '-fwrapv', '-D_GNU_SOURCE', `-DCONFIG_VERSION="${version}"`,
            '-c', ...sources.map(file => join(source, file))], { hasNetwork: false });
        const file = 'quickjs.' + machine.name;
        // The engine's VERSION file would shadow libc++'s <version> on case-insensitive volumes.
        run([CXX, ...toolchain.compileFlags, '-std=c++20', '-iquote', source, '-iquote', native, '-iquote', work, join(root, 'host.cpp'),
            ...sources.map(file => file.replace(/\.c$/, '.o')), 'libbindings.a', ...link, ...rustStdLibsFor(target),
            ...toolchain.linkFlags, '-o', file], { hasNetwork: false });
        copyFileSync(join(source, 'LICENSE'), join(work, file + '.quickjs.LICENSE'));
        return [file, file + '.quickjs.LICENSE'];
    },
};

export default platform => ({
    name: 'quickjs', contract: 13, root, outputs: { quickjs },
    options: platform === 'linux' ? { rustc: linuxRust, image: linuxImage } :
        { rustc: execFileSync('rustc', ['-vV'], { encoding: 'utf8' }) },
});
