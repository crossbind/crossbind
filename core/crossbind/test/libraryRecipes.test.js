import fs from 'node:fs';
import upath from 'upath';
import { expect, test } from 'vitest';
import arrow from '../../../extensions/arrow/base/index.js';
import curl from '../../../extensions/curl/base/index.js';
import gdal from '../../../extensions/gdal/base/index.js';
import hdf5 from '../../../extensions/hdf5/base/index.js';
import spatialite from '../../../extensions/spatialite/base/index.js';
import tiff from '../../../extensions/tiff/base/index.js';
import webp from '../../../extensions/webp/base/index.js';

const EXTENSIONS = upath.resolve(import.meta.dirname, '../../../extensions');
const libraries = await Promise.all(fs.readdirSync(EXTENSIONS)
    .filter((name) => fs.existsSync(`${EXTENSIONS}/${name}/base/index.js`))
    .map(async (name) => (await import(`../../../extensions/${name}/base/index.js`)).default()));
const broughtBy = ({ extensions, features }, platform) => (typeof extensions === 'function' ? extensions({ platform, features }) : extensions);
const packagesOf = (library) => Object.entries(library.library?.packages ?? {});

test.each(libraries.filter((library) => packagesOf(library).length > 0).map((library) => [library.name, library]))(
    'each platform package of %s depends on those of the libraries it brings',
    (name, library) => {
        for (const [platform, packageName] of packagesOf(library)) {
            const folder = packageName.slice(`@crossbind/extension-${name}-`.length);
            const { dependencies } = JSON.parse(fs.readFileSync(`${EXTENSIONS}/${name}/${folder}/package.json`, 'utf8'));
            const brought = broughtBy(library, platform).map((child) => child.library?.packages?.[platform]).filter(Boolean);
            expect(Object.keys(dependencies), packageName).toEqual(expect.arrayContaining(brought));
        }
    },
);

const argsOf = (library, target) => library().library.recipe.args({ features: {}, deps: {}, libType: 'static', threading: 'mt', ...target });

test('spatialite names the log library its Android code calls', () => {
    const { buildEnv } = spatialite().library.recipe;
    expect(buildEnv({ platform: 'android' }).LIBS.split(' ')).toContain('-llog');
    expect(buildEnv({ platform: 'ios' }).LIBS.split(' ')).not.toContain('-llog');
});

test('curl connects over IPv6, which an App Store app has to', () => {
    // On wasm the browser connects, over IPv6 too.
    const native = Object.keys(curl().library.packages).filter((platform) => platform !== 'wasm');
    for (const platform of native) expect(argsOf(curl, { platform }), platform).not.toContain('-DENABLE_IPV6=OFF');
});

test('curl brings zlib where the platform has none of its own', () => {
    const withZlib = Object.keys(curl().library.packages).filter((platform) => broughtBy(curl(), platform).some(({ name }) => name === 'zlib'));
    expect(withZlib.sort()).toEqual(['linux', 'linuxmusl', 'wasi', 'windows']);
    const deps = { zlib: { dir: '/z', libs: { z: '/z/libz.a' } } };
    expect(argsOf(curl, { platform: 'linux', deps })).toEqual(expect.arrayContaining(['-DZLIB_INCLUDE_DIR=/z/include', '-DZLIB_LIBRARY=/z/libz.a']));
});

test('tiff reads and writes WebP, so that GDAL does', () => {
    const deps = { webp: { dir: '/w', libs: { webp: '/w/libwebp.a' } } };
    expect(argsOf(tiff, { platform: 'linux', deps })).toEqual(expect.arrayContaining(['-Dwebp=ON', '-DWebP_INCLUDE_DIR=/w/include']));
});

test('webp takes its SIMD on the web, where it asks to be told', () => {
    expect(argsOf(webp, { platform: 'wasm' })).toContain('-DWEBP_ENABLE_SIMD=ON');
    expect(argsOf(webp, { platform: 'wasi' })).not.toContain('-DWEBP_ENABLE_SIMD=ON');
});

test('GDAL names every copy in it whose license its own file does not hold', () => {
    const names = gdal().library.bundled.map(({ name }) => name);
    expect(names).toEqual(expect.arrayContaining(['json-c', 'fast_float', 'libdivide', 'pmtiles', 'lerc-v1', 'argparse', 'fcstr']));
});

test('GDAL reads HDF5 where the project asks for it', () => {
    const isHdf5Brought = (isOn) => broughtBy({ ...gdal(), features: { hdf5: isOn } }, 'wasm').some(({ name }) => name === 'hdf5');
    expect(isHdf5Brought(false)).toBe(false);
    expect(isHdf5Brought(true)).toBe(true);

    const deps = { hdf5: { dir: '/h', libs: { hdf5: '/h/libhdf5.a', hdf5_hl: '/h/libhdf5_hl.a' } } };
    expect(argsOf(gdal, { platform: 'wasm', deps })).toEqual(expect.arrayContaining(['-DGDAL_USE_HDF5=ON', '-DHDF5_hdf5_LIBRARY_RELEASE=/h/libhdf5.a']));
    expect(argsOf(gdal, { platform: 'wasm' })).toContain('-DGDAL_USE_HDF5=OFF');
});

