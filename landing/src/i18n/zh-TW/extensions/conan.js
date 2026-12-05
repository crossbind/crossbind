// The conan extension's page, its README (extensions/conan/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        '來自 ConanCenter 的 C 和 C++ 套件，每個套件都會用它所連結之目標的工具鏈建置。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        '建置會用 crossbind 的編譯器和選項，為每個目標安裝套件，並把採用的版本寫入 `conan.lock`。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) 說明了套件可接受的選項、建置會做什麼，以及授權條款的資料列。',
    Platforms: '平台',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Web、Android 和 iOS 建置，以及適用 Linux、macOS 和 Windows 的 Node.js 附加元件。工具鏈映像檔內含 Conan；iOS 和 macOS 套件則在你的 Mac 上建置，使用它 `PATH` 中的 Conan。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) 說明了需要哪個版本的 Conan。',
    Replace: '取代',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        '名為 `conan`、列在 `crossbind.config.js` 中且帶有自己套件來源的擴充功能，會取代它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) 說明了這類擴充功能要提供什麼。',
};
