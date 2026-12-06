// The conan extension's page, its README (extensions/conan/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        '來自 ConanCenter 的 C 和 C++ 套件，每個套件都會用它所連結之目標的工具鏈建置。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        '這會用專案的套件管理工具安裝它，並把它列在 `crossbind.config.js` 中，它在那裡接收專案使用的套件：',
    Use: '用法',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        '建置會用 crossbind 的編譯器和選項，為每個目標安裝套件，並把採用的版本寫入 `conan.lock`。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) 說明了套件可接受的選項、建置會做什麼，以及授權條款的資料列。',
    Platforms: '平台',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Web、Android 和 iOS 建置，以及適用於 Linux、macOS 和 Windows 的 Node.js 附加元件。工具鏈映像檔內含 Conan；iOS 和 macOS 的套件在你的 Mac 上以其 `PATH` 中的 Conan 建置。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) 說明了需要哪個版本的 Conan。不支援 WASI：Conan 沒有 WASI 目標，因此只要 conan 在清單中，`crossbind build -p wasi` 就會停止。',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        '函式庫也可以宣告 Conan 套件。建置只會取每個套件一次：版本為專案宣告的版本，否則為宣告中的最高版本，前提是它們的選項一致。',
};
