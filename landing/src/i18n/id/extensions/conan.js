// The conan extension's page, its README (extensions/conan/README.md), in Indonesian, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Paket C dan C++ dari ConanCenter, masing-masing dibangun dengan toolchain target tempat paket itu ditautkan.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Perintah itu menginstalnya dengan pengelola paket proyek dan mencantumkannya di `crossbind.config.js`, tempat ekstensi ini menerima paket yang digunakan proyek:',
    Use: 'Penggunaan',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Build menginstal paket (package) untuk setiap targetnya dengan kompiler dan flag crossbind, lalu menulis versi yang diambilnya ke `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) berisi opsi yang diterima sebuah paket, apa yang dilakukan build, dan baris lisensi.',
    Platforms: 'Platform',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Build web, Android, dan iOS, serta addon Node.js untuk Linux, macOS, dan Windows. Image toolchain sudah berisi Conan; paket iOS dan macOS dibangun di Mac Anda, dengan Conan yang ada di `PATH` Mac tersebut. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) menyebutkan versi Conan yang diperlukan. Tanpa WASI: Conan tidak memiliki target WASI, sehingga `crossbind build -p wasi` berhenti selama conan tercantum.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Pustaka juga dapat mendeklarasikan paket Conan. Build mengambil setiap paket sekali: pada versi yang dideklarasikan proyek, jika tidak ada pada versi tertinggi yang dideklarasikan, selama opsinya sesuai.',
};
