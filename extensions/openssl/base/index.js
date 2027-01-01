import fs from 'node:fs';
import cpp from '@crossbind/extension-cpp';
import { copySource, make } from 'crossbind/kit';

// The generic gcc target builds without assembly; these have a target of their own that keeps it. wasi-p3 is the one
// assets/90-wasi.conf adds. Never cc: the NDK's clang 21 compiles its arithmetic without long long wrong. OpenSSL's own
// android-* look for that clang on PATH, and the Linux ones build the same code.
const TARGETS = {
    'android-arm64': 'linux-aarch64',
    'android-x64': 'linux-x86_64-clang',
    'android-arm': 'linux-armv4',
    'ios-device': 'ios64-xcrun',
    'ios-simulator': 'iossimulator-arm64-xcrun',
    'macos-arm64': 'darwin64-arm64-cc',
    'macos-x64': 'darwin64-x86_64-cc',
    'linux-arm64': 'linux-aarch64',
    'linux-x64': 'linux-x86_64-clang',
    'linuxmusl-arm64': 'linux-aarch64',
    'linuxmusl-x64': 'linux-x86_64-clang',
    'windows-arm64': 'mingwarm64',
    'windows-x64': 'mingw64',
    'wasi-wasm32': 'wasi-p3',
};
// QUIC's and DTLS's notifier takes a socketpair on Unix, which wasi-libc lacks: method 1 is the TCP loopback pair Windows
// uses. Its sockaddr_un has no sun_path, and ui-console needs termios, which it lacks too.
const ON_WASI = ['no-asm', 'no-threads', 'no-dso', 'no-ui-console', 'no-afalgeng', '-DOPENSSL_NO_UNIX_SOCK', '-DRIO_NOTIFIER_METHOD=1'];
// --libdir: the x86_64 Linux target would install into lib64, where no consumer looks.
const ELSEWHERE = ['--cross-compile-prefix=', '--libdir=lib', 'threads'];
const PROGRAM_ON_WASI = [
    'no-secure-memory', '-DHAVE_FORK=0',
    '-lwasi-emulated-signal', '-lwasi-emulated-mman', '-lwasi-emulated-getpid', '-lwasi-emulated-process-clocks',
];
// wasi-libc has no syslog.h: the tiny API the program's logger uses.
const SYSLOG = '#define LOG_EMERG 0\n#define LOG_ALERT 1\n#define LOG_CRIT 2\n#define LOG_ERR 3\n#define LOG_WARNING 4\n#define LOG_NOTICE 5\n#define LOG_INFO 6\n#define LOG_DEBUG 7\n#define LOG_USER 8\n#define LOG_PID 1\n#define LOG_CONS 2\nstatic __attribute__((unused)) void openlog(const char*a,int b,int c){(void)a;(void)b;(void)c;}\nstatic __attribute__((unused)) void closelog(void){}\nstatic __attribute__((unused)) void syslog(int p,const char*f,...){(void)p;(void)f;}';

// OpenSSL's MinGW build lists the system libraries libcrypto needs in its pkg-config file, and a release may add one.
const systemLibsOf = (file) => !fs.existsSync(file) ? [] : (fs.readFileSync(file, 'utf8').match(/^Libs\.private:(.*)$/m)?.[1] ?? '').split(/\s+/).filter((flag) => flag.startsWith('-l'));

