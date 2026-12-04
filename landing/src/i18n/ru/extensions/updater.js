// The updater extension's page, its README (extensions/updater/README.md), in Russian, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Собственные обновления десктопного приложения, каждое из которых проверяется по подписи Ed25519.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` скачивает версию, которую нашёл `updater.check`, устанавливает её, если подпись верна, затем закрывает приложение и открывает новое.',
    Options: 'Параметры',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        'Его включает `app.updater`: `{ url, publicKey }`\u00a0— адрес манифеста, в котором перечислено обновление, и открытый ключ Ed25519, который его проверяет. `npx crossbind app key updater` создаёт пару ключей; сборка с закрытым ключом в `CROSSBIND_UPDATER_PRIVATE_KEY` записывает рядом с приложением обновление для каждой платформы и его подписанный манифест.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux и Windows. Приложение на Linux обновляется из того, что делает `tar-gz`, а на Windows\u00a0— из того, что делает `nsis`. Приложение на iOS или Android обновляется через свой магазин, а приложение на Windows, установленное из пакета MSIX,\u00a0— через Windows: там `updater.check()` отклоняется.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `updater`. Расширение с `replaces: 'updater'` забирает её; `app: { without: ['updater'] }` в `crossbind.config.js` исключает его. Вместе с ним исключается и его обновление. Если исключить его при заданном `app.updater`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'Манифест и место, куда его положить, описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Оно несёт Monocypher 4.0.3 (BSD-2-Clause или CC0-1.0), чьи Ed25519 и SHA-512 проверяют обновление, в `native/monocypher/`; происхождение\u00a0— в его README.',
};
