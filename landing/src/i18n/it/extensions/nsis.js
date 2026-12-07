// The nsis extension's page, its README (extensions/nsis/README.md), in Italian, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Un programma di installazione Windows, da cui un’app Windows si aggiorna.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app that lists `updater()` updates itself from it.":
        'Una build Windows scrive accanto alla sua cartella un `-setup.exe` con il nome dell’app. Installa l’app per l’utente corrente, con un collegamento nel menu Start, i suoi schemi URL e tipi di file, e un programma di disinstallazione; Impostazioni elenca l’app con l’`author` di `package.json` come editore. Con una chiave di firma nell’ambiente, il programma di installazione e il suo programma di disinstallazione vengono firmati. Un’app Windows che elenca `updater()` si aggiorna da esso.',
    Platforms: 'Piattaforme',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Include la licenza di NSIS 3.11 (zlib, e MIT per il suo plugin System), di cui il programma di installazione contiene lo stub e i plugin, in `third_party/nsis/`; la provenienza è nel suo README.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `nsis` with an installer takes its place, and `without: ['nsis']` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Un’estensione chiamata `nsis` con un installer ne prende il posto, e `without: ['nsis']` in `crossbind.config.js` la esclude. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) spiega cosa deve fornire.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) elenca ogni installer, e `app({ installers })` indica quelli che una build esegue, come `['dmg']`.",
};
