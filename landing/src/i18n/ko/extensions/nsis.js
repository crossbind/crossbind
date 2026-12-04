// The nsis extension's page, its README (extensions/nsis/README.md), in Korean, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.': 'Windows 앱이 스스로 업데이트할 때 쓰는 Windows 설치 프로그램.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Windows 빌드는 앱의 폴더 옆에 앱 이름을 딴 `-setup.exe`를 작성합니다. 이 프로그램은 시작 메뉴 바로 가기, URL 스킴과 파일 유형, 제거 프로그램과 함께 현재 사용자용으로 앱을 설치하며, 설정은 `package.json`의 `author`를 게시자로 하여 앱을 나열합니다. 환경 변수에 서명 키가 있으면 설치 프로그램과 제거 프로그램이 서명됩니다. `app.updater`가 있는 Windows 앱은 이 프로그램으로 스스로 업데이트합니다.',
    Platforms: '플랫폼',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'NSIS 3.11의 라이선스(zlib, System 플러그인은 MIT)를 `third_party/nsis/`에 담고 있습니다. 설치 프로그램에 NSIS의 스텁과 플러그인이 들어 있기 때문입니다. 출처는 그 README에 있습니다.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `nsis`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['nsis'] }` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "모든 설치 프로그램은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers)에 있으며, `app.installers`는 `['dmg']`처럼 빌드가 실행할 것을 지정합니다.",
};
