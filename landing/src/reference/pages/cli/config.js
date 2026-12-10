export default {
    slug: 'cli/config',
    title: 'crossbind config',
    label: 'config',
    description: 'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.',
    lede: '`crossbind config` reads and writes this machine\'s settings, in `~/.crossbind/config.json`.',
    blocks: [
        {
            type: 'entries',
            items: [
                {
                    name: '`config get <key>`',
                    text: 'Prints the value and default of `<key>` and of every key whose name contains it.',
                },
                {
                    name: '`config set <key> <value>`',
                    text: 'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.',
                },
                { name: '`config delete <key>`', text: 'Removes a key, so its default applies again.' },
                {
                    name: '`config list [-t, --type all|system|project]`',
                    text: 'Prints the machine settings (`system`, the default). `all` adds the project\'s resolved configuration and `project` prints only that, so both need a project.',
                },
                { name: '`config keys`', text: 'Lists every key with its description and default.' },
            ],
        },
        { type: 'p', text: 'The keys:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`RUNNER`',
                    text: 'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.',
                    default: '`DOCKER_RUN`',
                },
                {
                    name: '`REMOTE_URL`, `REMOTE_URL_WEB`, `REMOTE_URL_ANDROID`, `REMOTE_URL_LINUX`, `REMOTE_URL_WINDOWS`',
                    text: 'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.',
                },
                {
                    name: '`CLOUD_URL`',
                    text: 'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.',
                    default: '`https://api.crossbind.dev`',
                },
                {
                    name: '`XCODE_DEVELOPMENT_TEAM`',
                    text: 'The Xcode development team iOS builds sign with.',
                },
                {
                    name: '`ANDROID_KEYSTORE`, `ANDROID_KEY_ALIAS`',
                    text: 'This machine\'s upload key, which signs an Android app\'s release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.',
                },
                {
                    name: '`GOOGLE_PLAY_SERVICE_ACCOUNT`',
                    text: 'The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine\'s `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
                },
                {
                    name: '`GOOGLE_PLAY_KEY`',
                    text: 'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.',
                },
                {
                    name: '`APPLE_API_KEY`',
                    text: 'The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode\'s account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key\'s own text. Environment: `CROSSBIND_APPLE_API_KEY`.',
                },
                {
                    name: '`APPLE_API_KEY_ID`, `APPLE_API_ISSUER`',
                    text: 'The key\'s ID, which the file\'s name gives where it is App Store Connect\'s `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.',
                },
                {
                    name: '`WASI_SDK_PATH`',
                    text: 'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.',
                },
                {
                    name: '`DOCKER_REGISTRY_MIRROR`',
                    text: 'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.',
                },
                {
                    name: '`DOCKER_IMAGE_WEB`, `DOCKER_IMAGE_ANDROID`, `DOCKER_IMAGE_ANDROID_APP`, `DOCKER_IMAGE_LINUX`, `DOCKER_IMAGE_WINDOWS`',
                    text: 'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.',
                },
            ],
        },
        {
            type: 'p',
            text: 'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.',
        },
    ],
};
