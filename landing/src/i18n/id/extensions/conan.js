// The conan extension's page, its README (extensions/conan/README.md), in Indonesian, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Paket C dan C++ dari ConanCenter, masing-masing dibangun dengan toolchain target tempat paket itu ditautkan.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Build menginstal paket (package) untuk setiap targetnya dengan kompiler dan flag crossbind, lalu menulis versi yang diambilnya ke `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) berisi opsi yang diterima sebuah paket, apa yang dilakukan build, dan baris lisensi.',
    Platforms: 'Platform',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Build web, Android, dan iOS, serta addon Node.js untuk Linux, macOS, dan Windows. Image toolchain sudah berisi Conan; paket iOS dan macOS dibangun di Mac Anda, dengan Conan yang ada di `PATH` Mac tersebut. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) menyebutkan versi Conan yang diperlukan.',
    Replace: 'Mengganti',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Ekstensi bernama `conan` yang dicantumkan di `crossbind.config.js` dengan sumber paketnya sendiri menggantikan ekstensi ini. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) menjelaskan apa yang disediakan sebuah sumber paket.',
};
