// The guide's "Apps" page (src/guide/pages/apps.js) in Korean, keyed by its English.
export default {
    Overview: '개요',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        '네이티브 코드가 있든 없든 페이지를 macOS, Linux, Windows, iOS, Android용 앱으로 빌드하세요. Node.js도 브라우저 엔진도 들어가지 않습니다.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind는 네이티브 코드가 있든 없든 페이지를 macOS, Linux, Windows, iOS, Android용 앱으로 빌드합니다. 페이지는 시스템 웹뷰에서 실행되고, 페이지가 가져오는 C++나 Rust는 Node.js도 자체 브라우저 엔진도 없이 앱 자체의 프로세스에서 네이티브로 실행됩니다.',
    Setup: '설정',
    'Start from the template:': '템플릿에서 시작하세요.',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        '또는 기존 프로젝트에 앱 호스트를 설치하고 `extensions`에 `app()`으로 나열한 뒤 실행 환경을 `app`으로 설정하세요.',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "도구의 설정에 `crossbind()`를 그대로 두세요. `vite build`를 직접 실행하면 웹사이트가 빌드됩니다. `crossbind build`는 먼저 도구에 페이지를 요청한 다음 앱을 빌드합니다. 직접 만든 명령은 `page`에 넣으세요. 예를 들면 `page: ['node', 'build.mjs']`입니다. 페이지와 앱에는 별도의 폴더를 쓰세요. 번들러를 시작하기 전의 정리는 스크립트가 직접 맡습니다.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        '브라우저 [워커](/guide/threads/)에서처럼 모든 호출, `new`, 프로퍼티 읽기가 Promise를 반환합니다. 객체는 페이지가 그 핸들을 가지고 있는 동안 앱의 프로세스에 살아 있으며, 오류는 `code` 같은 자체 필드를 유지합니다.',
    'Develop and build': '개발과 빌드',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        '이 컴퓨터용 앱을 도구의 개발 서버에서, 또는 개발 서버가 없는 Rollup, Rolldown, 직접 만든 `page` 명령이라면 crossbind 자체 개발 서버에서 엽니다. 페이지를 편집하면 새로 고치고, 네이티브 코드를 편집하면 앱을 다시 빌드하고 다시 엽니다. 페이지의 콘솔은 터미널에 표시됩니다.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        '앱과 그 설치 파일을 작성합니다. macOS에서는 기본적으로 Apple 실리콘과 Intel 모두를 위한, 애드혹으로 또는 [Developer ID](/reference/app/installers/#signing-a-macos-app)로 서명한 `release/<name>.app`과 그 `.dmg`, Linux에서는 폴더와 그 `.tar.gz`, `.deb`입니다.',
    'The Linux app for x64 and arm64, from a Mac too.': 'x64와 arm64용 Linux 앱. Mac에서도 빌드할 수 있습니다.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'x64와 arm64용 Windows 앱. 각각 `.zip`과 `-setup.exe`가 있으며, Mac이나 Linux에서도 빌드할 수 있습니다.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        '앱을 개발 서버에 연결해 iOS 시뮬레이터에서 엽니다. 부팅된 시뮬레이터가 있으면 그것을, 없으면 최신 iOS의 iPhone을 씁니다.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        '앱의 팀으로 Xcode가 서명해 연결된 iPhone이나 iPad에서 앱을 엽니다(무료 Personal Team도 됩니다). 여러 대가 연결되어 있으면 `--device <name>` 옵션으로 이름이나 UDID로 하나를 고릅니다. 기기는 케이블로, 또는 로컬 네트워크로 페어링되어 있으면 네트워크를 통해 개발 서버에 연결됩니다.',
    "Writes the app's Xcode project, `release/<name>-ios/`.": '앱의 Xcode 프로젝트 `release/<name>-ios/`를 작성합니다.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        '연결된 Android 기기나 에뮬레이터에 앱을 설치하고 개발 서버로 엽니다. crossbind는 에뮬레이터를 시작하지 않습니다. 에뮬레이터를 시작하거나 USB 디버깅을 켠 휴대폰을 연결하세요. 여러 대가 연결되어 있으면 `ANDROID_SERIAL`을 설정하세요. Apple 실리콘 Mac에서는 amd64 빌드 이미지가 에뮬레이션으로 실행되므로, 네이티브 코드를 수정한 뒤 앱이 다시 열리기까지 시간이 걸립니다.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'arm64-v8a와 x86_64용으로 앱의 Gradle 프로젝트와 릴리스 `.apk`를 작성하고, 업로드 키가 있으면 `.aab`도 작성합니다.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        '[Android TV 확장](/reference/config/crossbind-config/#android-tv)의 `androidTV({ banner })`가 확장 목록에 있으면 앱의 Android TV용 패키지를 작성합니다.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        '`crossbind build -p ios` 또는 `-p android`가 작성한 프로젝트를 빌드하고, 개발 서버 없이 앱 자체 페이지로 iOS 시뮬레이터, iPhone이나 iPad(`-a device` 사용) 또는 연결된 Android 기기에서 앱을 엽니다. 페이지의 콘솔은 터미널에 표시됩니다.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        '템플릿에는 각각을 위한 npm 스크립트가 있습니다: `npm run dev`, `npm run build:windows`, `npm run dev:android` 등. macOS 앱은 Xcode 명령줄 도구로, iOS 앱은 Xcode로 빌드합니다. Linux, Windows, Android 앱은 기본 러너나 `RUNNER=docker-exec`에서 이 컴퓨터의 crossbind Docker 이미지로 빌드합니다. [원격](/guide/remote-builds/) 러너나 로컬 러너로는 빌드할 수 없습니다.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Android 앱은 이 컴퓨터의 `adb`를 통해 기기에 닿습니다. crossbind는 이를 설치하지 않으므로 macOS에서는 `brew install --cask android-platform-tools`, Debian과 Ubuntu에서는 `sudo apt install adb`로 설치하거나 Android Studio의 것을 쓰세요. Google Play가 설치한 앱처럼 기기에 이미 다른 키로 설치된 앱은 업데이트할 수 없습니다. crossbind는 그 앱을 데이터와 함께 제거하는 `adb uninstall` 명령을 알려 주고, 실행은 사용자에게 맡깁니다.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        '웹사이트도 배포하려면 번들러에서 같은 진입점을 쓰세요. 웹사이트를 제공하려면 `vite`를, 빌드하려면 `vite build`를, 네이티브 앱에는 `crossbind app dev`를 쓰세요. 도구 인수는 `crossbind build -- --mode staging`처럼 `--` 뒤에 전달하세요.',
    'What the app does for the page': '앱이 페이지를 위해 하는 일',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        '페이지는 `@crossbind/extension-app/page`에서 앱 자체의 함수를 가져오고, 앱의 C++는 `<crossbind/extension.h>`의 `invoke()`로 이름을 통해 그 함수에 닿습니다.',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**파일:** 모든 곳에서 열기 및 메시지 대화 상자, 데스크톱에서 저장 대화 상자, 데스크톱 창에 끌어다 놓은 파일의 경로(`drop` 이벤트), 그리고 앱 자체의 데이터, 캐시, 로그 폴더.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**실행되는 곳:** `device`는 페이지가 시작될 때 플랫폼, 아키텍처, 기기가 휴대폰인지 태블릿인지 TV인지 데스크톱인지(`device.formFactor`), 그리고 시스템의 버전을 페이지에 알려 줍니다.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**셸:** 기본 브라우저에서 링크 열기, `shell({ openPath })`가 허용하는 곳에서 기본 앱으로 파일 열기, 폴더에서 파일 보기, 휴지통으로 옮기기.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '데스크톱의 **메뉴, 트레이 아이콘, 알림**. 클릭은 이벤트로 페이지에 전달되며, 앱의 C++가 내보내는 이벤트도 마찬가지입니다.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**링크와 단일 인스턴스:** `app({ urlSchemes })`는 앱 자체의 링크로 앱을 열고, `instance({ single: true })`는 두 번째 실행을 이미 실행 중인 앱에 넘깁니다.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**장치:** `app({ permissions })`가 각각의 사유를 밝히면 카메라, 마이크, 위치가 웹 자체의 API를 통해 페이지에 전달됩니다.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '어느 플랫폼에 무엇이 있는지는 [레퍼런스](/reference/js/app/#the-app-s-functions)에 나와 있습니다.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        '확장은 페이지에 앱의 함수를 더 제공하는 패키지입니다. `crossbind add <package>`가 확장을 설치하고 `crossbind.config.js`에 나열하며, 앱의 호스트가 그 네이티브 코드를 함께 빌드합니다.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        '모든 확장에는 crossbind 자체 확장을 포함해 npm 키워드 [crossbind-extension]({search})이 붙어 있으며, 다른 사람이 게시한 확장은 crossbind가 검토하지 않았습니다. `{create} -- my-extension Extension`으로 직접 확장을 시작할 수 있습니다. 확장을 쓰고 작성하는 방법은 [확장](/guide/using-extensions/)에, crossbind 자체 확장은 [카탈로그]({catalog})에 나와 있습니다.',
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
    'The Apple team that signs an iOS app.': 'iOS 앱에 서명하는 Apple 팀.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "확장의 옵션은 `extensions` 안의 호출에 씁니다. `instance({ single: true })`는 데스크톱 앱을 인스턴스 하나로 유지하고, `shell({ openPath: ['data', 'picked'] })`는 페이지의 `shell.openPath`가 파일을 열 수 있는 곳을, `updater({ url, publicKey })`는 데스크톱 앱이 업데이트를 찾는 곳을 지정합니다.",
    Distribute: '배포',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build`는 데스크톱 앱을 설치하는 파일을 앱 옆에 쓰고, `crossbind upload <store>`는 앱을 빌드해 스토어의 테스터에게 보냅니다. `app-store`는 App Store Connect와 TestFlight로, `google-play`는 Google Play 테스트 트랙으로, `github`는 데스크톱 앱의 설치 프로그램과 업데이트를 GitHub Release 초안으로 보냅니다. 그다음 `crossbind release <store>`가 모두에게 출시합니다. `crossbind add @crossbind/extension-<store>`로 앱에 스토어를 추가합니다. 각 스토어에는 페이지가 있습니다.',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[설치 프로그램과 서명](/guide/installers/): 디스크 이미지, Debian 패키지, 설치 프로그램, 그리고 macOS 또는 Windows 앱에 서명하는 키.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[업데이트](/guide/updates/): 내 키만 서명하는 업데이트로 스스로 업데이트하는 데스크톱 앱과 페이지를 업데이트하는 스토어 앱.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/), [GitHub Releases](/guide/github-releases/): 컴퓨터나 CI에서 각각 명령 하나.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): Linux 앱을 먼저 테스터에게, 그다음 모두에게 출시합니다.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): Quest 앱을 비공개 테스트 채널로, 그다음 Meta의 심사로 보냅니다.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget과 Microsoft Store](/guide/winget-microsoft-store/): 둘 다 GitHub 릴리스에서 Windows 설치 프로그램을 가져갑니다.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        '각 스토어는 [확장](/guide/using-extensions/)이 추가하는 게시자이며, 같은 이름의 내 확장이 crossbind의 것을 대체합니다.',
    Size: '크기',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        '브라우저 엔진이 들어가지 않으므로 앱은 작게 유지됩니다. [샘플 앱의 크기](/guide/performance/#size)를 참고하세요.',
    Limits: '제한',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**빌드 도구로 만든 페이지:** Vite, Rsbuild, Rspack, webpack, Next.js의 정적 내보내기, Rollup, Rolldown, esbuild, Bun. 앱은 페이지를 포함하고 서버를 실행하지 않으므로, Next.js의 동적 라우트처럼 요청마다 렌더링되는 페이지는 쓸 수 없습니다. 데이터를 API에서 가져오는 클라이언트 렌더링 페이지로 만드세요. 배포된 사이트를 그대로 보여 주려면 `@crossbind/extension-page-navigation`을 추가하고, `pageNavigation({ load })`에 사이트의 출처를 나열한 뒤 `location.href`로 여세요. 그 사이트는 앱의 함수에 전혀 닿지 않으며, 웹사이트만 보여 주는 앱은 스토어에서 거절될 수 있습니다([보안](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1, Android 13** 이상. iOS는 arm64만, Android는 arm64-v8a와 x86_64에서 Android System WebView 116 이상이 필요합니다. Android TV 앱은 Android 12부터, 32비트 armeabi-v7a에서도 실행됩니다.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux**에는 WebKitGTK 4.1(릴리스 2.40 이상)이 있는 glibc 시스템이 필요합니다. **Windows**에는 WebView2 Runtime이 필요하며, Windows 11에는 포함되어 있습니다.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**아직 모든 곳에서 확인된 것은 아닙니다:** 실제 Developer ID로 서명하고 공증하기, 클라우드 키 서비스로 Windows 서명하기, Windows 컴퓨터에서 빌드하기, 그리고 Linux와 Windows의 여러 데스크톱 기능. 플랫폼별로 아직 확인되지 않은 것은 [레퍼런스](/reference/app/limits/)에 나와 있습니다.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app)이 템플릿입니다. 페이지, C++, 미리 빌드된 라이브러리와 모든 플랫폼용 스크립트가 있습니다. 전체 레퍼런스: [식별 정보와 창](/reference/app/window/)과 그 뒤의 페이지.',
    Apps: '앱',
    Extensions: '확장',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
