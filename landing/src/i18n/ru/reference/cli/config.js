// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Russian, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Читает и записывает настройки машины в ~/.crossbind/config.json и перечисляет все ключи.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` читает и записывает настройки этой машины в `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Выводит значение и значение по умолчанию `<key>` и всех ключей, в имени которых он содержится.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Задаёт ключ в `~/.crossbind/config.json`. Неизвестный ключ отклоняется.',
    'Removes a key, so its default applies again.': 'Удаляет ключ, чтобы снова действовало его значение по умолчанию.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Выводит настройки машины (`system`, по умолчанию). `all` добавляет разрешённую конфигурацию проекта, а `project` выводит только её, поэтому обоим нужен проект.',
    'Lists every key with its description and default.': 'Перечисляет все ключи с описанием и значением по умолчанию.',
    'The keys:': 'Ключи:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Где выполняются шаги тулчейна: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` или `REMOTE`. Переменная окружения: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Адреса раннеров для `RUNNER=REMOTE`. Переменные окружения: те же имена с префиксом `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'crossbind cloud для команд аккаунта и облачных сборок. Переменная окружения: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Команда разработки Xcode, которой подписываются сборки для iOS.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Ключ загрузки этой машины, который подписывает релиз приложения для Android и его бандл для Google Play, и его псевдоним в хранилище ключей; оба задаёт `crossbind app key upload`. Окружение: `CROSSBIND_ANDROID_KEYSTORE` и `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'Адрес электронной почты сервисного аккаунта, от имени которого `crossbind app upload` загружает в Google Play через вход `gcloud` на этой машине, поэтому ключа этого аккаунта не существует. Окружение: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'JSON-ключ этого сервисного аккаунта там, где нет `gcloud`, например в CI. Окружение: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Путь к файлу `.p8` ключа API App Store Connect, с которым `crossbind app store --send` и `crossbind app release` обращаются к App Store Connect, загрузки идут туда вместо аккаунта Xcode, а Apple нотаризует приложение для macOS. `crossbind config set` хранит путь целиком и никогда\u00a0— сам текст ключа. Окружение: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'ID ключа, который видно в имени файла, если это имя, выданное App Store Connect,\u00a0— `AuthKey_<key id>.p8`, и Issuer ID, который App Store Connect показывает над своими ключами. Окружение: `CROSSBIND_APPLE_API_KEY_ID` и `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Локальный wasi-sdk версии 34 или новее для сборок WASI при `RUNNER=LOCAL`. Переменная окружения: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Префикс реестра, из которого скачиваются закреплённые образы; дайджест релиза сохраняется. Переменная окружения: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Образ, который используется вместо закреплённого. Без дайджеста релиза сборки перестают быть воспроизводимыми. Переменные окружения: `CROSSBIND_IMAGE_WEB` и подобные.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Токены раннеров\u00a0— не ключи: `CROSSBIND_TOKEN` и `CROSSBIND_TOKEN_<IMAGE>` берутся только из окружения.',
};
