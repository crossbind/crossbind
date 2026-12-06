// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Russian, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Отправляет пакеты MSIX и страницу в магазине приложения для Windows в Microsoft Store через API заявок Partner Center и подаёт их на сертификацию.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения:',
    Use: 'Использование',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `msix({ name, publisher, publisherDisplayName })`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` перечисляет то, что делает только Partner Center: резервирование имени приложения как «MSIX or PWA app», идентификация которого записывается в `msix({ name, publisher, publisherDisplayName })`; приложение Entra ID, которое принимает его API, а его клиента (tenant) владелец учётной записи сначала связывает; и то, что там ещё требует первая заявка приложения, прежде всего возрастные рейтинги. Загрузка собирает пакеты MSIX для x64 и arm64 и оставляет их вместе со страницей в магазине из `store/microsoft-store` в ещё не поданной заявке приложения; первая заявка приложения загружается так же и завершается в Partner Center. Выпуск снова помещает страницу в магазине в эту заявку и подаёт её на сертификацию без сборки, а `--rollout` сначала отдаёт пакеты доле пользователей приложения. `crossbind app store microsoft-store --send` отправляет одну лишь страницу в магазине, без сборки, в заявке с пакетами, которые есть в Partner Center, и останавливается на заявке, оставленной загрузкой, называя выпуск.',
    Platforms: 'Платформы',
    'A Windows app.': 'Приложение для Windows.',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        'Что нужно, файлы страницы в магазине и как загрузка запрашивает недостающее, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store).',
};
