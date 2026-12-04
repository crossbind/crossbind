// The msix extension's page, its README (extensions/msix/README.md), in Korean, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Windows 앱의 MSIX 패키지. 서명, 호스팅, 업데이트를 맡는 Microsoft Store용이거나, 앱의 키로 서명해 배포하는 패키지입니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Store용으로는 `crossbind.config.js`의 `app.windows.msix`가, 앱 이름을 "MSIX or PWA app"으로 예약하면 Partner Center의 Product identity 페이지에 표시되는 ID를 지정합니다.',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        '그러면 Windows 빌드가 앱의 폴더 옆에 앱과 아키텍처 이름을 딴 서명되지 않은 `.msix`를 작성하며, Partner Center가 이를 받고 Store가 서명합니다.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        '대신 배포용 패키지는, `app.installers`에 `msix`가 있고 `app.windows.msix`가 없을 때, 앱의 ID를 이름으로 삼고 게시자는 앱 서명 키(`CROSSBIND_WINDOWS_SIGNING_*`)의 인증서에서 가져오며, 그 키로 서명도 합니다. Windows는 그 인증서를 신뢰하는 곳에서 이 패키지를 설치합니다.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        '버전은 `1.2.3.0`처럼 `package.json`의 버전입니다. `1.2.3-beta.1` 같은 프리릴리스는 Store가 정식 릴리스와 구분할 수 없으므로 빌드를 멈춥니다.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        '로고는 `app.icon`에서, URL 스킴과 파일 유형은 `app.urlSchemes`와 `app.fileTypes`에서 옵니다. 앱은 별칭으로서 실행 파일 이름으로도 열립니다.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        '패키지로 설치한 앱은 스스로 업데이트하지 않습니다. 그곳에서 `updater.check()`는 거부되며, Store나 더 새로운 패키지가 앱을 업데이트합니다.',
    Platforms: '플랫폼',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 이상, x64와 arm64.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `msix`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['msix'] }` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '모든 설치 프로그램은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers)에 있습니다.',
};
