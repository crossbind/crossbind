// The shell extension's page, its README (extensions/shell/README.md), in German, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Öffnet Adressen und Dateien außerhalb der App, zeigt sie im Dateimanager, verschiebt sie in den Papierkorb.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    Options: 'Optionen',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` listet auf, wo `shell.openPath` Dateien öffnen darf: `data`, `cache`, `logs` und `picked`. Ohne die Angabe nirgends, da das Öffnen eines Programms es ausführt. `shell.revealInFolder` und `shell.trash` erreichen die eigenen Ordner der App und das, was ein Dialog während dieses Laufs ausgewählt hat. Der native Code der App, der diese Funktionen über den Namen mit `invoke()` aufruft, erreicht jeden Pfad. Eine Seite der Rolle `project` aus einem Ursprung, den eine Erweiterung bereitstellt, erreicht nur `shell.openExternal`, für eine http-, https- oder mailto-Adresse wie jede Seite.',
    Platforms: 'Plattformen',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` unter macOS, Linux, Windows und iOS; die übrigen nur auf dem Desktop.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `shell`. Eine Erweiterung mit `replaces: 'shell'` übernimmt sie; `app: { without: ['shell'] }` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app.openPath` einen Ort auflistet, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) enthält jede Funktion.',
};
