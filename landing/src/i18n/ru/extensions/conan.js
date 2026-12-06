// The conan extension's page, its README (extensions/conan/README.md), in Russian, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Пакеты C и C++ из ConanCenter, каждый собранный тулчейном той цели, в которую он линкуется.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Эта команда устанавливает его менеджером пакетов проекта и добавляет в список в `crossbind.config.js`, где оно принимает пакеты, которые использует проект:',
    Use: 'Использование',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Сборка устанавливает пакеты для каждой своей цели с компиляторами и флагами crossbind и записывает взятые версии в `conan.lock`. Параметры пакета, что делает сборка и строки лицензий описаны в [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import).',
    Platforms: 'Платформы',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Сборки для веба, Android и iOS и аддоны Node.js для Linux, macOS и Windows. Conan есть в образах тулчейна; пакеты для iOS и macOS собираются на вашем Mac с Conan из его `PATH`. Какой Conan для этого нужен, сказано в [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement). Без WASI: у Conan нет цели WASI, поэтому `crossbind build -p wasi` останавливается, пока conan есть в списке.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Библиотека тоже может объявлять пакеты Conan. Сборка берёт каждый пакет один раз: в версии, которую объявляет проект, а иначе в наибольшей объявленной, пока их опции согласуются.',
};
