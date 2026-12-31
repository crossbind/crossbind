import cpp from '@crossbind/extension-cpp';
import jpegturbo from '@crossbind/extension-jpegturbo';
import proj from '@crossbind/extension-proj';
import tiff from '@crossbind/extension-tiff';
import zlib from '@crossbind/extension-zlib';
import { configure } from 'crossbind/kit';

// Its C driver links C++ archives (proj), so each platform's C++ runtime is spelled out.
const CXX_LIBS = {
    wasm: '-lsqlite3',
    android: '-lstdc++',
    ios: '-lc++',
    macos: '-lc++',
    // Static libc++ and proj need what glibc 2.28 still keeps in separate libraries.
    linux: '-lc++ -lpthread -ldl -lm',
    linuxmusl: '-lc++ -lm',
    windows: '-lc++',
    // -fwasm-exceptions at link selects the eh/ sysroot, which has libunwind and libsetjmp.
    wasi: '-fwasm-exceptions -lc++ -lc++abi -lunwind -lsetjmp',
};

export default (options) => ({
    name: 'geotiff',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [
        cpp({
            publicHeaders: ['geotiff.h', 'geotiffio.h', 'xtiffio.h', 'geo_normalize.h', 'geokeys.h', 'geovalues.h', 'geotiff_crossbind.h'],
            headerPrelude: { 'geo_keyp.h': ['geo_tiffp.h'], 'geonames.h': ['geokeys.h', 'geovalues.h'] },
            // Their key and code enums are filled from .inc files included inside the enum bodies.
            swigInlineIncludes: {
                'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'],
                'geovalues.h': [
                    'epsg_gcs.inc', 'epsg_datum.inc', 'epsg_units.inc', 'epsg_ellipse.inc', 'epsg_pm.inc', 'epsg_pcs.inc', 'epsg_proj.inc',
                    'geo_ctrans.inc', 'epsg_vertcs.inc',
                ],
            },
        }),
        proj(), tiff(), zlib(), jpegturbo(),
    ],
    library: {
        packages: {
            wasm: '@crossbind/extension-geotiff-wasm',
            wasi: '@crossbind/extension-geotiff-wasi',
            android: '@crossbind/extension-geotiff-android',
            ios: '@crossbind/extension-geotiff-ios',
            macos: '@crossbind/extension-geotiff-darwin',
            linux: '@crossbind/extension-geotiff-linux',
            linuxmusl: '@crossbind/extension-geotiff-linuxmusl',
            windows: '@crossbind/extension-geotiff-win32',
        },
        programs: ({ features }) => (features.tools ? ['listgeo', 'geotifcp', 'applygeo'] : []),
        recipe: {
            source: ({ version }) => `https://download.osgeo.org/geotiff/libgeotiff/libgeotiff-${version}.tar.gz`,
            sha256: '8307854bb4fe49ae40889229e4648552385b027779d904a0bf9957ba562185ec', // libgeotiff-1.7.5.tar.gz
            edits: ({ features }) => [
                { files: ['geo_strtod.c'], find: 'double GTIFAtof(const char', replace: 'double GTIFAtof2(const char' },
                // Its utilities are always built otherwise.
                ...(features.tools ? [] : [{ files: ['Makefile.in'], find: 'SUBDIRS = libxtiff . bin man', replace: 'SUBDIRS = libxtiff . man' }]),
            ],
            copyToPackage: { 'include/geotiff_crossbind.h': 'include/geotiff_crossbind.h' },
            args: ({ platform, deps }) => [
                // The bundled config.sub predates wasm: any host it knows makes it cross-compile.
                ...(platform === 'wasm' ? ['--host=x86_64-pc-linux-gnu'] : []),
                ...(deps.proj ? [`--with-proj=${deps.proj.dir}`] : []),
                ...(deps.tiff ? [`--with-libtiff=${deps.tiff.dir}`] : []),
                ...(deps.zlib ? [`--with-zlib=${deps.zlib.dir}`] : []),
                ...(deps.jpegturbo ? [`--with-jpeg=${deps.jpegturbo.dir}`] : []),
            ],
            buildEnv: ({ platform }) => ({ LDFLAGS: CXX_LIBS[platform], LIBS: CXX_LIBS[platform] }),
            build: configure,
        },
    },
});
