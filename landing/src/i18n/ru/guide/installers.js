// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Russian, keyed by its English.
export default {
    'Installers and signing': 'Установщики и подпись',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'Образ диска, пакет Debian, программа установки и архивы, которые записывает сборка десктопного приложения, и ключи, которые подписывают приложение для macOS или Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` записывает рядом с десктопным приложением его установщики: образ диска на macOS, пакет Debian, tar.gz и, по запросу, snap на Linux, а также программу установки, zip и, по запросу, пакет MSIX на Windows. Ключи в окружении подписывают приложения для macOS и Windows; без них приложение всё равно собирается, а сборка предупреждает, что увидят его пользователи.',
    'What each platform gets': 'Что получает каждая платформа',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: образ диска с приложением рядом со ссылкой на папку «Программы», чтобы пользователь перетащил его туда.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: пакет Debian, который помещает приложение в `/usr/lib/<package>`, его команду\u00a0— в `/usr/bin`, а его пункт и значок\u00a0— в меню.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: папка приложения, которая распаковывается в любое место, куда пользователь может писать.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: snap для Snap Store, который создаётся, только если в `extensions` указан [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: программа установки, которая устанавливает приложение для текущего пользователя, без прав администратора, в `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: папка приложения, подписанная.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: пакет MSIX, создаётся только по запросу. С `msix({ name, publisher, publisherDisplayName })` он несёт идентификатор, который [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) даёт приложению, и остаётся неподписанным, поскольку его подписывает Store; с `msix()` в `extensions` он предназначен для раздачи и подписан ключом приложения.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Пакет Debian** зависит от WebKitGTK 4.1 (2.40 или новее), GTK 3 и пакетов, которые его расширения называют в `linux.depends`; `apt install ./<name>-linux-<arch>.deb` устанавливает их вместе с ним. Его имя\u00a0— это `name` в нижнем регистре, с дефисами вместо подчёркиваний, а сопровождающий и описание берутся из полей `author` и `description` файла `package.json`. Он не подписан: apt проверяет репозитории, а не пакеты.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Программа установки** добавляет приложение в меню «Пуск» и в список приложений в «Параметрах», где «Удалить» удаляет приложение и сохраняет его данные. Если WebView2 Runtime отсутствует, она скачивает установщик Microsoft и запускает его, проверив подпись Microsoft. Пока приложение работает, обновление или удаление сначала просит его закрыть. `/S` устанавливает без окна.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz и zip** не регистрируют ни схемы ссылок приложения, ни пункт меню.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Пакет, ярлык и папка получают имя приложения, поэтому `crossbind build` останавливается ещё до компиляции, если из `name` не получается имя для Debian или если в имени приложения есть любой из символов `< > : / | ? *` либо пробел или точка в конце.',
    'Choosing installers': 'Выбор установщиков',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Сборка запускает каждый установщик своей платформы, а `without` перечисляет те, которые нужно пропустить.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Так поставляются только образ диска и пакет Debian. Если модуль обновления есть в списке, оставьте `tar-gz` для Linux и `nsis` для Windows: они несут [обновления](/guide/updates/) приложения. Каждый установщик\u00a0— это [расширение](/guide/using-extensions/), так что ваше собственное может добавить формат вроде AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Программе установки и MSIX-пакету нужен id приложения, который задаёт `app({ id })`, как выше; у нового приложения из шаблона он есть. Без него сборка пропускает программу установки и сообщает об этом, а там, где `extensions` перечисляет `msix()`, останавливается.',
    'Signing a macOS app': 'Подпись приложения для macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Без ключа сборка подписывает приложение для macOS ad hoc, и оно открывается только на том Mac, который его собрал. С идентификатором Developer ID сборка подписывает приложение им, в hardened runtime. Если есть ещё и ключ API App Store Connect, Apple нотаризует приложение, а сборка прикрепляет тикет перед созданием образа диска, поэтому приложение открывается на любом Mac, в том числе без сети. Сам образ диска остаётся неподписанным.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Идентификатор подписи кода в связке ключей, по имени или хешу, например `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'Файл `.p8` ключа API, который App Store Connect выдаёт один раз, или его текст\u00a0— так, как его хранит секрет CI.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'ID ключа. Не нужен, пока файл сохраняет имя, которое ему даёт App Store Connect, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'Issuer ID команды ключа.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'На вашем собственном Mac `crossbind config set APPLE_API_KEY <its .p8 file>` и `crossbind config set APPLE_API_ISSUER <its issuer ID>` хранят ключ в `~/.crossbind/config.json`, который принимает путь к файлу и никогда\u00a0— сам текст ключа; переменная, заданная в окружении, имеет приоритет над каждой из этих настроек.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'Один только ключ API ничего не подписывает, поскольку он также служит для загрузок в [App Store](/guide/app-store/): без идентификатора приложение подписывается ad hoc. Сборка останавливается до компиляции, если в связке ключей нет идентификатора или два её идентификатора носят одно имя, как после продления.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'Нотаризация занимает несколько минут; сборка сдаётся через два часа, а отказ останавливает её с логом Apple. Подписанное, но не нотаризованное приложение открывается на другом Mac только после того, как пользователь разрешит это в «Системных настройках».',
    'Signing a Windows app': 'Подпись приложения для Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Без ключа приложение для Windows и его программа установки остаются неподписанными, поэтому SmartScreen предупреждает о них после загрузки. С ключом в окружении сборка подписывает приложение, программу установки и её деинсталлятор через Authenticode с меткой времени, используя jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'Ключ может быть любым, который принимает jsign: облачный сервис ключей (Azure Artifact Signing, ранее Trusted Signing; Azure Key Vault; AWS или Google Cloud KMS; SSL.com eSigner) или файл PKCS#12. Файлы ключей попадают в контейнер только для чтения, а пароли никогда не появляются в командной строке:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Тип хранилища jsign, например `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` или `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Хранилище ключей: адрес или имя сервиса либо файл PKCS#12.',
    "The key's name in it.": 'Имя ключа в нём.',
    "Its password, or the service's access token.": 'Его пароль или токен доступа к сервису.',
    "The key's password, where it is not the store's.": 'Пароль ключа, если он не совпадает с паролем хранилища.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'Цепочка сертификатов в виде файла `.p7b` для облачного ключа, который поставляется без неё.',
    'The timestamp server.': 'Сервер меток времени.',
    'With Azure Artifact Signing, for example:': 'Например, с Azure Artifact Signing:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Аппаратный токен подписывать не может: контейнер до него не дотягивается. SmartScreen начинает доверять сертификату по мере того, как его загрузки набирают репутацию, поэтому первые загрузки с новым сертификатом могут по-прежнему вызывать предупреждение.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Полный справочник: [Установщики и подпись](/reference/app/installers/).',
};
