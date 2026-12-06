// The updater extension's page, its README (extensions/updater/README.md), in Russian, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Собственные обновления десктопного приложения, каждое из которых проверяется по подписи Ed25519.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения вместе с адресом манифеста, в котором указано обновление, и открытым ключом Ed25519, который его проверяет:',
    Use: 'Использование',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` скачивает версию, которую нашёл `updater.check`, устанавливает её, если подпись верна, затем закрывает приложение и открывает новое.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` создаёт пару ключей; сборка с закрытым ключом в `CROSSBIND_UPDATER_PRIVATE_KEY` записывает рядом с приложением обновление для каждой платформы и его подписанный манифест.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux и Windows. Приложение на Linux обновляется из того, что делает `tar-gz`, а на Windows\u00a0— из того, что делает `nsis`. Приложение на iOS или Android обновляется через свой магазин, а приложение на Windows, установленное из пакета MSIX,\u00a0— через Windows: там `updater.check()` отклоняется.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Магазин, чья сборка не принимает собственных обновлений приложения, например Microsoft Store и Mac App Store, исключает модуль обновления из сборки, которую публикует. GitHub Releases читает его url, чтобы предупредить, когда приложение не будет обновляться из самого нового релиза.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'Манифест и место, куда его положить, описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Оно несёт Monocypher 4.0.3 (BSD-2-Clause или CC0-1.0), чьи Ed25519 и SHA-512 проверяют обновление, в `native/monocypher/`; происхождение\u00a0— в его README.',
};
