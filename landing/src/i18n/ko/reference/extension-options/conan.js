// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Korean, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'conan()의 옵션, 레시피가 닿을 수 있는 것, conan.lock, 타입, 라이선스, 제한.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()`은 프로젝트에 ConanCenter의 C와 C++ 패키지를 제공합니다. 이 페이지는 필요한 것, 레시피가 닿을 수 있는 것, 잠금 파일, 바인딩하는 타입, 알리는 라이선스, 제한을 나열합니다.',
    Options: '옵션',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })`은 `conan:`이 가져오는 패키지를 각각 Conan 패키지 이름으로 받습니다.',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        '값은 버전, Conan 버전 범위, 또는 `{ version, options, cmake }`입니다. `options`에는 레시피가 정의하는 옵션을, `cmake`에는 레시피에 옵션이 없는 항목의 CMake 변수를 넣습니다. 예: `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        '`gdal()`이나 `tiff()`처럼 프로젝트가 zlib 포트를 링크하면, zlib이 필요한 패키지는 그 포트를 사용해 포트의 버전으로 빌드됩니다.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        '프로젝트가 쓰는 라이브러리나 확장도 gdal의 `jpeg2000` feature가 openjpeg를 선언하듯 같은 방식으로 자체 패키지를 선언할 수 있습니다. 각 패키지는 한 번만 설치됩니다. 프로젝트 자체의 선언이 우선하고, 없으면 옵션이 일치하는 가장 높은 버전이 쓰이며 이를 한 줄로 알립니다. 옵션이 다르면 프로젝트가 패키지를 선언할 때까지 빌드가 멈춥니다.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        '레시피에 없는 옵션은 `conan install` 뒤에 빌드를 멈춥니다. zlib이 Windows에서 `fPIC`을 빼듯 레시피가 타깃에서 빼는 기본 옵션은 그 타깃에서 건너뜁니다.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>`는 하위 디렉터리를 포함해 패키지의 include 디렉터리 아래에 있는 헤더 파일을 가리킵니다(`conan:libxml2/libxml/parser.h`).',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        '`conan({ … })`이 선언하지 않은 패키지를 가져오면 빌드가 실패합니다. libpng 아래의 zlib처럼 다른 패키지가 요구하는 패키지는 어느 쪽이든 빌드되고 링크되며, 선언하면 가져올 수 있습니다.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'conan을 나열하지 않은 프로젝트의 `conan:` import는 `crossbind add @crossbind/extension-conan`을 알리며 빌드를 멈춥니다.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared`는 설정할 수 있는 옵션이 아닙니다. 모든 패키지는 모듈에 정적으로 링크됩니다.',
    Requirement: '요구 사항',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        '기본 Docker 러너를 쓰면 웹, Android, Linux 애드온, Windows 애드온 빌드에는 설치할 것이 없습니다. 툴체인 이미지에 Conan(이미지 패밀리 1.0.11부터 2.33)이 들어 있습니다. iOS와 macOS 패키지는 어떤 러너에서든 Mac의 Xcode로 빌드하므로 `PATH`에 Conan 2.19 이상과 CMake가 필요합니다(`brew install conan` 또는 `pipx install conan`). Xcode보다 오래된 Conan 릴리스도 그 Xcode의 clang을 받아들입니다. `PATH`의 `conan`이 이를 받아들이는지는 `crossbind doctor`가 알려 줍니다. 패키지의 첫 빌드에는 ConanCenter와 레시피가 내려받는 소스 때문에 네트워크가 필요합니다.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        '`RUNNER=local`에서 웹 빌드에는 `PATH`에 Conan 2.19 이상, Emscripten, CMake가 필요합니다. Android, Linux, Windows 패키지는 그곳에서 거부됩니다. 이미지의 NDK, sysroot, llvm-mingw가 필요하기 때문입니다.',
    'What a recipe can reach': '레시피가 닿을 수 있는 것',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        '레시피는 Python이며 패키지 자체의 빌드 시스템을 실행합니다. crossbind는 이를 다른 모든 것과 떼어 놓습니다.',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        '각 `conan install`은 자체 작업 디렉터리와 Conan 홈을 받으며, 둘 다 설치가 끝나면 삭제됩니다. 레시피가 그곳에 작성한 플러그인, 훅, 원격 저장소, 설정은 다음 설치에 닿지 않으며, 원격 저장소 로그인도 이어지지 않습니다. 패키지는 Conan의 기본 원격 저장소인 ConanCenter에서 옵니다.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        '기본값인 `RUNNER=docker`에서 컨테이너는 프로젝트가 아니라 패키지 저장소와 그 작업 디렉터리를 봅니다. 컨테이너가 알려 주는 것은 무엇이든 복사하기 전에 검사됩니다. 이름과 라이브러리 이름은 단순한 이름이어야 하고, 모든 경로는 링크를 따라간 뒤에도 저장소 안 패키지 자체 폴더 안에 있어야 합니다.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        '레시피가 자신을 쓰는 코드를 위해 선언하는 define은 하나의 인수로, 그리고 단순한 이름과 단순한 값(문자, 숫자, `_`, 값에서는 `. + - / , :`도 허용)일 때만 컴파일에 닿습니다. 그 밖의 것은 알림과 함께 제외됩니다.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        '저장소 자체는 공유되고 쓰기가 가능하므로, 크레이트의 빌드 스크립트가 cargo의 레지스트리 캐시를 바꿀 수 있듯 한 프로젝트를 위해 빌드한 레시피가 나중에 다른 프로젝트가 가져가는 것을 바꿀 수 있습니다. 모든 패키지를 다시 빌드하려면 `~/.crossbind/cache/conan/store`를 삭제하세요.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        '`CROSSBIND_RUNNER=docker-exec`에서는 conan이 러너가 워크스페이스용으로 시작하는 장기 실행 컨테이너에서 실행됩니다.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        '`RUNNER=remote`에서는 conan이 패키지 이미지의 러너에서 실행됩니다. 작업 디렉터리는 러너로 가고, 소스와 빌드 폴더는 러너에 남으며, 빌드된 패키지는 로컬 저장소로 돌아옵니다([원격 빌드](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        '`RUNNER=local`에서, 그리고 iOS와 macOS용으로는 러너와 관계없이, 레시피는 다른 호스트 빌드처럼 사용자의 권한으로 컴퓨터에서 실행됩니다.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        '첫 설치는 `crossbind.config.js` 옆에 `conan.lock`을 작성합니다. 이 파일은 모든 패키지의 버전과 레시피 리비전을 고정하므로 커밋하세요. 이후 설치는 이 파일을 따르며, 아직 나열되지 않은 요구 사항을 추가합니다. 모든 버전을 다시 해석하려면 삭제하세요.',
    Types: '타입',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "각 `conan:` import는 `.crossbind/conan/types/` 아래의 앰비언트 모듈 `declare module 'conan:zlib/zlib.h'`로 타입이 지정되며, `@crossbind/typescript-config`가 이를 포함합니다([TypeScript](/reference/js/typescript/) 참고).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        '선언은 앱이 가져오기 전부터 헤더 파일의 바인딩 가능한 모든 함수를 나열하며, 가져온 함수만 컴파일에 포함됩니다. 패키지의 `ignoredDeclarations`는 여전히 적용됩니다.',
    Licenses: '라이선스',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses`는 빌드의 모든 Conan 패키지를 레시피가 선언하는 라이선스(레시피의 목록은 모두를 `AND`로 이은 것), 레시피가 내려받는 소스 URL과 SHA-256, 패키지에 포함된 라이선스 텍스트와 함께 나열합니다. SBOM은 이를 `pkg:conan/<package>@<version>`으로 부릅니다. 마지막 빌드가 설치한 것을 읽으므로, 새로 체크아웃했다면 먼저 빌드하세요. 그 전까지는 패키지를 빼는 대신 오류와 함께 멈춥니다.',
    Limits: '제한',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'WASI 빌드는 지원하지 않습니다. Conan에는 WASI 타깃이 전혀 없으므로 conan이 나열되어 있는 동안 `-p wasi`는 멈춥니다.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Emscripten, NDK, iOS, macOS, Linux sysroot, llvm-mingw용으로 빌드되지 않는 레시피는 Conan 자체의 오류로 빌드를 실패시킵니다. 레시피의 옵션으로 실패하는 부분을 끌 수 있는 경우가 많습니다.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        '웹과 React Native 빌드는 패키지 자체의 아카이브만 링크합니다. 레시피가 요구하는 시스템 라이브러리와 Apple 프레임워크는 추가되지 않으므로, 그곳에서 이것이 필요한 패키지는 해당 심벌에서 빌드를 멈춥니다.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        '헤더 파일은 미리 빌드된 라이브러리의 헤더 파일만큼 바인딩됩니다([C++ 타입](/reference/bindings/cpp/)). C API는 바인딩되고, `gzprintf` 같은 가변 인자 함수는 이름으로 가져올 때 바인딩되며, 템플릿은 바인딩되지 않습니다.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        '패키지는 ConanCenter에서만 가져옵니다. 다른 원격 저장소나 그곳으로의 로그인은 지원하지 않습니다.',
};
