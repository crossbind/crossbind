// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Korean, keyed by its English.
export default {
    'Customizing a build': '빌드 사용자 지정',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'crossbind가 빌드하는 것을 바꿉니다. 타깃별 설정, 직접 정한 방식으로 빌드하는 의존성, 라이브러리 자체 레시피까지 영향이 가장 적은 방법부터 살펴봅니다.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind는 모든 빌드 플래그, 환경 변수, 경로, 툴체인에 기본값을 정합니다. 기본값이 맞지 않으면 가능한 한 적게 바꾸세요. 의존성 재정의보다 `targetSpecs` 항목을, 직접 작성한 레시피보다 재정의를 먼저 쓰세요.',
    'Start with the least invasive': '영향이 가장 적은 방법부터',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        '재정의는 저마다 놓치기 쉬운 방식으로 빌드를 기본값과 다르게 만듭니다. `targetSpecs[].specs.binary.emccFlags`로 할 수 있는 일을 `crossbind.build.js` 훅이 하면 프로젝트를 유지하고 이해하기가 더 어려워집니다. 선호하는 순서는 다음과 같습니다.',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        '재정의 없음: 제약을 [타깃 필터](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix)로 다시 표현합니다.',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`: 실행 중인 모듈의 환경 변수를 포함해 타깃별로 선언적으로 바꿉니다([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        '`crossbind.build.js` 훅: 라이브러리 작성자가 소스를 가져오고 빌드를 실행하려고 작성합니다([아래](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.": '`~/.crossbind/config.json`: 이 컴퓨터의 기본값.',
    'You want to': '하려는 일',
    Use: '사용',
    'Change something for every build': '모든 빌드에서 무언가를 바꾸기',
    'Probably nothing: a `targetSpecs` entry with a precise filter': '아마 아무것도 바꾸지 않아도 됩니다. 정확한 필터를 둔 `targetSpecs` 항목',
    'Change something for one platform, runtime or build type': '한 플랫폼, 런타임, 빌드 유형에서만 무언가를 바꾸기',
    'A `targetSpecs` entry with that filter': '그 필터를 둔 `targetSpecs` 항목',
    'Pass an environment variable to the running module': '실행 중인 모듈에 환경 변수 전달하기',
    '`targetSpecs[].specs.env`, a function where it depends on the state': '`targetSpecs[].specs.env`, 상태에 따라 달라지면 함수',
    'Build a dependency another way, or leave it out': '의존성을 다른 방식으로 빌드하거나 제외하기',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`crossbind.config.js`의 `overrides` 또는 `without`([아래](#dependencies))',
    'Patch the source of a library you wrap': '감싸는 라이브러리의 소스 패치하기',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '그 라이브러리 `crossbind.build.js`의 `replaceList` 또는 `sourceReplaceList`',
    'Set the Xcode team, or pick a runner other than Docker': 'Xcode 팀을 설정하거나 Docker가 아닌 러너 고르기',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        '모든 재정의 지점과 각각이 바꾸는 것, 예시: [재정의 지점](/reference/config/overrides/).',
    'Build a dependency your way': '의존성을 원하는 방식으로 빌드하기',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        '`@crossbind/extension-zlib` 같은 라이브러리를 게시된 미리 빌드된 버전과 다르게 빌드하거나(다른 버전, 추가 빌드 플래그, 패치한 소스, 미리 빌드된 버전에 없는 feature), 제외하거나 대체해야 하는 앱은 자신의 `crossbind.config.js`에 `overrides`와 `without`으로 이를 지정합니다. 그러면 crossbind는 지정한 라이브러리를 모든 플랫폼에서 소스로부터 다시 빌드하고(wasm은 번들러 플러그인, Android는 React Native Gradle 플러그인, iOS는 `pod install`을 통해), 미리 빌드된 것 대신 링크합니다. 두 설정 모두 빌드 중인 프로젝트에서만 읽습니다. 라이브러리 자체의 설정은 그 라이브러리를 링크하는 앱에 아무 영향도 주지 않습니다.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        '`gdal({ features: { jpeg2000: true, curl: false } })` 같은 라이브러리 자체의 feature에는 재정의가 필요 없습니다. 호출에서 요청하면 되고, 다르게 빌드된 미리 빌드된 버전은 레시피 재정의가 있을 때처럼 소스에서 다시 빌드됩니다([라이브러리](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        '재정의할 수 있는 레시피 키: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList`(기본은 추가, 대체하려면 `{ set: [...] }`), `getBuildParams`(체인 방식: 먼저 기본 레시피 함수를 받고 이어서 레시피 자체의 인자를 받으며, 이 인자를 `base`에 넘겨야 함), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        '파일 없이 한 번만 다시 빌드하기: 환경 변수 `CROSSBIND_REBUILD_DEPS=all`(또는 쉼표로 구분한 이름 목록) 또는 `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        '라이브러리 자체의 빌드에서 의존성을 바꾸는 재정의나 `without`은 빌드할 때마다 알려지며, npm이 게시 전에 실행하는 빌드(`prepublishOnly`, `prepack`)를 멈춥니다. 라이브러리 사용자는 레시피대로 의존성을 링크하게 되기 때문입니다. 예전 `crossbind.overrides.js`는 빌드를 멈추고, 그 항목이 이제 어디로 가야 하는지 알려 줍니다.',
    'How a rebuild works': '다시 빌드하는 방식',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        '빌드는 의존성을 소스에서 `<app>/.crossbind/deps/<name>/` 폴더로 컴파일하고, 이름, `nativeVersion`, 패키지 버전, 재정의의 해시를 키로 하는 `.crossbind-rebuild.json` 마커를 작성합니다. 의존성 패키지의 새 버전이 나오면 다시 빌드합니다. 패치를 추가하는 레시피처럼, 레시피가 같은 업스트림 버전을 다르게 빌드할 수 있기 때문입니다.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        '설정을 불러올 때마다 키가 여전히 일치하는 마커를 사용하며, 의존성의 경로는 다시 빌드한 `dist`로 바뀝니다. 이는 프로세스 사이에서도 유지됩니다. Android는 Gradle이 구성될 때 다시 빌드하고, CMake의 구성 단계가 새 경로를 반영합니다.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Android 플러그인은 다시 빌드한 집합의 스탬프를 CMake에 넘기므로(`-DCROSSBIND_DEPS_STAMP`), 재정의를 바꾸면 CMake의 구성 단계가 다시 실행되고 `.cxx` 폴더를 직접 정리할 필요가 없습니다.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        '다시 빌드는 타깃별로 진행됩니다. 나중에 플랫폼이나 ABI를 추가하면 빠진 타깃만 컴파일합니다. 같은 의존성을 동시에 빌드하면 잠금 파일(`<name>.lock`)에서 서로를 기다립니다.',
    'Removing an override': '재정의 제거하기',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        '`rebuild: true` 이상의 것, 즉 레시피를 바꾸는 재정의는 마커의 키를 바꾸므로, 재정의를 삭제하면 다음 빌드에서 미리 빌드된 버전로 돌아갑니다.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        '`{ rebuild: true }`만 있는 재정의는 출력이 같으므로 재정의가 없을 때와 키가 같고, 따라서 삭제한 뒤에도 그 결과물이 계속 쓰입니다. 미리 빌드된 버전로 되돌리려면 캐시를 지우세요.',
    'Sharp edges': '주의할 점',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**재정의 함수는 소스 텍스트로 키가 정해집니다.** 함수가 바깥에서 캡처한 값은 키를 바꾸지 않으므로, 그 값을 고쳐도 이전 캐시가 유지됩니다. 모든 값을 함수 안에 작성하세요.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        '강제 종료된 빌드가 남긴 것이나 `dist/prebuilt/CMakeLists.txt`가 없는 것처럼 불완전한 재빌드는 없는 것으로 간주되어 다시 빌드됩니다. 읽기만 하는 프로세스는 한 줄을 기록하고 미리 빌드된 버전로 돌아갑니다.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        '소스 빌드를 게시하지 않아 `crossbind.build` 레시피가 없는 의존성은 `using prebuilt`를 기록하고 다시 빌드되지 않습니다.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS는 pod 설치 때 재정의를 반영합니다:** podspec의 prepare 명령이 재빌드를 실행하고 xcframework를 포함시킵니다. `overrides`나 `without`을 바꾼 뒤에는 `pod install`을 다시 실행하세요. Xcode 빌드만으로는 이전 결과물이 유지됩니다.',
    "A library's recipe": '라이브러리의 레시피',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '라이브러리의 `crossbind.build.js`는 감싸는 업스트림 코드를 가져오고 빌드하는 방법을 정합니다. 앱은 이 파일을 작성하지 않습니다. crossbind 자체 라이브러리에서는 각 플랫폼 변형마다 `extensions/<name>/<platform>/crossbind.build.js`가 있으며, 이 파일은 `extensions/<name>/base/build.mjs`의 공유 레시피를 가져오거나 확장합니다. 빌드는 그 내보내기를 옆에 있는 `crossbind.config.js`의 `config.build`에 병합합니다.',
    'You need to': '필요한 일',
    'Download an upstream tarball': '업스트림 tarball 내려받기',
    'Pass CMake or configure flags': 'CMake 또는 configure 플래그 전달하기',
    'Patch source files between the download and the build': '내려받기와 빌드 사이에 소스 파일 패치하기',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList` 또는 `configure` 빌드에서 타깃별 `sourceReplaceList`',
    'Backport an upstream fix the pinned release lacks': '고정된 버전에 없는 업스트림 수정 사항 백포트하기',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        '동작하는 가장 단순한 훅부터 시작하세요. 대부분의 라이브러리에는 `getURL`, `buildType`, `getBuildParams`만 있으면 됩니다. 가장 작은 zlib의 예입니다.',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'OpenSSL처럼 autotools로 빌드하는 경우 configure 프로그램을 지정하고 플랫폼별로 플래그를 넘깁니다.',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList`는 압축을 푼 소스를 모든 타깃에 대해 한 번 패치합니다. `configure` 빌드는 각 타깃의 사본도 패치할 수 있습니다. `sourceReplaceList(target, depPaths)`는 소스가 타깃의 빌드 디렉터리에 복사된 뒤 실행되며, 그 `paths`는 그 디렉터리 기준의 상대 경로입니다.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        '모든 훅과 그 인자: [crossbind.build.js](/reference/config/crossbind-build/), 훅이 받는 `state`와 `target`: [빌드 상태와 타깃](/reference/config/build-state/). 직접 라이브러리 패키지 만들기: [패키지 게시](/guide/publishing-a-library/).',
    'Anti-patterns': '안티패턴',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        '`getBuildParams`로 충분한데 `build: async (state)`로 빌드 러너를 대체하는 것: crossbind가 이미 하는 일을 다시 구현하게 됩니다. 플래그부터 재정의하세요.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        '프로젝트 설정을 `~/.crossbind/config.json`에 두는 것: 이 파일은 이 컴퓨터의 것이라 CI에는 없습니다. 프로젝트 설정은 `crossbind.config.js`에 둡니다.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Emscripten 플래그를 `targetSpecs`와 `getBuildParams` 양쪽에 두는 것: 한 곳만 고르세요.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        '압축을 푼 업스트림 소스를 `replaceList` 대신 직접 편집하는 것: `replaceList` 패치는 버전을 올려도 유지되지만, 직접 편집한 내용은 그렇지 않습니다.',
};
