import { DEFAULT_CLOUD_URL } from '@crossbind/core-account';

const systemKeys = {
    XCODE_DEVELOPMENT_TEAM: {
        description: 'The unique identifier of the development team used for code signing and app distribution in Xcode.',
        default: '',
    },
    ANDROID_KEYSTORE: {
        description: "This machine's upload key, which signs an Android app's release and its bundle for Google Play; crossbind app key upload sets it. The CROSSBIND_ANDROID_KEYSTORE environment variable overrides it.",
        default: '',
    },
    ANDROID_KEY_ALIAS: {
        description: 'The alias of the upload key in ANDROID_KEYSTORE. The CROSSBIND_ANDROID_KEY_ALIAS environment variable overrides it.',
        default: '',
    },
    GOOGLE_PLAY_SERVICE_ACCOUNT: {
        description: "The e-mail of the service account crossbind app upload uploads to Google Play as, through this machine's gcloud login, so no key of it exists. The CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT environment variable overrides it.",
        default: '',
    },
    GOOGLE_PLAY_KEY: {
        description: 'The JSON key of the service account crossbind app upload uploads to Google Play as, where gcloud is not, as in CI. The CROSSBIND_GOOGLE_PLAY_KEY environment variable overrides it.',
        default: '',
    },
    APPLE_API_KEY: {
        description: "The .p8 file of the App Store Connect API key with which crossbind app store --send and crossbind app release reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app: its path, which crossbind config set keeps whole, and never the key's own text. The CROSSBIND_APPLE_API_KEY environment variable overrides it.",
        default: '',
        isFile: true,
    },
    APPLE_API_KEY_ID: {
        description: "The ID of the API key in APPLE_API_KEY, which its file's name gives where it keeps App Store Connect's AuthKey_<key id>.p8. The CROSSBIND_APPLE_API_KEY_ID environment variable overrides it.",
        default: '',
    },
    APPLE_API_ISSUER: {
        description: 'The issuer ID of the API key in APPLE_API_KEY, which App Store Connect shows above its keys. The CROSSBIND_APPLE_API_ISSUER environment variable overrides it.',
        default: '',
    },
    RUNNER: {
        description: 'Choose docker, docker-exec, local, remote or cloud. CROSSBIND_RUNNER overrides this setting.',
        options: ['DOCKER_RUN', 'DOCKER_EXEC', 'LOCAL', 'REMOTE', 'docker', 'docker-exec', 'local', 'remote', 'cloud'],
        default: 'DOCKER_RUN',
    },
    REMOTE_URL: {
        description: 'With RUNNER=remote, list the server addresses separated by commas. Give CROSSBIND_REMOTE_TOKEN one token for each address in the same order. CROSSBIND_REMOTE_URL overrides the addresses.',
        default: '',
    },
    REMOTE_URL_WEB: {
        description: 'Under RUNNER=REMOTE, the runner of the web image: wasm builds, wasi builds and the bridge steps of every platform but android. Token: CROSSBIND_TOKEN_WEB. The CROSSBIND_REMOTE_URL_WEB environment variable overrides it.',
        default: '',
    },
    REMOTE_URL_ANDROID: {
        description: 'Under RUNNER=REMOTE, the runner of the android image. Token: CROSSBIND_TOKEN_ANDROID. The CROSSBIND_REMOTE_URL_ANDROID environment variable overrides it.',
        default: '',
    },
    REMOTE_URL_LINUX: {
        description: 'Under RUNNER=REMOTE, the runner of the linux image (linux and linuxmusl builds). Token: CROSSBIND_TOKEN_LINUX. The CROSSBIND_REMOTE_URL_LINUX environment variable overrides it.',
        default: '',
    },
    REMOTE_URL_WINDOWS: {
        description: 'Under RUNNER=REMOTE, the runner of the windows image (win32 builds). Token: CROSSBIND_TOKEN_WINDOWS. The CROSSBIND_REMOTE_URL_WINDOWS environment variable overrides it.',
        default: '',
    },
    CLOUD_URL: {
        description: 'The crossbind cloud that crossbind login, logout and usage talk to. The CROSSBIND_CLOUD_URL environment variable overrides it.',
        default: DEFAULT_CLOUD_URL,
    },
    WASI_SDK_PATH: {
        description: 'Path to an extracted wasi-sdk (>= 34, wasm32-wasip3 sysroot) that platform:\'wasi\' builds use under RUNNER=LOCAL; the other runners use the sdk in the image. The CROSSBIND_WASI_SDK_PATH environment variable overrides it.',
        default: '',
    },
    DOCKER_REGISTRY_MIRROR: {
        description: 'Registry prefix to pull the build images from, e.g. registry.example.dev/crossbind. crossbind appends the release digest itself, so reproducibility is preserved. The CROSSBIND_REGISTRY_MIRROR environment variable overrides it.',
        default: '',
    },
    DOCKER_IMAGE_WEB: {
        description: 'Image reference used for wasm and wasi builds instead of the pinned one. A reference without the release digest disables the reproducibility guarantee. The CROSSBIND_IMAGE_WEB environment variable overrides it.',
        default: '',
    },
    DOCKER_IMAGE_ANDROID: {
        description: 'Image reference used for android builds instead of the pinned one. A reference without the release digest disables the reproducibility guarantee. The CROSSBIND_IMAGE_ANDROID environment variable overrides it.',
        default: '',
    },
    DOCKER_IMAGE_ANDROID_APP: {
        description: 'Image reference used for Android apps instead of the pinned one. A reference without the release digest disables the reproducibility guarantee. The CROSSBIND_IMAGE_ANDROID_APP environment variable overrides it.',
        default: '',
    },
    DOCKER_IMAGE_LINUX: {
        description: 'Image reference used for linux (Node.js addon) builds instead of the pinned one. A reference without the release digest disables the reproducibility guarantee. The CROSSBIND_IMAGE_LINUX environment variable overrides it.',
        default: '',
    },
    DOCKER_IMAGE_WINDOWS: {
        description: 'Image reference used for win32 (Node.js addon) builds instead of the pinned one. A reference without the release digest disables the reproducibility guarantee. The CROSSBIND_IMAGE_WINDOWS environment variable overrides it.',
        default: '',
    },
};

export default systemKeys;

// Read as LOCAL, a runner crossbind does not know would run recipes and build scripts on the host.
export function assertRunner(runner, name = 'RUNNER') {
    if (!systemKeys.RUNNER.options.includes(runner)) {
        throw new Error(`crossbind: the runner ${runner} is invalid; ${name} is one of ${systemKeys.RUNNER.options.join(', ')}.`);
    }
    return ({ docker: 'DOCKER_RUN', 'docker-exec': 'DOCKER_EXEC', local: 'LOCAL', remote: 'REMOTE', cloud: 'REMOTE' })[runner] ?? runner;
}
