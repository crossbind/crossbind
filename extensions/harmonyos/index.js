import fs from 'node:fs';
import { join } from 'node:path';
import { checkTools, compile, compilerInputs } from './src/build.js';
import { configure, inputs, stage } from './src/project.js';
import { ndk } from './src/sdk.js';

const host = { darwin: 'macos', win32: 'windows' }[process.platform] ?? process.platform;

// The source project needs no SDK. Resolve the target compiler only for native builds.
function toolchain({ arch = 'arm64', settings = {} } = {}) {
    if (arch !== 'arm64') throw new Error('HarmonyOS requires arm64.');
    const { root, toolchain, cxx } = ndk(settings);
    const triple = 'aarch64-linux-ohos';
    const flags = ['--target=' + triple, '--sysroot=' + join(root, 'sysroot')];
    return {
        triple, buildEnv: { CC: join(root, 'llvm/bin/clang'), CXX: cxx },
        compileFlags: [...flags, '-fPIC'], linkFlags: flags,
        cmake: { CMAKE_TOOLCHAIN_FILE: toolchain, OHOS_PLATFORM: 'OHOS', OHOS_ARCH: 'arm64-v8a' },
    };
}

function descriptor(output, options) {
    const source = output === 'harmonyos';
    const node = output === 'harmonyos-node';
    const form = source ? 'harmonyos-project' : output;
    return {
        native: false,
        runsOn({ platform, arch, buildType, threading = 'st' }) {
            if (buildType !== 'release') return false;
            if (node) return ['macos', 'linux'].includes(platform) && platform === host && arch === process.arch;
            return platform === 'harmonyos' && arch === 'arm64' && threading === 'st';
        },
        forms: node ? { macos: [form], linux: [form] } : { harmonyos: [form] },
        product: { facts: () => ({}) },
        inputs(context) {
            const files = inputs(options);
            return source ? files : [...files, ...compilerInputs(context, options, output)];
        },
        build(context) {
            const { work } = context;
            using temporary = fs.mkdtempDisposableSync(join(work, 'harmonyos-'));
            const project = join(temporary.path, 'module');
            stage(project, options);
            if (!source) return compile(context, options, output, project);

            // Publish by file so removing a module retires only its generated files.
            const folder = join(work, 'module');
            fs.rmSync(folder, { recursive: true, force: true });
            fs.renameSync(project, folder);
            const files = { module: { form } };
            for (const path of fs.readdirSync(folder)) files['module/' + path] = options.name + '/' + path;
            return files;
        },
    };
}

export default function harmonyos(settings) {
    const options = settings === undefined ? undefined : configure(settings);
    const names = ['harmonyos', 'harmonyos-native', 'harmonyos-node'];
    const outputs = Object.fromEntries(names.map(name => [name, descriptor(name, options)]));
    return {
        name: 'harmonyos', contract: 13, root: import.meta.dirname, options, outputs,
        platform: {
            host, threading: ['st'], machines: { arm64: { cpu: 'aarch64', os: 'ohos', abi: 'arm64-v8a' } },
            toolchain,
        },
        settings: {
            OHOS_NDK_HOME: { help: 'Path to the HarmonyOS SDK openharmony/native directory' },
            OHOS_RUST_SYSROOT: { help: 'Rust sysroot with aarch64-unknown-linux-ohos libraries' },
            NODE_INCLUDE_DIR: { help: 'Node.js headers for the HarmonyOS host check' },
        },
        doctor({ config = {}, platforms, settings = {} }) {
            const selected = [config.platforms ?? platforms ?? []].flat().map(platform => platform === 'host' ? host : platform);
            const requested = [config.output ?? 'harmonyos'].flat();
            return names.filter(name => requested.includes(name)).flatMap(name => {
                const node = name === 'harmonyos-node';
                const platform = node ? host : 'harmonyos';
                const arch = node ? process.arch : 'arm64';
                if (selected.length && !selected.includes(platform)) return [];
                if (config.arch && typeof config.arch !== 'function' && ![config.arch].flat().includes(arch)) {
                    return [{ fail: name + ' requires ' + platform + ' ' + arch + '.' }];
                }
                try {
                    inputs(options);
                    if (name === 'harmonyos') return [{ ok: 'HarmonyOS project sources and declarations found.' }];
                    return checkTools(options, name, settings);
                } catch (error) {
                    return [{ fail: name + ' ' + error.message }];
                }
            });
        },
    };
}
