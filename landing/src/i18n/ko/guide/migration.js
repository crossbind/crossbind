// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Korean, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'cpp.js 1.x에서 마이그레이션',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'cpp.js 1.0.4와 crossbind 2.0 사이에 바뀐 것: 이름, 패키지, 설정, CLI, Runtime API, 그리고 프로젝트를 옮기는 단계.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind는 같은 헤더 파일 import 모델을 쓰는, 이름이 바뀐 cpp.js입니다. 단계를 순서대로 진행하세요. 대부분의 프로젝트에는 처음 다섯 단계면 충분합니다. [cpp.js 1.x 문서](https://v1.crossbind.dev)는 계속 온라인에 있습니다.',
    'What was renamed': '이름이 바뀐 것',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, CLI와 코어',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, 플러그인 7개',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind`의 `crossbind()`, 모든 번들러를 위한 플러그인 하나([4단계](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package': '`@cpp.js/package-<name>`, 모든 플랫폼이 한 패키지에',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, 플랫폼별로 분리: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, 패키지 작성자 전용',
    '`.cppjs/` cache directory': '`.cppjs/` 캐시 디렉터리',
    '`~/.cppjs.json` system config': '`~/.cppjs.json` 시스템 설정',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': '`env`의 `_CPPJS_DATA_PATH_` 자리 표시자',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers': '`org.js.cpp.<name>` iOS 번들 및 프레임워크 식별자',
    '`bugra9/cpp.js` Docker image': '`bugra9/cpp.js` Docker 이미지',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        'CLI 안에서 다이제스트로 고정된 `ghcr.io/crossbind/web`과 `ghcr.io/crossbind/android`',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4(2025년 1월)가 마지막 1.x 릴리스였습니다. 현재 버전은 crossbind {release}이며 npm `{tag}` 태그에 있습니다. [변경 로그](/changelog/)는 두 계열을 모두 다룹니다.',
    'Coming from a cpp.js 2.0 beta?': 'cpp.js 2.0 베타에서 옮기나요?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'cpp.js로 게시된 2.0 베타에는 이미 여기서 설명하는 설정, CLI, Runtime API가 있었습니다. 해당하는 것은 표의 이름 변경뿐입니다. 패키지 이름, 설정 파일 이름, CLI 이름, 네이티브 식별자입니다. 마지막 cpp.js 문서는 [cpp.js.org](https://cpp.js.org/)에 계속 있습니다.',
    '1. Requirements': '1. 요구 사항',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind에는 **Node.js 24.20 이상**이 필요합니다. cpp.js에는 18이 필요했습니다. Docker, 모바일용 CMake 3.28 이상, iOS용 Xcode와 CocoaPods는 그대로입니다. 첫 안정 릴리스 전까지 crossbind 패키지는 npm `{tag}` 태그에 있으므로 설치 명령에 `{suffix}`가 붙습니다.',
    '2. Replace the packages': '2. 패키지 교체하기',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        '1.x 패키지는 웹, Android, iOS 바이너리를 함께 담았습니다. 2.x 라이브러리는 플랫폼별로 나뉩니다. 브라우저, Node.js, 엣지용 `-wasm`, 앱 및 React Native용 `-android`와 `-ios`, WASI용 `-wasi`입니다. `crossbind add`는 메타 패키지 `@crossbind/extension-gdal`을 빌드하는 각 플랫폼의 변형과 함께 설치합니다.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        '1.x 라이브러리 11개(expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP, zlib)가 모두 게시되어 있고, 새 라이브러리도 함께 있습니다. [라이브러리](/extensions/#libraries)에 나와 있습니다.',
    '3. Rename and update the config': '3. 설정 이름 바꾸고 업데이트하기',
    'Rename `cppjs.config.js` to `crossbind.config.js`. `general`, `paths`, `ext` and `export` keep their shape; two things change inside.':
        '`cppjs.config.js`의 이름을 `crossbind.config.js`로 바꿉니다. `general`, `paths`, `ext`, `export`는 형태가 그대로이고, 안에서 두 가지가 바뀝니다.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj/crossbind.extension.js`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**라이브러리가 확장이 됩니다.** `dependencies: [proj]`는 `@crossbind/extension-proj/crossbind.extension.js`에서 가져온 `extensions: [proj()]`가 됩니다. `crossbind add @crossbind/extension-proj`는 빌드하는 플랫폼용 패키지와 함께 이를 설치합니다.',
    "**Per-platform settings move.** `platform` becomes `targetSpecs`: its 1.x keys `Emscripten-x86_64`, `Android-arm64-v8a` and `iOS-iphoneos` become filters (`platform: 'wasm' | 'android' | 'ios' | 'wasi'`, with optional `arch`, `runtime`, `buildType` and `runtimeEnv`), and `data`, `env` and `ignoreLibName` move under `specs`.":
        "**플랫폼별 설정이 옮겨집니다.** `platform`은 `targetSpecs`가 됩니다. 1.x의 키 `Emscripten-x86_64`, `Android-arm64-v8a`, `iOS-iphoneos`는 필터(`platform: 'wasm' | 'android' | 'ios' | 'wasi'`, 선택 사항으로 `arch`, `runtime`, `buildType`, `runtimeEnv`)가 되고, `data`, `env`, `ignoreLibName`은 `specs` 아래로 옮겨집니다.",
    'Everything else in the file is new and optional; see [Configuration](/reference/config/crossbind-config/).':
        '파일의 나머지는 모두 새로운 선택 사항입니다. [설정](/reference/config/crossbind-config/)을 참고하세요.',
    '4. Swap the bundler plugin': '4. 번들러 플러그인 바꾸기',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack, Rspack은 cpp.js 플러그인이 있던 자리에 같은 `crossbind()`를 받습니다. Webpack과 Rspack에서는 플러그인의 `getRule()`과 `getDevServerConfig()` 줄도 지우세요. `crossbind()`가 둘 다 추가합니다. Metro의 설정은 `crossbind(...)` 안에 들어가고, React Native 앱은 `@cpp.js/plugin-react-native` 대신 `@crossbind/extension-react-native`와 `@crossbind/extension-react-native-ios`를 설치합니다. [번들러 플러그인](/reference/extension-options/tools/)과 [React Native](/guide/react-native/#metro)를 참고하세요.',
    '5. Update the JavaScript': '5. JavaScript 업데이트하기',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        '헤더 파일 import는 경로를 그대로 유지하며, 라이브러리에는 `@crossbind/extension-gdal/gdal.h`처럼 새 패키지 이름을 씁니다. `initNative()`는 `initCppJs()`가 받지 않던 옵션을 받습니다. 워커 모드, 영구 저장소, 환경 변수입니다([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        '반환된 모듈의 도우미 함수는 이름이 그대로입니다: `toArray`, `toVector`, `getFileBytes`, `getFileList`, `autoMountFiles`. 두 가지가 옮겨졌습니다.',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()`는 이제 `getRandomPath()`입니다.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        '브라우저 파일은 더 이상 `/virtual/` 아래에 있지 않습니다. `/memfs/<app>/`, 영구 저장소를 쓰면 `/opfs/<app>/` 아래에 마운트됩니다([파일](/guide/files/)). `autoMountFiles`는 새 경로를 반환하므로 반환값만 쓰는 코드는 계속 동작하지만, 하드코딩된 `/virtual/...` 경로는 동작하지 않습니다.',
    '6. CLI and output names': '6. CLI와 출력 이름',
    '`crossbind build -p wasm|android|ios|wasi`, with `-a` arch, `-r` runtime (`st`, `mt`), `-e` runtime env (`browser`, `node`, `edge`, `wasi`: the binary to make) and `-b` build type.':
        '`crossbind build -p wasm|android|ios|wasi`, `-a` 아키텍처, `-r` 런타임(`st`, `mt`), `-e` 실행 환경(`browser`, `node`, `edge`, `wasi`: 만들 바이너리), `-b` 빌드 유형.',
    '`crossbind config ...`, the same subcommands.': '`crossbind config ...`, 같은 하위 명령.',
    '`crossbind docker ...`, the same subcommands.': '`crossbind docker ...`, 같은 하위 명령.',
    'New in 2.x.': '2.x에서 새로 추가됨.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: 타깃이 파일 이름의 일부입니다.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, 예를 들어 `wasm-wasm32-mt-release` 또는 `android-arm64-v8a-mt-release`.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        '빌드된 모듈을 파일 이름으로 가져오는 스크립트나 Cloudflare Worker는 새 경로가 필요합니다. 현재 이름은 [Node.js](/guide/node/)와 [에지](/guide/edge/)에 나와 있습니다.',
    '7. Rebuild native apps': '7. 네이티브 앱 다시 빌드하기',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'iOS 프레임워크의 식별자가 `org.js.cpp.<name>` 대신 `dev.crossbind.<name>`입니다. React Native 프로젝트에서는 `pod install`을 다시 실행하고 두 플랫폼을 모두 다시 빌드하세요. JavaScript 쪽은 5단계 외에 필요한 것이 없습니다.',
    'What you gain, optional': '선택 사항으로 얻는 것',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): `.rs` 가져오기, `cargo({ … })`, `rust({ crate })` 패키지.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[실행 파일](/guide/executables/): `platform: 'wasi'` 빌드와 `-standalone-wasi` 명령 도구.",
    "[Threads and workers](/guide/threads/): `target.runtime: 'mt'` and worker mode.":
        "[스레드와 워커](/guide/threads/): `target.runtime: 'mt'`와 워커 모드.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.': '[파일](/guide/files/): 브라우저의 영구 OPFS 저장소.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        '`dts`로 생성하는 TypeScript 타입. [설정](/reference/config/crossbind-config/)을 참고하세요.',
    Checklist: '체크리스트',
    'Node.js 24.20 or newer.': 'Node.js 24.20 이상.',
    'Packages swapped; one library variant per platform.': '패키지를 교체했고, 플랫폼마다 라이브러리 변형이 하나씩 있습니다.',
    '`crossbind.config.js` renamed, dependency imports and `targetSpecs` updated.':
        '`crossbind.config.js`로 이름을 바꾸고 의존성 import와 `targetSpecs`를 업데이트했습니다.',
    'Bundler plugin import renamed.': '번들러 플러그인 import의 이름을 바꿨습니다.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs`는 `initNative`가 되었고, 하드코딩된 `/virtual/` 경로가 없습니다.',
    'Build scripts use the new CLI flags and output names.': '빌드 스크립트가 새 CLI 플래그와 출력 이름을 씁니다.',
    'Mobile: pods reinstalled, both apps rebuilt.': '모바일: pod를 다시 설치하고 두 앱을 모두 다시 빌드했습니다.',
    Versions: '버전',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4(2025년 1월)가 마지막 1.x 릴리스였습니다. 현재 버전은 crossbind {release}입니다. [변경 로그](/changelog/)는 두 계열을 모두 다룹니다.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind에는 **Node.js 24.20 이상**이 필요합니다. cpp.js에는 18이 필요했습니다. Docker, 모바일용 CMake 3.28 이상, iOS용 Xcode와 CocoaPods는 그대로입니다.',
};
