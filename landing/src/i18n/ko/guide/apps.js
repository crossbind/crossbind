// The guide's "Apps" page (src/guide/pages/apps.js) in Korean, keyed by its English.
export default {
    Apps: '앱',
    'Build a page and the C++ or Rust it imports into an app for macOS, Linux, Windows, iOS and Android, with no Node.js and no browser engine inside.':
        '페이지와 그 페이지가 가져오는 C++ 또는 Rust를 macOS, Linux, Windows, iOS, Android용 앱으로 빌드하세요. Node.js도 브라우저 엔진도 들어가지 않습니다.',
    "crossbind builds a page and the native code it imports into an app for macOS, Linux, Windows, iOS and Android. The page runs in the system webview; the C++ and Rust run natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind는 페이지와 그 페이지가 가져오는 네이티브 코드를 macOS, Linux, Windows, iOS, Android용 앱으로 빌드합니다. 페이지는 시스템 웹뷰에서 실행되고, C++와 Rust는 Node.js도 자체 브라우저 엔진도 없이 앱 자체의 프로세스에서 네이티브로 실행됩니다.',
    Setup: '설정',
    'Start from the template:': '템플릿에서 시작하세요.',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        '또는 기존 프로젝트에 앱 호스트를 설치하고 `extensions`에 `app()`으로 나열한 뒤 실행 환경을 `app`으로 설정하세요.',
    "The tool's config has [`crossbind()`](/guide/bundler-plugins/), as for the browser, and `crossbind app` runs that tool: Vite, Rsbuild, Rspack, webpack, Next.js (its static export), Rollup or Rolldown. An esbuild or Bun script, which no config file shows, runs as `app({ build })` in `crossbind.config.js` names it. C++ goes in `src/native`, and the page imports its headers as a web page does:":
        '도구의 설정에는 브라우저에서처럼 [`crossbind()`](/guide/bundler-plugins/)가 있고, `crossbind app`이 그 도구를 실행합니다. Vite, Rsbuild, Rspack, webpack, Next.js(정적 내보내기), Rollup, Rolldown입니다. 설정 파일에 나타나지 않는 esbuild나 Bun 스크립트는 `crossbind.config.js`의 `app({ build })`가 지정하는 대로 실행됩니다. C++ 코드는 `src/native`에 두고, 페이지는 웹 페이지처럼 그 헤더 파일을 가져옵니다.',
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threading/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        '브라우저 [워커](/guide/threading/)에서처럼 모든 호출, `new`, 프로퍼티 읽기가 Promise를 반환합니다. 객체는 페이지가 그 핸들을 가지고 있는 동안 앱의 프로세스에 살아 있으며, 오류는 `code` 같은 자체 필드를 유지합니다.',
    'Develop and build': '개발과 빌드',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and an `app({ build })` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        '이 컴퓨터용 앱을 도구의 개발 서버에서, 또는 개발 서버가 없는 Rollup, Rolldown, `app({ build })` 명령이라면 crossbind 자체 개발 서버에서 엽니다. 페이지를 편집하면 새로 고치고, 네이티브 코드를 편집하면 앱을 다시 빌드하고 다시 엽니다. 페이지의 콘솔은 터미널에 표시됩니다.',
    'Writes the app and what installs it: `dist/<name>.app` and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        '앱과 그 설치 파일을 작성합니다. macOS에서는 `dist/<name>.app`과 그 `.dmg`, Linux에서는 폴더와 그 `.tar.gz` 및 `.deb`입니다.',
    'The Linux app for x64 and arm64, from a Mac too.': 'x64와 arm64용 Linux 앱. Mac에서도 빌드할 수 있습니다.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'x64와 arm64용 Windows 앱. 각각 `.zip`과 `-setup.exe`가 있으며, Mac이나 Linux에서도 빌드할 수 있습니다.',
    'Opens the app in the iOS Simulator on the dev server.': '개발 서버에 연결해 iOS 시뮬레이터에서 앱을 엽니다.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). The phone reaches the dev server through its cable.":
        '앱의 팀으로 Xcode가 서명해 연결된 iPhone이나 iPad에서 앱을 엽니다(무료 Personal Team도 됩니다). 휴대폰은 케이블을 통해 개발 서버에 연결됩니다.',
    "Writes the app's Xcode project, `dist/<name>-ios/`.": '앱의 Xcode 프로젝트 `dist/<name>-ios/`를 작성합니다.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server.':
        '연결된 Android 기기나 에뮬레이터에 앱을 설치하고 개발 서버에 연결해 엽니다.',
    "Writes the app's Gradle project and its release `.apk`, and an `.aab` with an upload key.":
        '앱의 Gradle 프로젝트와 릴리스 `.apk`를 작성하고, 업로드 키가 있으면 `.aab`도 작성합니다.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=DOCKER_EXEC`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        '템플릿에는 각각을 위한 npm 스크립트가 있습니다: `npm run dev`, `npm run build:windows`, `npm run dev:android` 등. macOS 앱은 Xcode 명령줄 도구로, iOS 앱은 Xcode로 빌드합니다. Linux, Windows, Android 앱은 기본 러너나 `RUNNER=DOCKER_EXEC`에서 이 컴퓨터의 crossbind Docker 이미지로 빌드합니다. [원격](/guide/remote-builds/) 러너나 로컬 러너로는 빌드할 수 없습니다.',
    "One project can also be a web page. Leave `target.runtimeEnv` out of `crossbind.config.js` and list a WebAssembly build of each dependency: `crossbind app build` then makes the app and the tool's own build, as `vite build`, the web page. `process.env.CROSSBIND_APP_PLATFORM` tells them apart: it is undefined on the web, so the web build leaves out the apps' code.":
        '한 프로젝트가 웹 페이지가 될 수도 있습니다. `crossbind.config.js`에서 `target.runtimeEnv`를 빼고 각 의존성의 WebAssembly 빌드를 나열하세요. 그러면 `crossbind app build`는 앱을, `vite build` 같은 도구 자체의 빌드는 웹 페이지를 만듭니다. `process.env.CROSSBIND_APP_PLATFORM`으로 둘을 구분합니다. 웹에서는 정의되지 않으므로 웹 빌드에는 앱의 코드가 빠집니다.',
    'What the app does for the page': '앱이 페이지를 위해 하는 일',
    "The page imports the app's own functions from `crossbind/app`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        '페이지는 `crossbind/app`에서 앱 자체의 함수를 가져오고, 앱의 C++는 `<crossbind/extension.h>`의 `invoke()`로 이름을 통해 그 함수에 닿습니다.',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, and the app's own data, cache and log folders.":
        '**파일:** 모든 곳에서 열기 및 메시지 대화 상자, 데스크톱에서 저장 대화 상자, 그리고 앱 자체의 데이터, 캐시, 로그 폴더.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet or a desktop, and the system's version, as the page starts.":
        '**실행되는 곳:** `device`는 페이지가 시작될 때 플랫폼, 아키텍처, 기기가 휴대폰인지 태블릿인지 데스크톱인지, 그리고 시스템의 버전을 페이지에 알려 줍니다.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**셸:** 기본 브라우저에서 링크 열기, `shell({ openPath })`가 허용하는 곳에서 기본 앱으로 파일 열기, 폴더에서 파일 보기, 휴지통으로 옮기기.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '데스크톱의 **메뉴, 트레이 아이콘, 알림**. 클릭은 이벤트로 페이지에 전달되며, 앱의 C++가 내보내는 이벤트도 마찬가지입니다.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**링크와 단일 인스턴스:** `app({ urlSchemes })`는 앱 자체의 링크로 앱을 열고, `instance({ single: true })`는 두 번째 실행을 이미 실행 중인 앱에 넘깁니다.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**기기:** `app({ permissions })`가 각각의 사유를 밝히면 카메라, 마이크, 위치가 웹 자체의 API를 통해 페이지에 전달됩니다.',
    'The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) lists which platform has which.':
        '어느 플랫폼에 무엇이 있는지는 [레퍼런스](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions)에 나와 있습니다.',
    Extensions: '확장',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        '확장은 페이지에 앱의 함수를 더 제공하는 패키지입니다. `crossbind add <package>`가 확장을 설치하고 `crossbind.config.js`에 나열하며, 앱의 호스트가 그 네이티브 코드를 함께 빌드합니다.',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        '모든 확장에는 crossbind 자체 확장을 포함해 npm 키워드 [crossbind-extension]({search})이 붙어 있으며, 다른 사람이 게시한 확장은 crossbind가 검토하지 않았습니다. `{create} -- my-extension Extension`으로 직접 확장을 시작할 수 있습니다. 확장을 쓰고 작성하는 방법은 [확장](/guide/extensions/)에, crossbind 자체 확장은 [카탈로그]({catalog})에 나와 있습니다.',
    Configuration: '설정',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        '`crossbind.config.js`의 `app()` 옵션이 앱을 기술합니다. 모든 옵션은 선택 사항입니다.',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        '앱이 표시하는 이름: 창의 제목, 메뉴, 아이콘 아래의 레이블.',
    'The bundle id on Apple platforms, the application id on Android.': 'Apple 플랫폼의 번들 ID, Android의 애플리케이션 ID.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        '정사각형 PNG(1024 × 1024 권장). 각 플랫폼의 아이콘으로 만들어집니다.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        '첫 데스크톱 창의 크기와 한도, `resizable`, `fullscreen`, `titleBar`(macOS 페이지를 제목 표시줄 버튼 아래까지 펼칩니다), 그리고 모든 창의 `backgroundColor`.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'macOS와 Linux 메뉴가 앱을 나열하는 카테고리와 About 패널에 표시되는 줄.',
    'The schemes whose links open the app.': '링크가 앱을 여는 스킴.',
    'The reason the app gives for the camera, the microphone and the location.': '앱이 카메라, 마이크, 위치에 대해 밝히는 사유.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "확장의 옵션은 `extensions` 안의 호출에 씁니다. `instance({ single: true })`는 데스크톱 앱을 인스턴스 하나로 유지하고, `shell({ openPath: ['data', 'picked'] })`는 페이지의 `shell.openPath`가 파일을 열 수 있는 곳을, `updater({ url, publicKey })`는 데스크톱 앱이 업데이트를 찾는 곳을 지정합니다.",
    'The Apple team that signs an iOS app.': 'iOS 앱에 서명하는 Apple 팀.',
    Distribute: '배포',
    "`crossbind app build` writes what installs a desktop app beside it, and `crossbind app upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind app release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind app build`는 데스크톱 앱을 설치하는 파일을 앱 옆에 쓰고, `crossbind app upload <store>`는 앱을 빌드해 스토어의 테스터에게 보냅니다. `app-store`는 App Store Connect와 TestFlight로, `google-play`는 Google Play 테스트 트랙으로, `github`는 데스크톱 앱의 설치 프로그램과 업데이트를 GitHub Release 초안으로 보냅니다. 그다음 `crossbind app release <store>`가 모두에게 출시합니다. `crossbind add @crossbind/extension-<store>`로 앱에 스토어를 추가합니다. 각 스토어에는 페이지가 있습니다.',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[설치 프로그램과 서명](/guide/installers/): 디스크 이미지, Debian 패키지, 설치 프로그램, 그리고 macOS 또는 Windows 앱에 서명하는 키.',
    '[Updates](/guide/updates/): a desktop app that updates itself, with updates only your key signs.':
        '[업데이트](/guide/updates/): 내 키만 서명하는 업데이트로 스스로 업데이트하는 데스크톱 앱.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/), [GitHub Releases](/guide/github-releases/): 컴퓨터나 CI에서 각각 명령 하나.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget과 Microsoft Store](/guide/winget-microsoft-store/): 둘 다 GitHub 릴리스에서 Windows 설치 프로그램을 가져갑니다.',
    "Each store is a publisher that an [extension](/guide/extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        '각 스토어는 [확장](/guide/extensions/)이 추가하는 게시자이며, 같은 이름의 내 확장이 crossbind의 것을 대체합니다.',
    Size: '크기',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        '브라우저 엔진이 들어가지 않으므로 앱은 작게 유지됩니다. [샘플 앱의 크기](/guide/performance/#size)를 참고하세요.',
    Limits: '제한',
    '**Vite** for the page.': '페이지에는 **Vite**.',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later.':
        '**macOS 11, iOS 15.1, Android 13** 이상. iOS는 arm64만, Android는 arm64-v8a와 x86_64에서 Android System WebView 116 이상이 필요합니다.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux**에는 WebKitGTK 4.1(릴리스 2.40 이상)이 있는 glibc 시스템이 필요합니다. **Windows**에는 WebView2 Runtime이 필요하며, Windows 11에는 포함되어 있습니다.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits) lists what is still unchecked on each platform.':
        '**아직 모든 곳에서 확인된 것은 아닙니다:** 실제 Developer ID로 서명하고 공증하기, 클라우드 키 서비스로 Windows 서명하기, Windows 컴퓨터에서 빌드하기, 그리고 Linux와 Windows의 여러 데스크톱 기능. 플랫폼별로 아직 확인되지 않은 것은 [레퍼런스](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#limits)에 나와 있습니다.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app)이 템플릿입니다. 페이지, C++, 미리 빌드된 라이브러리와 모든 플랫폼용 스크립트가 있습니다. 전체 레퍼런스: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md).',
};
