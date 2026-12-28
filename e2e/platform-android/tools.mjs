import { execFileSync } from 'node:child_process';
import { accessSync } from 'node:fs';
import { join } from 'node:path';
import { buildTools as deviceTools } from '../../extensions/app/src/devices/tools.js';
import { hostHermes } from './wear/hermes.mjs';

export { sdkTools } from '../../extensions/app/src/devices/tools.js';

export function buildTools(target) {
    const tools = deviceTools(target, import.meta.dirname);
    const host = target === 'wear' ? hostHermes() : [];
    if (host) {
        accessSync(join(tools.jdk, 'include/jni.h'));
        accessSync(join(tools.jdk, 'include', process.platform, 'jni_md.h'));
        execFileSync('c++', ['--version'], { timeout: 20000 });
    } else console.warn('SKIP Wear JNI host test: the app’s macOS Hermes framework is missing.');
    const { api, compilers, javaVersion, gradleVersion } = tools;
    console.log(`${target} tools: API ${api}, ${Object.keys(compilers).join(', ')}, JDK ${javaVersion}, Gradle ${gradleVersion}`);
    return { ...tools, host };
}

export function packageAssets(target, entries, prefix) {
    const files = target === 'wear' ? ['fbjni-LICENSE.txt', 'jsi-LICENSE.txt', 'libcxx-LICENSE.txt']
        : ['index.html', 'tv.js', 'bridge.js', 'libcxx-LICENSE.txt'];
    const actual = entries.filter(file => /^(?:[^/]+\/)?assets\//.test(file) && !file.endsWith('/')).sort();
    const expected = files.map(file => prefix + 'assets/' + file).sort();
    if (actual.length !== expected.length || actual.some((file, i) => file !== expected[i])) {
        throw new Error(`Unexpected ${target} package assets. Expected ${expected.join(', ')}, found ${actual.join(', ')}`);
    }
    return files;
}
