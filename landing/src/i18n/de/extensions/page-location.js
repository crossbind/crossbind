// The page-location extension's page, its README (extensions/page-location/README.md), in German, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation unter macOS, das WKWebView auslässt.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Eine macOS-Seite bekommt `navigator.geolocation`, das WKWebView ihr nicht gibt, wenn `app({ permissions })` den Standort auflistet. Das System fragt zuerst nach.',
    Options: 'Optionen',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` schaltet sie ein, mit dem Grund, den das System anzeigt, etwa `{ location: 'To show where you are' }`.",
    Platforms: 'Plattformen',
    'macOS alone.': 'Nur macOS.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `page-location`. Eine Erweiterung mit `replaces: 'page-location'` übernimmt sie; `without: ['page-location']` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app({ permissions: { location } })` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
