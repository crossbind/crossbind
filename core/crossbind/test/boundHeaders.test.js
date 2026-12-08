import { describe, test, expect } from 'vitest';
import {
    boundHeaderSpecifiers, resolveBoundHeaders, headerAliases,
} from '../../../extensions/cpp/src/boundHeaders.js';

const zlibLinux = {
    package: { name: '@crossbind/extension-zlib-linux' },
    general: { alias: { package: '@crossbind/extension-zlib' }, extension: 'zlib' },
    paths: { native: [] },
};
// What zlib's descriptor gives cpp, and the project's cpp({ bindings: { headers } }).
const ZLIB = { via: 'zlib', isRoot: false, dir: '/ports/zlib', options: { publicHeaders: ['zlib.h'] } };
const projectOf = (cpp, allDependencies) => ({ paths: { project: '/app', native: ['/app/src/native'] }, allDependencies, declaredOptions: { cpp } });
const configOf = (headers, allDependencies = [zlibLinux]) => projectOf(
    [{ via: 'crossbind.config.js', isRoot: true, dir: '/app', options: { bindings: { headers } } }, ZLIB],
    allDependencies,
);

describe('boundHeaderSpecifiers', () => {
    test('binds nothing unless the config names headers', () => {
        expect(boundHeaderSpecifiers(projectOf([ZLIB], [zlibLinux]))).toEqual([]);
    });

    test('takes header paths as they are', () => {
        expect(boundHeaderSpecifiers(configOf(['@crossbind/extension-curl/curl/curl.h']))).toEqual(['@crossbind/extension-curl/curl/curl.h']);
    });

    test('expands a package name to the public headers its dependency lists', () => {
        expect(boundHeaderSpecifiers(configOf(['@crossbind/extension-zlib']))).toEqual(['@crossbind/extension-zlib/zlib.h']);
    });

    test('lists a header once when a package name and its path both name it', () => {
        expect(boundHeaderSpecifiers(configOf(['@crossbind/extension-zlib', '@crossbind/extension-zlib/zlib.h']))).toEqual(['@crossbind/extension-zlib/zlib.h']);
    });

    test('rejects a package name that no dependency lists public headers for', () => {
        expect(() => boundHeaderSpecifiers(configOf(['@crossbind/extension-proj']))).toThrow(/@crossbind\/extension-proj.*publicHeaders/);
    });

    test('rejects entries that are not names', () => {
        expect(() => boundHeaderSpecifiers(configOf('zlib.h'))).toThrow(/cpp's bindings\.headers/);
        expect(() => boundHeaderSpecifiers(configOf([42]))).toThrow(/cpp's bindings\.headers/);
    });

    // Every header binds into one entry module per runtime, so two packages may ship the same include path.
    test('keeps headers of two packages at the same include path', () => {
        expect(boundHeaderSpecifiers(configOf(['@crossbind/extension-a/types.h', '@crossbind/extension-b/types.h'])))
            .toEqual(['@crossbind/extension-a/types.h', '@crossbind/extension-b/types.h']);
    });
});

describe('resolveBoundHeaders', () => {
    const darwin = { platform: 'darwin', path: 'darwin-arm64-mt-release' };
    const linux = { platform: 'linux', path: 'linux-x64-mt-release' };

    // A desktop build has no target every platform package covers: the darwin one is missing on a linux host.
    test('resolves each header under the first target whose dependency ships it', () => {
        const resolve = (specifier, target) => {
            if (target === darwin) throw new Error('Could not resolve');
            return `/ports/zlib/linux/dist/prebuilt/${target.path}/include/zlib.h`;
        };

        expect(resolveBoundHeaders(['@crossbind/extension-zlib/zlib.h'], [darwin, linux], resolve)).toEqual([{
            specifier: '@crossbind/extension-zlib/zlib.h',
            file: '/ports/zlib/linux/dist/prebuilt/linux-x64-mt-release/include/zlib.h',
            target: linux,
        }]);
    });

    test('fails when no target ships the header', () => {
        expect(() => resolveBoundHeaders(['@crossbind/extension-zlib/zlib.h'], [darwin, linux], () => null))
            .toThrow(/@crossbind\/extension-zlib\/zlib\.h.*darwin-arm64-mt-release, linux-x64-mt-release/);
    });
});

// GNU libiconv binds libiconv_open, and its header names it iconv_open, the name its users call.
describe('headerAliases', () => {
    const header = [
        '#define iconv_t libiconv_t',
        '#define iconv_open libiconv_open',
        'extern iconv_t iconv_open (const char* tocode, const char* fromcode);',
        '#define deflateInit(strm, level) deflateInit_((strm), (level))',
        '#define ICONV_TRIVIALP 0',
    ].join('\n');

    test('pairs each object-like macro that renames a bound name with it', () => {
        expect(headerAliases(header, ['libiconv_open', 'ICONV_TRIVIALP'])).toEqual([{ local: 'iconv_open', wire: 'libiconv_open' }]);
    });

    test('leaves out a macro whose name is bound itself', () => {
        expect(headerAliases('#define compress compress\n', ['compress'])).toEqual([]);
    });
});