test('HDF5 reads compressed data with our zlib', () => {
    const deps = { zlib: { dir: '/z', libs: { z: '/z/libz.a' } } };
    expect(argsOf(hdf5, { platform: 'wasm', deps })).toEqual(expect.arrayContaining([
        '-DHDF5_ENABLE_ZLIB_SUPPORT=ON', '-DZLIB_INCLUDE_DIR=/z/include', '-DZLIB_LIBRARY_RELEASE=/z/libz.a',
    ]));
});

test('HDF5 asks for no time zone on WASI, which has none', () => {
    const edited = (platform) => hdf5().library.recipe.edits({ platform }).reduce((text, { find, replace }) => text.replace(find, replace), '        tzset();\n');
    expect(edited('wasi')).toBe('');
    expect(edited('linux')).toBe('        tzset();\n');
});

test('HDF5 locks no file on WASI, which has no locks', () => {
    const deps = { zlib: { dir: '/z', libs: { z: '/z/libz.a' } } };
    expect(argsOf(hdf5, { platform: 'wasi', deps })).toContain('-DHDF5_USE_FILE_LOCKING=OFF');
    expect(argsOf(hdf5, { platform: 'linux', deps })).not.toContain('-DHDF5_USE_FILE_LOCKING=OFF');
});

test('GDAL reads and writes Parquet where the project asks for it', () => {
    const isArrowBrought = (parquet) => broughtBy({ ...gdal(), features: { parquet } }, 'wasm').some(({ name }) => name === 'arrow');
    expect(isArrowBrought(false)).toBe(false);
    expect(isArrowBrought(true)).toBe(true);

    const deps = { arrow: { dir: '/a', libs: { arrow: '/a/libarrow.a', parquet: '/a/libparquet.a' } }, zstd: { dir: '/z', libs: { zstd: '/z/libzstd.a' } } };
    expect(argsOf(gdal, { platform: 'wasm', deps })).toEqual(expect.arrayContaining(['-DGDAL_USE_ARROW=ON', '-DGDAL_USE_PARQUET=ON', '-DArrow_DIR=/a/lib/cmake/Arrow']));
    expect(argsOf(gdal, { platform: 'wasm' })).toEqual(expect.arrayContaining(['-DGDAL_USE_ARROW=OFF', '-DGDAL_USE_PARQUET=OFF']));
});

const editedArrow = (platform, file, text) => arrow().library.recipe.edits({ platform })
    .filter(({ files, find }) => files.includes(file) && (typeof find === 'string' ? text.includes(find) : text.search(find) >= 0))
    .reduce((result, { find, replace }) => result.replace(find, replace), text);
const THIRD_PARTY = 'cpp/cmake_modules/ThirdpartyToolchain.cmake';

test('Arrow ships the license of every library it builds itself, each from a text its package holds', () => {
    const { bundled, recipe } = arrow().library;
    expect(bundled.map(({ name }) => name).sort()).toEqual(['boost', 'brotli', 'lz4', 'simdjson', 'snappy', 'thrift', 'uriparser', 'xsimd']);
    const copied = Object.entries(recipe.copyToSource);
    for (const [file] of copied) expect(fs.existsSync(`${EXTENSIONS}/arrow/base/${file}`), file).toBe(true);
    expect(bundled.flatMap(({ files }) => files).sort()).toEqual(copied.map(([, to]) => to).sort());
});

test('Arrow tells what it builds itself the processor, and every word of a compiler launcher', () => {
    const told = editedArrow('android', THIRD_PARTY, '    -DCMAKE_OSX_SYSROOT=${CMAKE_OSX_SYSROOT}');
    for (const name of ['CMAKE_OSX_SYSROOT', 'CMAKE_OSX_ARCHITECTURES', 'ANDROID_ABI', 'ANDROID_PLATFORM']) expect(told).toContain(`-D${name}=\${${name}}`);

    const launchers = ['C', 'CXX'].map((language) => `file(TO_CMAKE_PATH "\${CMAKE_${language}_COMPILER_LAUNCHER}" EP_CMAKE_${language}_COMPILER_LAUNCHER)`).join('\n');
    expect(editedArrow('linux', THIRD_PARTY, launchers)).toBe(['C', 'CXX']
        .map((language) => `string(REPLACE ";" \${EP_LIST_SEPARATOR} EP_CMAKE_${language}_COMPILER_LAUNCHER "\${CMAKE_${language}_COMPILER_LAUNCHER}")`).join('\n'));
});

test('Arrow leaves out what WASI lacks on WASI alone', () => {
    const signals = '#  define ARROW_HAVE_SIGACTION 1';
    expect(editedArrow('wasi', 'cpp/src/arrow/util/io_util.h', signals)).toBe('#  define ARROW_HAVE_SIGACTION 0');
    expect(editedArrow('linux', 'cpp/src/arrow/util/io_util.h', signals)).toBe(signals);
});

test('Arrow starts no threads on the web and WASI, where nothing may wait for them', () => {
    const deps = { zlib: { dir: '/z', libs: { z: '/z/libz.a' } }, zstd: { dir: '/s', libs: { zstd: '/s/libzstd.a' } } };
    for (const platform of ['wasm', 'wasi']) expect(argsOf(arrow, { platform, deps }), platform).toContain('-DARROW_ENABLE_THREADING=OFF');
    expect(argsOf(arrow, { platform: 'linux', deps })).toContain('-DARROW_ENABLE_THREADING=ON');
});
