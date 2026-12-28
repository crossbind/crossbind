// node e2e/platform-harmony/run.mjs [--ohos]
// The default checks the Node-API boundary. --ohos builds only the two device libraries.
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const cwd = import.meta.dirname;
const run = (file, args) => execFileSync(file, args, { cwd, stdio: 'inherit', timeout: 90000 });
const target = process.argv[2];
if (target && target !== '--ohos') throw new Error('Expected --ohos for an arm64-v8a build');
const work = target ? 'dist/arm64-v8a' : 'dist/host';
const options = ['-S', 'entry/src/main/cpp', '-B', work, '-DCMAKE_BUILD_TYPE=Release'];
let cmake = 'cmake';

if (target) {
    const sdk = process.env.OHOS_NDK_HOME;
    if (!sdk || !existsSync(resolve(sdk, 'build/cmake/ohos.toolchain.cmake'))) {
        throw new Error('Set OHOS_NDK_HOME to the installed HarmonyOS SDK openharmony/native directory.');
    }
    const sysroot = process.env.OHOS_RUST_SYSROOT;
    cmake = resolve(sdk, 'build-tools/cmake/bin/cmake');
    options.push('-G', 'Ninja', '-DCMAKE_MAKE_PROGRAM=' + resolve(sdk, 'build-tools/cmake/bin/ninja'),
        '-DCMAKE_TOOLCHAIN_FILE=' + resolve(sdk, 'build/cmake/ohos.toolchain.cmake'),
        '-DOHOS_ARCH=arm64-v8a', '-DOHOS_PLATFORM=OHOS', '-DOHOS_RUST_SYSROOT=' + (sysroot ? resolve(sysroot) : ''));
} else {
    if (!['darwin', 'linux'].includes(process.platform)) throw new Error('The Node-API probe requires macOS or Linux.');
    const headers = resolve(process.env.NODE_INCLUDE_DIR ?? join(dirname(process.execPath), '../include/node'));
    if (!existsSync(join(headers, 'node_api.h'))) throw new Error('Set NODE_INCLUDE_DIR to the directory containing node_api.h.');
    options.push('-DPROBE_NODE_INCLUDE=' + headers);
}
run(cmake, options);
run(cmake, ['--build', work, '--parallel', '2']);
if (!target) {
    for (let i = 0; i < 2; ++i) run(process.execPath, ['--expose-gc', 'host.mjs']);
}
