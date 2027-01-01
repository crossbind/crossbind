import fs from 'node:fs';
import upath from 'upath';
import { expect, test } from 'vitest';
import curl from '../../../extensions/curl/base/index.js';
import gdal from '../../../extensions/gdal/base/index.js';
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

test('GDAL reads HDF5 where the project asks for it, under the name its recipe gives the library', () => {
    const conanPackages = (hdf5) => broughtBy({ ...gdal(), features: { hdf5 } }, 'linux').find(({ name }) => name === 'conan')?.packages;
    expect(conanPackages(false)).toBeUndefined();
    expect(conanPackages(true)).toHaveProperty('hdf5');

    for (const name of ['hdf5', 'libhdf5']) {
        const deps = { hdf5: { dir: '/h', libs: { [name]: `/h/lib${name}.a` } } };
        expect(argsOf(gdal, { platform: 'windows', deps })).toEqual(expect.arrayContaining(['-DGDAL_USE_HDF5=ON', `-DHDF5_hdf5_LIBRARY_RELEASE=/h/lib${name}.a`]));
    }
    expect(argsOf(gdal, { platform: 'linux' })).toContain('-DGDAL_USE_HDF5=OFF');
});

test('GDAL links the clock HDF5 reads on Windows, with HDF5 alone', () => {
    const flags = (hdf5) => gdal().library.linkFlags({ platform: 'windows', features: { hdf5 } });
    expect(flags(true)).toContain('-lwinpthread');
    expect(flags(false)).toEqual(['-lpsapi']);
});
