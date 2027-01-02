import cpp from '@crossbind/extension-cpp';
import zlib from '@crossbind/extension-zlib';
import { cmake } from 'crossbind/kit';

const onOff = (isOn) => (isOn ? 'ON' : 'OFF');

// hdf5.h and hdf5_hl.h only include these, and SWIG binds what a header declares itself.
const API_HEADERS = [
    'H5public.h', 'H5Apublic.h', 'H5Dpublic.h', 'H5Epublic.h', 'H5Fpublic.h', 'H5FDpublic.h', 'H5FDcore.h', 'H5Gpublic.h', 'H5Ipublic.h',
    'H5Lpublic.h', 'H5Opublic.h', 'H5Ppublic.h', 'H5PLpublic.h', 'H5Rpublic.h', 'H5Spublic.h', 'H5Tpublic.h', 'H5Zpublic.h',
    'H5DOpublic.h', 'H5DSpublic.h', 'H5IMpublic.h', 'H5LDpublic.h', 'H5LTpublic.h', 'H5PTpublic.h', 'H5TBpublic.h', 'hdf5_crossbind.h',
];

// Each is also a macro that adds the caller's file and line, which hides it from the bindings.
const ASYNC_CALLS = [
    'H5Aclose_async', 'H5Acreate_async', 'H5Acreate_by_name_async', 'H5Aexists_async', 'H5Aexists_by_name_async', 'H5Aopen_async',
    'H5Aopen_by_idx_async', 'H5Aopen_by_name_async', 'H5Aread_async', 'H5Arename_async', 'H5Arename_by_name_async', 'H5Awrite_async',
    'H5Dcreate_async', 'H5Dopen_async', 'H5Dget_space_async', 'H5Dread_async', 'H5Dread_multi_async', 'H5Dwrite_async',
    'H5Dwrite_multi_async', 'H5Dset_extent_async', 'H5Dclose_async', 'H5Fcreate_async', 'H5Fopen_async', 'H5Freopen_async',
    'H5Fflush_async', 'H5Fclose_async', 'H5Gcreate_async', 'H5Gopen_async', 'H5Gget_info_async', 'H5Gget_info_by_name_async',
    'H5Gget_info_by_idx_async', 'H5Gclose_async', 'H5Lcreate_hard_async', 'H5Lcreate_soft_async', 'H5Ldelete_async',
    'H5Ldelete_by_idx_async', 'H5Lexists_async', 'H5Literate_async', 'H5Oopen_async', 'H5Oopen_by_idx_async', 'H5Oget_info_by_name_async',
    'H5Ocopy_async', 'H5Oclose_async', 'H5Oflush_async', 'H5Orefresh_async', 'H5Ropen_object_async', 'H5Ropen_region_async',
    'H5Ropen_attr_async', 'H5Tclose_async', 'H5Tcommit_async', 'H5Topen_async',
];

export default (options) => ({
    name: 'hdf5',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    extensions: [cpp({ publicHeaders: API_HEADERS, headerPrelude: ['hdf5.h'], ignoredDeclarations: ASYNC_CALLS }), zlib()],
    library: {
        packages: {
            wasm: '@crossbind/extension-hdf5-wasm',
            wasi: '@crossbind/extension-hdf5-wasi',
            android: '@crossbind/extension-hdf5-android',
            ios: '@crossbind/extension-hdf5-ios',
            macos: '@crossbind/extension-hdf5-darwin',
            linux: '@crossbind/extension-hdf5-linux',
            linuxmusl: '@crossbind/extension-hdf5-linuxmusl',
            windows: '@crossbind/extension-hdf5-win32',
        },
        libName: ['hdf5_hl', 'hdf5'],
        // It reads the clock from winpthreads.
        linkFlags: ({ platform }) => (platform === 'windows' ? ['-lshlwapi', '-lwinpthread'] : []),
        bundled: [{ name: 'uthash', version: '2.3.0', license: 'BSD-1-Clause', files: ['src/LICENSE_uthash'] }],
        recipe: {
            source: ({ version }) => `https://github.com/HDFGroup/hdf5/releases/download/${version}/hdf5-${version}.tar.gz`,
            sha256: '83775fe2e37f50d49ad4b18a60a86158fe2641b2473cb209206f8da042aa86bc',
            copyToSource: { 'assets/licenses/uthash.txt': 'src/LICENSE_uthash' },
            copyToPackage: { 'include/hdf5_crossbind.h': 'include/hdf5_crossbind.h' },
            // WASI has no time zones: its local time is UTC.
            edits: ({ platform }) => (platform === 'wasi' ? [{ files: ['src/H5system.c'], find: '        tzset();\n', replace: '' }] : []),
            args: ({ platform, libType, deps: { zlib: z } }) => [
                `-DBUILD_STATIC_LIBS=${onOff(libType === 'static')}`, `-DBUILD_SHARED_LIBS=${onOff(libType === 'shared')}`,
                '-DBUILD_TESTING=OFF', '-DHDF5_BUILD_TOOLS=OFF', '-DHDF5_BUILD_EXAMPLES=OFF',
                // A browser's main thread must not wait for its threads.
                '-DHDF5_ENABLE_THREADS=OFF',
                '-DHDF5_ENABLE_ZLIB_SUPPORT=ON', `-DZLIB_INCLUDE_DIR=${z.dir}/include`, `-DZLIB_LIBRARY_RELEASE=${z.libs.z}`,
                // WASI has no file locks, and a qsort_r() its headers do not declare.
                ...(platform === 'wasi' ? ['-DHDF5_USE_FILE_LOCKING=OFF', '-D_HAVE_QSORT_R_TMP=OFF'] : []),
            ],
            build: cmake,
        },
    },
});
