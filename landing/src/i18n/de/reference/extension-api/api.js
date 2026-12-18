// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in German, keyed by its English.
export default {
    'Outputs and build services': 'Ausgaben und Build-Dienste',
    'An output declares how to make its files and what kind of file each one is.':
        'Eine Ausgabe deklariert, wie ihre Dateien erstellt werden und welche Art von Datei jede ist.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Eine Ausgabe deklariert, wie ihre Dateien erstellt werden und welche Art von Datei jede ist. Eine Erweiterung nutzt die Dienste, die ihren Callbacks übergeben werden.',
    'Output callbacks': 'Callbacks einer Ausgabe',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Die Schlüssel der Zuordnung `outputs` sind die Namen, die `-o` wählt. Eine Ausgabe, die eine Webseite braucht, setzt `page: true`. Der Kern fragt das gewählte Tool nach der Seite, bevor er `assemble` aufruft. Eine Entwicklungssitzung liefert die Seite getrennt aus.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` und `assemble` geben eine Zuordnung von erzeugten Dateien zu ihren Veröffentlichungsnamen zurück. Ein einfacher Name kopiert Dateien einzeln in das Ausgabeverzeichnis. Verwende das für ein bearbeitbares Projekt, dem Xcode oder Gradle Dateien hinzufügt. Dieser Modus kann keine symbolischen Links veröffentlichen.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Ein Objekt wie `{ name, form, arch }` veröffentlicht das Element als Einheit. Es erhält symbolische Links. Eine fremde Datei in einem vorhandenen Verzeichnis verhindert das Ersetzen. Wähle das für ein in sich geschlossenes Bundle wie eine macOS-App.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'Das `product` der Ausgabe beschreibt Eigenschaften wie die Identität der App. Der [Publisher](/reference/extension-api/publishers/) erhält gemeinsame Eigenschaften einmal und plattformspezifische Werte bei jeder Datei.',
    Diagnostics: 'Diagnose',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Prüfe das Projekt mit `crossbind doctor`. Ein eigener Befehl erhält seine deklarierten Argumente und Optionen. Verwende den bereitgestellten Dienst `run` für Programme und `settings` für lokale Einstellungen. Gemeinsame Build-Hilfsmittel gibt es in [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
