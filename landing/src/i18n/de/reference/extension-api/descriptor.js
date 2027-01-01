// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in German, keyed by its English.
export default {
    'Extension descriptors': 'Erweiterungsdeskriptoren',
    'Import the package root in the build config and call its default export.':
        'Importiere den Stammordner des Pakets in der Build-Konfiguration und rufe seinen Standardexport auf.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Importiere den Stammordner des Pakets in der Build-Konfiguration und rufe seinen Standardexport auf. Der zurückgegebene Deskriptor gibt an, was diese Erweiterung bereitstellt und welche Erweiterungen sie braucht.',
    'A native app part': 'Ein nativer App-Teil',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Stabiler Name der Erweiterung, der in Diagnosen, `without` und Erweiterungsbefehlen verwendet wird.',
    'Absolute package folder for the extension’s files.': 'Absoluter Paketordner für die Dateien der Erweiterung.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Andere Erweiterungen, die diese mitbringt. Deklariere die Pakete, die sie importiert, als Abhängigkeiten.',
    'Platforms where the extension works.': 'Plattformen, auf denen die Erweiterung funktioniert.',
    'Options received from the project.': 'Optionen, die sie vom Projekt erhält.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Beiträge zu einem Kanal, den eine andere Erweiterung öffnet. Eine App öffnet `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` nennt die Version dieser API, für die die Erweiterung geschrieben ist. Dieses crossbind nimmt die Versionen `13` bis `15` an. Nenne die älteste, die alles enthält, was die Erweiterung verwendet, damit sie mit möglichst vielen crossbind-Versionen gebaut werden kann.',
    'The oldest version this crossbind takes.': 'Die älteste Version, die dieses crossbind annimmt.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Ergänzt den [nativen Code](/reference/extension-api/native/) um `usePage()` und `nativePart()`, den [Android-Teil](/reference/extension-api/mobile/) um `assets`, `hybridManifests` und `window.hybrid`, [einen Teil](/reference/extension-api/descriptor/#parts) um `inStore` und [einen Befehl](/reference/extension-api/publishers/#commands) um `output()`.',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Ergänzt den [Android-Teil](/reference/extension-api/mobile/) um `tv` und die Java-Klasse `BackHolder` und [eine Ausgabe](/reference/extension-api/api/#the-api) um `optIn: false`. Das `install` einer [Paketquelle](/reference/extension-api/libraries/#package-sources) erhält `libraries`, die Bibliotheken, die das Projekt linkt.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Bei jeder anderen Version bricht der Build ab und sagt, was zu aktualisieren ist: die Erweiterung oder crossbind. Eine Erweiterung, die auch mit Versionen von vor einer inkompatiblen Änderung funktioniert, listet sie auf, etwa `contract: [12, 13]`. Um eine neuere Funktion nur dort zu verwenden, wo der Host sie hat, prüfe `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ und `Extension.CONTRACT` in Java. Welche Änderungen die Version erhöhen, steht unter [Der Vertrag](/guide/using-extensions/#contract).',
    'Parts and roles': 'Teile und Rollen',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Setze `roles` auf die Rollen, die ein Teil umsetzt. Übernimmt ein Teil `tray` nur unter macOS, behalten andere Plattformen das Tray-Symbol des Hosts. Setze `app:part.options` auf einen JSON-Wert oder gib einen aus einer Funktion von `{ platform, app, project }` zurück. Der native Einstiegspunkt liest ihn über `registry.options()`. Ein Teil, der die App aktualisiert, stellt `update` bereit. Liste Code Dritter in `bundled` auf, damit `crossbind licenses` ihn aufnehmen kann.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Ein Build für einen Store, der seine Apps selbst aktualisiert, lässt eine Erweiterung weg, deren Teil `update` hat. Soll dort stattdessen ein anderer Teil stehen, gib ihn als `inStore` neben `update` an.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Lege gemeinsame Dateien unter `sources` ab und plattformspezifische Dateien unter `macos`, `linux`, `windows`, `ios` oder `android`. Eine Plattform kann je nach Bedarf `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` und `maven` hinzufügen. Siehe [mobile Teile](/reference/extension-api/mobile/), [nativer Code](/reference/extension-api/native/) und [Anfragen der Seite](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "Unter macOS und iOS gibt `localizedPlist` einen Text aus `plist` in den anderen Sprachen der App an, etwa `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Der Build schreibt die Texte der Sprachen, die `app({ languages })` auflistet.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'Verwende in `app:part` das Feld `ios.swiftPackages` für Swift-Produkte mit fester Version, `ios.xcodeSources` für im App-Target kompilierte Swift-Dateien und `android.strings` für öffentliche Kennungen in Android-Ressourcen.',
    'Other contributions': 'Weitere Beiträge',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Archive, Rezepte und Paketquellen](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[Quelldateien und Bindings](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Eine Seite bauen und ausliefern](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Beschreibe die Rechner und die Toolchain einer Plattform.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Gib für jeden Schritt einen Befehl als Array von Zeichenketten zurück. Der Schritt liefert `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (nur Namen), `hasNetwork` und `isHeavy`. Für Paketquellen gibt `step.sourceRoot` einen stabilen Mount `{ host, container }`, der den Paketspeicher und das Arbeitsverzeichnis abdeckt. Ein dauerhaft laufender Runner kann ihn anstelle der einzelnen Mounts nutzen. Der Runner entscheidet, wie er Tools einbindet und ob schwere Jobs nacheinander laufen müssen. Die App-Erweiterung verlangt `runner.usesDocker = true` für ihre lokalen Docker-Image-Builds. Der Runner kann seine eigenen `settings` lesen. Diese werden beim Serialisieren des Schritts weggelassen. Ein Runner, der Dateien überträgt, setzt `runner.transfersFiles = true`, sodass Paketquellen die Ordner des Paketspeichers angeben müssen, die zurückkommen. Ein Runner, der `step.cache` behandelt (das lokale Verzeichnis und die Namen der sccache-Variablen), setzt `runner.supportsSccache = true`. Ein optionales `runner.describe(settings, { exec, hasImage })` gibt Zeilen für `crossbind doctor` zurück.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Dateien für gewählte Ziele bauen](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Eine Verteilungsdatei erstellen](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Dateien oder ein Projekt senden](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Befehle hinzufügen](/reference/extension-api/publishers/#commands) unter dem Namen der Erweiterung.',
    'Declare settings the extension reads on this machine.':
        'Deklariere Einstellungen, die die Erweiterung auf diesem Rechner liest.',
    'Describe keys the project can manage with `crossbind key`.':
        'Beschreibe Schlüssel, die das Projekt mit `crossbind key` verwalten kann.',
};
