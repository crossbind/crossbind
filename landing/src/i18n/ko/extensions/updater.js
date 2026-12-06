// The updater extension's page, its README (extensions/updater/README.md), in Korean, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.": '각각 Ed25519 서명으로 확인하는 데스크톱 앱 자체의 업데이트.',
    npm: 'npm',
    Source: '소스',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        '이 명령은 앱의 패키지 관리자로 확장을 설치하고, 업데이트가 나열된 매니페스트의 주소와 이를 검사하는 Ed25519 공개 키와 함께 앱의 `crossbind.config.js`에 나열합니다.',
    Use: '사용',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install`은 `updater.check`가 찾은 버전을 다운로드하고, 서명이 유효하면 설치한 다음 앱을 종료하고 새 버전을 엽니다.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater`가 키 쌍을 만듭니다. 개인 키를 `CROSSBIND_UPDATER_PRIVATE_KEY`에 넣고 빌드하면 각 플랫폼의 업데이트와 서명된 매니페스트를 앱 옆에 씁니다.',
    Platforms: '플랫폼',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux, Windows. Linux 앱은 `tar-gz`가 만든 것으로, Windows 앱은 `nsis`가 만든 것으로 스스로 업데이트합니다. iOS나 Android 앱은 스토어를 통해, MSIX 패키지로 설치한 Windows 앱은 Windows를 통해 업데이트되므로 그곳에서는 `updater.check()`가 거부됩니다.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Microsoft Store와 Mac App Store처럼 빌드가 앱 자체 업데이트를 받지 않는 스토어는 게시하는 빌드에서 업데이터를 뺍니다. GitHub Releases는 업데이터의 url을 읽어, 앱이 최신 릴리스에서 업데이트되지 않을 경우 경고합니다.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '매니페스트와 그 위치는 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates)에 있습니다.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '업데이트를 확인하는 Ed25519와 SHA-512를 제공하는 Monocypher 4.0.3(BSD-2-Clause 또는 CC0-1.0)을 `native/monocypher/`에 담고 있습니다. 출처는 그 README에 있습니다.',
};
