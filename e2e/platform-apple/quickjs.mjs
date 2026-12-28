import { execFileSync } from 'node:child_process';
import { mkdtempSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { sources, version } from '../platform-quickjs/source.mjs';
export { quickjsSource } from '../platform-quickjs/source.mjs';

// Only the engine and its C callback, with no shell, OS module or dynamic loader.
export function engineArchive(source, sdk, triple, probeArchive) {
    const directory = mkdtempSync(join(dirname(probeArchive), sdk + '-'));
    const clang = ['--sdk', sdk, 'clang', '-target', triple, '-Os', '-std=gnu11', '-fwrapv', '-I', source,
        '-DCONFIG_VERSION="' + version + '"', '-c'];
    const options = { cwd: directory, stdio: 'inherit' };
    execFileSync('xcrun', [...clang, ...sources.map(name => join(source, name)),
        join(import.meta.dirname, 'engine.c')], options);
    const archive = join(directory, 'libengine.a');
    execFileSync('xcrun', ['libtool', '-static', '-o', archive, probeArchive, 'engine.o',
        ...sources.map(name => name.slice(0, -2) + '.o')], options);
    return archive;
}
