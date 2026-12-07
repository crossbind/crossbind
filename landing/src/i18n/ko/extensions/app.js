// The app extension's page, its README (extensions/app/README.md), in Korean, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        '앱 호스트: 프로젝트의 페이지는 시스템 웹뷰에서, 바인딩은 Hermes에서 네이티브로 실행해 macOS, Linux, Windows, iOS, Android용 앱으로 만듭니다.',
    npm: 'npm',
    Source: '소스',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "이 명령은 앱의 패키지 관리자로 설치하고 앱의 `crossbind.config.js`에 `app()`을 나열합니다. 그 옵션이 앱의 설정입니다. `target: { runtimeEnv: 'app' }`이 프로젝트를 앱으로 만듭니다.",
    Use: '사용',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev`는 도구의 개발 서버에서 앱을 열고, `crossbind app build`는 이 컴퓨터나 `-p`가 지정한 플랫폼용으로 빌드합니다. macOS, Linux, Windows 앱, iOS용 Xcode 프로젝트, Android APK입니다. 페이지는 앱 고유의 함수와 이벤트를 위해 `crossbind/app`을 가져옵니다.',
    Options: '옵션',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })`은 앱의 설정을 받으며 모두 선택 사항입니다. 이름, ID, 아이콘, 창, 앱을 여는 링크와 파일, 기기 사용에 대해 밝히는 이유, 설치 프로그램과 스토어입니다. 각각은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md)에 있습니다.',
    Platforms: '플랫폼',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS, Android. `links`, `files` 같은 자체 확장이 함께 들어 있습니다.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        '`third_party/`에 webview/webview(MIT), JSI의 `jsi.cpp`(MIT), WebView2 SDK의 라이선스(BSD-3-Clause)를 담고 있습니다. 앱은 Hermes(MIT)를 링크하며, 이는 React Native가 배포하는 릴리스이고 Linux와 Windows에서는 고정된 소스에서 빌드합니다.',
};
