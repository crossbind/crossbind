// The dmg extension's page, its README (extensions/dmg/README.md), in Korean, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Apple이 공증하는 대상이기도 한 macOS 디스크 이미지.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'macOS 빌드는 앱 옆에 앱 이름을 딴 `.dmg`를 작성합니다. 앱과 Applications 링크가 있는 창이며, 사용자가 앱을 그 링크로 끌어다 놓습니다. Developer ID와 App Store Connect 키가 있으면 Apple이 이 디스크 이미지를 공증합니다.',
    Platforms: '플랫폼',
    'macOS.': 'macOS.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `dmg`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['dmg'] }` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "모든 설치 프로그램은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers)에 있으며, `app.installers`는 `['dmg']`처럼 빌드가 실행할 것을 지정합니다.",
};
