// The deb extension's page, its README (extensions/deb/README.md), in Korean, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.': '의존성이 WebKitGTK를 가져오는 Linux용 Debian 패키지.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Linux 빌드는 앱의 폴더 옆에 앱 이름을 딴 `.deb`를 작성합니다. 그 의존성이 앱이 실행되는 WebKitGTK와 GTK, 그리고 확장이 나열하는 것을 가져옵니다.',
    Platforms: '플랫폼',
    'Linux, x64 and arm64.': 'Linux, x64와 arm64.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `deb`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['deb'] }` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "모든 설치 프로그램은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers)에 있으며, `app.installers`는 `['dmg']`처럼 빌드가 실행할 것을 지정합니다.",
};
