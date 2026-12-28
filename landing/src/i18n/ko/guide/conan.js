// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Korean, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'conan: 스킴으로 ConanCenter의 C 또는 C++ 라이브러리를 가져오세요. crossbind가 소스에서 빌드합니다.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        '`crossbind.config.js`의 `conan({ … })`에 ConanCenter 패키지를 선언하고 `conan:` 접두사로 그 헤더 파일을 가져옵니다. crossbind는 패키지를 소스에서 빌드하고, 정적으로 링크하며, 헤더 파일을 미리 빌드된 라이브러리의 헤더 파일처럼 바인딩합니다.',
    'What you need': '필요한 것',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        '기본 Docker 러너를 쓰면 웹, Android, Linux, Windows 빌드에는 설치할 것이 없습니다. 이미지에 Conan이 들어 있습니다. iOS와 macOS 패키지는 어떤 러너에서든 Mac의 Xcode로 빌드하므로 `PATH`에 Conan 2.19 이상과 CMake가 필요합니다. 패키지의 첫 빌드에는 네트워크가 필요합니다.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        '`RUNNER=local`에서 웹 빌드에는 `PATH`에 Conan 2.19 이상, Emscripten, CMake가 필요합니다. Android, Linux, Windows 패키지는 그곳에서 빌드할 수 없습니다.',
    'Declare the package': '패키지 선언하기',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan`은 conan을 설치하고 나열합니다. 그 호출에는 `conan:`이 가져오는 것을 씁니다. 키는 Conan 패키지 이름이고, 값은 버전, Conan 버전 범위, 또는 레시피 옵션을 문자열·숫자·불리언으로 지정한 `{ version, options }`입니다.',
    '`shared` cannot be set: every package links statically.': '`shared`는 설정할 수 없습니다. 모든 패키지는 정적으로 링크됩니다.',
    'Import a header': '헤더 파일 가져오기',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>`는 패키지의 include 폴더(하위 폴더 포함)에 있는 헤더 파일을 가리킵니다: `conan:libxml2/libxml/parser.h`. `conan({ … })`이 선언하지 않은 패키지를 가져오면 빌드가 실패합니다. 다른 패키지가 필요로 하는 패키지(libpng 아래의 zlib)는 어쨌든 빌드되고 링크됩니다. 그 패키지도 가져오려면 선언하세요. 프로젝트가 나열한 라이브러리도 conan에 패키지를 선언할 수 있습니다. 각 패키지는 한 번만 빌드되며, 프로젝트가 선언한 대로, 없으면 옵션이 일치하는 가장 높은 버전으로 빌드됩니다.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        '헤더 파일은 다른 [라이브러리 헤더 파일](/guide/cpp/#imports)처럼 바인딩됩니다. 번들러가 없으면 Node.js는 `crossbind build -o node`가 작성하는 훅으로 `conan:` import를 해석합니다([Node.js](/guide/node/)).',
    'Through your own header': '내 헤더 파일을 통해',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        '모든 패키지의 헤더 파일이 네이티브 include 경로에 있으므로 내 헤더 파일에서 쓸 수 있습니다. 템플릿이나 헤더 전용 라이브러리처럼 바로 바인딩될 수 없는 것에 닿는 방법이기도 합니다.',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'libfmt의 `fmt::format_error`처럼 패키지 안에서 던진 예외는 내 `catch`에 닿습니다. 내 소스는 Windows에서 libcurl의 `CURL_STATICLIB`처럼 레시피가 사용자를 위해 선언하는 define과 함께 컴파일됩니다.',
    'React Native and Node.js': 'React Native와 Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        '같은 import가 Android와 iOS의 React Native 앱에서도 동작합니다. Android 패키지는 API 수준 33용으로 빌드됩니다. `minSdkVersion`이 더 낮은 앱에서는 더 새로운 libc 함수를 호출하는 패키지가 링크에 실패합니다. iOS 패키지는 iOS 15.1용으로 기기와 시뮬레이터 모두 빌드되며, `react-native-crossbind` pod가 그 아카이브를 링크합니다. Metro는 arm64-v8a용 Android 헤더 파일을 읽으므로, 이 패키지는 x86_64만 빌드하는 앱에서도 빌드됩니다. 네이티브 빌드는 Metro가 브리지를 번들하기 전에 패키지를 설치하며, 첫 빌드 전에 시작한 Metro 서버도 패키지가 준비되면 이를 인식합니다.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'macOS, Linux, Windows용 [Node.js 애드온](/guide/node/#addon)은 타깃용 패키지를 레시피가 요구하는 시스템 라이브러리와 함께 링크합니다. 패키지의 심벌은 애드온 안에 머물므로 Node.js가 내보내는 zlib 및 OpenSSL과 충돌하지 않습니다.',
    'What a build does': '빌드가 하는 일',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        '패키지는 빌드가 시작될 때 설치됩니다. Vite와 Rollup의 `buildStart`, Webpack과 Rspack의 `beforeRun`과 `watchRun`, `crossbind build`, React Native 앱의 Gradle 또는 Xcode 빌드는 각각 필요한 모든 릴리스 타깃에 대해, crossbind가 자체 툴체인으로 작성한 프로필로 `conan install`을 실행합니다.',
    Target: '타깃',
    Built: '빌드 위치',
    With: '사용 도구',
    wasm: 'wasm',
    'in the web image': 'web 이미지에서',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '이미지의 `emcc`, `-fwasm-exceptions -msimd128`, `mt`에서는 `-pthread`, wasm64에서는 `-sMEMORY64=1`',
    Android: 'Android',
    'in the android image': 'android 이미지에서',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'NDK 자체의 CMake 툴체인을 통한 이미지의 NDK, API 수준 33, `c++_static`',
    iOS: 'iOS',
    'on your Mac': '내 Mac에서',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        '`/Applications/Xcode.app`의 clang과 아카이브 도구, arm64, iOS 15.1, `libc++`',
    'Linux addons': 'Linux 애드온',
    'in the linux image': 'linux 이미지에서',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'glibc 2.28 또는 musl sysroot 대상의 clang, `libc++`, `-fPIC`, `-pthread`',
    'macOS addons': 'macOS 애드온',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        '`xcode-select`가 고르는 clang, macOS 11.0 대상, `libc++`, `-pthread`',
    'Windows addons': 'Windows 애드온',
    'in the windows image': 'windows 이미지에서',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'llvm-mingw clang, `libc++`, `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        '각 설정은 crossbind 자체 라이브러리의 아카이브와 맞고, 모든 패키지는 정적으로 링크됩니다. Mac에서 Conan은 `PATH`에 있는 다른 도구(Apple의 링커가 아카이브를 읽지 못하는 Homebrew의 binutils 등)보다 Xcode의 `ar`, `nm`, `ranlib`, `strip`을 먼저 찾으며, CMake와 pkg-config는 Homebrew와 MacPorts가 설치한 것을 제외합니다.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter는 이 툴체인용 바이너리를 게시하지 않으므로 패키지의 첫 빌드는 소스에서 컴파일하며, Apple 실리콘에서 에뮬레이션으로 실행되는 android 이미지에서는 더 느립니다. crossbind는 각 패키지를 미리 빌드된 라이브러리의 구조인 `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`에 복사하고, 미리 빌드된 라이브러리처럼 링크합니다. 빌드된 패키지는 모든 프로젝트가 함께 쓰는 `~/.crossbind/cache/conan/store`에 남습니다(iOS, macOS, `RUNNER=local`은 `~/.crossbind/cache/conan-local/store`). 타깃은 conan에 선언한 패키지, 툴체인, `conan.lock` 중 하나가 바뀔 때만 다시 설치합니다. 디버그 빌드는 릴리스 아카이브를 링크합니다. joltphysics처럼 패키지의 헤더가 `NDEBUG`에 따라 달라지면, 그 빌드는 여러분의 코드도 `NDEBUG`로 컴파일하고 이를 알려 줍니다. 이때 `assert()`는 꺼집니다. 필요한 파일에서는 패키지 헤더 뒤에 `#undef NDEBUG`와 `#include <cassert>`를 넣으세요.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        '설치할 때마다 Conan의 전체 로그를 `.crossbind/conan/logs/<target>.log`에 작성하며, 실패하면 로그의 끝부분도 출력합니다.',
    'What a recipe can reach': '레시피가 닿을 수 있는 것',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        '레시피는 패키지 자체의 빌드 시스템을 실행하는 Python이므로, crossbind는 러너가 허용하는 한 레시피를 울타리 안에 가둡니다.',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        '각 `conan install`은 끝나면 삭제되는 자체 작업 디렉터리와 Conan 홈을 받습니다. 레시피가 작성한 플러그인, 훅, 원격 저장소, 설정은 다음 설치에 닿지 않습니다.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        '기본 Docker 러너에서 컨테이너는 프로젝트가 아니라 패키지 저장소와 그 작업 디렉터리만 보며, 컨테이너가 알려 주는 모든 경로는 무엇이든 복사하기 전에 검사됩니다. [원격 러너](/guide/remote-builds/)는 빌드된 패키지만 돌려보냅니다.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        '저장소는 공유되고 쓰기가 가능하므로, 한 프로젝트를 위해 빌드한 레시피가 나중에 다른 프로젝트가 가져가는 것을 바꿀 수 있습니다. 모든 패키지를 다시 빌드하려면 `~/.crossbind/cache/conan/store`를 삭제하세요.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        '`RUNNER=local`에서, 그리고 어떤 러너에서든 iOS와 macOS용으로는 레시피가 사용자의 권한으로 컴퓨터에서 실행됩니다.',
    'The lockfile': '잠금 파일',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        '첫 설치는 `crossbind.config.js` 옆에 `conan.lock`을 작성합니다. 이 파일은 모든 패키지의 버전과 레시피 리비전을 고정하므로 커밋하세요. 이후 설치는 이 파일을 따릅니다. 모든 버전을 다시 해석하려면 삭제하세요.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        '각 `conan:` import는 `.crossbind/conan/types/`의 선언으로 타입이 지정되며, `@crossbind/typescript-config`가 이를 포함합니다. 자체 `include`가 있는 tsconfig에는 `.crossbind/conan/types/**/*.d.ts`가 들어가야 합니다. 타입에는 헤더 파일의 모든 함수가 나열되지만, 컴파일되는 것은 가져오는 함수뿐입니다.',
    Licenses: '라이선스',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses`는 빌드의 모든 Conan 패키지를 라이선스, 소스, 라이선스 텍스트와 함께 나열합니다. 마지막 빌드가 설치한 것을 읽으므로, 새로 체크아웃했다면 먼저 빌드하세요([CLI](/reference/cli/licenses/)).',
    Limits: '제한',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'WASI는 지원하지 않습니다. Conan에는 WASI 타깃이 없어서 conan이 나열되어 있는 동안 `crossbind build -p wasi`는 멈춥니다.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Emscripten, NDK, iOS, macOS, Linux sysroot, llvm-mingw용으로 빌드되지 않는 레시피는 Conan 자체의 오류로 실패합니다. 레시피의 옵션으로 실패하는 부분을 끌 수 있는 경우가 많습니다.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        '웹과 React Native 빌드는 패키지 자체의 아카이브만 링크합니다. 레시피가 요구하는 시스템 라이브러리와 Apple 프레임워크는 추가되지 않습니다.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        '헤더 파일은 미리 빌드된 라이브러리의 헤더 파일만큼 바인딩됩니다. C API는 바인딩되고, 가변 인자 함수는 이름으로 가져올 때 바인딩되며, 템플릿은 바인딩되지 않습니다.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        '패키지는 ConanCenter에서만 가져옵니다. 다른 원격 저장소나 그곳으로의 로그인은 지원하지 않습니다.',
};
