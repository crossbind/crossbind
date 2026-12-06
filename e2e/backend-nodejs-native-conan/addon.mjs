// The addon's name and the Conan packages it links, in a module of no imports: e2e/run.mjs reads them on hosts that
// install none of crossbind's packages.
export const name = 'crossbind-e2e-backend-nodejs-native-conan';

// libcurl declares a define (CURL_STATICLIB) and system libraries, libpng is png16 on Windows.
export const packages = {
    zlib: '1.3.2',
    libpng: '1.6.58',
    fmt: '12.2.0',
    libcurl: { version: '8.22.0', options: { with_ssl: false } },
};
