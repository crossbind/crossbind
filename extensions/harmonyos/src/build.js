import { hash } from 'node:crypto';
import fs from 'node:fs';
import { join } from 'node:path';
import { inspect } from './sdk.js';

export function checkTools(options, output, settings) {
    return inspect(options, output, settings).checks;
}

function selected(context, options, output) {
    const { checks, tools } = inspect(options, output, context.settings);
    const errors = checks.filter(check => check.fail);
    if (errors.length) throw new Error(errors.map(check => check.fail).join('\n'));
    return tools;
}

export function compilerInputs(context, options, output) {
    const tools = selected(context, options, output);
    // CMake reads these when configuring each fresh build tree. Flags can contain private definitions.
    const keys = ['CXXFLAGS', 'LDFLAGS', 'CPATH', 'CPLUS_INCLUDE_PATH', 'LIBRARY_PATH', 'SDKROOT',
        'MACOSX_DEPLOYMENT_TARGET', 'CMAKE_TOOLCHAIN_FILE'];
    const environment = hash('sha256', JSON.stringify(keys.map(key => process.env[key])));
    const stamp = join(context.work, 'compilers.json');
    fs.rmSync(stamp, { force: true });
    fs.writeFileSync(stamp, JSON.stringify({ machine: context.machine, tools, environment }), { flag: 'wx' });
    return [stamp, ...tools.inputs];
}

function validate(file, readelf, run) {
    const stat = fs.lstatSync(file, { throwIfNoEntry: false });
    if (!stat?.isFile() || !stat.size) throw new Error('Missing HarmonyOS module ' + file);
    if (!readelf) return;
    // A host Linux .node can also be AArch64. Require the OHOS Node-API runtime as well.
    const info = run([readelf, '-h', '-d', file], { image: null, isRead: true });
    if (!/Type:\s+DYN\b/.test(info) || !/Machine:\s+AArch64\b/.test(info)
        || !/NEEDED\).*\[libace_napi\.z\.so\]/.test(info)) {
        throw new Error('Expected an ARM64 HarmonyOS shared library linked to libace_napi.z.so: ' + file);
    }
}

export function compile(context, options, output, project) {
    const tools = selected(context, options, output);
    const { work, run } = context;
    const target = output === 'harmonyos-native';
    const folder = target ? 'arm64-v8a' : 'host';
    using scratch = fs.mkdtempDisposableSync(join(work, 'cmake-'));
    const build = join(scratch.path, 'build');
    const binaries = join(scratch.path, folder);
    const configure = ['-S', join(project, 'src/main/cpp'), '-B', build, '-DCMAKE_BUILD_TYPE=Release',
        '-DCMAKE_LIBRARY_OUTPUT_DIRECTORY=' + binaries];
    if (target) {
        configure.push('-G', 'Ninja', '-DCMAKE_MAKE_PROGRAM=' + tools.ninja, '-DCMAKE_TOOLCHAIN_FILE=' + tools.toolchain,
            '-DOHOS_ARCH=arm64-v8a', '-DOHOS_PLATFORM=OHOS');
        if (tools.sysroot) configure.push('-DOHOS_RUST_SYSROOT=' + tools.sysroot);
    } else {
        configure.push('-G', 'Unix Makefiles', '-DCROSSBIND_NODE_INCLUDE=' + tools.include, '-DCMAKE_CXX_COMPILER=' + tools.cxx);
    }
    const local = { image: null, env: { RUSTUP_AUTO_INSTALL: '0' } };
    run([tools.cmake, ...configure], local);
    run([tools.cmake, '--build', build, '--parallel', '2'], local);

    // Publish only declared libraries, and keep the previous set until all of them are complete.
    const artifacts = { [folder]: { form: output } };
    const ready = join(scratch.path, 'ready');
    fs.mkdirSync(ready);
    for (const name of Object.keys(options.modules)) {
        const file = target ? 'lib' + name + '.so' : name + '.node';
        validate(join(binaries, file), tools.readelf, run);
        fs.renameSync(join(binaries, file), join(ready, file));
        artifacts[folder + '/' + file] = folder + '/' + file;
    }
    fs.rmSync(join(work, folder), { recursive: true, force: true });
    fs.renameSync(ready, join(work, folder));
    return artifacts;
}
