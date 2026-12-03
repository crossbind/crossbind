// The dialog extension's page, its README (extensions/dialog/README.md), in German, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Öffnen- und Meldungsdialoge überall, Speichern-Dialoge auf dem Desktop.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` und `dialog.save` werden mit der Auswahl aufgelöst oder mit `null`, wenn abgebrochen wird; `dialog.message` mit dem Index der angeklickten Schaltfläche. Eine Datei, die ein Dialog ausgewählt hat, dürfen die `shell`-Funktionen der Seite während dieses Laufs erreichen. Es wird jeweils nur ein Dialog angezeigt, und ein weiterer wird abgelehnt, solange er offen ist; einer, der angefordert wird, während sich ein Meldungsdialog mit abgebrochenem Aufruf noch schließt, wartet jedoch darauf und erscheint dann.',
    Platforms: 'Plattformen',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` und `dialog.message` unter macOS, Linux, Windows, iOS und Android; `dialog.save` unter macOS, Linux und Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Auf einem Smartphone zeigt `dialog.open` die Dokumentauswahl des Systems ohne Titel und liefert Kopien der ausgewählten Dateien in einem temporären Ordner, den das System leeren darf. Mit `directory: true` bekommt eine iOS-App den Ordner selbst, den sie erreicht, solange sie läuft; Android wählt nur Dateien aus. Android filtert nach Typ, wo es den Typ einer Dateiendung kennt, und bietet sonst jede Datei an. Ein Smartphone speichert die Dateien der Seite als Downloads: über das Exportfenster unter iOS, über die Speicherauswahl unter Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `dialog`. Eine Erweiterung mit `replaces: 'dialog'` übernimmt sie; `app: { without: ['dialog'] }` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) enthält jede Option.',
};
