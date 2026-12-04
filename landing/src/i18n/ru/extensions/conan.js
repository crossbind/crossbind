// The conan extension's page, its README (extensions/conan/README.md), in Russian, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Пакеты C и C++ из ConanCenter, каждый собранный тулчейном той цели, в которую он линкуется.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Сборка устанавливает пакеты для каждой своей цели с компиляторами и флагами crossbind и записывает взятые версии в `conan.lock`. Параметры пакета, что делает сборка и строки лицензий описаны в [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import).',
    Platforms: 'Платформы',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Сборки для веба, Android и iOS и аддоны Node.js для Linux, macOS и Windows. Conan есть в образах тулчейна; пакеты для iOS и macOS собираются на вашем Mac с Conan из его `PATH`. Какой Conan для этого нужен, сказано в [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement).',
    Replace: 'Замена',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Его место занимает расширение с именем `conan`, которое перечислено в `crossbind.config.js` и имеет собственный источник пакетов. Что он даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources).',
};
