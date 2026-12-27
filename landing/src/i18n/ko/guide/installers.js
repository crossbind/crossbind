// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Korean, keyed by its English.
export default {
    'Installers and signing': '설치 프로그램과 서명',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        '데스크톱 앱 빌드가 작성하는 디스크 이미지, Debian 패키지, 설치 프로그램, 아카이브, 그리고 macOS 또는 Windows 앱에 서명하는 키.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build`는 데스크톱 앱 옆에 설치 파일을 작성합니다. macOS에서는 디스크 이미지, Linux에서는 Debian 패키지, tar.gz, 그리고 요청하면 snap, Windows에서는 설치 프로그램, zip, 그리고 요청하면 MSIX 패키지입니다. 환경 변수의 키가 macOS와 Windows 앱에 서명합니다. 키가 없어도 앱은 빌드되며, 빌드는 사용자가 무엇을 보게 될지 경고합니다.',
    'What each platform gets': '플랫폼별로 받는 것',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: 앱과 Applications 링크가 나란히 있는 디스크 이미지. 사용자가 앱을 그곳으로 끌어다 놓습니다.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: 앱을 `/usr/lib/<package>`에, 명령을 `/usr/bin`에, 항목과 아이콘을 메뉴에 넣는 Debian 패키지.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: 앱의 폴더. 사용자가 쓸 수 있는 곳이면 어디든 압축을 풀 수 있습니다.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: Snap Store용 snap입니다. `extensions`에 [`snap()`](/extensions/snap/)을 나열한 경우에만 만듭니다.',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: 관리자 권한 없이 현재 사용자용으로 `%LOCALAPPDATA%\\Programs\\<app name>`에 앱을 설치하는 설치 프로그램.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.": '`release/<name>-win32-<arch>.zip`: 서명된 앱의 폴더.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: 요청할 때만 만드는 MSIX 패키지. `msix({ name, publisher, publisherDisplayName })`가 있으면 [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store)가 앱에 부여하는 ID를 담고, Store가 서명하므로 서명하지 않은 채로 둡니다. `extensions`에 `msix()`가 있으면 배포용으로 앱의 키로 서명합니다.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Debian 패키지**는 WebKitGTK 4.1(2.40 이상), GTK 3, 그리고 확장이 `linux.depends`에 지정하는 패키지에 의존하며, `apt install ./<name>-linux-<arch>.deb`가 이를 함께 설치합니다. 패키지 이름은 `name`을 소문자로 바꾸고 밑줄을 하이픈으로 바꾼 것이며, 관리자와 설명은 `package.json`의 `author`와 `description`에서 옵니다. 서명되지 않습니다. apt는 패키지가 아니라 저장소를 확인합니다.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**설치 프로그램**은 앱을 시작 메뉴와 설정의 앱 목록에 추가하며, 그곳의 제거는 앱을 지우고 데이터는 남깁니다. WebView2 Runtime이 없으면 Microsoft의 설치 프로그램을 다운로드해 Microsoft의 서명을 확인한 후 실행합니다. 앱이 실행 중이면 업데이트나 제거가 먼저 앱을 닫으라고 요청합니다. `/S`는 창 없이 설치합니다.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz와 zip**은 앱의 링크 스킴도 메뉴 항목도 등록하지 않습니다.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        '패키지, 바로 가기, 폴더는 앱의 이름을 따르므로, Debian 이름을 만들 수 없는 `name`이나 `< > : / | ? *` 중 하나가 들어 있거나 끝이 공백 또는 마침표인 앱 이름이면 `crossbind build`가 컴파일하기 전에 멈춥니다.',
    'Choosing installers': '설치 프로그램 고르기',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        '빌드는 해당 플랫폼의 모든 설치 프로그램을 실행하며, 건너뛸 것은 `without`에 나열합니다.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        '이렇게 하면 디스크 이미지와 Debian 패키지만 배포됩니다. 업데이터가 나열되어 있으면 Linux용 `tar-gz`와 Windows용 `nsis`를 남겨 두세요. 앱의 [업데이트](/guide/updates/)를 실어 나르는 것이 이 둘입니다. 각 설치 프로그램은 [확장](/guide/using-extensions/)이므로, 직접 만든 확장으로 AppImage 같은 형식을 추가할 수 있습니다.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        '설치 프로그램과 MSIX 패키지에는 위처럼 `app({ id })`로 설정하는 앱의 ID가 필요합니다. 템플릿으로 만든 새 앱에는 ID가 있습니다. ID가 없으면 빌드는 설치 프로그램을 빼고 이를 알려 주며, `extensions`에 `msix()`가 나열되어 있으면 멈춥니다.',
    'Signing a macOS app': 'macOS 앱 서명하기',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        '키가 없으면 빌드는 macOS 앱에 애드혹 서명을 하며, 앱은 빌드한 Mac에서만 열립니다. Developer ID 인증서가 있으면 빌드는 강화된 런타임으로 앱에 서명합니다. App Store Connect API 키도 있으면 Apple이 앱을 공증하고, 빌드는 디스크 이미지를 만들기 전에 티켓을 앱에 붙이므로(staple) 앱이 오프라인에서도 모든 Mac에서 열립니다. 디스크 이미지 자체는 서명하지 않은 채로 둡니다.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        '키체인에 있는 코드 서명 인증서. `Developer ID Application: <name> (<team>)`처럼 이름이나 해시로 지정합니다.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'App Store Connect가 한 번만 주는 API 키의 `.p8` 파일, 또는 CI 시크릿이 담는 형태의 그 텍스트.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        '키의 ID. 파일이 App Store Connect가 붙인 이름 `AuthKey_<key id>.p8`을 유지하는 동안은 필요 없습니다.',
    "The issuer ID of the key's team.": '키가 속한 팀의 발급자 ID.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        '내 Mac에서는 `crossbind config set APPLE_API_KEY <its .p8 file>`과 `crossbind config set APPLE_API_ISSUER <its issuer ID>`로 키를 `~/.crossbind/config.json`에 보관합니다. 이 파일은 키 자체의 텍스트가 아니라 파일 경로만 받으며, 환경 변수가 설정한 값이 각각에 우선합니다.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'API 키는 [App Store](/guide/app-store/) 업로드에도 쓰이므로 그것만으로는 아무것도 서명하지 않습니다. 인증서가 없으면 앱은 애드혹 서명됩니다. 키체인에 인증서가 없거나, 갱신 후처럼 두 인증서의 이름이 같으면 빌드가 컴파일하기 전에 멈춥니다.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        '공증에는 몇 분이 걸립니다. 빌드는 두 시간 후에 포기하며, 거부되면 Apple의 로그와 함께 멈춥니다. 서명했지만 공증하지 않은 앱은 사용자가 시스템 설정에서 허용해야 다른 Mac에서 열립니다.',
    'Signing a Windows app': 'Windows 앱 서명하기',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        '키가 없으면 Windows 앱과 설치 프로그램은 서명되지 않으므로, 다운로드 후 SmartScreen이 경고합니다. 환경 변수에 키가 있으면 빌드가 jsign으로 앱, 설치 프로그램, 제거 프로그램에 타임스탬프와 함께 Authenticode 서명을 합니다.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        '키는 jsign이 받는 것이면 무엇이든 됩니다. 클라우드 키 서비스(Azure Artifact Signing, 이전 이름 Trusted Signing, Azure Key Vault, AWS 또는 Google Cloud KMS, SSL.com eSigner)나 PKCS#12 파일입니다. 키 파일은 읽기 전용으로 컨테이너에 전달되며, 비밀번호는 명령줄에 절대 나타나지 않습니다.',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        '`TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER`, `PKCS12` 같은 jsign의 저장소 유형.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.": '키 저장소: 서비스의 엔드포인트나 이름, 또는 PKCS#12 파일.',
    "The key's name in it.": '저장소 안의 키 이름.',
    "Its password, or the service's access token.": '저장소의 비밀번호, 또는 서비스의 액세스 토큰.',
    "The key's password, where it is not the store's.": '저장소와 다를 경우 키의 비밀번호.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        '인증서 체인 없이 오는 클라우드 키를 위한 `.p7b` 파일 형태의 인증서 체인.',
    'The timestamp server.': '타임스탬프 서버.',
    'With Azure Artifact Signing, for example:': '예를 들어 Azure Artifact Signing에서는 다음과 같습니다.',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        '하드웨어 토큰으로는 서명할 수 없습니다. 컨테이너가 그 토큰에 닿지 못합니다. SmartScreen은 다운로드가 평판을 쌓으면서 인증서를 신뢰하므로, 새 인증서의 첫 다운로드는 여전히 경고할 수 있습니다.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        '전체 레퍼런스: [설치 프로그램과 서명](/reference/app/installers/).',
};
