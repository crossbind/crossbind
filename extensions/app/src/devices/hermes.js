import { createHash } from 'node:crypto';
import { constants, copyFileSync, globSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HERMES, HERMES_ANDROID } from '../utils/hermes.js';

export const watchGradle = '-Pwear=' + HERMES.version;

const app = join(import.meta.dirname, '../..');
const thirdParty = join(app, 'third_party');
const jsi = join(thirdParty, 'jsi');
const licenses = [['jsi', 'LICENSE'], ['fbjni', 'LICENSE'], ['libcxx', 'LICENSE.TXT']];
export const hermesInputs = [
    join(app, 'src/utils/hermes.js'), jsi, join(thirdParty, 'fbjni/LICENSE'), join(thirdParty, 'libcxx/LICENSE.TXT'),
];

// Only the app's pinned AAR can supply headers and libraries to the Wear build.
export function cachedHermes(cache) {
    const file = 'hermes-android-' + HERMES.version + '-release.aar';
    const pattern = 'caches/modules-2/files-2.1/com.facebook.hermes/hermes-android/' + HERMES.version + '/*/' + file;
    const [entry] = globSync(pattern, { cwd: cache });
    if (!entry) throw new Error('Missing cached Android app dependency: ' + file);
    const archive = join(cache, entry);
    if (createHash('sha256').update(readFileSync(archive)).digest('hex') !== HERMES_ANDROID.sha256) {
        throw new Error('Unexpected SHA-256 for ' + archive);
    }
    return archive;
}

export function prepareHermes({ hermes, project, assets, run, bin }) {
    run('unzip', ['-q', hermes, 'prefab/modules/hermesvm/include/*', 'jni/*/libhermesvm.so']);
    mkdirSync(assets, { recursive: true });
    for (const [component, file] of licenses) {
        copyFileSync(join(thirdParty, component, file), join(assets, component + '-LICENSE.txt'), constants.COPYFILE_EXCL);
    }
    return (abi, directory, compiler, flags, triple) => {
        run(join(bin, 'llvm-strip'), ['-o', join(directory, 'libc++_shared.so'),
            join(bin, '../sysroot/usr/lib', triple, 'libc++_shared.so')]);
        const includes = ['-I' + join(jsi, 'include'), '-I' + join(project, 'prefab/modules/hermesvm/include')];
        run(compiler, [...flags, ...includes, join(jsi, 'jsi.cpp'), '-Wl,-soname,libjsi.so', '-lc++_shared', '-o', join(directory, 'libjsi.so')]);
        return [...includes, '-L' + directory, '-L' + join(project, 'jni', abi), '-lhermesvm', '-ljsi', '-lc++_shared'];
    };
}
