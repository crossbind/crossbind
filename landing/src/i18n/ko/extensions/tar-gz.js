// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Korean, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.': 'Linux 앱이 스스로 업데이트할 때 쓰는 Linux 아카이브.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Linux 빌드는 앱의 폴더 옆에 앱 이름을 딴 `.tar.gz`를 작성합니다. 사용자가 쓸 수 있는 곳이면 어디든 압축을 풀 수 있고 아무것도 등록하지 않는 앱입니다. `app.updater`가 있는 Linux 앱은 이 아카이브로 스스로 업데이트합니다.',
    Platforms: '플랫폼',
    'Linux, x64 and arm64.': 'Linux, x64와 arm64.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "설치 프로그램을 가진, 이름이 `tar-gz`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['tar-gz'] }` 설정으로 이 확장을 뺄 수 있습니다. 설치 프로그램이 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "모든 설치 프로그램은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers)에 있으며, `app.installers`는 `['dmg']`처럼 빌드가 실행할 것을 지정합니다.",
};
