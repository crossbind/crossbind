// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Korean, keyed by its English.
export default {
    'crossbind ports': 'crossbind 포트',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'npm에서 미리 빌드된 C 또는 C++ 라이브러리를 쓰세요: 플랫폼별로 설치하고, 나열하고, 헤더 파일을 가져옵니다.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '네이티브 라이브러리 16개가 미리 빌드된 npm 패키지로 게시되어 있습니다. GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF 등입니다. 대상 플랫폼마다 패키지를 설치하고, `crossbind.config.js`에 나열하고, 라이브러리 자체의 헤더 파일을 가져오세요.',
    'Install, list, import': '설치, 나열, 가져오기',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '플랫폼용 패키지를 설치하고 그 설정을 `dependencies`에 나열하세요. 빌드는 가져오는 헤더 파일의 바인딩만 컴파일하고, 미리 빌드된 라이브러리를 링크합니다.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        '`@crossbind/port-gdal/` 뒤의 경로는 라이브러리의 include 폴더를 기준으로 합니다. `@crossbind/port-gdal/gdal.h`는 GDAL 자체의 `gdal.h`입니다. 가져오는 것만 바인딩됩니다. [라이브러리 헤더 파일이 바인딩하는 것](/guide/bindings/#imports)을 참고하세요.',
    'Meta package and platform variants': '메타 패키지와 플랫폼 변형',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        '각 라이브러리는 하나의 계열입니다. 메타 패키지 `@crossbind/port-gdal`은 레시피와 라이선스 메타데이터를 담고, 헤더 파일을 가져올 때 쓰는 이름을 제공합니다. 모든 플랫폼 패키지가 이 메타 패키지에 의존합니다. 빌드하는 플랫폼의 패키지를 설치하고 나열하세요. 각 빌드는 자기 타깃에 맞는 패키지를 링크합니다. React Native 앱은 두 개를 나열합니다.',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        '레시피, 라이선스 메타데이터, 헤더 이름. 모든 변형과 함께 설치됩니다.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        '브라우저, Node.js, 에지용 wasm32 라이브러리(`st`와 `mt`).',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        '[React Native](/guide/react-native/)용 arm64-v8a 및 x86_64 라이브러리.',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        '[React Native](/guide/react-native/)용 xcframework 형태의 기기 및 시뮬레이터 라이브러리.',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        '[Node.js 애드온](/guide/node/#addon), [Electron](/guide/electron/), [네이티브 실행 파일](/guide/executables/#native)용 arm64 및 x64 라이브러리.',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '[WASI](/guide/executables/#wasi) 명령과 컴포넌트용 `wasm32-wasip3` 라이브러리.',
    'Prebuilt Node-API addons: Node.js with nothing to build.': '미리 빌드된 Node-API 애드온: 빌드할 것 없는 Node.js.',
    'The upstream command-line tools, as npm commands that run on wasmtime.': 'wasmtime에서 실행되는 npm 명령 형태의 업스트림 명령줄 도구.',
    Licenses: '라이선스',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        '포트의 npm `license` 필드는 감싸는 라이브러리의 라이선스이며, 각 플랫폼 패키지는 그 라이선스 텍스트를 `LICENSE`로 포함합니다(GDAL은 함께 컴파일되는 라이브러리의 라이선스도 `dist/licenses/`에 포함합니다). 패키지에는 고지 파일이나 SBOM이 없습니다. 빌드가 링크하는 것에 대해서는 `crossbind licenses --notices --sbom`으로 작성하세요. 이 명령은 GEOS와 libiconv의 LGPL 같은 카피레프트 라이선스도 표시합니다([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        '내 라이브러리도 같은 방식으로 배포할 수 있습니다. [패키지 게시](/guide/publishing/)를 참고하세요.',
    'The catalog': '카탈로그',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[카탈로그](/ports/)에는 모든 라이브러리가 업스트림 버전 및 라이선스와 함께 나와 있습니다. 각 라이브러리 페이지에는 모든 플랫폼용 설치 명령이 있고, 해당하는 경우 브라우저에서 실행되는 라이브 앱, 실습 예시, 명령줄 도구가 있습니다.',
    'Nothing to build': '빌드할 것 없이',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        '두 종류의 패키지는 crossbind 빌드가 필요 없습니다. 모든 포트에는 Node.js용 `-standalone-napi` 패키지가 있습니다. npm이 컴퓨터용으로 미리 빌드된 애드온을 설치하며, 패키지는 공개 헤더 파일의 모든 함수, 클래스, 상수를 내보냅니다([Node.js](/guide/node/#addon)). 포트 {count}개는 `-standalone-wasi` 패키지로 업스트림 명령줄 도구를 wasmtime에서 실행되는 npm 명령(`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`)으로 게시합니다([실행 파일](/guide/executables/#tools)). 둘 다 SBOM과 링크된 모든 것을 다루는 `license` 필드를 포함합니다.',
    'Rebuilding from source': '소스에서 다시 빌드하기',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        '포트의 버전, 플래그, 패치를 바꾸려면 설정 옆에 `crossbind.overrides.js`를 추가하세요. 그러면 crossbind가 빌드하는 플랫폼마다 그 의존성을 소스에서 `.crossbind/deps/`로 다시 빌드하고, 대신 그것을 링크합니다.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>`는 이 파일 없이 한 번만 다시 빌드합니다. iOS는 `pod install` 때 재정의를 반영하므로, 재정의를 바꾼 후에는 다시 실행하세요.',
};
