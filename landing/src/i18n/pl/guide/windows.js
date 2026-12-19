// The guide's "Windows" page (src/guide/pages/windows.js) in Polish, keyed by its English.
export default {
    'App windows': 'Okna aplikacji',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Ustal rozmiar pierwszego okna aplikacji, otwieraj kolejne okna z jej stronami i rysuj okno bez ramki z poziomu crossbind.config.js i strony.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Aplikacja otwiera się z jednym oknem, którego rozmiar ustala `app({ window })`. Strona aplikacji desktopowej otwiera kolejne, każde z jedną z własnych stron aplikacji, przez `windows` w `@crossbind/extension-app/page`, a okno bez ramki rysuje własny pasek tytułu.',
    'The first window': 'Pierwsze okno',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` to tytuł okna, a `app({ window })` ustala jego rozmiar i kolor tego, co widać, zanim strona się wyrenderuje:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Wszystkie opcje są w sekcji [Okno](/reference/app/window/#the-window): limity, `titleBar: 'hidden'` dla własnego paska narzędzi pod paskiem tytułu systemu macOS i pełny ekran, o który strona prosi przez `element.requestFullscreen()`, tak jak w przeglądarce.",
    'More windows': 'Więcej okien',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Strona aplikacji desktopowej otwiera okno z inną stroną aplikacji przez `windows.open` i dowiaduje się o jego zamknięciu jako o zdarzeniu `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Ponowne otwarcie tego samego `name` przenosi jego okno na wierzch. `open()` zwraca Promise z `id` okna, które przyjmują `windows.set()`, `close()` i `focus()`, aby je zmienić, oraz z `ignored`, czyli opcjami, bez których obyła się jego platforma. Strona każdego okna sięga jednego modułu aplikacji; strony komunikują się ze sobą tak jak strony jednego źródła. Każda opcja i funkcja: [Okna](/reference/app/window/#windows).',
    'A window without a frame': 'Okno bez ramki',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` otwiera okno bez paska tytułu i przycisków. Jego strona rysuje własne, a użytkownik przeciąga okno za element z `data-crossbind-drag`, gdzie dwukrotne kliknięcie maksymalizuje je lub przywraca, tak jak na pasku tytułu:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Przycisk, link lub pole na pasku przyjmuje własne kliknięcia, a element z `data-crossbind-drag="false"` wyłącza przeciąganie swojej części.',
    'On iPad, iPhone and Android': 'Na urządzeniach iPad, iPhone i z systemem Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS sam ustala rozmiar, położenie i zamykanie okien aplikacji. Strona na urządzeniu iPad otwiera kolejne okna tam, gdzie pozwala na to `app({ ios: { multipleWindows } })` ([iOS](/reference/app/ios-and-android/#ios)); iPhone pokazuje jedno okno aplikacji, a aplikacja Android okno swojej aktywności, więc tam `windows.open()` jest odrzucane. Co robi każda funkcja w systemie iOS: [Okna](/reference/app/window/#windows).',
    Windows: 'Windows',
};
