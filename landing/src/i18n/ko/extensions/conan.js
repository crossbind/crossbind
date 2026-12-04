// The conan extension's page, its README (extensions/conan/README.md), in Korean, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        '링크되는 타깃의 툴체인으로 각각 빌드하는 ConanCenter의 C와 C++ 패키지.',
    npm: 'npm',
    Source: '소스',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind의 의존성이므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        '빌드는 crossbind의 컴파일러와 플래그로 각 타깃용 패키지를 설치하고, 가져온 버전을 `conan.lock`에 기록합니다. 패키지가 받는 옵션, 빌드가 하는 일, 라이선스 행은 [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import)에 있습니다.',
    Platforms: '플랫폼',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        '웹, Android, iOS 빌드, 그리고 Linux, macOS, Windows용 Node.js 애드온. 툴체인 이미지에는 Conan이 들어 있습니다. iOS와 macOS 패키지는 내 Mac에서 `PATH`에 있는 Conan으로 빌드합니다. 어떤 Conan이 필요한지는 [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement)에 있습니다.',
    Replace: '대체하기',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        '`crossbind.config.js`가 나열하는, 자체 패키지 소스를 가진, 이름이 `conan`인 확장이 이 자리를 차지합니다. 패키지 소스가 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources)에 있습니다.',
};
