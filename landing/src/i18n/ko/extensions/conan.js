// The conan extension's page, its README (extensions/conan/README.md), in Korean, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        '링크되는 타깃의 툴체인으로 각각 빌드하는 ConanCenter의 C와 C++ 패키지.',
    npm: 'npm',
    Source: '소스',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        '이 명령은 프로젝트의 패키지 관리자로 확장을 설치하고 `crossbind.config.js`에 나열합니다. 이 확장은 그곳에서 프로젝트가 사용하는 패키지를 받습니다.',
    Use: '사용',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        '빌드는 crossbind의 컴파일러와 플래그로 각 타깃용 패키지를 설치하고, 가져온 버전을 `conan.lock`에 기록합니다. 패키지가 받는 옵션, 빌드가 하는 일, 라이선스 행은 [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import)에 있습니다.',
    Platforms: '플랫폼',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        '웹, Android, iOS 빌드와 Linux, macOS, Windows용 Node.js 애드온입니다. 툴체인 이미지에는 Conan이 들어 있고, iOS와 macOS 패키지는 사용자의 Mac에서 그 `PATH`의 Conan으로 빌드됩니다. 필요한 Conan 버전은 [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement)에 있습니다. WASI는 지원하지 않습니다. Conan에는 WASI 타깃이 없어서 conan이 나열되어 있는 동안 `crossbind build -p wasi`는 멈춥니다.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        '라이브러리도 Conan 패키지를 선언할 수 있습니다. 빌드는 각 패키지를 한 번만 가져오며, 버전은 프로젝트가 선언한 버전, 없으면 선언된 가장 높은 버전이고, 옵션이 서로 일치해야 합니다.',
};
