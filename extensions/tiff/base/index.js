import cpp from '@crossbind/extension-cpp';
import jpegturbo from '@crossbind/extension-jpegturbo';
import lerc from '@crossbind/extension-lerc';
import webp from '@crossbind/extension-webp';
import zlib from '@crossbind/extension-zlib';
import zstd from '@crossbind/extension-zstd';
import { cmake } from 'crossbind/kit';

export default (options) => ({
    name: 'tiff',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({ publicHeaders: ['tiffio.h', 'tiff.h', 'tiffvers.h', 'tiffio_crossbind.h'] }), zlib(), jpegturbo(), zstd(), lerc(), webp()],
    library: {
        passEnv: ['TIFF_*'],
        packages: {
            wasm: '@crossbind/extension-tiff-wasm',
            wasi: '@crossbind/extension-tiff-wasi',
            android: '@crossbind/extension-tiff-android',
            ios: '@crossbind/extension-tiff-ios',
            macos: '@crossbind/extension-tiff-darwin',
            linux: '@crossbind/extension-tiff-linux',
            linuxmusl: '@crossbind/extension-tiff-linuxmusl',
            windows: '@crossbind/extension-tiff-win32',
        },
        libName: ['tiff', 'tiffxx'],
        programs: ({ features }) => (features.tools ? [
            'fax2ps', 'fax2tiff', 'pal2rgb', 'ppm2tiff', 'raw2tiff', 'tiff2bw', 'tiff2pdf', 'tiff2ps', 'tiff2rgba', 'tiffcmp', 'tiffcp',
            'tiffcrop', 'tiffdither', 'tiffdump', 'tiffinfo', 'tiffmedian', 'tiffset', 'tiffsplit',
        ] : []),
        recipe: {
            source: ({ version }) => `https://download.osgeo.org/libtiff/tiff-${version}.tar.gz`,
            sha256: '672bd7d10aee4606171afb864f3570b83340f6a33e2c186dc0512f7145ffdf6a',
            copyToPackage: { 'include/tiffio_crossbind.h': 'include/tiffio_crossbind.h' },
            args: ({ features, deps: { zlib: z, jpegturbo: jpeg, zstd: zs, lerc: l, webp: w } }) => [
                `-Dtiff-tools=${features.tools ? 'ON' : 'OFF'}`, '-Dtiff-tests=OFF', '-Dtiff-contrib=OFF', '-Dtiff-docs=OFF', '-Dld-version-script=OFF',
                // Apple frameworks would leave lib/libtiff.a an empty archive.
                '-Dtiff-framework=OFF',
                ...(z ? ['-Dzlib=ON', `-DZLIB_INCLUDE_DIR=${z.dir}/include`, `-DZLIB_LIBRARY=${z.libs.z}`, `-DZLIB_LIBRARY_RELEASE=${z.libs.z}`] : []),
                ...(jpeg ? ['-Djpeg=ON', `-DJPEG_INCLUDE_DIR=${jpeg.dir}/include`, `-DJPEG_LIBRARY=${jpeg.libs.jpeg}`] : []),
                ...(zs ? ['-Dzstd=ON', `-DZSTD_INCLUDE_DIR=${zs.dir}/include`, `-DZSTD_LIBRARY=${zs.libs.zstd}`] : []),
                ...(l ? ['-Dlerc=ON', `-DLERC_INCLUDE_DIR=${l.dir}/include`, `-DLERC_LIBRARY=${l.libs.Lerc}`] : []),
                ...(w ? ['-Dwebp=ON', `-DWebP_INCLUDE_DIR=${w.dir}/include`, `-DWebP_LIBRARY_RELEASE=${w.libs.webp}`] : []),
                // A static libwebp does not say that it needs its sharpyuv.
                ...(w && features.tools ? [`-DCMAKE_CXX_STANDARD_LIBRARIES=${w.libs.sharpyuv}`] : []),
            ],
            build: cmake,
        },
    },
});
