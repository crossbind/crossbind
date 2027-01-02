// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Korean, keyed by its English.
export default {
    'Prebuilt libraries': '미리 빌드된 라이브러리',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'npm의 미리 빌드된 C 또는 C++ 라이브러리를 사용합니다. 추가하고, 헤더 파일을 가져오세요.',
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '네이티브 라이브러리 18개가 미리 빌드된 npm 패키지로 게시되어 있습니다. GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF 등입니다. `crossbind add`는 빌드하는 플랫폼마다의 패키지와 함께 라이브러리를 설치하고 `crossbind.config.js`에 나열합니다. 그다음 라이브러리 자체의 헤더 파일을 가져오세요.',
    'Add, import': '추가와 가져오기',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add`는 프로젝트가 빌드하는 플랫폼(`-p`로 다른 플랫폼을 지정하지 않으면 웹, Android, iOS)용 패키지와 함께 라이브러리를 설치하고 `extensions`에 나열합니다. 빌드는 가져온 헤더 파일의 바인딩만 컴파일하고 미리 빌드된 라이브러리를 링크합니다.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        '`@crossbind/extension-gdal/` 뒤의 경로는 라이브러리의 include 폴더를 기준으로 합니다. `@crossbind/extension-gdal/gdal.h`는 GDAL 자체의 `gdal.h`입니다. 가져오는 것만 바인딩됩니다. [라이브러리 헤더 파일이 바인딩하는 것](/guide/cpp/#imports)을 참고하세요.',
    'Meta package and platform variants': '메타 패키지와 플랫폼 변형',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        '각 라이브러리는 하나의 패밀리입니다. 메타 패키지 `@crossbind/extension-gdal`은 레시피와 라이선스 메타데이터를 담고, 헤더 파일을 가져올 때 쓰는 이름을 제공하며, 설정에 나열하는 것도 이 패키지입니다. 각 플랫폼 패키지는 이 패키지에 의존합니다. 각 빌드는 타깃의 플랫폼 패키지를 링크합니다. `-p`는 다른 플랫폼의 패키지를 설치하고, 패키지가 없는 플랫폼의 빌드는 그 이름을 알리며 멈춥니다.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        '레시피, 라이선스 메타데이터, 헤더 파일 이름, 설정에 나열하는 것. 모든 변형과 함께 설치됩니다.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        '브라우저, Node.js, 에지용 wasm32 라이브러리(`st`와 `mt`).',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        '[앱](/guide/apps/) 및 [React Native](/guide/react-native/)용 arm64-v8a 및 x86_64 라이브러리와 TV용 armeabi-v7a 라이브러리.',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        '[앱](/guide/apps/) 및 [React Native](/guide/react-native/)용 기기 및 시뮬레이터 라이브러리.',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        '[앱](/guide/apps/)(`-linuxmusl` 제외), [Node.js 애드온](/guide/node/#addon), [Electron](/guide/electron/), [네이티브 실행 파일](/guide/executables/#native)용 arm64 및 x64 라이브러리.',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '[WASI](/guide/executables/#wasi) 명령과 컴포넌트용 `wasm32-wasip3` 라이브러리.',
    'Prebuilt Node-API addons: Node.js with nothing to build.': '미리 빌드된 Node-API 애드온: 빌드할 것 없는 Node.js.',
    'The upstream command-line tools, as npm commands that run on wasmtime.': 'wasmtime에서 실행되는 npm 명령 형태의 업스트림 명령줄 도구.',
    Licenses: '라이선스',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        '라이브러리의 npm `license` 필드는 그 업스트림 라이선스이며, 각 플랫폼 패키지는 그 라이선스 텍스트를 `LICENSE`로 포함합니다(GDAL은 함께 컴파일되는 라이브러리의 라이선스도 `dist/licenses/`에 포함합니다). 패키지에는 고지 파일이나 SBOM이 없습니다. 빌드가 링크하는 것에 대해서는 `crossbind licenses --notices --sbom`으로 작성하세요. 이 명령은 GEOS와 libiconv의 LGPL 같은 카피레프트 라이선스도 표시합니다([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        '내 라이브러리도 같은 방식으로 배포할 수 있습니다. [패키지 게시](/guide/publishing-a-library/)를 참고하세요.',
    'The catalog': '카탈로그',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[카탈로그](/extensions/#libraries)에는 모든 라이브러리가 업스트림 버전 및 라이선스와 함께 나와 있습니다. 각 라이브러리 페이지에는 모든 플랫폼용 설치 명령이 있고, 해당하는 경우 브라우저에서 실행되는 라이브 앱, 실습 예시, 명령줄 도구가 있습니다.',
    'Nothing to build': '빌드할 것 없이',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        '두 종류의 패키지는 crossbind 빌드가 필요 없습니다. Apache Arrow를 제외한 모든 라이브러리에는 Node.js용 `-standalone-napi` 패키지가 있습니다. npm이 컴퓨터용으로 미리 빌드된 애드온을 설치하며, 패키지는 공개 헤더 파일의 모든 함수, 클래스, 상수를 내보냅니다([Node.js](/guide/node/#addon)). 라이브러리 {count}개는 `-standalone-wasi` 패키지로 업스트림 명령줄 도구를 wasmtime에서 실행되는 npm 명령(`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`)으로 게시합니다([실행 파일](/guide/executables/#tools)). 둘 다 SBOM과 링크된 모든 것을 다루는 `license` 필드를 포함합니다.',
    'Rebuilding from source': '소스에서 다시 빌드하기',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        '라이브러리의 feature는 미리 빌드된 버전이 빠뜨린 것을 켜거나 가진 것을 끕니다: `gdal({ features: { jpeg2000: true, curl: false } })`. 미리 빌드된 버전과 다른 feature를 요청받거나, 버전·플래그·패치를 바꾸려고 `overrides`에 이름이 오른 라이브러리는 빌드하는 플랫폼마다 소스에서 `.crossbind/deps/`로 다시 빌드되어 대신 링크됩니다.',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'feature는 별도의 라이브러리를 필요로 할 수 있으며, 그 플랫폼 패키지는 프로젝트에 설치합니다. GDAL의 `parquet`는 웹에서 `@crossbind/extension-arrow-wasm`을 사용합니다. 빠진 패키지가 있으면 빌드가 그 이름을 알리고 멈춥니다.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without`은 그래프가 라이브러리를 링크하는 모든 곳에서 그 라이브러리를 뺍니다. `overrides`와 `without`은 빌드 중인 프로젝트에서만 읽으며, 이를 가진 라이브러리의 게시는 멈춥니다. `crossbind build --rebuild-deps <names>`는 오버라이드 없이 한 번 다시 빌드합니다. iOS는 `pod install` 때 오버라이드를 반영하므로, 바꾼 뒤에는 다시 실행하세요.',
};
