// The page-feel extension's page, its README (extensions/page-feel/README.md), in Polish, keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.":
        'Strona, która zachowuje się jak własny widok aplikacji, a nie jak strona internetowa.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    'The page': 'Strona',
    Phones: 'Telefony',
    Desktop: 'Komputery',
    'Zoom, by a pinch, a double tap or focusing a small input':
        'Powiększanie gestem szczypania, dwukrotnym stuknięciem lub po aktywowaniu małego pola',
    Off: 'Wyłączone',
    'Off on Windows, where Ctrl and the wheel zoom the page':
        'Wyłączone w systemie Windows, gdzie Ctrl i kółko myszy powiększają stronę',
    'The window moving past its edges': 'Przewijanie okna poza jego krawędzie',
    'Only where the page scrolls': 'Tylko tam, gdzie strona się przewija',
    'Selecting text, and the I-beam over it': 'Zaznaczanie tekstu i kursor tekstowy nad nim',
    'Only in what its user edits': 'Tylko w tym, co edytuje użytkownik',
    'The menu of a long press or a right click': 'Menu długiego naciśnięcia lub kliknięcia prawym przyciskiem myszy',
    'Only on what its user edits': 'Tylko na tym, co edytuje użytkownik',
    'Dragging an image or a link out': 'Przeciąganie obrazu lub linku poza stronę',
    'The grey flash of a tap': 'Szare podświetlenie stuknięcia',
    'A tapped element staying `:hover`': 'Stuknięty element pozostający w stanie `:hover`',
    'Its `:hover` styles show as pressed, while the finger is down':
        'Jego style `:hover` działają jak stan wciśnięcia, dopóki palec dotyka ekranu',
    "Windows' status bar, autofill, swipe navigation and browser keys":
        'Pasek stanu, autouzupełnianie, nawigacja gestem przesunięcia i skróty klawiszowe przeglądarki w systemie Windows',
    'Off in a build for its users': 'Wyłączone w kompilacji dla użytkowników',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        'Kompilacja deweloperska zachowuje menu prawego przycisku myszy, z poleceniem „Zbadaj element”, a w systemie Windows także skróty klawiszowe przeglądarki.',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        'Każdy styl dodawany przez rozszerzenie ma niższy priorytet niż dowolna reguła aplikacji, więc aplikacja może go wycofać tam, gdzie chce:',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        'Aplikacja, która podaje `maximum-scale` lub `user-scalable` we własnym znaczniku viewport, zachowuje swoje powiększanie.',
    Platforms: 'Platformy',
    'macOS, iOS, Android, Linux and Windows.': 'macOS, iOS, Android, Linux i Windows.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "Pełni rolę `page-feel`. Rozszerzenie z `replaces: 'page-feel'` ją przejmuje; `app: { without: ['page-feel'] }` w `crossbind.config.js` je pomija, a strona zachowuje się wtedy jak w przeglądarce.",
};
