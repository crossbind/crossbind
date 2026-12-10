// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Korean, keyed by its English.
export default {
    'Writing an extension': '확장 작성',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        '앱의 호스트에 없는 네이티브 함수를, 어떤 crossbind 앱이든 나열할 수 있는 패키지로 제공합니다. 패키지의 구조, 단계, 확인 방법을 다룹니다.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        '확장은 앱의 호스트에 함수를 추가하며, 페이지는 확장이 지원하는 모든 플랫폼에서 그 함수를 이름으로 호출합니다. 클립보드, 센서, 시스템 대화 상자처럼 앱에 기기의 기능이 필요한데 시스템 웹뷰에서 웹 자체 API로는 할 수 없거나 더 나쁘게 할 때 확장을 작성하세요.',
    'What it is, and when': '확장이란 무엇이며 언제 쓰는가',
    'An extension is a package that:': '확장은 다음과 같은 패키지입니다.',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        '앱의 호스트에 함수를 추가하며, 페이지는 확장이 지원하는 모든 플랫폼에서 그 함수를 이름으로 호출합니다.',
    'builds from sources it carries, with no download;': '내려받기 없이 자신이 포함한 소스로 빌드합니다.',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        '페이지가 주는 모든 옵션을 확인하고, 받아들이지 않는 것은 해결 방법과 함께 거부합니다.',
    'has page-side checks that pass in an app on each of its platforms.': '지원하는 각 플랫폼의 앱에서 통과하는 페이지 측 확인이 있습니다.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        '페이지가 라이브러리로 호출하고 자체 호스트가 없는 C나 C++라면, 대신 라이브러리를 게시하세요([패키지 게시](/guide/publishing-a-library/)). 한 앱만의 코드라면 확장을 앱의 저장소에 두고, 패키지가 하듯이 `root`를 그 폴더로 지정해 앱의 `crossbind.config.js`에 나열하세요. 프로젝트가 Conan 패키지처럼 선언하고 가져오는 다른 패키지 관리자의 패키지라면, 앱이 필요 없는 패키지 소스를 작성하세요([패키지 소스](/reference/extension-api/libraries/#package-sources)).',
    'The package': '패키지',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension`으로 시작하세요. 모든 플랫폼이 `native/<name>.cpp`에서 컴파일하는 함수 하나, 페이지의 모듈과 타입, README를 담은 `crossbind-extension-<name>`이 만들어지며, 이름은 프로젝트를 따릅니다.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'crossbind의 [clipboard 확장](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard)과 비교해 보세요.',
    "Every platform compiles `app.sources`, so a source there that calls a platform's code needs that code on every platform. An extension that takes some platforms alone gives its sources per platform, the entry among them; on a platform it gives none, the page's call rejects as the host has no such function: say so in the README.":
        '모든 플랫폼이 `app.sources`를 컴파일하므로, 그곳의 소스가 플랫폼의 코드를 호출하면 모든 플랫폼에 그 코드가 있어야 합니다. 일부 플랫폼만 지원하는 확장은 진입점을 포함한 소스를 플랫폼별로 지정합니다. 소스를 지정하지 않은 플랫폼에서는 호스트에 그런 함수가 없으므로 페이지의 호출이 거부됩니다. 이를 README에 밝히세요.',
    Steps: '단계',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[확장 API](/reference/extension-api/descriptor/)가 계약 전체이며, 다음 단계는 작업 순서입니다.',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 11`, the version of the contract it is written for, and `replaces` for each role of the host's it takes.":
        '**이름 정하기.** 소문자와 숫자로, 문자로 시작하고 사이에 대시를 씁니다. 두 확장이 같은 이름을 쓰지 않도록 먼저 npm에서 `crossbind-extension` 키워드를 찾아보세요. 같은 이름의 두 확장을 나열한 앱은 멈춥니다. crossbind는 `app`, `events`, `windows`, `crossbind`와 `page-`로 시작하는 이름을 예약해 두며, 호스트의 역할 이름을 쓴 확장은 빌드를 멈추고, 호스트 자체 확장의 이름을 쓴 확장은 그 확장을 대체합니다. 작성 대상인 계약 버전 `contract: 11`과, 대신 맡는 호스트의 각 역할에 대한 `replaces`를 지정하세요.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**공유 C++ 작성하기.** 진입점은 각 함수를 `<name>.<function>`으로 등록하고(앱은 시작할 때 이를 확인합니다), 옵션을 확인한 뒤 호출을 플랫폼의 코드에 넘깁니다. 파일을 읽는 함수처럼 기다리는 함수는 `inBackground()`로 보냅니다. 플랫폼의 UI를 호출하는 함수는 `onMainThread()`로 보내 메인 스레드에서 기다리는 작업 다음에 실행하거나, Android에서는 Java를 통해 실행합니다. 앱이 실행되는 동안 확장이 시작하는 것은 `onStart`에서 시작하고, 페이지를 위해 보관하는 것은 `onPage`에서 놓습니다.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**각 플랫폼 작성하기.** 각 플랫폼은 어느 스레드에서든 호출에 한 번 응답합니다. 실패하면 `crossbind: `와 무슨 일이 있었는지를 담아 거부하며, 함수가 아무것도 하지 않는 일은 없습니다.',
    "**Declare what each platform links and takes** in `crossbind.extension.js`, never by editing the app's generated projects: its folders of includes and macros, frameworks, libraries and entitlements, an Apple app's Info.plist keys, as a usage description with a reason the extension's options take from the app, an iOS app's privacy reasons, an Android app's permissions, manifest elements and resources, and in `app.licenses` the code of others it carries. An iOS app extension, as a widget, is a target the descriptor declares in `app.ios.targets`, whose own sources Xcode compiles apart from the host's.":
        '**각 플랫폼이 링크하고 받는 것 선언하기.** 앱의 생성된 프로젝트를 편집하지 말고 `crossbind.extension.js`에 선언하세요. include 폴더와 매크로, 프레임워크, 라이브러리, 인타이틀먼트, Apple 앱의 Info.plist 키(확장의 옵션이 앱에서 받는 사유를 담은 사용 설명 등), iOS 앱의 개인정보 보호 사유, Android 앱의 권한, 매니페스트 요소, 리소스, 그리고 `app.licenses`에는 확장이 포함한 다른 사람의 코드를 선언합니다. 위젯 같은 iOS 앱 확장은 설명자가 `app.ios.targets`에 선언하는 타깃이며, Xcode는 그 소스를 호스트의 소스와 따로 컴파일합니다.',
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**페이지의 모듈과 타입 작성하기.** 각 함수는 `invoke`를 호출하기 전에 인자를 확인하므로, 타입이 틀리면 확장의 이름과 함께 즉시 실패합니다.',
    "**Try it in an app.** `npm pack` it, and `crossbind add` the tarball in an app, which installs it and lists it in the app's `crossbind.config.js`; then build each platform: `crossbind app build -p macos`, `linux`, `windows`, `ios` and `android`. Linux and Windows build in crossbind's Docker images. A build sees the project's `paths.base` alone, its folder unless set, so a package linked in from beside the app, as a workspace's, takes `paths: { base: '..' }` or above both; a packed tarball installed into the app takes nothing.":
        "**앱에서 시험하기.** `npm pack`으로 패키징하고, 앱에서 그 tarball을 `crossbind add`하면 설치되고 앱의 `crossbind.config.js`에 나열됩니다. 그런 다음 각 플랫폼을 빌드하세요. `crossbind app build -p macos`, `linux`, `windows`, `ios`, `android`입니다. Linux와 Windows는 crossbind의 Docker 이미지에서 빌드합니다. 빌드는 프로젝트의 `paths.base`(설정하지 않으면 프로젝트 폴더)만 보므로, 워크스페이스의 패키지처럼 앱 옆에서 링크한 패키지는 `paths: { base: '..' }` 또는 둘 다를 포함하는 위쪽 폴더가 필요합니다. 앱에 설치한 패키징된 tarball에는 아무것도 필요 없습니다.",
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**확인하기.** 각 플랫폼에서 앱의 페이지가 각 함수를 호출하고 응답을 확인합니다. 데스크톱에서는 `crossbind app dev`로, iOS에서는 시뮬레이터에서, Android에서는 에뮬레이터에서 확인합니다. crossbind 자체 확장의 확인은 `checkClipboard`처럼 `e2e/desktop-app/src/main.js`에 있습니다. crossbind가 자체 확장을 확인하는 방법: [테스트](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**게시하기.** 패키지의 라이선스를 SPDX 표현식으로, 키워드 `crossbind-extension`, 확인에 쓴 버전의 피어 의존성 `crossbind`, crossbind.dev 확장 페이지에서 확장이 나열될 제목을 지정하는 `crossbind.category`를 넣고 `npm publish`하세요. 제목은 `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages`, `sources` 중 하나입니다. 페이지의 출처 증명 표시를 받으려면 CI에서 `npm publish --provenance`로 게시하거나 신뢰할 수 있는 게시자를 통해 게시하세요.',
    'Beyond functions': '함수 외의 기능',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        '확장은 같은 레지스트리를 통해 호출 외의 것도 받으며, 각각 확장 API에 해당 섹션이 있습니다.',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        '`<img>`와 `<video>`처럼 페이지가 불러오는 URL: `registry.route()`, [라우트](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        '응답 전의 진행 상황과 페이지의 취소: `call.send()`, `call.onCancel()`, [메시지, 취소, 바이트](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        '앱 실행 중에 시작하는 것, 앱의 창, 페이지, 활성 상태, 종료와 다시 열기: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [네이티브 쪽](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        '페이지가 듣는 이벤트: `registry.events()`, [네이티브 쪽](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        '실행, 그리고 시스템이 앱을 열 때 넘기는 링크, 파일, 사용자 활동, 빠른 동작: 설명자가 선언하는 것과 함께 `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, [실행과 링크](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'iOS와 macOS의 알림과 푸시: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [알림과 푸시](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `replaces`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        '페이지의 탐색, 다운로드, 드롭, 대화 상자, 권한, 파일 입력: 확장이 `replaces`로 호스트에게서 넘겨받는 각 역할의 훅, [페이지의 요청](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `replaces`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        '트레이처럼 호스트 자체 확장이 하는 일: `replaces`, [호스트 자체 확장](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        '모델처럼 앱이 확장을 위해 포함하는 파일: `app.files`, `registry.files()`, [확장이란](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        '앱을 게시하는 스토어, 또는 데스크톱 앱을 설치하는 것: `publisher`, `installer`, [게시자](/reference/extension-api/publishers/#publishers), [설치 프로그램](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        '`crossbind app`의 명령: `commands`, [명령](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `app.ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'iOS 앱의 위젯, 공유 확장, 알림 서비스, 그리고 앱과 공유하는 App Group: `app.ios.targets`, [iOS 앱 확장](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        '시스템이 실행 시 앱에 넘기는 것은 설명자가 지정한 소유자에게 전달됩니다. 스킴, 파일 유형, 사이트, 사용자 활동의 유형, 빠른 동작은 각각 소유자가 하나(앱 또는 확장 하나)이며, 이를 선언한 확장의 훅이 호출됩니다. 호스트가 직접 유지하는 것은 [호스트가 맡는 것](/reference/extension-api/limits/#what-the-host-keeps)에 나열되어 있습니다.',
    'Before you publish': '게시하기 전에',
    "Every option the page gives is checked in C++, and in the page's module.": '페이지가 주는 모든 옵션을 C++와 페이지의 모듈에서 확인합니다.',
    'Each call is answered once on every path, a failure as well.': '실패를 포함해 모든 경로에서 각 호출에 한 번 응답합니다.',
    "Nothing holds up the module's thread.": '모듈의 스레드를 붙잡아 두는 것이 없습니다.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        '확장의 옵션에서 앱이 명시적으로 허용하지 않는 한, 페이지가 스스로 할 수 있는 범위를 넘어서는 것이 없습니다.',
    'Each platform the README names has passed its page-side checks.': 'README에 적은 각 플랫폼이 페이지 측 확인을 통과했습니다.',
    'The package carries every source it builds from, and no binary; `app.licenses` names the code of others in it.':
        '패키지에는 빌드에 쓰는 모든 소스가 있고 바이너리는 없습니다. `app.licenses`가 그 안의 다른 사람 코드를 지정합니다.',
    "The extension gives the `contract` it is written for, and `replaces` for each role of the host's it takes.":
        '확장이 작성 대상인 `contract`와, 넘겨받는 호스트의 각 역할에 대한 `replaces`를 지정합니다.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        '각 훅은 해당 섹션이 지정하는 스레드에서 작업하고, 페이지가 알아야 할 것은 `registry.events()`로 넘기며, 실행 시의 이벤트처럼 페이지가 듣기 전에 올 수 있는 것에는 `hold()`를 씁니다.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        '확장이 소유한 각 스킴, 파일 유형, 사이트, 사용자 활동 유형, 빠른 동작이 설명자에 있으며, 시스템이 이를 넘기는 각 플랫폼에서 이를 받는 훅이 호출됩니다.',
    'The files it carries are its own, inside its folder, with no link.': '포함하는 파일은 확장 자신의 파일로, 링크 없이 확장 폴더 안에 있습니다.',
};
