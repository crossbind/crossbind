// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Korean, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'crossbind 앱의 확장이 무엇인지, 확장을 추가하고, 대체하고, 빼고, 작성하는 방법, 확장이 닿는 것, 그리고 계약이 약속하는 것.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        '페이지와 네이티브 코드를 실행하는 것 외에 crossbind 앱이 하는 거의 모든 일은 npm 패키지에서 옵니다. 대화 상자, 메뉴, 업데이터, 설치 프로그램, 스토어 업로드입니다. 내 확장도 같은 계약을 쓰므로, 앱에 기능을 더하거나 일부를 대체하거나 빼낼 수 있습니다. crossbind 자체 확장은 [카탈로그](/extensions/)에 나와 있습니다.',
    'What an extension is': '확장이란',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        '세 부분으로 이루어진 패키지입니다. 빌드가 읽는 디스크립터, 앱의 호스트가 함께 컴파일하는 네이티브 코드, 그리고 페이지가 가져오는 함수입니다. 아래는 `examples/app-extension`의 확장 전체입니다.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        '빌드는 설정과 함께 디스크립터를 읽고 소스를 앱에 컴파일해 넣습니다. 페이지의 호출은 `starter.greet`라는 이름으로 확장이 등록한 함수에 전달되며, 양방향으로 JSON 값과 바이트를 주고받습니다.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        '모든 곳에서 같은 코드는 `app:part.sources`에 넣습니다. 한 플랫폼에만 필요한 것은 `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows`, `app:part.android` 아래에 넣으며, 그 플랫폼이 쓰는 언어라면 Objective-C, Swift, Java, Kotlin으로 작성합니다.',
    Descriptor: '디스크립터',
    'Native code': '네이티브 코드',
    'Page functions': '페이지 함수',
    'Your config': '내 설정',
    'Your page': '내 페이지',
    'Add one': '추가하기',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add`는 패키지 관리자로 패키지를 설치하고 설정에 나열합니다. 다음 빌드가 이를 함께 컴파일합니다.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "`extensions`에 나열한 확장만 그 확장이 가져오는 확장, 호스트 자체 확장과 함께 빌드에 포함되며, 실행 시점에 불러오는 것은 없습니다. 확장의 옵션은 호출의 인자로, `shell({ openPath: ['logs'] })`는 호스트의 `shell` 확장에 옵션 하나를 줍니다.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        '빌드는 설정을 불러올 때, 즉 무엇이든 컴파일하기 전에 각 확장을 확인하고, 각 플랫폼의 프로젝트를 작성할 때 Info.plist 키와 Android 매니페스트처럼 확장들이 함께 제공하는 것을 확인합니다. Docker에서는 프로젝트의 워크스페이스 루트와, 형제 폴더의 패키지처럼 그 밖에서 링크한 패키지를 읽기 전용으로 봅니다.',
    'Replace one': '대체하기',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        '각 기본 확장은 역할을 가지고 있습니다. `roles`로 역할을 가져가면 기본 확장은 그 역할만 내려놓습니다. 여기서 `menu`는 메뉴와 알림을 유지하고 이 확장이 `tray.set`과 `tray.remove`에 응답하며, 페이지의 코드는 그대로입니다. `page-*` 확장도 역할입니다. 브라우저 같은 앱은 `page-navigation`을 가져와 페이지가 어디로 갈지 정합니다.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        '또는 확장에 `page-*`가 아닌 기본 확장의 이름을 붙이세요. 그러면 경고와 함께 그 기본 확장의 자리를 통째로 차지합니다. 스토어나 설치 프로그램을 `google-play`, `dmg` 같은 이름의 확장으로 대체하는 방법입니다.',
    'Leave one out': '빼기',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "네이티브 코드, 명령, 스토어, 설치 프로그램도 함께 빠집니다. 아무것도 따르지 않을 설정은 빌드를 멈춥니다. `app({ urlSchemes })` 옆의 `without: ['links']`는 오류입니다. 원하지 않는 패키저도 `without`에 나열하세요.",
    'Write one': '작성하기',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        '템플릿은 위의 확장이며 이름만 바꾸면 됩니다. [확장 작성](/guide/writing-an-extension/)이 이름 정하기부터 게시까지 안내합니다. 다른 사람이 [찾을 수 있도록](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) npm 키워드 `crossbind-extension`을 붙여 게시하세요.',
    'On the Extensions page': '확장 페이지에 실리는 방식',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[확장 페이지](/extensions/)는 npm이 키워드 `crossbind-extension`으로 찾은 패키지 중 최신 버전이 `crossbind`를 피어 의존성으로 두는 패키지를 모두, 사이트를 빌드할 때 npm이 제공하는 그대로 나열합니다. 이름, 설명, 저장소만 보여 주며 README와 코드는 전혀 보여 주지 않습니다. npm에서 지원 중단(deprecate)하면 페이지에서 빠집니다.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        '패키지가 들어갈 제목을 `package.json`의 `crossbind.category`에 적으세요. 라이브러리는 `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, 앱이 하는 일은 `system`, `links`, `webview`, 앱 배포는 `publishing`, `installers`, 도구는 `integrations`, `languages`, `sources`입니다. 그 밖의 값은 기타에 들어갑니다.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**커뮤니티**는 crossbind가 게시하지 않은 모든 패키지에 붙으며, crossbind는 이를 검토하지 않습니다.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**출처 증명**은 npm에 출처 증명이 있는 패키지에 붙습니다. CI 워크플로가 공개 저장소에서 빌드한 패키지입니다. CI에서 `npm publish --provenance`로 게시하거나 신뢰할 수 있는 게시자(trusted publisher)를 통해 게시하면 붙습니다.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**오래됨**은 `crossbind` 범위에 사이트의 버전도, 그 버전이 이어지는 안정 릴리스도 포함되지 않는 패키지에 붙습니다.',
    'What it reaches': '닿는 것',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        '확장은 기본 확장이 닿는 것에 같은 호출로 닿습니다. 각각은 [확장 API](/reference/extension-api/descriptor/)에 자세히 설명되어 있습니다.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`. `app:part.urlSchemes`처럼 각각 선언하는 것과 함께',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`. 각각 `app:part` 아래의 `roles`와 함께',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`. 각각 crossbind 자체 모듈 대신 `api`와 함께',
    'The contract': '계약',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        '확장은 대상으로 하는 계약 버전 `contract: 13`을 밝히며, 빌드는 받아들이지 않는 버전에서 멈춥니다. 각 버전이 추가한 것은 [버전](/reference/extension-api/descriptor/#versions)에 있습니다. 계약은 [확장 API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>`, 그리고 Android의 `dev.crossbind.app.Extension`과 `ExtensionHost`이며, 그 밖의 crossbind 코드는 계약에 포함되지 않습니다.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        '추가는 최신 버전을 올리며, 이전 버전용으로 작성된 확장은 계속 빌드됩니다. 호환성이 깨지는 변경은 가장 오래된 버전도 올립니다. crossbind 2.0.0 전까지는 릴리스 노트에 호환성이 깨진다고 표시한 채 어느 릴리스에서든 나올 수 있고, 2.0.0부터는 메이저 버전에서만 나옵니다.',
    'Good to know': '알아 두면 좋은 것',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**일부는 요청할 때만 들어갑니다.** `links`와 `files`처럼 앱을 여는 확장은 설정이 요청하지 않으면 빌드에 들어가지 않고, 업데이터, 스토어, 빠른 작업, Handoff는 추가했을 때만 들어갑니다.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**호스트에 남는 것.** 창, 앱의 폴더, 종료, 이벤트, 이름으로 하는 호출, 링크와 파일을 그 소유자에게 넘기는 일입니다. 페이지는 이것들을 `@crossbind/extension-app/page`에서 가져옵니다. 확장은 그 바탕이 되는 함수를 `@crossbind/core-app-page`에서 쓸 수 있습니다.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**불러오는 것이 아니라 함께 컴파일됩니다.** 확장을 추가하거나 제거하려면 다시 빌드해야 하고, 실행 시점에 불러오는 것은 없으므로 앱에 들어가는 것은 설정에 나열한 것 그대로입니다.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**검증은 직접 하세요.** 확장의 네이티브 코드는 앱의 권한으로 앱의 프로세스에서 실행됩니다. crossbind는 다른 사람이 [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension)으로 게시한 확장을 검토하지 않았습니다. 다른 네이티브 의존성처럼 읽어 보세요.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**확장은 크기가 아니라 앱이 노출하는 것을 기준으로 빼세요.** 기본 확장이 더하는 크기는 작습니다([측정 결과](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**TypeScript 페이지**는 `vite/client`의 타입을 읽듯 `/// <reference types="@crossbind/extension-app/app" />`로 기본 확장의 타입을 읽습니다. 번들러 플러그인이 `@crossbind/extension-app/page`을 조립하기 때문입니다.',
    Extensions: '확장',
};
