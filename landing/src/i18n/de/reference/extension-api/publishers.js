// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in German, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Publisher, Packager und Befehle',
    'A publisher declares the files it accepts.': 'Ein Publisher deklariert die Dateien, die er annimmt.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Ein Publisher deklariert die Dateien, die er annimmt. crossbind findet den Weg von jeder Ausgabe über alle Packager, die die verlangte Form erzeugen können.',
    'What a store takes': 'Was ein Store annimmt',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Verwende Plattformnamen für einen Aufruf je Plattform, `any` für einen einzigen Aufruf über alle Plattformen oder `project`, um das Projekt selbst zu erhalten.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Fordere eine Form von einer Ausgabe an. Kommen zwei Ausgaben infrage, wähle eine mit `-o`. Lass die Form weg, um alle passenden Dateien zu erhalten.',
    'Declare options for the upload command.': 'Deklariere Optionen für den Upload-Befehl.',
    'Validate the request before building. A returned session is available to the upload.':
        'Prüfe die Anfrage vor dem Build. Eine zurückgegebene Sitzung steht dem Upload zur Verfügung.',
    'Send the selected files or the project.': 'Sende die gewählten Dateien oder das Projekt.',
    'A project upload': 'Ein Projekt-Upload',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Ein Aufruf fasst eine Version zusammen. crossbind lehnt abweichende Versionen und kollidierende Dateinamen ab, bevor es Dateien sendet.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` enthält für jede Datei Pfad, Form, Architektur und Produkt. `product` auf der Ebene des Aufrufs enthält die Angaben, die die ganze Gruppe teilt.',
    'A packager': 'Ein Packager',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Deklariere `packager.from` als Zuordnung von Plattformen zu Eingabeformen. `makes` nennt die resultierende Form. Der Callback `make` erhält die Datei, die Plattform, die Architektur, das Produkt und das Arbeitsverzeichnis und gibt die erzeugten Dateien zurück. Ein Installer ist eine Verwendung eines Packagers.',
    'Extension commands': 'Erweiterungsbefehle',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Eine Erweiterung namens `notes` stellt diesen Befehl als `crossbind notes open todo.md --theme dark` bereit. Fehlende Argumente, überzählige Wörter und unbekannte Optionen stoppen den Befehl.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Mit `platform: true` arbeitet der Befehl für eine Plattform, die `-p` nennt. `run` bekommt außerdem `output(name)`, ein Release einer der Ausgaben des Projekts: `await output('app')` liefert ihr `product`, die Angaben, die ein Publisher bekommt, und `page()`, das ihre Seite baut und den Ordner liefert.",
    'Settings and keys': 'Einstellungen und Schlüssel',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Eine Einstellung deklariert `help` und kann einen Standardwert liefern oder einen Pfad oder ein Secret kennzeichnen. Beschreibe mit `keys`, wie ein Schlüssel erstellt oder importiert wird. Der Kern speichert deklarierte Einstellungen und legt Secrets in den Schlüsselbund des Systems, wenn er verfügbar ist. Siehe [crossbind config](/reference/cli/config/).',
    Installers: 'Installer',
};
