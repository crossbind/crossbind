import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

// @crossbind/extension-openssl: a library, its package for each platform linking what that package's package.json names.
export default function openssl(options) {
    return {
        name: 'openssl',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-openssl-wasm',
                wasi: '@crossbind/extension-openssl-wasi',
                android: '@crossbind/extension-openssl-android',
                ios: '@crossbind/extension-openssl-ios',
                darwin: '@crossbind/extension-openssl-darwin',
                linux: '@crossbind/extension-openssl-linux',
                linuxmusl: '@crossbind/extension-openssl-linuxmusl',
                win32: '@crossbind/extension-openssl-win32',
            },
        },
        // Its public headers and what SWIG needs to read them, which cpp applies to its headers alone.
        extensions: () => [cpp({
            publicHeaders: [
                'openssl/opensslv.h', 'openssl/crypto.h', 'openssl/err.h', 'openssl/evp.h', 'openssl/rand.h',
                'openssl/sha.h', 'openssl/hmac.h', 'openssl/bio.h', 'openssl/pem.h', 'openssl/x509.h',
                'openssl/ssl.h',
            ],
            // A pthread_once initializer is 0 where SWIG reads it and a struct on the platforms the bindings compile for.
            // Undefined for SWIG, CRYPTO_ONCE_STATIC_INIT names nothing it binds as a constant.
            swigPreamble: { 'openssl/crypto.h': ['#undef PTHREAD_ONCE_INIT'] },
            // SWIG reads the POSIX side of crypto.h, but on Windows a thread id is not a pthread_t and the fork hooks are absent.
            ignoredDeclarations: {
                'openssl/crypto.h': [
                    'CRYPTO_THREAD_get_current_id', 'CRYPTO_THREAD_compare_id', 'OPENSSL_fork_prepare', 'OPENSSL_fork_parent',
                    'OPENSSL_fork_child',
                ],
            },
        })],
        ...(options === undefined ? {} : { options }),
    };
}
