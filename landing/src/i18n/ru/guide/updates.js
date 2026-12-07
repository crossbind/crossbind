// The guide's "Updates" page (src/guide/pages/updates.js) in Russian, keyed by its English.
export default {
    Updates: 'Обновления',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Десктопное приложение, которое обновляет себя само: пара ключей, подписанное обновление, которое записывает сборка, и код страницы, который проверяет наличие обновления и устанавливает его.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Десктопное приложение может обновлять себя по адресу из `updater({ url })` обновлениями, подписанными ключом, который есть только у вас. Сборка записывает каждое обновление рядом с приложением, а ваша страница решает, когда его установить. Приложения для iOS и Android обновляются через свои магазины, а приложение для Windows, установленное из пакета MSIX,\u00a0— через Windows: там `updater.check()` отклоняется.',
    'The key': 'Ключ',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` устанавливает модуль обновления и добавляет его в список, а `crossbind app key updater` создаёт пару ключей. Открытый ключ указывается в его вызове рядом с адресом манифеста обновления:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Закрытый ключ указывается в `CROSSBIND_UPDATER_PRIVATE_KEY` там, где собирается приложение, и больше нигде: тот, у кого он есть, может подписать обновление, которое приложение установит.',
    'What the build writes': 'Что записывает сборка',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'С закрытым ключом `crossbind app build` записывает обновление каждого десктопного приложения рядом с ним, подписанное Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`\u00a0— манифест: версия из `package.json`, файл обновления и его подпись.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'Файл обновления: на macOS\u00a0— `dist/<name>-darwin-<arch>.app.zip`, подписанное и нотаризованное приложение; на Linux\u00a0— `.tar.gz` установщика `tar-gz`; на Windows\u00a0— программа установки установщика `nsis`. Поэтому `app({ installers })` должен сохранять эти два установщика.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Загрузите оба туда, куда указывает `url`,\u00a0— файл рядом с манифестом; `{platform}`\u00a0— это `darwin`, `linux` или `win32`, а `{arch}`\u00a0— `x64` или `arm64`. Релиз GitHub подходит как есть: [GitHub Releases](/guide/github-releases/#updates) загружает их и даёт адрес.',
    'Checking from the page': 'Проверка со страницы',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Страница проверяет наличие обновления и устанавливает его, когда решит, например после согласия пользователя; само приложение никогда не спрашивает:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` завершается `{ version }`, если версия в манифесте новее версии приложения (по semver), иначе `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` скачивает файл и устанавливает его, только если подпись охватывает id приложения, платформу, архитектуру, версию и SHA-512 файла. Затем приложение закрывается и открывает новую версию, поэтому сначала сохраните всё нужное; промис отклоняется, если установка не удалась.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Одновременно выполняется одна проверка или установка; другая в это время отклоняется. Манифест больше 64 KiB или файл больше 2 GiB приводит к ошибке.',
    'In development, `check()` works but `install()` replaces nothing.':
        'При разработке `check()` работает, но `install()` ничего не заменяет.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'C++ приложения вызывает то же самое по имени через `invoke("updater.check", …)` из `<crossbind/extension.h>`.',
    'How it installs': 'Как происходит установка',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** бандл из zip занимает место приложения и открывается.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** папка из архива занимает место приложения, и открывается его исполняемый файл.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** программа установки до 30 секунд ждёт закрытия приложения, устанавливает обновление и открывает его; если приложение не закрывается, она снова открывает старое.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'На macOS и Linux замена происходит за один шаг, который поддерживают локальные файловые системы, такие как APFS и ext4; на сетевом ресурсе обновление не удаётся, и приложение остаётся как есть. Приложение обновляется только там, где пользователь может его изменить: приложение macOS, запущенное из образа диска или папки загрузок, начинает обновляться после перемещения в «Программы», а приложение Linux, установленное из пакета Debian, обновляется через менеджер пакетов.',
    'Who an update comes from': 'От кого приходит обновление',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Приложение, подписанное для своей платформы, принимает обновления только от собственного подписанта, поэтому один только ключ обновлений не может установить ничего другого:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** бандл в zip должен соответствовать требованию, которое указывает собственная подпись приложения; для Developer ID оно называет его идентификатор и команду.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** программа установки должна нести подпись Authenticode, которой доверяет Windows, с сертификатом с тем же общим именем (common name), что и у приложения. Общее имя\u00a0— это только имя: любой центр сертификации, которому доверяет Windows, может заверить его для того, кого сочтёт владельцем, а Windows не проверяет для него отзыв.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Продлённый сертификат сохраняет команду и общее имя, поэтому его обновления устанавливаются. Приложение, подписанное ad hoc или не подписанное вовсе, и приложение Linux принимают любое обновление, подписанное ключом. Приложение Windows, подписанное сертификатом, которому Windows не доверяет, например самоподписанным, не устанавливает обновлений и сообщает почему.',
    'What the build checks': 'Что проверяет сборка',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` останавливается до компиляции, если `url`\u00a0— не https (или http на localhost) или не называет манифест, если открытый ключ недействителен, если версия в `package.json`\u00a0— не semver или если закрытый ключ не составляет пару с открытым.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'Расширение [updater](/extensions/updater/) делает всё это; у десктопного приложения оно есть, только если его конфигурация его указывает. Полный справочник: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
