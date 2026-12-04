// The github extension's page, its README (extensions/github/README.md), in Korean, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.": '데스크톱 앱의 설치 파일과 업데이트를 GitHub 릴리스에 올립니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        '업로드는 데스크톱 앱을 빌드하고, `package.json`이 주는 버전의 초안 GitHub 릴리스에 설치 파일을, `app.updater`가 있으면 업데이트와 그 매니페스트도 올립니다. release는 빌드 없이 초안을 공개합니다.',
    Platforms: '플랫폼',
    'macOS, Linux and Windows apps.': 'macOS, Linux, Windows 앱.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "게시자를 가진, 이름이 `github`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['github'] }` 설정으로 이 확장을 뺄 수 있습니다. 게시자가 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '필요한 토큰과 `app.updater.url`이 가리킬 주소는 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases)에 있습니다.',
};
