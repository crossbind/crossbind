import cpp from '@crossbind/extension-cpp';
import sqlite3 from '@crossbind/extension-sqlite3';
import tiff from '@crossbind/extension-tiff';
import { cmake, joinPrograms } from 'crossbind/kit';

const archivesOf = (deps) => Object.values(deps).filter(Boolean).flatMap(({ libs }) => Object.values(libs));
const COMMANDS = ['proj', 'cct', 'cs2cs', 'geod', 'gie', 'projinfo'];

export default (options) => ({
    name: 'proj',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({ publicHeaders: ['proj.h', 'geodesic.h'] }), tiff(), sqlite3()],
    library: {
        passEnv: ['PROJ_*'],
        packages: {
            wasm: '@crossbind/extension-proj-wasm',
            wasi: '@crossbind/extension-proj-wasi',
            android: '@crossbind/extension-proj-android',
            ios: '@crossbind/extension-proj-ios',
            macos: '@crossbind/extension-proj-darwin',
            linux: '@crossbind/extension-proj-linux',
            linuxmusl: '@crossbind/extension-proj-linuxmusl',
            windows: '@crossbind/extension-proj-win32',
        },
        data: { 'share/proj': 'proj' },
        env: { PROJ_DATA: '_CROSSBIND_DATA_PATH_/proj' },
        // The shell folders PROJ looks its user directory up in on Windows.
        linkFlags: ({ platform }) => (platform === 'windows' ? ['-lshell32', '-lole32'] : []),
        programs: ({ features }) => (features.tools ? { proj: COMMANDS } : {}),
        recipe: {
            source: ({ version }) => `https://download.osgeo.org/proj/proj-${version}.tar.gz`,
            sha256: '791a0610547eeabb17006cfd49cdbd2034f3240f47ed5e88a1031811f4e2bcf3',
            args: ({ features, deps }) => [
                '-DENABLE_CURL=OFF', '-DBUILD_TESTING=OFF', `-DBUILD_APPS=${features.tools ? 'ON' : 'OFF'}`,
                // Keep the ~10 MB proj.db out of the binary: it ships as data.
                '-DEMBED_RESOURCE_FILES=OFF',
                ...(deps.sqlite3 ? [`-DSQLite3_INCLUDE_DIR=${deps.sqlite3.dir}/include`, `-DSQLite3_LIBRARY=${deps.sqlite3.libs.sqlite3}`] : []),
                ...(deps.tiff ? [`-DTIFF_INCLUDE_DIR=${deps.tiff.dir}/include`, `-DTIFF_LIBRARY_RELEASE=${deps.tiff.libs.tiff}`] : []),
                // A static libtiff does not say what it needs: every archive at the end of the programs' links.
                ...(features.tools ? ['-DBUILD_PROJSYNC=OFF', `-DCMAKE_CXX_STANDARD_LIBRARIES=${archivesOf(deps).join(' ')}`] : []),
            ],
            build(context) {
                cmake(context);
                // optargpm.h defines its helpers in each program's object; identical copies are safe to fold.
                if (context.features.tools) joinPrograms(context, { into: 'proj', target: 'binproj', dir: 'src/apps', commands: COMMANDS, linkFlags: ['-Wl,--allow-multiple-definition'] });
            },
        },
    },
});
