// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Polish, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Wysyła pakiety MSIX i informacje o aplikacji Windows do sklepu Microsoft Store przez API zgłoszeń Centrum partnerskiego i przesyła je do certyfikacji.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` wymienia to, co obsługuje tylko Centrum partnerskie: rezerwację nazwy aplikacji jako „MSIX or PWA app”, której tożsamość trafia do `app.windows.msix`; aplikację Entra ID, której wymaga jego API i której dzierżawę właściciel konta musi najpierw skojarzyć; oraz to, czego pierwsze zgłoszenie aplikacji nadal tam wymaga, przede wszystkim klasyfikacje wiekowe. Przesyłanie buduje pakiety MSIX dla x64 i arm64 i zostawia je razem z informacjami o aplikacji z `store/microsoft-store` w jeszcze niewysłanym zgłoszeniu aplikacji; pierwsze zgłoszenie trafia tam tak samo i jest kończone w Centrum partnerskim. Wydanie bez budowania ponownie umieszcza informacje o aplikacji w tym zgłoszeniu i przesyła je do certyfikacji, a `--rollout` najpierw udostępnia pakiety części użytkowników aplikacji. `crossbind app store microsoft-store --send` bez budowania wysyła same informacje o aplikacji w zgłoszeniu z pakietami, które ma Centrum partnerskie, i zatrzymuje się przy zgłoszeniu pozostawionym przez przesyłanie, wskazując polecenie wydania.',
    Platforms: 'Platformy',
    'A Windows app.': 'Aplikacja Windows.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Rozszerzenie o nazwie `microsoft-store` z wydawcą zajmuje jego miejsce, a `app: { without: ['microsoft-store'] }` w `crossbind.config.js` je pomija. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) opisuje, co takie rozszerzenie dostarcza.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) opisuje, czego rozszerzenie potrzebuje, pliki informacji o aplikacji i to, jak przesyłanie pyta o brakujące elementy.',
};
