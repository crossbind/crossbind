// The updater extension's page, its README (extensions/updater/README.md), in Russian, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Собственные обновления приложения, целиком или только его страницы, каждое из которых проверяется по подписи Ed25519.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения вместе с адресом манифеста, в котором указано обновление, и открытым ключом Ed25519, который его проверяет:',
    Use: 'Использование',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` скачивает версию, которую нашёл `updater.check`, устанавливает её, если подпись верна, затем закрывает приложение и открывает новое.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        'С `pageUrl` рядом с `publicKey` приложение из магазина получает новую страницу без новой версии в магазине. `npx crossbind updater build` создаёт это обновление, `npx crossbind updater upload` загружает его в бакет Cloudflare R2, указанный в `uploadTo`, а страница сохраняет его с помощью `updater.ready()`. Шаги описаны [в руководстве](/guide/updates/#page-updates).',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` создаёт пару ключей; сборка с закрытым ключом в `CROSSBIND_UPDATER_PRIVATE_KEY` записывает рядом с приложением обновление для каждой платформы и его подписанный манифест.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux и Windows. Приложение на Linux обновляется из того, что делает `tar-gz`, а на Windows\u00a0— из того, что делает `nsis`. Приложение на iOS или Android обновляется через свой магазин, а приложение на Windows, установленное из пакета MSIX,\u00a0— через Windows: там `updater.check()` отклоняется, если приложение не принимает обновления своей страницы.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Mac App Store, Microsoft Store и Snap Store сами обновляют свои приложения: в сборках, которые они получают, модуль обновления принимает только обновления страницы. GitHub Releases читает его url, чтобы предупредить, когда приложение не будет обновляться из самого нового релиза.',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        'Манифест и место, куда его положить, описаны в [справочнике](/reference/app/updates/).',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Оно несёт Monocypher 4.0.3 (BSD-2-Clause или CC0-1.0), чьи Ed25519 и SHA-512 проверяют обновление, в `native/monocypher/`; происхождение\u00a0— в его README.',
};
