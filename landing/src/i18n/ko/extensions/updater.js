// The updater extension's page, its README (extensions/updater/README.md), in Korean, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.": '각각 Ed25519 서명으로 확인하는 데스크톱 앱 자체의 업데이트.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install`은 `updater.check`가 찾은 버전을 다운로드하고, 서명이 유효하면 설치한 다음 앱을 종료하고 새 버전을 엽니다.',
    Options: '옵션',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater`가 이 기능을 켭니다. `{ url, publicKey }`는 업데이트가 나열된 매니페스트의 주소와 업데이트를 확인하는 Ed25519 공개 키입니다. `npx crossbind app key updater`가 키 쌍을 만들며, `CROSSBIND_UPDATER_PRIVATE_KEY`에 개인 키가 있는 빌드는 플랫폼마다 업데이트와 서명된 매니페스트를 앱 옆에 작성합니다.',
    Platforms: '플랫폼',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux, Windows. Linux 앱은 `tar-gz`가 만든 것으로, Windows 앱은 `nsis`가 만든 것으로 스스로 업데이트합니다. iOS나 Android 앱은 스토어를 통해, MSIX 패키지로 설치한 Windows 앱은 Windows를 통해 업데이트되므로 그곳에서는 `updater.check()`가 거부됩니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`updater` 역할을 맡습니다. `replaces: 'updater'` 선언이 있는 확장이 이 역할을 가져가고, `crossbind.config.js`의 `app: { without: ['updater'] }` 설정으로 이 확장을 뺄 수 있습니다. 업데이트도 함께 빠집니다. `app.updater`가 설정된 상태에서 이 확장을 빼면 빌드가 멈춥니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '매니페스트와 그 위치는 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates)에 있습니다.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '업데이트를 확인하는 Ed25519와 SHA-512를 제공하는 Monocypher 4.0.3(BSD-2-Clause 또는 CC0-1.0)을 `native/monocypher/`에 담고 있습니다. 출처는 그 README에 있습니다.',
};
