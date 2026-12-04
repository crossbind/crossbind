// The msix extension's page, its README (extensions/msix/README.md), in Russian, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Пакет MSIX приложения для Windows: для Microsoft Store, который его подписывает, размещает и обновляет, или для раздачи\u00a0— подписанный ключом приложения.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Для Store `app.windows.msix` в `crossbind.config.js` задаёт идентификацию, которую показывает страница «Product identity» в Partner Center после того, как имя приложения зарезервировано как «MSIX or PWA app»:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Затем сборка для Windows записывает рядом с папкой приложения неподписанный `.msix`, названный по имени приложения и его архитектуре, который принимает Partner Center и подписывает Store.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Пакет для раздачи\u00a0— с `msix` в `app.installers` и без `app.windows.msix`\u00a0— берёт id приложения в качестве имени, а издателя\u00a0— из сертификата ключа подписи приложения (`CROSSBIND_WINDOWS_SIGNING_*`), которым он и подписывается. Windows устанавливает его там, где этому сертификату доверяют.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'Версия берётся из `package.json`, в виде `1.2.3.0`. Предрелиз, например `1.2.3-beta.1`, останавливает сборку, потому что Store не может отличить его от релиза.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Логотипы берутся из `app.icon`, а схемы URL и типы файлов\u00a0— из `app.urlSchemes` и `app.fileTypes`. Приложение также открывается по имени своего исполняемого файла, как по псевдониму.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Приложение, установленное из пакета, само не обновляется: `updater.check()` там отклоняется, а обновляет его Store или более новый пакет.',
    Platforms: 'Платформы',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 и новее, x64 и arm64.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Его место занимает расширение с именем `msix` со своим установщиком, а `app: { without: ['msix'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        'Все установщики описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers).',
};
