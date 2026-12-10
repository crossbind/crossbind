// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Italian, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Elenca le licenze delle dipendenze native, e scrive gli avvisi di licenza e un SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` elenca il codice nativo che una build include, con la sua licenza, e scrive i file degli avvisi di licenza e gli SBOM che una release distribuisce.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Stampa ogni dipendenza nativa inclusa con la sua licenza SPDX, la versione nativa e l’URL del sorgente, e segna con `!` quelle copyleft. Scrive un file solo quando un’opzione lo chiede.',
    'Writes a third-party notices file in Markdown.': 'Scrive un file di avvisi di terze parti in Markdown.',
    'Writes a CycloneDX SBOM.': 'Scrive un SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, o il percorso in `crossbind.provenance.sbom` del pacchetto',
    'Writes the list with each license text.': 'Scrive l’elenco con il testo di ogni licenza.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Termina con un codice diverso da zero quando un campo della licenza manca o non è un identificatore SPDX valido. Con `-e`, anche quando al binario manca un avviso richiesto dalla licenza di un runtime incluso.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Aggiunge ciò che il binario di quella piattaforma collega staticamente oltre al grafo dei pacchetti: copie incorporate e il runtime della toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Aggiunge il runtime di crossbind che un addon per `--platform` incorpora; senza `--platform`, quello che include il suo loader.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Aggiunge ciò che un’app porta con sé oltre ai suoi pacchetti: il runtime di crossbind, Hermes, `jsi.cpp` di JSI e webview/webview, per l’app indicata da `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Aggiunge la libc di musl, che un eseguibile musl statico collega.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Con `-e node`: scrive `LICENSE`, `sbom.cdx.json` e il campo della licenza nel `package.json` di un pacchetto Node-API.',
};
