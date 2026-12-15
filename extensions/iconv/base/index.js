import cpp from '@crossbind/extension-cpp';
import { configure } from 'crossbind/kit';

const without = (find) => ({ files: ['Makefile.in'], find, replace: '' });
const INSTALL = "$(MAKE) install prefix='$(prefix)' exec_prefix='$(exec_prefix)' libdir='$(libdir)'";

export default (options) => ({
    name: 'iconv',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    extensions: [cpp({ publicHeaders: ['iconv.h', 'localcharset.h'] })],
    library: {
        packages: {
            wasm: '@crossbind/extension-iconv-wasm',
            wasi: '@crossbind/extension-iconv-wasi',
            android: '@crossbind/extension-iconv-android',
            ios: '@crossbind/extension-iconv-ios',
            macos: '@crossbind/extension-iconv-darwin',
            linux: '@crossbind/extension-iconv-linux',
            linuxmusl: '@crossbind/extension-iconv-linuxmusl',
            windows: '@crossbind/extension-iconv-win32',
        },
        libName: ({ platform }) => (platform === 'wasm' ? ['iconv'] : ['iconv', 'charset']),
        recipe: {
            source: ({ version }) => [
                `https://mirrors.kernel.org/gnu/libiconv/libiconv-${version}.tar.gz`,
                `https://ftp.gnu.org/gnu/libiconv/libiconv-${version}.tar.gz`,
                `https://ftpmirror.gnu.org/libiconv/libiconv-${version}.tar.gz`,
            ],
            sha256: '9a06844846d664d7122161700c10a64480d7c7bcead3091925a785b38c91edab',
            // Its command line program and what that alone needs.
            edits: [
                without('\n\tcd srclib && $(MAKE) all'), without('\n\tcd src && $(MAKE) all'),
                without(`\n\tcd srclib && ${INSTALL}`), without(`\n\tcd src && ${INSTALL}`),
            ],
            // The translations are the program's, and the toolchain images have no msgfmt.
            args: ['--disable-nls', '--enable-extra-encodings'],
            build: configure,
        },
    },
});
