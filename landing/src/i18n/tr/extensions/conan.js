// The conan extension's page, its README (extensions/conan/README.md), in Turkish, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        "ConanCenter'dan C ve C++ paketleri; her biri bağlandığı hedefin araç zinciriyle derlenir.",
    npm: 'npm',
    Source: 'Kaynak',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind onu bağımlılık olarak içerir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        "Bir derleme, paketleri her hedefi için crossbind'ın derleyicileri ve bayraklarıyla kurar ve aldığı sürümleri `conan.lock` dosyasına yazar. Bir paketin aldığı seçenekler, bir derlemenin yaptıkları ve lisans satırları [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) içinde.",
    Platforms: 'Platformlar',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        "Web, Android ve iOS derlemeleri ile Linux, macOS ve Windows için Node.js eklentileri. Araç zinciri imajları Conan'ı taşır; iOS ve macOS paketleri Mac'inizde, `PATH` üzerindeki Conan ile derlenir. Bunun hangi Conan'ı gerektirdiğini [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) söyler.",
    Replace: 'Değiştirmek',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        '`crossbind.config.js` dosyasının listelediği, kendi paket kaynağı olan `conan` adlı bir uzantı onun yerini alır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) anlatır.',
};
