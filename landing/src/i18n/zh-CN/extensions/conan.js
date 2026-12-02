// The conan extension's page, its README (extensions/conan/README.md), in Chinese (China), keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        '来自 ConanCenter 的 C 和 C++ 包，每个包都用它所链接的目标的工具链构建。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        '构建会用 crossbind 的编译器和选项为它的每个目标安装这些包，并把所用的版本写入 `conan.lock`。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) 介绍了包可接受的选项、构建会做什么，以及许可证条目。',
    Platforms: '平台',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Web、Android 和 iOS 构建，以及 Linux、macOS 和 Windows 的 Node.js 插件。工具链镜像中带有 Conan；iOS 和 macOS 的包在你的 Mac 上构建，使用其 `PATH` 中的 Conan。[conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) 说明了需要哪个版本的 Conan。',
    Replace: '替换',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        '如果 `crossbind.config.js` 中列出了一个名为 `conan` 且带有自己包来源的扩展，它就会取代这个扩展。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) 说明了包来源需要提供什么。',
};
