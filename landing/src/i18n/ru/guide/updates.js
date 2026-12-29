// The guide's "Updates" page (src/guide/pages/updates.js) in Russian, keyed by its English.
export default {
    Updates: 'Обновления',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Обновляйте десктопное приложение целиком или страницу приложения из магазина с помощью обновлений, которые подписывает только ваш ключ.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Десктопное приложение может обновлять себя по адресу из `updater({ url })` обновлениями, подписанными ключом, который есть только у вас. Сборка записывает каждое обновление рядом с приложением, а ваша страница решает, когда его установить. Приложение из магазина обновляется через свой магазин, но между версиями может [получить новую страницу](/guide/updates/#page-updates) с вашего сервера.',
    'The key': 'Ключ',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` устанавливает модуль обновления и добавляет его в список, а `crossbind key create updater` создаёт пару ключей. Открытый ключ указывается в его вызове рядом с адресом манифеста обновления:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Закрытый ключ указывается в `CROSSBIND_UPDATER_PRIVATE_KEY` там, где собирается приложение, и больше нигде: тот, у кого он есть, может подписать обновление, которое приложение установит.',
    'What the build writes': 'Что записывает сборка',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'С закрытым ключом `crossbind build` записывает обновление каждого десктопного приложения рядом с ним, подписанное Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`\u00a0— манифест: версия из `package.json`, файл обновления и его подпись.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'Файл обновления: на macOS\u00a0— `release/<name>-darwin-<arch>.app.zip`, подписанное и нотаризованное приложение; на Linux\u00a0— `.tar.gz` установщика `tar-gz`; на Windows\u00a0— программа установки установщика `nsis`. Не включайте эти упаковщики в `without`.',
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
        'На macOS и Linux замена происходит за один шаг, который поддерживают локальные файловые системы, такие как APFS и ext4; на сетевом ресурсе обновление не удаётся, и приложение остаётся как есть. Приложение обновляется только там, где пользователь может его изменить: приложение для macOS, запущенное из образа диска или папки загрузок, начинает обновляться после перемещения в «Программы», а приложение для Linux, установленное из пакета Debian, обновляется через менеджер пакетов.',
    'Who an update comes from': 'От кого приходит обновление',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Приложение, подписанное для своей платформы, принимает обновления только от собственного подписанта, поэтому один только ключ обновлений не может установить ничего другого:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** бандл в zip должен соответствовать требованию, которое указывает собственная подпись приложения; для Developer ID оно называет его идентификатор и команду.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** программа установки должна нести подпись Authenticode, которой доверяет Windows, с сертификатом с тем же общим именем (common name), что и у приложения. Общее имя\u00a0— это только имя: любой центр сертификации, которому доверяет Windows, может заверить его для того, кого сочтёт владельцем, а Windows не проверяет для него отзыв.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Продлённый сертификат сохраняет команду и общее имя, поэтому его обновления устанавливаются. Приложение, подписанное ad hoc или не подписанное вовсе, и приложение для Linux принимают любое обновление, подписанное ключом. Приложение для Windows, подписанное сертификатом, которому Windows не доверяет, например самоподписанным, не устанавливает обновлений и сообщает почему.',
    'Updating the page of a store app': 'Обновление страницы приложения из магазина',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Приложение из App Store, Google Play или другого магазина может получить новую страницу с вашего сервера без новой версии в магазине: её HTML, CSS, JavaScript и файлы рядом с ними. Его C++, расширения и их параметры остаются такими, какими их установил магазин. Добавьте `pageUrl` в вызов до отправки приложения в магазин: приложение без него никогда не спрашивает об обновлениях:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Приложению, у которого нет десктопной версии вне магазинов, `url` не нужен. На странице вызовите `updater.ready()`, когда она отрисована и её вызовы C++ отвечают, а затем проверьте наличие обновления:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` сохраняет обновление. Если его страница не вызовет эту функцию за 10 секунд перед глазами пользователя или за три запуска, приложение вернётся к прежней странице и больше не установит эту версию.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` показывает новую страницу со следующего запуска приложения. Без него каждое окно сразу показывает новую страницу, поэтому сначала сохраните всё нужное.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Чтобы отправить обновление, повысьте версию в `package.json`, соберите страницу для каждой платформы с заданным закрытым ключом и загрузите содержимое `release/updates/` туда, куда указывает `pageUrl`, а файл `.page-update` — последним:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "Если `pageUrl` показывает содержимое бакета в Cloudflare R2, загрузку берёт на себя `crossbind updater upload`. Укажите бакет в `updater()` как `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, а его ключ доступа сохраните командами `crossbind config set UPDATER_ACCESS_KEY_ID` и `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Делайте то же для каждой версии, которую отправляете в магазин, чтобы её адрес отвечал с первого дня. После изменения C++, расширения или crossbind уже выпущенные приложения не примут обновление, и команда об этом скажет: отправьте такое изменение через магазин.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Используйте это для исправлений, текстов и небольших изменений. App Review Guideline 2.5.2 компании Apple не разрешает приложению загружать код, который добавляет или меняет его функции, поэтому новая функция идёт через магазин. В разделе [Обновления страницы](/reference/app/updates/#page-updates) описаны файлы, ограничения и то, каким приложениям подходит обновление.',
    'What the build checks': 'Что проверяет сборка',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` останавливается до компиляции, если `url`\u00a0— не https (или http на localhost) или не называет манифест, если открытый ключ недействителен, если версия в `package.json`\u00a0— не semver или если закрытый ключ не составляет пару с открытым.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'Расширение [updater](/extensions/updater/) делает всё это; у приложения оно есть, только если его конфигурация его указывает. Полный справочник: [Обновления](/reference/app/updates/).',
};
