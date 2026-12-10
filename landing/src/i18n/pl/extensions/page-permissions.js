// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Polish, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Czego strona może używać, na przykład aparatu i mikrofonu.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/extension-app`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'Strona dostaje urządzenia wymienione w `app({ permissions })`, na przykład aparat i mikrofon, oraz tekst schowka po geście użytkownika – i nic więcej, więc komponent WebView nigdy sam o nic nie pyta użytkownika aplikacji. System nadal pyta o każde urządzenie.',
    Options: 'Opcje',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` wymienia każde urządzenie z powodem, który pokazuje system, na przykład `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Platformy',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows i Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Pełni rolę `page-permissions`. Rozszerzenie z `replaces: 'page-permissions'` ją przejmuje; `without: ['page-permissions']` w `crossbind.config.js` je pomija. Pominięcie go przy ustawionym `app({ permissions })` zatrzymuje budowanie. [Przewodnik](/guide/using-extensions/#replace) pokazuje, jak to zrobić, a [dokumentacja referencyjna](/reference/extension-api/host/#the-host-s-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Dokumentacja referencyjna](/reference/extension-api/page/#the-page-s-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
