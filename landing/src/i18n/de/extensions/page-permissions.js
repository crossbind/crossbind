// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in German, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Was eine Seite nutzen darf, etwa die Kamera und das Mikrofon.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'Die Seite bekommt die Geräte, die `app({ permissions })` auflistet, etwa die Kamera und das Mikrofon, sowie den Text der Zwischenablage auf eine Geste hin und sonst nichts, sodass die Webview selbst nie nachfragt. Das System fragt weiterhin für jedes Gerät nach.',
    Options: 'Optionen',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` listet jedes Gerät mit dem Grund auf, den das System anzeigt, etwa `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Plattformen',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows und Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `page-permissions`. Eine Erweiterung mit `replaces: 'page-permissions'` übernimmt sie; `without: ['page-permissions']` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app({ permissions })` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
