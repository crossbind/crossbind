// The page-location extension's page, its README (extensions/page-location/README.md), in Polish, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'Interfejs navigator.geolocation w systemie macOS, którego brakuje w WKWebView.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/extension-app`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Strona w systemie macOS dostaje `navigator.geolocation`, którego nie daje jej WKWebView, gdy `app({ permissions })` wymienia lokalizację. System najpierw pyta użytkownika.',
    Options: 'Opcje',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` włącza je, z powodem, który pokazuje system, na przykład `{ location: 'To show where you are' }`.",
    Platforms: 'Platformy',
    'macOS alone.': 'Tylko macOS.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `page-location`. Rozszerzenie z `replaces: 'page-location'` ją przejmuje; `without: ['page-location']` w `crossbind.config.js` je pomija. Pominięcie go przy ustawionym `app({ permissions: { location } })` zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
