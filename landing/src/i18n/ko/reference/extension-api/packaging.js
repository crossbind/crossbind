// The reference's "Packaging and testing" page (src/reference/pages/extension-api/packaging.js) in Korean, keyed by its English.
export default {
    Group: '그룹',
    'Extension categories': '확장 카테고리',
    'Choose one `crossbind.category` ID for the feature your extension exposes. The catalog derives the group from that ID. Community packages with a missing or unknown ID appear under Other. Add search terms to npm `keywords`.':
        '확장이 제공하는 기능에 맞는 `crossbind.category` ID를 하나 선택하세요. 카탈로그는 이 ID로 그룹을 결정합니다. ID가 없거나 알 수 없는 커뮤니티 패키지는 기타에 표시됩니다. npm의 `keywords`에 검색어를 추가하세요.',
    'Packaging and testing': '패키징과 테스트',
    "What an extension's package holds, and how to test it.": '확장의 패키지에 담기는 것과 테스트 방법.',
    "What an extension's package holds, and how it is tested.": '확장의 패키지에 담기는 것과 패키지를 테스트하는 방법입니다.',
    'The package': '패키지',
    "An extension's `package.json`:": '확장의 `package.json`은 다음을 갖춥니다.',
    'names it `@<scope>/extension-<name>`, or `crossbind-extension-<name>` without a scope;':
        '이름을 `@<scope>/extension-<name>`으로, 스코프가 없으면 `crossbind-extension-<name>`으로 짓습니다.',
    'exports the descriptor at the package root and the page functions through `./page`;':
        '패키지 루트에서 설명자를, `./page`로 페이지 함수를 내보냅니다.',
    'lists the native sources in `files`;': '`files`에 네이티브 소스를 나열합니다.',
    'names the crossbind versions it works with as a peer dependency of `crossbind`;':
        '함께 동작하는 crossbind 버전을 `crossbind`의 피어 의존성으로 지정합니다.',
    'has the keyword `crossbind-extension`, by which npm finds extensions;':
        'npm이 확장을 찾는 키워드 `crossbind-extension`을 넣습니다.',
    'has the license of the code it carries, its own and any it wraps, as an SPDX expression.':
        '자체 코드와 감싸는 코드를 포함해, 담고 있는 코드의 라이선스를 SPDX 표현식으로 지정합니다.',
    'Install a packed copy in a clean project to check that the package root exposes the descriptor and the page entry has its types.':
        '패킹한 사본을 깨끗한 프로젝트에 설치해, 패키지 루트가 설명자를 제공하는지와 페이지 진입점에 타입이 있는지 확인하세요.',
    "Its `crossbind.extension.js` gives the extension's `contract`, as [Versions](/reference/extension-api/descriptor/#versions) says. The native code an extension builds from is in the package, pinned with it; a build downloads none.":
        '`crossbind.extension.js`는 [버전](/reference/extension-api/descriptor/#versions)에서 설명하듯 확장의 `contract`를 줍니다. 확장이 빌드에 쓰는 네이티브 코드는 패키지 안에 있어 패키지와 함께 고정되며, 빌드는 아무것도 내려받지 않습니다.',
    '`{create} -- <name> Extension` scaffolds one, `crossbind-extension-<name>`, from `examples/app-extension`.':
        '`{create} -- <name> Extension`은 `examples/app-extension`에서 `crossbind-extension-<name>` 확장을 만듭니다.',
    Testing: '테스트',
    "Native code has its checks in an app: the page calls the extension's functions and checks what they answer, on each platform the extension takes. crossbind's own run in `e2e/desktop-app`, whose page checks the clipboard on macOS, Linux, Windows, the iOS Simulator and the Android emulator, and the page's requests through extensions of its own that take the roles `page-dialogs`, `page-permissions`, `page-downloads` and `page-navigation`, with functions of the roles' names: a download saved and one cancelled, without a dialog, and navigations of the top frame and a frame refused, each of the page that made it. Its probe extension takes every part an extension adds to an app, as its page checks: C beside C++, with folders and macros of its own, an Apple app's Info.plist key, an iOS app's privacy reasons, an Android app's permission, manifest elements and resources, `invoke()`, `onStart` before the window, `onWindow`'s window, the app's, `appId()`, `onPage` with the page each call comes from, a hook of a role it does not hold, which the host refuses, the window's `onClose`, `onActive`, `onQuitRequest`, macOS's `onReopen`, the files of its type and the https links of its site, which reach it as the app's own reach the page, its route, a body and a file in its ranges, with the page that asks, calls with messages, cancels and bytes, of its C++ and on Android of its Java, the files it carries, the Dock's menu, the user activities and quick action taps it hands the app's delegates, as the system does, the host's notification center, as a notification is shown and answered, the push token and a silent push, and its events through `registry.events()`, for every page, for the page in front, for one page and held, as a desktop page opens a second window and the probe sees each close. It serves origins of the role `project` too, whose proxy fetches the built page from the run's endpoint, as from a dev server, and the page opens one in its window: what the page gets there, the roles of its calls, the tokens, frames and navigations of each origin, the origin's end and its storage when served again, the host's `fetch()` and the proxy. `e2e/app-page-requests` keeps the host's own, whose dialogs its run answers as the app's user would, on Linux and Windows. The JavaScript is unit-tested as any package's.":
        '네이티브 코드는 앱 안에서 확인합니다. 확장이 지원하는 각 플랫폼에서 페이지가 확장의 함수를 호출하고 그 응답을 확인합니다. crossbind 자체 확장은 `e2e/desktop-app`에서 실행됩니다. 그 페이지는 macOS, Linux, Windows, iOS Simulator, Android 에뮬레이터에서 클립보드를 확인하고, `page-dialogs`, `page-permissions`, `page-downloads`, `page-navigation` 역할을 맡고 역할 이름의 함수를 가진 자체 확장을 통해 페이지의 요청을 확인합니다. 대화 상자 없이 저장된 다운로드와 취소된 다운로드, 그리고 거부된 최상위 프레임과 하위 프레임의 탐색이며, 각각 그것을 일으킨 페이지의 것입니다. 프로브 확장은 페이지가 확인하듯 확장이 앱에 추가하는 모든 부분을 갖습니다. C++와 함께 쓰는 C(자체 폴더와 매크로 포함), Apple 앱의 Info.plist 키, iOS 앱의 개인정보 보호 사유, Android 앱의 권한, 매니페스트 요소, 리소스, `invoke()`, 창보다 먼저 실행되는 `onStart`, `onWindow`의 창, 앱의 창, `appId()`, 각 호출이 온 페이지와 함께 받는 `onPage`, 호스트가 거부하는, 맡지 않은 역할의 훅, 창의 `onClose`, `onActive`, `onQuitRequest`, macOS의 `onReopen`, 앱 자체의 것이 페이지에 닿듯 확장에 닿는 자체 유형의 파일과 자체 사이트의 https 링크, 요청하는 페이지와 함께 본문과 범위 요청의 파일로 응답하는 라우트, C++와 Android에서는 Java의 메시지, 취소, 바이트가 있는 호출, 포함하는 파일, Dock 메뉴, 시스템처럼 앱의 델리게이트에 넘기는 사용자 활동과 빠른 동작 탭, 알림이 표시되고 응답될 때의 호스트 알림 센터, 푸시 토큰과 사일런트 푸시, 그리고 데스크톱 페이지가 두 번째 창을 열고 프로브가 각 창이 닫히는 것을 볼 때 모든 페이지, 맨 앞 페이지, 한 페이지에 보내고 보류하는 `registry.events()`의 이벤트입니다. 프로브는 `project` 역할의 출처도 제공하며, 그 프록시는 개발 서버에서처럼 실행의 엔드포인트에서 빌드된 페이지를 가져오고, 페이지는 자기 창에서 그 출처 하나를 엽니다. 확인하는 것은 페이지가 그곳에서 받는 것, 호출의 역할, 각 출처의 토큰, 프레임, 탐색, 출처의 종료와 다시 제공될 때의 저장소, 호스트의 `fetch()`, 그리고 프록시입니다. `e2e/app-page-requests`는 호스트 자체 확장을 맡으며, Linux와 Windows에서 그 실행이 앱 사용자처럼 대화 상자에 응답합니다. JavaScript는 다른 패키지처럼 단위 테스트합니다.',
};
