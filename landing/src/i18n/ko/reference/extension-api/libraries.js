// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Korean, keyed by its English.
export default {
    'Libraries and package sources': '라이브러리와 패키지 소스',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        '라이브러리 확장은 네이티브 아카이브, 그와 함께 쓰이는 파일, 그 빌드 방법을 기술합니다.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        '라이브러리 확장은 네이티브 아카이브, 그와 함께 쓰이는 파일, 그 빌드 방법을 기술합니다. 프로젝트는 라이브러리를 `extensions`에 한 번 나열합니다.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        '플랫폼 이름을 그 아카이브를 제공하는 패키지에 대응시킵니다. 패키지 하나가 자체의 모든 플랫폼을 맡을 수 있습니다.',
    'Use `false` to compile from source in the consuming project.': '라이브러리를 사용하는 프로젝트에서 소스로 컴파일하려면 `false`를 쓰세요.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        '소스 디렉터리 또는 디렉터리 목록. `recipe`와 함께 쓸 수 없습니다.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[소스 트리를 준비하고 빌드합니다](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': '패키지 기준의 상대 경로로 나타낸, 라이브러리의 출력 폴더.',
    'Library name or names in link order. A function can choose them per target.':
        '링크 순서에 따른 라이브러리 이름. 함수로 타깃별로 고를 수 있습니다.',
    'Choose `static` or `shared` where supported.': '지원되는 경우 `static`이나 `shared`를 고릅니다.',
    'Require a threading mode, for example `mt`.': '`mt` 같은 스레딩 모드를 요구합니다.',
    'Compiler arguments required by consumers.': '라이브러리를 사용하는 프로젝트에 필요한 컴파일러 인수.',
    'Linker arguments required by consumers.': '라이브러리를 사용하는 프로젝트에 필요한 링커 인수.',
    'Default environment for consumers.': '라이브러리를 사용하는 프로젝트의 기본 환경 변수.',
    'Data files from the library’s built files.': '라이브러리의 빌드 결과물에서 가져오는 데이터 파일.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        '라이브러리 자체의 환경 변수 이름이나 접두사. 라이브러리는 `*`로 모든 변수를 요청할 수 없습니다.',
    'Commands the recipe can build from the library’s source.': '레시피가 라이브러리 소스로 빌드할 수 있는 명령.',
    'License information for code bundled with the library.': '라이브러리에 번들된 코드의 라이선스 정보.',
    'Dependency graph': '의존성 그래프',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        '다른 라이브러리는 `extensions`에 나열하고, 그 패키지는 package.json에 선언하세요. 선택적 구성 요소에는 `features`를 쓰세요. 레시피의 `deps`에는 레시피가 쓰는 의존성이 들어갑니다. 프로젝트는 설치된 라이브러리를 편집하지 않고 [필드를 재정의](/reference/config/overrides/)할 수 있습니다.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Rust 라이브러리는 설명자의 `extensions`에 `rust({ crate: '.' })`를 선언합니다. 그러면 라이브러리를 사용하는 프로젝트는 자체 언어와 빌드 옵션을 유지하면서 크레이트의 바인딩을 봅니다.",
    'Package sources': '패키지 소스',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        '링크 하나에서는 라이브러리마다 출처를 하나만 고르세요. 이 규칙은 간접 의존성에도 적용됩니다. 예를 들어 `gdal()`는 expat 포트를 가져옵니다. Conan의 `libkml`도 `conan({ … })`에서 `expat`을 빼더라도 expat을 가져옵니다. zlib은 예외입니다. Conan의 패키지는 [포트를 사용합니다](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind는 먼저 선언된 이름을 확인합니다. 패키지를 해석한 뒤, 코드를 컴파일하기 전에 타깃마다 패키지 이름과 라이브러리 이름을 확인합니다. 예를 들어 `tiff()`와 Conan의 `libtiff`는 둘 다 `tiff`를 제공합니다. 오류는 두 출처를 모두 알립니다. 포트를 유지하거나, 의존성을 공유해야 하는 라이브러리를 같은 패키지 관리자에서 가져오세요. 순서를 바꿔서는 버전을 고를 수 없습니다.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        '패키지 소스는 이름을 지정한 패키지를 다른 패키지 관리자에서 해석합니다. 예를 들어 [Conan](/reference/extension-options/conan/)은 C와 C++ 라이브러리를 제공합니다. 소스는 필요한 곳의 `extensions`에 나열하세요. 그 패키지 이름은 레시피의 `deps`에도 나타납니다.',
};
