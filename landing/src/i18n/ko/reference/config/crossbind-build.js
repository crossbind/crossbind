// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Korean, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        '패키지 빌드 훅 파일의 모든 내보내기와 CLI가 각각을 호출하는 시점.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '패키지 작성자의 파일로, 패키지가 감싸는 업스트림 라이브러리를 가져와 빌드하는 방법을 담습니다. 앱은 이 파일을 작성하지 않습니다. 빌드는 그 내보내기를 옆에 있는 `crossbind.config.js`의 `config.build`에 병합합니다.',
    Shape: '형태',
    Source: '소스',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        '업스트림 tarball의 URL로, CLI가 이를 내려받아 `state.config.paths.build`에 압축을 풉니다. `version`은 `package.json`의 `nativeVersion` 필드입니다.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        '같은 tarball을 제공하는 다른 https URL. `getURL`에서의 다운로드가 실패하거나 그 바이트가 `sha256`과 맞지 않으면 CLI가 이 URL들을 순서대로 시도합니다. 라이선스와 SBOM 행에는 여전히 `getURL`이 기록됩니다.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        '`getURL`이 반환하는 tarball의 체크섬으로, 다운로드할 때 확인합니다. 라이선스와 SBOM 행, 그리고 `-bin` 패키지의 출처 증명 블록이 여기에서 가져오며, 바이너리를 게시하는 패키지에는 필수입니다.',
    'Build system': '빌드 시스템',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'`는 CMake의 configure 단계와 빌드 단계를 실행합니다. `'configure'`는 [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl)처럼 autotools 프로젝트를 위해 `./configure && make`를 실행합니다.",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "`buildType: 'configure'`일 때 실행할 configure 스크립트. OpenSSL은 대문자 C로 시작하는 `./Configure`입니다.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "`buildType: 'configure'`일 때 `make` 한 번으로 충분하지 않은 경우 단계별로 나눈 make 단계. OpenSSL은 `make all` 다음에 `make install`이 필요합니다.",
    'Tools and vendored copies': '도구와 번들된 사본',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        '`-bin` 패키지에만 해당: 그 도구들의 맵. 빌드는 이것으로 npm 명령 shim, `.npmignore`, `crossbind-bin.json`, 멀티콜 도구를 만들고, `crossbind.provenance`와 복합 라이선스를 `package.json`에 작성합니다. 스키마는 [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema)에 있습니다.',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'GDAL의 내장 코덱처럼 업스트림이 결과물에 컴파일해 넣는 서드파티 코드를 플랫폼별로 나열합니다. `crossbind licenses`는 소스 트리의 라이선스 텍스트로 그에 대한 라이선스 고지와 SBOM 행을 만들며, 빌드가 그 텍스트를 `dist/licenses/<name>/`에 복사하므로 npm에서 설치한 패키지에도 남아 있습니다.',
    'Configure step': 'configure 단계',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "추가 CMake `-D` 플래그 또는 `configure`의 인자. `target`은 빌드 타깃 `{ platform, arch, runtime, … }`이고, `depPaths`는 이 타깃의 의존성 경로로 `depPaths.<libName>.header`와 `.lib`가 있으며, `ext`는 Android에서 `'so'`, 그 밖에서 `'a'`이고, `buildPath`는 타깃의 빌드 폴더입니다. `target.platform`(`'wasm'`, `'android'`, `'ios'` 등)과 `target.runtime`(`'st'` 또는 `'mt'`)에 따라 분기하세요.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        '`CFLAGS`, `CXXFLAGS`, `LDFLAGS` 같은 빌드의 환경 변수로, 각각 `NAME=value` 문자열입니다. 코드가 실행되는 환경을 설정하는 `crossbind.config.js`의 `targetSpecs[].specs.env`와는 다릅니다.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        '`dependencies`가 링크하는 것 외에 링크 줄에 추가하는 라이브러리. 거의 필요 없습니다. 대부분의 업스트림 라이브러리는 자체적으로 선언합니다.',
    'Changing the source': '소스 변경',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'configure 전에 압축을 푼 소스를 바꿉니다. `regex`를 `paths`가 지정한 파일(`state.config.paths.build` 기준 상대 glob)에 대해 일치시키고 `replacement`로 바꿉니다. GDAL의 wasm 빌드는 이 방법으로 CPU 내장 함수를 조건부로 막고, curl의 빌드는 Emscripten의 Fetch API로 바꿔 넣으며, SQLite의 Android 빌드는 Makefile을 고칩니다.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '타깃과 그 의존성 경로로 만든 정규식이나 대체 문자열을 위한, 함수 형태의 `replaceList`.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        '릴리스된 소스에 대한 unified diff로, 경로는 소스 루트 기준 상대 경로이며 `replaceList` 전에 `git apply`로 한 번 적용되므로 git이 `PATH`에 있어야 합니다. 적용되지 않는 패치는 빌드를 멈추며, 패치를 추가, 변경, 제거하면 소스를 다시 풀고 모든 타깃을 다시 빌드합니다. `advisories`는 패치가 고치는 보안 권고를 지정하므로, 의존성 봇이 고정된 릴리스에 대해 그 권고를 더 이상 보고하지 않습니다. 릴리스에 포함되면 패치는 제거합니다. zlib, jpegturbo, expat은 이 방법으로 업스트림 보안 수정을 적용합니다.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'configure 전에 빌드 폴더로 복사하는 파일로, 각각 나열한 경로로 복사됩니다. GDAL은 이 방법으로 빈 `.cpp`를 추가해, 링커가 빠뜨릴 오브젝트 파일을 포함하게 합니다.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        '빌드된 결과물 옆에 함께 배포하는 파일로, 각각 출력 폴더 아래 나열한 경로에 놓입니다. OpenSSL은 이 방법으로 CA 번들을 배포합니다.',
    Lifecycle: '수명 주기',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        '설정을 불러온 뒤, 어떤 타깃도 빌드하기 전에 `state`를 한 번 바꿉니다. 대부분의 패키지에는 필요 없습니다.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'CMake의 configure 단계 전에 실행하는 명령. 예를 들어 autotools 프로젝트는 `replaceList`가 configure 스크립트를 바꾼 뒤 이를 다시 생성합니다.',
    'How the CLI uses these hooks': 'CLI가 이 훅을 쓰는 방식',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        '각 플랫폼 패키지(`-wasm`, `-android`, `-ios` 등)에 대해 빌드는 다음을 합니다.',
    "Reads the package's `nativeVersion` from `package.json`.": '`package.json`에서 패키지의 `nativeVersion`을 읽습니다.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        '`getURL(version)`을 호출해 `state.config.paths.build`를 채우고, 다운로드가 실패하거나 `sha256`과 맞지 않는 동안 `getMirrors(version)`의 각 URL을 차례로 시도합니다.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "빌드합니다. `buildType: 'cmake'`이면 `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`, `buildType: 'configure'`이면 `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        '결과물(`.a`, `include/` 등)을 `state.config.paths.output`에 모읍니다.',
};
