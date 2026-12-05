// The menu extension's page, its README (extensions/menu/README.md), in Polish, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Menu aplikacji i menu kontekstowe, ikona w zasobniku systemowym i powiadomienia systemowe.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Kliknięcie elementu z identyfikatorem to zdarzenie `menu`; `menu.popup` otwiera menu kontekstowe we wskazanym punkcie strony.',
    Platforms: 'Platformy',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux i Windows; `menu.setDock` działa tylko w systemie macOS. Na telefonie każde wywołanie jest odrzucane. Zasobnik systemowy i powiadomienia w systemie Linux działają przez D-Bus, a powiadomienie w systemie Windows wyświetla się jako dymek ikony w zasobniku.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni role `menu`, `notification` i `tray`. Rozszerzenie z `replaces: 'menu'` przejmuje tylko tę rolę, a to zachowuje pozostałe; `app: { without: ['menu'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) opisuje elementy menu, a sekcja [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) – resztę.',
};
