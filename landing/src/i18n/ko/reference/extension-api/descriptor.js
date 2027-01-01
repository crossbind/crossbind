// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Korean, keyed by its English.
export default {
    'Extension descriptors': '확장 설명자',
    'Import the package root in the build config and call its default export.': '빌드 설정에서 패키지 루트를 가져와 그 기본 내보내기를 호출하세요.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        '빌드 설정에서 패키지 루트를 가져와 그 기본 내보내기를 호출하세요. 반환된 설명자는 이 확장이 무엇을 제공하고 어떤 확장이 필요한지 나타냅니다.',
    'A native app part': '앱의 네이티브 부분',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        '진단, `without`, 확장 명령에 쓰이는 고정된 확장 이름.',
    'Absolute package folder for the extension’s files.': '확장 파일이 있는 패키지 폴더의 절대 경로.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        '이 확장이 가져오는 다른 확장. 가져오는 패키지는 의존성으로 선언하세요.',
    'Platforms where the extension works.': '확장이 동작하는 플랫폼.',
    'Options received from the project.': '프로젝트에서 받은 옵션.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        '다른 확장이 연 채널에 대한 기여. 앱은 `app:part`를 엽니다.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract`는 확장이 대상으로 하는 이 API의 버전을 밝힙니다. 이 crossbind는 버전 `13`부터 `15`까지 받아들입니다. 확장이 쓰는 모든 것을 갖춘 가장 오래된 버전을 적으세요. 그러면 되도록 많은 crossbind 버전에서 빌드됩니다.',
    'The oldest version this crossbind takes.': '이 crossbind가 받아들이는 가장 오래된 버전입니다.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        '[네이티브 코드](/reference/extension-api/native/)에 `usePage()`와 `nativePart()`를, [Android 파트](/reference/extension-api/mobile/)에 `assets`, `hybridManifests`와 `window.hybrid`를, [부분](/reference/extension-api/descriptor/#parts)에 `inStore`를, [명령](/reference/extension-api/publishers/#commands)에 `output()`을 추가합니다.',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        '[Android 파트](/reference/extension-api/mobile/)에 `tv`와 Java 클래스 `BackHolder`를, [출력](/reference/extension-api/api/#the-api)에 `optIn: false`를 추가합니다. [패키지 소스](/reference/extension-api/libraries/#package-sources)의 `install`은 프로젝트가 링크하는 라이브러리를 `libraries`로 받습니다.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        '그 밖의 버전에서는 빌드가 멈추고 확장과 crossbind 중 무엇을 업데이트할지 알려 줍니다. 호환성이 깨지는 변경 이전의 버전에서도 동작하는 확장은 `contract: [12, 13]`처럼 나열합니다. 더 새로운 함수를 호스트에 있을 때만 쓰려면 C++에서는 `#if CROSSBIND_EXTENSION_CONTRACT >= 15`를, Java에서는 `Extension.CONTRACT`를 확인하세요. 어떤 변경이 버전을 올리는지는 [계약](/guide/using-extensions/#contract)에 있습니다.',
    'Parts and roles': '부분과 역할',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        '`roles`에는 부분이 구현하는 역할을 설정하세요. 어떤 부분이 macOS에서만 `tray`를 맡으면 다른 플랫폼은 호스트의 트레이를 유지합니다. `app:part.options`는 JSON 값으로 설정하거나 `{ platform, app, project }`의 함수에서 반환하세요. 네이티브 진입점은 `registry.options()`로 이를 읽습니다. 앱을 업데이트하는 부분은 `update`를 제공합니다. `crossbind licenses`가 포함할 수 있도록 서드파티 코드를 `bundled`에 나열하세요.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        '앱을 직접 업데이트하는 스토어용 빌드는 부분에 `update`가 있는 확장을 뺍니다. 그 자리에 다른 부분을 두려면 `update` 옆에 `inStore`로 지정하세요.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        '공유 파일은 `sources` 아래에, 플랫폼별 파일은 `macos`, `linux`, `windows`, `ios`, `android` 아래에 두세요. 플랫폼은 필요에 따라 `frameworks`, `libraries`, `plist`, `entitlements`, `manifest`, `maven`을 추가할 수 있습니다. [모바일 부분](/reference/extension-api/mobile/), [네이티브 코드](/reference/extension-api/native/), [페이지 요청](/reference/extension-api/page/)을 참고하세요.',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "macOS와 iOS에서 `localizedPlist`는 `plist`의 문구를 앱의 다른 언어로 제공합니다. 예: `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. 빌드는 `app({ languages })` 목록에 있는 언어의 문구를 기록합니다.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        '`app:part`에서 버전을 정확히 고정한 Swift 제품에는 `ios.swiftPackages`, 앱 타깃에서 컴파일하는 Swift 파일에는 `ios.xcodeSources`, Android 리소스의 공개 식별자에는 `android.strings`를 사용합니다.',
    'Other contributions': '기타 기여',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[아카이브, 레시피, 패키지 소스](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[소스 파일과 바인딩](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[페이지 빌드와 제공](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': '플랫폼의 머신과 툴체인을 기술합니다.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        '각 단계마다 명령 하나를 문자열 배열로 반환합니다. 단계는 `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets`(이름만), `hasNetwork`, `isHeavy`를 제공합니다. 패키지 소스에서는 `step.sourceRoot`가 패키지 저장소와 작업 디렉터리를 포함하는 고정된 `{ host, container }` 마운트를 줍니다. 계속 실행되는 러너는 개별 마운트 대신 이를 쓸 수 있습니다. 도구를 어떻게 마운트할지, 무거운 작업을 차례로 실행해야 하는지는 러너가 정합니다. 앱 확장은 로컬 Docker 이미지 빌드에 `runner.usesDocker = true`를 요구합니다. 러너는 자체 `settings`를 읽을 수 있습니다. 이 설정은 단계를 직렬화할 때 빠집니다. 파일을 전송하는 러너는 `runner.transfersFiles = true`를 설정하므로, 패키지 소스는 돌려받을 패키지 저장소 폴더를 선언해야 합니다. `step.cache`(로컬 디렉터리와 sccache 변수 이름)를 처리하는 러너는 `runner.supportsSccache = true`를 설정합니다. 선택 사항인 `runner.describe(settings, { exec, hasImage })` 함수는 `crossbind doctor`용 줄을 반환합니다.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[선택한 타깃의 파일을 빌드합니다](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[배포 파일을 만듭니다](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[파일이나 프로젝트를 보냅니다](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '확장 이름 아래에 [명령을 추가합니다](/reference/extension-api/publishers/#commands).',
    'Declare settings the extension reads on this machine.': '확장이 이 컴퓨터에서 읽는 설정을 선언합니다.',
    'Describe keys the project can manage with `crossbind key`.': '프로젝트가 `crossbind key`로 관리할 수 있는 키를 기술합니다.',
};
