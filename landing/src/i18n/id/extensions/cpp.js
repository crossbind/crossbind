// The cpp extension's page, its README (extensions/cpp/README.md), in Indonesian, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'File header C dan C++, sebagaimana crossbind membukanya ke JavaScript melalui SWIG, dengan pengaturan yang diberikan pustaka untuk file headernya sendiri.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Perintah itu menginstalnya dengan pengelola paket proyek dan mencantumkannya di `crossbind.config.js`, tempat ekstensi ini menerima letak file header proyek dan apa yang dibuka proyek:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Pustaka yang menyertakan file header membawanya dari `crossbind.extension.js` miliknya sendiri, beserta yang dibutuhkan SWIG untuk membacanya, yang hanya berlaku untuk file header pustaka itu: proyek yang hanya mengimpor file header pustakanya tidak menginstal apa pun.',
    Use: 'Penggunaan',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'File header milik proyek membuka setiap fungsi dan kelas, file header pustaka membuka yang diimpor aplikasi darinya, dan modul SWIG (`.i`) di samping file header membuka yang dinyatakannya. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) mencantumkan setiap pengaturan, dan [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) apa yang dibuka.',
    Platforms: 'Platform',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Setiap platform yang di-build crossbind. Di Mac, `@crossbind/bridge-tools` menjalankan SWIG dan preprosesor untuk setiap bridge kecuali milik Android, dan image toolchain menjalankannya untuk sisanya. `crossbind doctor` memeriksa bahwa bridge tools dapat dimuat.',
};
