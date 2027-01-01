// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Korean, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.': '이 프로젝트의 확장이 선언한 컴퓨터 설정을 확인합니다.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        '이 프로젝트의 확장이 선언한 컴퓨터 설정을 확인합니다. 프로젝트 밖에서는 기본 제공 설정만 쓸 수 있습니다.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        '일반 값에는 `crossbind config set NAME value`를 쓰세요. 시크릿은 값을 생략하고 프롬프트에서 입력하세요. 명령은 시크릿이 저장된 곳을 보여 주며, 목록에는 그 값을 표시하지 않습니다. 파일 설정은 경로를 받습니다.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        '이 프로세스에서 설정을 재정의하려면 `CROSSBIND_` 뒤에 이름을 붙인 변수를 설정하세요. 예를 들어 `CROSSBIND_RUNNER=cloud crossbind build`는 클라우드 러너를 씁니다. 일반 설정은 `~/.crossbind/config.json`에 저장됩니다. 시크릿은 시스템 키체인을 씁니다.',
    'Settings in an app with the store extensions': '스토어 확장이 있는 앱의 설정',
    'Where commands run (crossbind).': '명령이 실행되는 곳(crossbind).',
    'The origin of the cloud service (cloud).': '클라우드 서비스의 출처(cloud).',
    'The cloud token for a CI build (cloud).': 'CI 빌드용 클라우드 토큰(cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'App Store Connect API 키인 .p8 파일(macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        '파일 이름이 AuthKey_<key id>.p8이 아닐 때 그 키의 ID(macos, app-store).',
    "Its issuer's ID (macos, app-store).": '그 발급자 ID(macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).': '설정에 팀이 지정되지 않은 앱에 서명하는 Apple 팀(macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'App Store 밖에서 macOS 앱에 서명하는 Developer ID(macos).',
    'The addresses of your build servers, separated by commas (remote).': '쉼표로 구분한 빌드 서버 주소(remote).',
    'One token per address, in the same order (remote).': '주소마다 하나씩, 같은 순서로 나열한 토큰(remote).',
    'The local WASI SDK folder (wasi).': '로컬 WASI SDK 폴더(wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'jsign이 부르는 이름으로 나타낸, Windows 앱에 서명하는 키의 종류(windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        '그 파일, 또는 클라우드 키 서비스에서의 이름(windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": '그 안에서의 키 이름(windows, msix, nsis).',
    'Its password (windows, msix, nsis).': '그 비밀번호(windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": '키 자체의 비밀번호(windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        '키에 인증서가 없을 때의 인증서(windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        '프로그램이 언제 서명되었는지 증명하는 서버(windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        '릴리스를 보낼 저장소로, package.json의 저장소가 아닐 때 owner/name 형식으로 지정합니다(github).',
    "What writes to the repository's contents (github).": '저장소의 콘텐츠에 쓰는 것(github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        '업로드하는 서비스 계정의 이메일. 그 토큰은 내 gcloud 로그인으로 받습니다(google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).': 'gcloud에 로그인하지 않았을 때 쓰는 그 JSON 키(google-play).',
    'An access token of it, as a CI makes one (google-play).': 'CI가 만드는 것과 같은, 그 계정의 액세스 토큰(google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        '터미널에서 업로드할 때 만들어지는 Google 계정 로그인(google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Partner Center가 아는 Entra ID 애플리케이션의 테넌트(microsoft-store).',
    'Its client id (microsoft-store).': '그 클라이언트 ID(microsoft-store).',
    'Its key (microsoft-store).': '그 키(microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'snap이 등록된 Ubuntu One 계정의 로그인. 터미널에서의 업로드가 만듭니다(snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Meta 계정의 토큰. Meta의 대시보드에서 만들며 터미널에서 업로드할 때 묻습니다(meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Meta의 ovr-platform-util 프로그램. 경로나 PATH에 있는 이름으로 지정합니다(meta-horizon-store).',
    "The key that signs an app's updates (updater).": '앱의 업데이트에 서명하는 키(updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        '페이지 업데이트를 올리는 버킷의 액세스 키 ID입니다(updater).',
    'The secret of that access key (updater).':
        '그 액세스 키의 비밀 값입니다(updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        '스토어용 Android 앱에 서명하는 키의 키 저장소(android-key).',
    "The key's name in it (android-key).": '그 안에서의 키 이름(android-key).',
    'Its password (android-key).': '그 비밀번호(android-key).',
    "The key's own password, where it has one (android-key).": '키 자체의 비밀번호가 있을 때 그 비밀번호(android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Godot 편집기 프로그램. 예: `/Applications/Godot.app/Contents/MacOS/Godot`(godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator. 예: `/Applications/MetaXRSimulator.app`(openxr).',
};
