// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Korean, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        '~/.crossbind/config.json의 컴퓨터 설정을 읽고 쓰며, 모든 키를 나열합니다.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config`는 `~/.crossbind/config.json`에 있는 이 컴퓨터의 설정을 읽고 씁니다.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '`<key>`와, 이름에 그것이 포함된 모든 키의 값과 기본값을 출력합니다.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '`~/.crossbind/config.json`에 키를 설정합니다. 알 수 없는 키는 거부됩니다.',
    'Removes a key, so its default applies again.': '키를 제거해 기본값이 다시 적용되게 합니다.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        '컴퓨터 설정(`system`, 기본값)을 출력합니다. `all`은 프로젝트의 해석된 설정을 더하고 `project`는 그것만 출력하므로, 둘 다 프로젝트가 필요합니다.',
    'Lists every key with its description and default.': '모든 키를 설명 및 기본값과 함께 나열합니다.',
    'The keys:': '키:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        '툴체인 단계가 실행되는 곳: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL`, `REMOTE`. 환경 변수: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE`용 러너 주소. 환경 변수: 같은 이름에 `CROSSBIND_` 접두사.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        '계정 명령과 클라우드 빌드가 쓰는 crossbind cloud. 환경 변수: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'iOS 빌드가 서명에 쓰는 Xcode 개발 팀.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Android 앱의 릴리스와 Google Play용 번들에 서명하는 이 컴퓨터의 업로드 키와, 키 저장소 안의 그 별칭. `crossbind app key upload`가 둘 다 설정합니다. 환경 변수: `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        '`crossbind app upload`가 이 컴퓨터의 `gcloud` 로그인을 통해 Google Play에 업로드할 때 쓰는 서비스 계정의 이메일. 따라서 그 계정의 키는 존재하지 않습니다. 환경 변수: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'CI처럼 `gcloud`가 없는 곳에서 쓰는 그 서비스 계정의 JSON 키. 환경 변수: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        '`crossbind app store --send`와 `crossbind app release`가 App Store Connect에 접근하고, 업로드가 Xcode 계정 대신 App Store Connect로 가며, Apple이 macOS 앱을 공증할 때 쓰는 App Store Connect API 키의 `.p8` 파일 경로. `crossbind config set`은 경로를 그대로 보관하며, 키 자체의 텍스트는 절대 보관하지 않습니다. 환경 변수: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        '키의 ID(파일 이름이 App Store Connect의 `AuthKey_<key id>.p8`이면 파일 이름에서 알 수 있음)와, App Store Connect가 키 목록 위에 표시하는 발급자 ID. 환경 변수: `CROSSBIND_APPLE_API_KEY_ID`, `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '`RUNNER=LOCAL`에서 WASI 빌드에 쓰는 로컬 wasi-sdk(34 이상). 환경 변수: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '고정된 이미지를 가져올 레지스트리 접두사. 릴리스 다이제스트는 유지됩니다. 환경 변수: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '고정된 이미지 대신 쓸 이미지. 릴리스 다이제스트가 없으면 빌드를 더 이상 재현할 수 없습니다. 환경 변수: `CROSSBIND_IMAGE_WEB` 등.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        '러너 토큰은 키가 아닙니다. `CROSSBIND_TOKEN`과 `CROSSBIND_TOKEN_<IMAGE>`는 환경 변수에서만 옵니다.',
};
