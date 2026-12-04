// The zip extension's page, its README (extensions/zip/README.md), in Korean, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.': '설치 프로그램을 쓰지 않는 사람을 위한 Windows zip.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Windows 빌드는 앱의 폴더 옆에 서명된 앱의 `.zip`을 작성합니다. 시스템에는 아무것도 등록하지 않습니다.',
    Platforms: '플랫폼',
    'Windows, x64 and arm64.': 'Windows, x64와 arm64.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `zip`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['zip'] }` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "모든 설치 프로그램은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers)에 있으며, `app.installers`는 `['dmg']`처럼 빌드가 실행할 것을 지정합니다.",
};