export default (options) => ({
    name: 'openssl',
    contract: 13,
    root: import.meta.dirname,
    ...(options === undefined ? {} : { options }),
    features: { tools: false },
    extensions: [cpp({
        publicHeaders: [
            'openssl/opensslv.h', 'openssl/crypto.h', 'openssl/err.h', 'openssl/evp.h', 'openssl/rand.h', 'openssl/sha.h',
            'openssl/hmac.h', 'openssl/bio.h', 'openssl/pem.h', 'openssl/x509.h', 'openssl/ssl.h',
        ],
        // A pthread_once initializer is 0 where SWIG reads it and a struct on the platforms the bindings compile for.
        swigPreamble: { 'openssl/crypto.h': ['#undef PTHREAD_ONCE_INIT'] },
        // SWIG reads the POSIX side of crypto.h, but on Windows a thread id is not a pthread_t and the fork hooks are absent.
        ignoredDeclarations: {
            'openssl/crypto.h': [
                'CRYPTO_THREAD_get_current_id', 'CRYPTO_THREAD_compare_id', 'OPENSSL_fork_prepare', 'OPENSSL_fork_parent', 'OPENSSL_fork_child',
            ],
        },
    })],
    library: {
        passEnv: ['OPENSSL_*'],
        packages: {
            wasm: '@crossbind/extension-openssl-wasm',
            wasi: '@crossbind/extension-openssl-wasi',
            android: '@crossbind/extension-openssl-android',
            ios: '@crossbind/extension-openssl-ios',
            macos: '@crossbind/extension-openssl-darwin',
            linux: '@crossbind/extension-openssl-linux',
            linuxmusl: '@crossbind/extension-openssl-linuxmusl',
            windows: '@crossbind/extension-openssl-win32',
        },
        libName: ['ssl', 'crypto'],
        programs: ({ features }) => (features.tools ? ['openssl'] : []),
        libType: 'static',
        linkFlags: ({ platform, dir }) => (platform === 'windows' ? systemLibsOf(`${dir}/lib/pkgconfig/libcrypto.pc`) : []),
        // The CA certificates, which GDAL and curl's program find through CURL_CA_BUNDLE; the program reads the whole folder.
        data: ({ platform, features }) => ({ ...(platform === 'wasm' ? {} : { 'ssl/certs': 'certs' }), ...(features.tools ? { ssl: 'ssl' } : {}) }),
        env: ({ platform, features }) => ({
            ...(platform === 'wasm' ? {} : { CURL_CA_BUNDLE: '_CROSSBIND_DATA_PATH_/certs/cacert.pem' }),
            // The path compiled in is where the build ran.
            ...(features.tools ? { OPENSSL_CONF: '_CROSSBIND_DATA_PATH_/ssl/openssl.cnf' } : {}),
        }),
        recipe: {
            source: ({ version }) => `https://github.com/openssl/openssl/releases/download/openssl-${version}/openssl-${version}.tar.gz`,
            sha256: 'cb6a1080edd2f71fd0cf785d57df479fe67998aa166151f407cb50e50db8fc62',
            copyToSource: { 'assets/90-wasi.conf': 'Configurations/90-wasi.conf' },
            copyToPackage: { 'assets/cacert.pem': 'ssl/certs/cacert.pem' },
            edits: ({ platform, features }) => (platform === 'wasi' && features.tools ? [
                { files: ['apps/build.info'], find: ' speed.c', replace: '' },
                { files: ['apps/include/log.h'], find: /# *include <syslog\.h>/g, replace: SYSLOG },
            ] : []),
            args: ({ platform, arch, features }) => [
                TARGETS[`${platform}-${arch}`] ?? 'gcc',
                ...(platform === 'wasi' ? ON_WASI : ELSEWHERE),
                'no-shared', 'no-tests', 'no-docs',
                ...(features.tools ? [] : ['no-apps']),
                ...(features.tools && platform === 'wasi' ? PROGRAM_ON_WASI : []),
            ],
            buildEnv: ({ platform }) => (platform === 'wasi' ? {} : { CFLAGS: '-fPIC', CXXFLAGS: '-fPIC' }),
            build(context) {
                copySource(context);
                context.run(['./Configure', ...context.args, `--prefix=${context.prefix}`]);
                // `make -j install` builds the library objects from two recursive makes at once and races on their dependency files.
                make(context, ['all']);
                make(context, ['install']);
            },
        },
    },
});
