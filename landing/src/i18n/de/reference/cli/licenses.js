// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in German, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'Listet die Lizenzen der nativen Abhängigkeiten auf und schreibt Lizenzhinweise und eine SBOM.',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` listet den nativen Code auf, den ein Build bündelt, mit seiner Lizenz, und schreibt die Dateien mit Lizenzhinweisen und SBOM, die eine Veröffentlichung mitliefert.',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Gibt jede gebündelte native Abhängigkeit mit ihrer SPDX-Lizenz, nativen Version und Quell-URL aus und markiert die Copyleft-Lizenzen mit `!`. Eine Datei schreibt er nur, wenn eine Option sie verlangt.',
    'Writes a third-party notices file in Markdown.':
        'Schreibt eine Datei mit Lizenzhinweisen von Drittanbietern in Markdown.',
    'Writes a CycloneDX SBOM.': 'Schreibt eine CycloneDX-SBOM.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` oder der Pfad in `crossbind.provenance.sbom` des Pakets',
    'Writes the list with each license text.': 'Schreibt die Liste mit jedem Lizenztext.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Endet mit einem Exit-Code ungleich null, wenn ein Lizenzfeld fehlt oder kein gültiges SPDX ist. Mit `-e` auch, wenn der Binärdatei ein Hinweis fehlt, den die Lizenz einer gebündelten Laufzeit verlangt.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Fügt hinzu, was die Binärdatei dieser Plattform über den Paketgraphen hinaus statisch linkt: mitgelieferte Kopien und die Laufzeit der Toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Fügt die crossbind-Laufzeit hinzu, die ein Add-on für `--platform` einkompiliert; ohne `--platform` die, die sein Loader bündelt.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Fügt hinzu, was eine App neben ihren Paketen mitbringt: die Laufzeit von crossbind, Hermes, `jsi.cpp` von JSI und webview/webview, für die App, die `--platform` nennt.',
    "Adds musl's libc, which a static musl executable links.":
        'Fügt die libc von musl hinzu, die eine statische ausführbare Datei mit musl linkt.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Mit `-e node`: schreibt `LICENSE`, `sbom.cdx.json` und das Lizenzfeld in `package.json` eines Node-API-Pakets.',
};
