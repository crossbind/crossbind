// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Russian, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Посмотрите настройки машины, которые объявляют расширения в этом проекте.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Посмотрите настройки машины, которые объявляют расширения в этом проекте. Вне проекта доступны только встроенные настройки.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Используйте `crossbind config set NAME value` для обычных значений. Для секрета не указывайте значение и введите его по запросу. Команда показывает, где хранится секрет, и не выводит его значение в списке. Файловые настройки принимают пути.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Задайте `CROSSBIND_` с именем настройки, чтобы переопределить её для этого процесса. Например, `CROSSBIND_RUNNER=cloud crossbind build` использует облачный раннер. Обычные настройки хранятся в `~/.crossbind/config.json`. Секреты хранятся в системной связке ключей.',
    'Settings in an app with the store extensions': 'Настройки в приложении с расширениями магазинов',
    'Where commands run (crossbind).': 'Где выполняются команды (crossbind).',
    'The origin of the cloud service (cloud).': 'Источник облачного сервиса (cloud).',
    'The cloud token for a CI build (cloud).': 'Облачный токен для сборки в CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'Ключ API App Store Connect, файл .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'Его ID, если его файл называется не AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'ID его издателя (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'Команда Apple, которая подписывает приложение, если в его конфигурации команда не указана (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Developer ID, которым подписывается приложение для macOS вне App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Адреса ваших серверов сборки через запятую (remote).',
    'One token per address, in the same order (remote).': 'По одному токену на адрес, в том же порядке (remote).',
    'The local WASI SDK folder (wasi).': 'Локальная папка WASI SDK (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Тип ключа, который подписывает приложение для Windows, как его называет jsign (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Его файл или его имя в облачном сервисе ключей (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Имя ключа в нём (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Его пароль (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Собственный пароль ключа (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Его сертификаты, если ключ поставляется без них (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Сервер, который удостоверяет время подписания программы (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Репозиторий, куда попадают релизы, в виде owner/name, если это не репозиторий из package.json (github).',
    "What writes to the repository's contents (github).": 'То, что записывает содержимое репозитория (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Сервисный аккаунт, который выполняет загрузку, по его e-mail; его токен получает ваш собственный вход в gcloud (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Его JSON-ключ, если вход в gcloud не выполнен (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Его токен доступа, такой, какой создаёт CI (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Вход в ваш аккаунт Google, который создаёт загрузка в терминале (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Клиент (tenant) приложения Entra ID, которое знает Partner Center (microsoft-store).',
    'Its client id (microsoft-store).': 'Идентификатор приложения (клиента) (microsoft-store).',
    'Its key (microsoft-store).': 'Его ключ (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'Вход в аккаунт Ubuntu One, за которым зарегистрирован snap; его создаёт загрузка в терминале (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Токен вашего аккаунта Meta, который создаёт панель Meta и который запрашивает загрузка в терминале (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Программа ovr-platform-util от Meta: путь к ней или её имя в PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'Ключ, который подписывает обновления приложения (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'Идентификатор ключа доступа к бакету, куда загружаются обновления страницы (updater).',
    'The secret of that access key (updater).':
        'Секрет этого ключа доступа (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Хранилище ключей с ключом, который подписывает приложение для Android для магазина (android-key).',
    "The key's name in it (android-key).": 'Имя ключа в нём (android-key).',
    'Its password (android-key).': 'Его пароль (android-key).',
    "The key's own password, where it has one (android-key).": 'Собственный пароль ключа, если он есть (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Программа редактора Godot, например `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, например `/Applications/MetaXRSimulator.app` (openxr).',
};
