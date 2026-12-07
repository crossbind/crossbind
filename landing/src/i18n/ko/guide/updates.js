// The guide's "Updates" page (src/guide/pages/updates.js) in Korean, keyed by its English.
export default {
    Updates: '업데이트',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        '스스로 업데이트하는 데스크톱 앱: 키 쌍, 빌드가 작성하는 서명된 업데이트, 그리고 업데이트를 확인하고 설치하는 페이지 코드.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        '데스크톱 앱은 나만 가진 키로 서명한 업데이트로 `updater({ url })`의 주소에서 스스로 업데이트할 수 있습니다. 빌드는 각 업데이트를 앱 옆에 작성하고, 언제 설치할지는 페이지가 정합니다. iOS와 Android 앱은 스토어를 통해, MSIX 패키지로 설치한 Windows 앱은 Windows를 통해 업데이트되므로 그곳에서 `updater.check()`는 거부됩니다.',
    'The key': '키',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater`는 업데이터를 설치하고 나열하며, `crossbind app key updater`는 키 쌍을 만듭니다. 공개 키는 업데이트 매니페스트의 주소와 함께 그 호출에 적습니다.',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '개인 키는 앱을 빌드하는 곳의 `CROSSBIND_UPDATER_PRIVATE_KEY`에만 두세요. 개인 키를 가진 사람은 누구든 앱이 설치하는 업데이트에 서명할 수 있습니다.',
    'What the build writes': '빌드가 작성하는 것',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        '개인 키가 있으면 `crossbind app build`는 각 데스크톱 앱의 업데이트를 Ed25519로 서명해 앱 옆에 작성합니다.',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '매니페스트 `dist/<name>-<platform>-<arch>.update.json`: `package.json`의 버전, 업데이트 파일, 그 서명.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        '업데이트 파일: macOS에서는 서명되고 공증된 앱인 `dist/<name>-darwin-<arch>.app.zip`, Linux에서는 `tar-gz` 설치 프로그램의 `.tar.gz`, Windows에서는 `nsis` 설치 프로그램의 설치 프로그램입니다. 따라서 `app({ installers })`에 이 둘이 남아 있어야 합니다.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        '`url`이 가리키는 곳에 둘 다 업로드하고, 파일은 매니페스트 옆에 두세요. `{platform}`은 `darwin`, `linux`, `win32` 중 하나이고, `{arch}`는 `x64` 또는 `arm64`입니다. GitHub 릴리스는 그대로 쓸 수 있습니다. [GitHub Releases](/guide/github-releases/#updates)가 이를 업로드하고 주소를 알려 줍니다.',
    'Checking from the page': '페이지에서 확인하기',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        '페이지가 업데이트를 확인하고, 사용자가 동의한 후처럼 원하는 때에 설치합니다. 앱이 스스로 묻는 일은 없습니다.',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()`는 매니페스트의 버전이 앱의 버전보다 새로우면(semver 기준) `{ version }`으로, 그렇지 않으면 `null`로 이행됩니다.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()`은 파일을 다운로드하고, 서명이 앱의 ID, 플랫폼, 아키텍처, 버전, 파일의 SHA-512를 모두 포함할 때만 설치합니다. 그런 다음 앱이 종료되고 새 버전이 열리므로, 필요한 것은 먼저 저장하세요. 설치에 실패하면 Promise가 거부됩니다.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        '확인이나 설치는 한 번에 하나만 실행되며, 그동안 다른 요청은 거부됩니다. 64 KiB를 넘는 매니페스트나 2 GiB를 넘는 파일은 실패합니다.',
    'In development, `check()` works but `install()` replaces nothing.':
        '개발 중에는 `check()`는 동작하지만 `install()`은 아무것도 바꾸지 않습니다.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        '앱의 C++는 `<crossbind/extension.h>`의 `invoke("updater.check", …)`로 같은 함수를 이름으로 호출합니다.',
    'How it installs': '설치 방식',
    "**macOS:** the bundle in the zip takes the app's place, and opens.": '**macOS:** zip 안의 번들이 앱의 자리를 차지하고 열립니다.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** 아카이브 안의 폴더가 앱의 자리를 차지하고, 그 실행 파일이 열립니다.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** 설치 프로그램이 앱이 종료되기를 최대 30초 기다린 후 업데이트를 설치하고 엽니다. 앱이 종료되지 않으면 이전 앱을 다시 엽니다.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'macOS와 Linux에서는 교체가 한 단계로 이루어지며, APFS와 ext4 같은 로컬 파일 시스템이 이를 지원합니다. 네트워크 공유에서는 업데이트가 실패하고 앱은 그대로 남습니다. 앱은 사용자가 바꿀 수 있는 곳에서만 업데이트됩니다. 디스크 이미지나 다운로드 폴더에서 실행한 macOS 앱은 Applications로 옮긴 후에 업데이트되고, Debian 패키지로 설치한 Linux 앱은 패키지 관리자를 통해 업데이트됩니다.',
    'Who an update comes from': '업데이트를 보낸 사람',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        '플랫폼용으로 서명한 앱은 자기 서명자의 업데이트만 받아들이므로, 업데이터 키만으로는 다른 것을 설치할 수 없습니다.',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** zip 안의 번들은 앱 자체의 서명이 밝히는 요구 사항을 충족해야 합니다. Developer ID라면 그 요구 사항에 식별자와 팀이 들어 있습니다.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** 설치 프로그램에는 Windows가 신뢰하는 Authenticode 서명이 있어야 하며, 그 인증서의 일반 이름이 앱의 것과 같아야 합니다. 일반 이름은 이름일 뿐입니다. Windows가 신뢰하는 어떤 기관이든 그 이름을 가진 것으로 확인한 사람에게 인증서를 발급할 수 있으며, Windows는 이에 대해 폐기 여부를 확인하지 않습니다.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        '갱신한 인증서는 팀과 일반 이름을 유지하므로 그 업데이트도 설치됩니다. 애드혹 서명했거나 서명하지 않은 앱과 Linux 앱은 키가 서명한 모든 업데이트를 받아들입니다. 자체 서명 인증서처럼 Windows가 신뢰하지 않는 인증서로 서명한 Windows 앱은 업데이트를 설치하지 않고 그 이유를 알려 줍니다.',
    'What the build checks': '빌드가 확인하는 것',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`url`이 https(localhost에서는 http)이고 매니페스트를 가리키며, 공개 키가 유효하고, `package.json`의 버전이 semver이며, 개인 키가 공개 키의 짝이어야 `crossbind app build`가 컴파일을 시작합니다.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        '이 모든 일은 [updater](/extensions/updater/) 확장이 합니다. 데스크톱 앱은 설정이 이 확장을 나열한 경우에만 이 확장을 갖습니다. 전체 레퍼런스: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
