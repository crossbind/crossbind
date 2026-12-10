// The reference's "Identity and window" page (src/reference/pages/app/window.js) in Korean, keyed by its English.
export default {
    'Identity and window': '식별 정보와 창',
    "The app's name, identity, window, windows, icon and what the app holds.": '앱의 이름, 식별 정보, 창, 추가 창, 아이콘, 앱이 포함하는 것.',
    'The settings of `app()` that name an app and shape its window: its identity, its window and other windows, its icon, and what it carries.':
        '앱의 이름을 정하고 창의 형태를 정하는 `app()`의 설정입니다. 식별 정보, 창과 다른 창, 아이콘, 앱이 포함하는 것을 다룹니다.',
    'Every setting': '모든 설정',
    'The bundle id of a macOS or iOS app and the application id of an Android app, which takes no hyphens.':
        'macOS나 iOS 앱의 번들 ID와 Android 앱의 애플리케이션 ID. Android 애플리케이션 ID에는 하이픈을 쓸 수 없습니다.',
    '`dev.crossbind.<general.name>`, on Android with an underscore for each hyphen':
        '`dev.crossbind.<general.name>`(Android에서는 하이픈마다 밑줄)',
    'The Apple team that signs an iOS app ([iOS](/reference/app/ios-and-android/#ios)).':
        'iOS 앱에 서명하는 Apple 팀([iOS](/reference/app/ios-and-android/#ios)).',
    '`XCODE_DEVELOPMENT_TEAM` of `~/.crossbind/config.json`': '`~/.crossbind/config.json`의 `XCODE_DEVELOPMENT_TEAM`',
    "The name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android. Text without a quotation mark, a backslash or a control character ([The window](#the-window)).":
        '앱이 표시하는 이름: 창의 제목, macOS 메뉴, Windows 파일 설명, iOS와 Android에서 아이콘 아래의 레이블. 따옴표, 백슬래시, 제어 문자가 없는 텍스트입니다([창](#the-window)).',
    "The line a macOS app's About panel and a Windows executable's details show, text as `name` is.":
        'macOS 앱의 About 패널과 Windows 실행 파일의 세부 정보에 표시되는 줄. `name`과 같은 형식의 텍스트입니다.',
    none: '없음',
    "One of Apple's app categories, as `public.app-category.<category>` names them: macOS shows the app under it, and a Linux menu under the freedesktop category closest to it ([The window](#the-window)).":
        '`public.app-category.<category>`가 이름 붙인 Apple 앱 카테고리 중 하나. macOS는 그 카테고리 아래에 앱을 표시하고, Linux 메뉴는 그에 가장 가까운 freedesktop 카테고리 아래에 표시합니다([창](#the-window)).',
    'The desktop window: the size of its page, its limits, whether it resizes and opens full screen, and its background color ([The window](#the-window)).':
        '데스크톱 창: 페이지의 크기, 크기 제한, 크기 조절과 전체 화면으로 열기 여부, 배경색([창](#the-window)).',
    "The program and its arguments that build the page where no integration finds the tool by its config file, as `['node', 'build.mjs']` or `['bun', 'build.bun.mjs']`. It comes before any tool's config ([The tool](/reference/cli/app/#tool)).":
        "어떤 통합도 설정 파일로 도구를 찾지 못할 때 페이지를 빌드하는 프로그램과 인자. `['node', 'build.mjs']`나 `['bun', 'build.bun.mjs']`처럼 지정합니다. 어떤 도구의 설정보다도 우선합니다([도구](/reference/cli/app/#tool)).",
    'The schemes whose links open the app, as `myapp://…` ([Links](/reference/app/links/#links)).':
        '`myapp://…`처럼 링크가 앱을 여는 스킴([링크](/reference/app/links/#links)).',
    'The types of files the app opens ([Files](/reference/app/links/#files)).':
        '앱이 여는 파일의 유형([파일](/reference/app/links/#files)).',
    "The https links of the app's sites that open it on iOS and Android ([The app's sites](/reference/app/links/#the-app-s-sites)).":
        'iOS와 Android에서 앱을 여는 앱 사이트의 https 링크([앱의 사이트](/reference/app/links/#the-app-s-sites)).',
    'The user activities an iOS or macOS app continues, as Handoff does ([User activities](/reference/app/links/#user-activities)).':
        'Handoff처럼 iOS나 macOS 앱이 이어받는 사용자 활동([사용자 활동](/reference/app/links/#user-activities)).',
    "The quick actions a long press of an iOS or Android app's icon shows ([Quick actions](/reference/app/links/#quick-actions)).":
        'iOS나 Android 앱 아이콘을 길게 누르면 나타나는 빠른 동작([빠른 동작](/reference/app/links/#quick-actions)).',
    'The devices the page may use through `getUserMedia()` and `navigator.geolocation`, each with the reason iOS shows when it asks ([Devices](/reference/app/page/#devices)).':
        '페이지가 `getUserMedia()`와 `navigator.geolocation`으로 쓸 수 있는 장치와, iOS가 물을 때 표시하는 각 사유([장치](/reference/app/page/#devices)).',
    "The origins beyond the app's own whose pages load in the app, as `{ load: ['https://docs.example.com'] }`; any other link opens in the browser ([Security](/reference/app/security/)).":
        "`{ load: ['https://docs.example.com'] }`처럼 앱 안에서 페이지를 불러오는, 앱 자체 출처 이외의 출처. 그 밖의 링크는 브라우저에서 열립니다([보안](/reference/app/security/)).",
    "Whether an iOS app uses encryption that export rules do not exempt: `false` for none or only the system's, as HTTPS, and `true` for its own. A legal statement, so it has no default ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS 앱이 수출 규정에서 면제되지 않는 암호화를 쓰는지 여부. 암호화를 쓰지 않거나 HTTPS처럼 시스템의 암호화만 쓰면 `false`, 자체 암호화를 쓰면 `true`입니다. 법적 진술이므로 기본값이 없습니다([iOS](/reference/app/ios-and-android/#ios)).',
    "Apple's reasons for the required reason API an iOS app calls, by category: `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards` and `userDefaults` ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS 앱이 호출하는 required reason API에 대한 Apple의 사유를 카테고리별로: `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards`, `userDefaults`([iOS](/reference/app/ios-and-android/#ios)).',
    "`multipleWindows`, whether an iPad's user and the page open more windows, and `appGroup`, the App Group the app shares with the app extensions its extensions add ([iOS](/reference/app/ios-and-android/#ios)).":
        'iPad 사용자와 페이지가 창을 더 열 수 있는지 정하는 `multipleWindows`, 그리고 앱이 확장이 추가하는 앱 확장과 공유하는 App Group인 `appGroup`([iOS](/reference/app/ios-and-android/#ios)).',
    '`{ multipleWindows: false }`, and the App Group `group.<id>`':
        '`{ multipleWindows: false }`, App Group은 `group.<id>`',
    '`sandbox`, whether a macOS app runs in the App Sandbox, which the Mac App Store takes alone ([The App Sandbox](/reference/app/installers/#the-app-sandbox)).':
        'macOS 앱이 App Sandbox에서 실행되는지 정하는 `sandbox`. Mac App Store는 샌드박스 앱만 받습니다([App Sandbox](/reference/app/installers/#the-app-sandbox)).',
    "The project's files and folders the app carries for its own native code, read-only ([What the app holds](#what-the-app-holds)).":
        '앱이 자체 네이티브 코드를 위해 읽기 전용으로 포함하는 프로젝트의 파일과 폴더([앱이 포함하는 것](#what-the-app-holds)).',
    "A square PNG, at best 1024 × 1024, from which the build makes each platform's icon ([The icon](#the-icon)).":
        '정사각형 PNG(1024 × 1024 권장). 빌드가 이것으로 각 플랫폼의 아이콘을 만듭니다([아이콘](#the-icon)).',
    "the system's": '시스템 기본값',
    "The installers a desktop build makes: of crossbind's, `dmg`, `deb`, `tar-gz`, `nsis`, `zip` and `msix`, and of its extensions'. A name that is no installer stops the build ([Installers](/reference/app/installers/#installers)).":
        '데스크톱 빌드가 만드는 설치 프로그램: crossbind의 `dmg`, `deb`, `tar-gz`, `nsis`, `zip`, `msix`, 그리고 확장의 설치 프로그램. 설치 프로그램이 아닌 이름은 빌드를 멈춥니다([설치 프로그램](/reference/app/installers/#installers)).',
    "each of the platform's, but `msix`": '`msix`를 제외한 플랫폼의 모든 설치 프로그램',
    'The stores `crossbind app upload`, `release` and `store` go to, in order ([Stores](/reference/app/stores/)).':
        '`crossbind app upload`, `release`, `store`가 순서대로 가는 스토어([스토어](/reference/app/stores/)).',
    'the store that goes first for the platform': '그 플랫폼의 첫 번째 스토어',
    "An extension's settings are its call's, as `updater({ url, publicKey })`, `msix({ name, publisher, publisherDisplayName })`, `shell({ openPath })` and `instance({ single })`. A setting given to `app()` that neither crossbind nor an extension the config lists reads stops the build.":
        '확장의 설정은 `updater({ url, publicKey })`, `msix({ name, publisher, publisherDisplayName })`, `shell({ openPath })`, `instance({ single })`처럼 그 호출의 인자입니다. crossbind도, 설정이 나열한 확장도 읽지 않는 설정을 `app()`에 주면 빌드가 멈춥니다.',
    'The window': '창',
    "`app({ name })` in `crossbind.config.js` is the name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android; without it, the app shows `general.name`. A Windows app's executable also carries `package.json`'s version, which Windows takes as up to four numbers from 0 to 65535 and a prerelease part, as 1.2.3-beta.1. `app({ copyright })` is the line a macOS app's About panel and a Windows executable's details show. `app({ category })`, one of Apple's app categories (`developer-tools`, `games`, `puzzle-games` and the rest of `public.app-category.*`), is the one macOS shows the app under, and a Linux menu shows it under the freedesktop main category closest to it: Development for `developer-tools`, Game for any of the games, Utility for those with none of their own. `app({ window })` sizes the desktop window, and colors what the app shows behind its page:":
        '`crossbind.config.js`의 `app({ name })`은 앱이 표시하는 이름입니다. 창의 제목, macOS 메뉴, Windows 파일 설명, iOS와 Android에서 아이콘 아래의 레이블이며, 없으면 앱은 `general.name`을 표시합니다. Windows 앱의 실행 파일에는 `package.json`의 버전도 들어가며, Windows는 이를 1.2.3-beta.1처럼 0부터 65535까지의 숫자 최대 4개와 프리릴리스 부분으로 받습니다. `app({ copyright })`는 macOS 앱의 About 패널과 Windows 실행 파일의 세부 정보에 표시되는 줄입니다. Apple 앱 카테고리(`developer-tools`, `games`, `puzzle-games` 등 `public.app-category.*`) 중 하나인 `app({ category })`는 macOS가 앱을 표시하는 카테고리이며, Linux 메뉴는 그에 가장 가까운 freedesktop 주 카테고리 아래에 앱을 표시합니다. `developer-tools`는 Development, 모든 게임 카테고리는 Game, 대응하는 카테고리가 없는 것은 Utility입니다. `app({ window })`는 데스크톱 창의 크기를 정하고, 앱이 페이지 뒤에 보여 주는 부분의 색을 정합니다.',
    "The sizes are the page's, in whole pixels up to 16384, whatever frame the window adds around it; a display too small for the window holds it to its own size. The window opens in the middle of the screen, at 1024 × 768 without `width` and `height`, resizes unless `resizable` is false, and shrinks and grows to any size without `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, which need a window that resizes. `fullscreen: true` opens it full screen, which macOS's View menu leaves; on Windows and Linux the app gives no way out of it. An option the build cannot honour stops it, naming the option.":
        '크기는 창이 주위에 더하는 프레임과 상관없이 페이지의 크기이며, 16384까지의 정수 픽셀입니다. 창보다 작은 디스플레이에서는 디스플레이 크기로 제한됩니다. 창은 화면 가운데에, `width`와 `height`가 없으면 1024 × 768로 열리며, `resizable`이 false가 아니면 크기를 조절할 수 있고, 크기를 조절할 수 있는 창에만 쓰는 `minWidth`, `minHeight`, `maxWidth`, `maxHeight`가 없으면 어떤 크기로든 줄이거나 늘릴 수 있습니다. `fullscreen: true`는 창을 전체 화면으로 엽니다. macOS에서는 보기 메뉴로 전체 화면을 나갈 수 있지만, Windows와 Linux에서는 앱이 나갈 방법을 주지 않습니다. 빌드가 따를 수 없는 옵션은 그 옵션을 알리며 빌드를 멈춥니다.',
    "`titleBar: 'hidden'` lays a macOS app's page under its title bar: the title and the bar's background go, and its buttons stay at the window's top left, over the page, which draws its own toolbar there and leaves them room. The page moves the window by an element of `data-crossbind-drag`, as a window without a frame does. Windows and Linux keep their title bar; `'visible'`, the default, keeps it on macOS as well.":
        "`titleBar: 'hidden'`은 macOS 앱의 페이지를 제목 표시줄 밑으로 깝니다. 제목과 막대의 배경은 사라지고, 버튼은 창의 왼쪽 위 페이지 위에 남으며, 페이지는 그곳에 자체 도구 막대를 그리면서 버튼 자리를 비워 둡니다. 페이지는 프레임 없는 창처럼 `data-crossbind-drag` 요소로 창을 옮깁니다. Windows와 Linux는 제목 표시줄을 유지하며, 기본값인 `'visible'`은 macOS에서도 제목 표시줄을 유지합니다.",
    "`backgroundColor`, as `#rrggbb`, is what the app shows until its page paints, and behind a page without a background of its own: in the window on the desktop, and from the launch screen on iOS and Android, where the system bars' icons turn light on a dark color and dark on a light one. Without it, each platform shows its own. A page that follows the system's light and dark appearance gives two, `{ light: '#f2f2f2', dark: '#1e1e1e' }`: an iOS or Android app shows the one of the appearance the system has, from its launch screen on and as the system switches, and a desktop the light one.":
        "`#rrggbb` 형식의 `backgroundColor`는 페이지가 그려지기 전까지, 그리고 자체 배경이 없는 페이지 뒤에 앱이 보여 주는 색입니다. 데스크톱에서는 창 안에, iOS와 Android에서는 실행 화면부터 표시되며, 어두운 색이면 시스템 바의 아이콘이 밝아지고 밝은 색이면 어두워집니다. 없으면 각 플랫폼의 기본 색을 표시합니다. 시스템의 라이트 모드와 다크 모드를 따르는 페이지는 `{ light: '#f2f2f2', dark: '#1e1e1e' }`처럼 두 가지를 줍니다. iOS나 Android 앱은 실행 화면부터, 그리고 시스템이 전환될 때마다 시스템의 현재 모드에 맞는 색을 보여 주고, 데스크톱은 라이트 색을 보여 줍니다.",
    'On the desktop the page shows an element full screen with `element.requestFullscreen()`, as in a browser: the window fills the screen until the page leaves it. On Windows and Linux a menu bar the page set stays above the element.':
        '데스크톱에서 페이지는 브라우저에서처럼 `element.requestFullscreen()`으로 요소를 전체 화면으로 보여 줍니다. 페이지가 전체 화면을 나갈 때까지 창이 화면을 채웁니다. Windows와 Linux에서는 페이지가 설정한 메뉴 막대가 요소 위에 남습니다.',
    "A macOS app opens with the app, Edit, View and Window menus every Mac app has, so ⌘C, ⌘V, ⌘Z, ⌘A, ⌘W and ⌘Q reach it, and the page may set its own ([Menus](/reference/js/app/#menus)). The host's extensions answer the page's requests, and an extension may take their roles:":
        'macOS 앱은 모든 Mac 앱에 있는 앱, 편집, 보기, 윈도우 메뉴와 함께 열리므로 ⌘C, ⌘V, ⌘Z, ⌘A, ⌘W, ⌘Q가 동작하며, 페이지가 자체 메뉴를 설정할 수도 있습니다([메뉴](/reference/js/app/#menus)). 호스트의 확장이 페이지의 요청에 응답하며, 확장이 그 역할을 넘겨받을 수 있습니다.',
    "`alert()`, `confirm()` and `prompt()` show as the system's own dialogs, titled with the app's name, and the page waits for their answer, as in a browser; a page of an origin an extension serves gets them titled with that origin's label, as a project's name, and they close as the origin ends; `beforeunload` never asks, and the page leaves at once. A file input shows the system's picker. The host's `page-dialogs` and `page-files` show them ([The page's requests](/reference/extension-api/page/#the-page-s-requests)).":
        '`alert()`, `confirm()`, `prompt()`는 앱의 이름을 제목으로 한 시스템 자체 대화 상자로 표시되며, 페이지는 브라우저에서처럼 그 응답을 기다립니다. 확장이 제공하는 출처의 페이지에서는 프로젝트 이름 같은 그 출처의 레이블이 제목이 되며, 출처가 끝나면 대화 상자도 닫힙니다. `beforeunload`는 절대 묻지 않으며, 페이지는 즉시 떠납니다. 파일 입력은 시스템의 선택기를 표시합니다. 호스트의 `page-dialogs`와 `page-files`가 이를 표시합니다([페이지의 요청](/reference/extension-api/page/#the-page-s-requests)).',
    "A download the page starts, such as an `<a download>` link, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder, and on Windows WebView2 shows its own downloads. The host's `page-downloads` saves them ([Downloads](/reference/extension-api/page/#downloads)).":
        '`<a download>` 링크처럼 페이지가 시작한 다운로드는 저장할 곳을 묻습니다. macOS에서는 저장 패널로, iOS에서는 시스템의 내보내기 시트로, Android에서는 저장 선택기로 묻습니다. Linux에서는 사용자의 다운로드 폴더에 저장되고, Windows에서는 WebView2가 자체 다운로드 목록을 표시합니다. 호스트의 `page-downloads`가 다운로드를 저장합니다([다운로드](/reference/extension-api/page/#downloads)).',
    "On Android, while the keyboard shows, Back takes it down first. Otherwise Back goes to the newest listener of the page's `back.take()` while one holds it ([The app's functions](/reference/js/app/#the-app-s-functions)); with none, it goes back in the page's history first, and leaves the app when there is none. Once an origin an extension served has ended, the app's page that shows holds none of that origin's history, behind or ahead of it, so Back on it leaves the app ([Origins](/reference/extension-api/routes/#origins)).":
        'Android에서 키보드가 표시되어 있으면 뒤로 버튼은 먼저 키보드를 내립니다. 그렇지 않으면 뒤로 버튼은 페이지의 `back.take()`가 가로채고 있는 동안 가장 최근 리스너로 전달됩니다([앱의 함수](/reference/js/app/#the-app-s-functions)). 리스너가 없으면 먼저 페이지의 기록에서 뒤로 가고, 기록이 없으면 앱을 떠납니다. 확장이 제공한 출처가 끝나면 표시되는 앱 페이지에는 그 출처의 앞뒤 기록이 남지 않으므로, 그 페이지에서 뒤로 버튼을 누르면 앱을 떠납니다([출처](/reference/extension-api/routes/#origins)).',
    'An app that cannot start, for want of the WebView2 Runtime or of a file it carries, writes why to its output; a desktop app its user opened says so in a message box as well.':
        'WebView2 런타임이나 포함한 파일이 없어 시작할 수 없는 앱은 이유를 출력에 쓰며, 사용자가 연 데스크톱 앱은 메시지 상자로도 알려 줍니다.',
    'More windows': '창 더 열기',
    "A desktop page opens more windows of the app's own pages with `crossbind/app`'s `windows`, as an iPad page does where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)), as [More windows](/guide/windows/#more) shows.":
        '데스크톱 페이지는 `crossbind/app`의 `windows`로 앱 자체 페이지의 창을 더 열며, `app({ ios: { multipleWindows } })`가 허용하는 iPad 페이지도 마찬가지입니다([iOS](/reference/app/ios-and-android/#ios)). [창 더 열기](/guide/windows/#more)에서 예를 보여 줍니다.',
    "A window opens in front with the page at its `path`, `/` by default, which may carry a query and a hash, and with these options beside it, its own, as `app({ window })`'s are the first window's:":
        '창은 `path`(기본값 `/`, 쿼리와 해시를 붙일 수 있음)의 페이지와 함께 맨 앞에 열리며, `app({ window })`의 옵션이 첫 창의 옵션이듯 그 창 자체의 다음 옵션을 받습니다.',
    '`title`, `app({ name })` by default.': '`title`, 기본값은 `app({ name })`.',
    "`width` and `height`, 1024 × 768 by default, `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, the page's, in whole pixels, with `resizable` and `fullscreen`, as `app({ window })` takes them; and `backgroundColor`, `app({ window })`'s by default.":
        '`width`와 `height`(기본값 1024 × 768), `minWidth`, `minHeight`, `maxWidth`, `maxHeight`(페이지 크기, 정수 픽셀), 그리고 `resizable`과 `fullscreen`을 `app({ window })`처럼 받으며, `backgroundColor`의 기본값은 `app({ window })`의 값입니다.',
    "`x` and `y` together, the place of the window's frame from the top left of the main screen, without which it opens in the middle of the screen.":
        '`x`와 `y`를 함께 지정하면 주 화면의 왼쪽 위를 기준으로 한 창 프레임의 위치이며, 없으면 화면 가운데에 열립니다.',
    "`alwaysOnTop`, which keeps it above the other apps' windows.": '다른 앱의 창 위에 창을 유지하는 `alwaysOnTop`.',
    '`frame: false`, which takes its title bar and its buttons away.': '제목 표시줄과 버튼을 없애는 `frame: false`.',
    "`titleBar: 'hidden'`, as `app({ window })` takes it: a macOS page under the title bar, whose buttons stay. Windows and Linux keep their title bar and list it in `ignored`, and a window without a frame, which has none, refuses it.":
        "`app({ window })`에서처럼 받는 `titleBar: 'hidden'`: 제목 표시줄 밑에 깔리는 macOS 페이지이며, 버튼은 남습니다. Windows와 Linux는 제목 표시줄을 유지하고 이 옵션을 `ignored`에 나열하며, 제목 표시줄이 없는 프레임 없는 창은 이 옵션을 거부합니다.",
    "`parent`, the id of a window it stays above, and minimizes and closes with; and `modal`, which with a parent makes it a sheet of the parent's on macOS, and on Windows and Linux a window its parent takes no input under until it closes.":
        '`parent`는 이 창이 그 위에 머물며 함께 최소화되고 닫히는 창의 ID이고, `modal`은 부모 창이 있을 때 macOS에서는 이 창을 부모 창의 시트로, Windows와 Linux에서는 이 창이 닫힐 때까지 부모 창이 입력을 받지 않는 창으로 만듭니다.',
    "`name`, of the app's own: a name already open brings that window to the front, and opens no other.":
        '앱이 직접 정하는 `name`: 이미 열린 이름이면 그 창을 맨 앞으로 가져오고 다른 창은 열지 않습니다.',
    "`open()` resolves with the window's `id` and the options its platform went without, `ignored`, as the window opens without them all the same: a Wayland compositor places a window and keeps it among the others itself, so `x`, `y` and `alwaysOnTop` go there; a macOS sheet stays where its parent shows it; and an iPad window takes its path, its title and its name alone. A path of another origin, an option it does not know, limits `app({ window })` would refuse and a modal window without a parent reject.":
        '`open()`은 창의 `id`와, 플랫폼이 적용하지 못한 옵션인 `ignored`로 이행됩니다. 창은 그 옵션 없이도 그대로 열립니다. Wayland 컴포지터는 창의 위치와 다른 창 사이의 순서를 스스로 정하므로 `x`, `y`, `alwaysOnTop`이 여기에 들어가고, macOS 시트는 부모 창이 보여 주는 곳에 머물며, iPad 창은 경로, 제목, 이름만 받습니다. 다른 출처의 경로, 알 수 없는 옵션, `app({ window })`가 거부할 크기 제한, 부모 창 없는 모달 창은 거부됩니다.',
    "`windows.set()` changes the page's own window, or the window of an id given first, and resolves with what it went without, as `open()` does, a Wayland window's `center` among them. It takes `title`, the sizes and limits, `x` and `y` or `center`, which moves the window to the middle of its screen, `resizable`, `alwaysOnTop` and `fullscreen`. The others take the id of a window, or none for the page's own:":
        '`windows.set()`은 페이지 자체의 창이나, 첫 인자로 준 ID의 창을 바꾸며, `open()`처럼 적용하지 못한 것으로 이행됩니다. Wayland 창의 `center`도 그중 하나입니다. `title`, 크기와 크기 제한, `x`와 `y` 또는 창을 화면 가운데로 옮기는 `center`, `resizable`, `alwaysOnTop`, `fullscreen`을 받습니다. 나머지 함수는 창의 ID를 받으며, 없으면 페이지 자체의 창에 적용됩니다.',
    '`close()` closes a window as its user does, which an extension may keep open;':
        '`close()`는 사용자가 닫듯이 창을 닫으며, 확장이 창을 열어 둘 수 있습니다.',
    '`focus()` brings one to the front, restored if it was minimized; a Wayland compositor without the xdg-activation protocol, as Weston, does this for no window;':
        '`focus()`는 창을 맨 앞으로 가져오며, 최소화되어 있었다면 복원합니다. Weston처럼 xdg-activation 프로토콜이 없는 Wayland 컴포지터에서는 어떤 창에도 동작하지 않습니다.',
    '`minimize()` and `toggleMaximize()` do what they say.': '`minimize()`와 `toggleMaximize()`는 이름 그대로 동작합니다.',
    '`windows.list()` gives the open windows, the oldest first, and `windows.current()` the page\'s own, each as `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`. Every page hears of each window that opens and closes, as the events `window-opened` and `window-closed` of `{ id, name }`. The app\'s native code reaches each function by name with an extension\'s `invoke`, as `invoke("windows.open", ...)`, and names a window by its id, as its own call comes from no page\'s window.':
        '`windows.list()`는 열린 창을 오래된 순서로, `windows.current()`는 페이지 자체의 창을 반환하며, 각각 `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }` 형태입니다. 모든 페이지는 창이 열리고 닫힐 때마다 `{ id, name }`을 담은 `window-opened`와 `window-closed` 이벤트로 이를 전달받습니다. 앱의 네이티브 코드는 `invoke("windows.open", ...)`처럼 확장의 `invoke`로 각 함수에 이름으로 접근하며, 그 호출은 어떤 페이지의 창에서도 오지 않으므로 창을 ID로 지정합니다.',
    'A window without a frame moves as its page lets it: its user drags it by an element of `data-crossbind-drag`, and a double click there maximizes or restores it, as on a title bar, but for a press on what takes one, as a button, a link or a field, or within an element of `data-crossbind-drag="false"`. `windows.startDrag()` moves it from the page\'s own mousedown of the primary button, while that is down. [A window without a frame](/guide/windows/#frameless) draws one.':
        '프레임 없는 창은 페이지가 허용하는 대로 움직입니다. 사용자는 `data-crossbind-drag` 요소를 잡고 창을 끌며, 제목 표시줄에서처럼 그곳을 두 번 클릭하면 창이 최대화되거나 원래대로 돌아옵니다. 단, 버튼, 링크, 입력란처럼 누름을 받는 요소나 `data-crossbind-drag="false"` 요소 안을 누른 경우는 예외입니다. `windows.startDrag()`는 페이지 자체의 주 버튼 mousedown에서, 버튼이 눌려 있는 동안 창을 옮깁니다. [프레임 없는 창](/guide/windows/#frameless)에서 창을 하나 그려 봅니다.',
    'Every window\'s page reaches the app\'s one module and its C++ state, but holds its objects alone: another page\'s handle reaches none of them, and a page that goes, as its window closes or it reloads, frees what it held. The pages talk to each other as pages of one origin do, through `BroadcastChannel` and the `storage` event of `localStorage`. `window.open()` and a link of `target="_blank"` open no window of the app\'s: one of the app\'s own pages opens nowhere, but on Android, whose WebView loads it in the page\'s place, and one of another origin goes to `page-navigation`, as [Security](/reference/app/security/) tells.':
        '모든 창의 페이지는 앱의 하나뿐인 모듈과 그 C++ 상태에 접근하지만, 객체는 각자 따로 가집니다. 다른 페이지의 핸들은 그 객체에 닿지 못하며, 창이 닫히거나 새로 고침되어 사라지는 페이지는 쥐고 있던 것을 해제합니다. 페이지끼리는 한 출처의 페이지들처럼 `BroadcastChannel`과 `localStorage`의 `storage` 이벤트로 소통합니다. `window.open()`과 `target="_blank"` 링크는 앱의 창을 열지 않습니다. 앱 자체 페이지는 어디에도 열리지 않으며(Android에서는 WebView가 현재 페이지 자리에 불러옵니다), 다른 출처의 페이지는 [보안](/reference/app/security/)에서 설명하듯 `page-navigation`으로 갑니다.',
    "The app quits as its last window closes, on every desktop. iOS sizes, places and closes an app's windows itself: an iPhone shows one window of an app, so `windows.open()` rejects there; `set()` takes the title alone; `close()` of the last window rejects, asking no extension, one of a window in the background brings it to the front as it closes, as iOS lets a window in front alone go, and the app's window used last takes the front from one that closes, where iOS would show the Home Screen; and `minimize()`, `toggleMaximize()` and `startDrag()` reject. From iOS 17 the page of a window in the background runs on while the app does, as a desktop window's hidden page does. An Android app shows its activity's one, and rejects every function of `windows`.":
        '모든 데스크톱에서 앱은 마지막 창이 닫히면 종료됩니다. iOS는 앱의 창 크기, 위치, 닫기를 스스로 정합니다. iPhone은 앱의 창을 하나만 보여 주므로 그곳에서는 `windows.open()`이 거부됩니다. `set()`은 제목만 받습니다. 마지막 창의 `close()`는 어떤 확장에도 묻지 않고 거부되고, 백그라운드에 있는 창을 닫으면 iOS는 앞에 있는 창만 닫게 하므로 그 창을 맨 앞으로 가져오면서 닫으며, iOS라면 홈 화면을 보여 줄 자리에서는 앱이 마지막으로 쓴 창이 닫히는 창 대신 앞으로 나옵니다. `minimize()`, `toggleMaximize()`, `startDrag()`는 거부됩니다. iOS 17부터 백그라운드 창의 페이지는 데스크톱 창의 숨겨진 페이지처럼 앱이 실행되는 동안 계속 실행됩니다. Android 앱은 액티비티의 창 하나를 보여 주며, `windows`의 모든 함수를 거부합니다.',
    'The icon': '아이콘',
    "`app({ icon })` names a square PNG, at best 1024 × 1024, and the build makes each platform's icon from it:":
        '`app({ icon })`은 정사각형 PNG(1024 × 1024 권장)를 지정하며, 빌드는 이것으로 각 플랫폼의 아이콘을 만듭니다.',
    'macOS: `icon.icns` in the bundle, 16 to 1024 pixels, which the Dock and Finder show as the PNG is: a Mac icon keeps a transparent margin of its own.':
        'macOS: 번들 안의 `icon.icns`(16~1024픽셀). Dock과 Finder는 이를 PNG 그대로 보여 주므로, Mac 아이콘은 투명 여백을 직접 둡니다.',
    "Windows: the executable's icon, 16 to 256 pixels, which Explorer, the taskbar and the window show.":
        'Windows: 실행 파일의 아이콘(16~256픽셀). 파일 탐색기, 작업 표시줄, 창에 표시됩니다.',
    "Linux: the window's icon, 512 pixels, and the menu's, which the Debian package installs. GNOME on Wayland shows the menu's for the window too.":
        'Linux: 창의 아이콘(512픽셀)과, Debian 패키지가 설치하는 메뉴의 아이콘. Wayland의 GNOME은 창에도 메뉴의 아이콘을 표시합니다.',
    'iOS: one 1024 × 1024 image, its transparent parts white, from which Xcode makes every size and whose corners iOS rounds: the App Store takes no transparent icon.':
        'iOS: 투명한 부분을 흰색으로 채운 1024 × 1024 이미지 하나. Xcode가 이것으로 모든 크기를 만들고 iOS가 모서리를 둥글게 합니다. App Store는 투명한 아이콘을 받지 않습니다.',
    'Android: an adaptive icon, the whole PNG, its margin too, in the middle two thirds of a white square, which the launcher shapes.':
        'Android: 여백까지 포함한 PNG 전체를 흰색 정사각형의 가운데 3분의 2에 둔 적응형 아이콘. 런처가 모양을 정합니다.',
    "Without `app({ icon })` an app has the system's default icon. A path that names no square PNG stops the build. Each size is resampled from the PNG, so a small one blurs when enlarged.":
        '`app({ icon })`이 없으면 앱은 시스템의 기본 아이콘을 가집니다. 정사각형 PNG를 가리키지 않는 경로는 빌드를 멈춥니다. 각 크기는 PNG에서 다시 샘플링되므로, 작은 PNG는 확대하면 흐려집니다.',
    'What the app holds': '앱이 포함하는 것',
    "A Linux app links Hermes into its executable and runs on the system's WebKitGTK; a Windows app links it in too and runs on the system's WebView2. An Android release APK carries the libraries of both ABIs, of which Google Play delivers one, and a Java side that R8, off by default, would shrink. What a sample app weighs on each platform is on [Performance and size](/guide/performance/#size).":
        'Linux 앱은 Hermes를 실행 파일에 링크하고 시스템의 WebKitGTK에서 실행되며, Windows 앱도 Hermes를 링크하고 시스템의 WebView2에서 실행됩니다. Android 릴리스 APK에는 두 ABI의 라이브러리가 모두 들어 있으며 Google Play는 그중 하나만 전달하고, 기본적으로 꺼져 있는 R8이 줄여 줄 Java 부분도 들어 있습니다. 예제 앱의 플랫폼별 크기는 [성능과 크기](/guide/performance/#size)에 있습니다.',
    Windows: 'Windows',
};
