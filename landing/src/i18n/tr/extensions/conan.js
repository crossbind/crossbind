// The conan extension's page, its README (extensions/conan/README.md), in Turkish, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        "ConanCenter'dan C ve C++ paketleri; her biri bağlandığı hedefin araç zinciriyle derlenir.",
    npm: 'npm',
    Source: 'Kaynak',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Bu, onu projenin paket yöneticisiyle kurar ve projenin kullandığı paketleri aldığı `crossbind.config.js` dosyasında listeler:',
    Use: 'Kullanım',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        "Bir derleme, paketleri her hedefi için crossbind'ın derleyicileri ve bayraklarıyla kurar ve aldığı sürümleri `conan.lock` dosyasına yazar. Bir paketin aldığı seçenekler, bir derlemenin yaptıkları ve lisans satırları [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) içinde.",
    Platforms: 'Platformlar',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        "Web, Android ve iOS derlemeleri ile Linux, macOS ve Windows için Node.js eklentileri. Araç zinciri imajları Conan'ı taşır; iOS ve macOS paketleri Mac'inizde, `PATH` üzerindeki Conan ile derlenir. Bunun hangi Conan'ı gerektirdiğini [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) söyler. WASI yok: Conan'ın WASI hedefi yok; bu yüzden conan listelendiği sürece `crossbind build -p wasi` durur.",
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Bir kütüphane de Conan paketleri bildirebilir. Derleme her paketi bir kez alır: projenin bildirdiği sürümde, o yoksa seçenekleri uyuştuğu sürece bildirilen en yüksek sürümde.',
};
