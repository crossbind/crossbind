// The conan extension's page, its README (extensions/conan/README.md), in Chinese (China), keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        '来自 ConanCenter 的 C 和 C++ 包，每个包都用它所链接的目标的工具链构建。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        '这会用项目的包管理器安装它，并把它列在 `crossbind.config.js` 中，它在那里接收项目使用的包：',
    Use: '用法',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        '构建会用 crossbind 的编译器和选项为它的每个目标安装这些包，并把所用的版本写入 `conan.lock`。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) 介绍了包可接受的选项、构建会做什么，以及许可证条目。',
    Platforms: '平台',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Web、Android 和 iOS 构建，以及面向 Linux、macOS 和 Windows 的 Node.js 插件。工具链镜像中带有 Conan；iOS 和 macOS 的包在你的 Mac 上用其 `PATH` 中的 Conan 构建。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) 说明了需要哪个版本的 Conan。不支持 WASI：Conan 没有 WASI 目标，因此只要 conan 在列表中，`crossbind build -p wasi` 就会停止。',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        '库也可以声明 Conan 包。构建只取每个包一次：版本为项目声明的版本，否则为声明中的最高版本，前提是它们的选项一致。',
};
