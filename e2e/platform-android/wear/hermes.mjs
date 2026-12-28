import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, globSync, mkdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { HERMES, HERMES_ANDROID } from '../../../extensions/app/src/utils/hermes.js';

export const watchGradle = '-Pwear=' + HERMES.version;

const thirdParty = join(import.meta.dirname, '../../../extensions/app/third_party');
const jsi = join(thirdParty, 'jsi');

// The Android app's pinned dependencies, already cached locally. Reject stale archives before extraction.
function verified(cache, group, name, version, file, digest) {
    const [archive] = globSync(join(cache, 'caches/modules-2/files-2.1', group, name, version, '*', file));
    if (!archive) throw new Error('Missing cached Android app dependency: ' + file);
    assert.equal(createHash('sha256').update(readFileSync(archive)).digest('hex'), digest, file);
    return archive;
}

export function cachedHermes(cache) {
    return verified(cache, 'com.facebook.hermes', 'hermes-android', HERMES.version,
        'hermes-android-' + HERMES.version + '-release.aar', HERMES_ANDROID.sha256);
}

export function prepareHermes({ hermes, project, assets, run, bin }) {
    run('unzip', ['-q', hermes, 'prefab/modules/hermesvm/include/*', 'jni/*/libhermesvm.so']);
    mkdirSync(assets);
    for (const [component, file] of [['jsi', 'LICENSE'], ['fbjni', 'LICENSE'], ['libcxx', 'LICENSE.TXT']]) {
        copyFileSync(join(thirdParty, component, file), join(assets, component + '-LICENSE.txt'));
    }
    return (abi, directory, compiler, flags, triple) => {
        run(join(bin, 'llvm-strip'), ['-o', join(directory, 'libc++_shared.so'),
            join(bin, '../sysroot/usr/lib', triple, 'libc++_shared.so')]);
        const includes = ['-I' + join(jsi, 'include'), '-I' + join(project, 'prefab/modules/hermesvm/include')];
        run(compiler, [...flags, ...includes, join(jsi, 'jsi.cpp'), '-Wl,-soname,libjsi.so', '-lc++_shared', '-o', join(directory, 'libjsi.so')]);
        return [...includes, '-L' + directory, '-L' + join(project, 'jni', abi), '-lhermesvm', '-ljsi', '-lc++_shared'];
    };
}

// On a Mac with the app's Hermes already built, run the same JNI code against the native framework.
export function hostHermes() {
    const apple = join(homedir(), '.crossbind/cache/hermes', HERMES.version, 'source/destroot');
    const frameworks = join(apple, 'Library/Frameworks/macosx');
    if (process.platform !== 'darwin' || !existsSync(join(frameworks, 'hermesvm.framework'))) return null;
    return ['-I' + join(apple, 'include'), join(jsi, 'jsi.cpp'), '-F' + frameworks, '-framework', 'hermesvm', '-Wl,-rpath,' + frameworks];
}
