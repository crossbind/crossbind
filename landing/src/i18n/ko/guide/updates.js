// The guide's "Updates" page (src/guide/pages/updates.js) in Korean, keyed by its English.
export default {
    Updates: '업데이트',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        '내 키만 서명하는 업데이트로 데스크톱 앱 전체를, 또는 스토어에서 받은 앱의 페이지를 업데이트합니다.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        '데스크톱 앱은 나만 가진 키로 서명한 업데이트로 `updater({ url })`의 주소에서 스스로 업데이트할 수 있습니다. 빌드는 각 업데이트를 앱 옆에 작성하고, 언제 설치할지는 페이지가 정합니다. 스토어에서 받은 앱은 스토어를 통해 업데이트되지만, 그 사이에 내 서버에서 [새 페이지를 받을](/guide/updates/#page-updates) 수 있습니다.',
    'The key': '키',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater`는 업데이터를 설치하고 나열하며, `crossbind key create updater`는 키 쌍을 만듭니다. 공개 키는 업데이트 매니페스트의 주소와 함께 그 호출에 적습니다.',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '개인 키는 앱을 빌드하는 곳의 `CROSSBIND_UPDATER_PRIVATE_KEY`에만 두세요. 개인 키를 가진 사람은 누구든 앱이 설치하는 업데이트에 서명할 수 있습니다.',
    'What the build writes': '빌드가 작성하는 것',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        '개인 키가 있으면 `crossbind build`는 각 데스크톱 앱의 업데이트를 Ed25519로 서명해 앱 옆에 작성합니다.',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '매니페스트 `release/<name>-<platform>-<arch>.update.json`: `package.json`의 버전, 업데이트 파일, 그 서명.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        '업데이트 파일: macOS에서는 서명되고 공증된 앱인 `release/<name>-darwin-<arch>.app.zip`, Linux에서는 `tar-gz` 설치 프로그램의 `.tar.gz`, Windows에서는 `nsis` 설치 프로그램의 설치 파일입니다. 이 패키저는 `without`에 넣지 마세요.',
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
    'Updating the page of a store app': '스토어 앱의 페이지 업데이트하기',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'App Store, Google Play 또는 다른 스토어에서 받은 앱은 스토어에 새 버전을 올리지 않아도 내 서버에서 새 페이지를 받을 수 있습니다. HTML, CSS, JavaScript와 그 옆의 파일이 여기에 해당합니다. C++, 확장, 확장의 옵션은 스토어가 설치한 그대로입니다. `pageUrl`이 없는 앱은 업데이트를 전혀 묻지 않으므로, 앱을 스토어에 보내기 전에 호출에 추가하세요.',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        '스토어 밖에 데스크톱 버전이 없는 앱에는 `url`이 필요 없습니다. 페이지에서는 화면이 그려지고 C++ 호출이 응답하면 `updater.ready()`를 호출한 다음 업데이트를 찾으세요.',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()`는 업데이트를 유지합니다. 업데이트의 페이지가 사용자 앞에서 10초 안에, 또는 세 번 시작하는 동안 이 함수를 호출하지 않으면 앱은 이전 페이지로 돌아가고 그 버전을 다시 설치하지 않습니다.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false`는 앱을 다음에 시작할 때부터 새 페이지를 표시합니다. 이 옵션이 없으면 모든 창이 새 페이지를 바로 표시하므로 필요한 내용을 먼저 저장하세요.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        '업데이트를 보내려면 `package.json`의 버전을 올리고, 비공개 키를 설정한 상태로 플랫폼마다 페이지를 빌드한 다음, `release/updates/`의 내용을 `pageUrl`이 가리키는 곳에 업로드하세요. `.page-update` 파일은 마지막에 올립니다.',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "`pageUrl`이 Cloudflare R2의 버킷을 보여 준다면 `crossbind updater upload`가 업로드를 맡습니다. `updater()`에 버킷을 `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`처럼 지정하고, 액세스 키는 `crossbind config set UPDATER_ACCESS_KEY_ID`와 `crossbind config set UPDATER_SECRET_ACCESS_KEY`로 저장하세요.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        '스토어에 보내는 버전마다 똑같이 하면 그 주소가 첫날부터 응답합니다. C++, 확장 또는 crossbind를 변경한 뒤에는 이미 배포된 앱이 업데이트를 받지 않으며 명령이 이를 알려 줍니다. 그런 변경은 스토어를 통해 보내세요.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        '수정, 문구, 작은 변경에 사용하세요. Apple의 App Review Guideline 2.5.2는 앱의 기능을 추가하거나 바꾸는 코드를 앱이 다운로드하는 것을 허용하지 않으므로 새 기능은 스토어를 통해 보냅니다. 파일, 제한, 업데이트가 맞는 앱은 [페이지 업데이트](/reference/app/updates/#page-updates)에서 설명합니다.',
    'What the build checks': '빌드가 확인하는 것',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`url`이 https(localhost에서는 http)이고 매니페스트를 가리키며, 공개 키가 유효하고, `package.json`의 버전이 semver이며, 개인 키가 공개 키의 짝이어야 `crossbind build`가 컴파일을 시작합니다.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        '이 모든 일은 [updater](/extensions/updater/) 확장이 합니다. 앱은 설정이 이 확장을 나열한 경우에만 이 확장을 갖습니다. 전체 레퍼런스: [업데이트](/reference/app/updates/).',
};
