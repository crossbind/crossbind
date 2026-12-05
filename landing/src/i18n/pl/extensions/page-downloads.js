// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Polish, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Gdzie trafiają pliki pobierane przez stronę: z pytaniem w systemach macOS, iOS i Android i z zapisem w folderze „Pobrane” w systemie Linux.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Pobieranie rozpoczęte przez stronę, na przykład przez link z atrybutem `download`, pyta, gdzie zapisać plik: w panelu zapisywania w systemie macOS, w systemowym arkuszu eksportu w systemie iOS i w oknie zapisywania w systemie Android. W systemie Linux plik trafia do folderu „Pobrane” użytkownika.',
    Platforms: 'Platformy',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android i Linux; w systemie Windows WebView2 pokazuje własne pobierane pliki.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `page-downloads`. Rozszerzenie z `replaces: 'page-downloads'` ją przejmuje; `app: { without: ['page-downloads'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
