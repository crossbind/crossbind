// The dialog extension's page, its README (extensions/dialog/README.md), in Polish, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Okna dialogowe otwierania i komunikatów wszędzie, okna dialogowe zapisywania na komputerach.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` i `dialog.save` zwracają Promise z tym, co wybrał użytkownik, albo z `null`, gdy anuluje; `dialog.message` – z indeksem klikniętego przycisku. Plik wybrany w oknie dialogowym jest dostępny dla funkcji `shell` strony podczas tego uruchomienia. Naraz wyświetla się jedno okno dialogowe, a kolejne jest w tym czasie odrzucane, ale okno zażądane, gdy okno komunikatu z anulowanym wywołaniem jeszcze się zamyka, czeka na nie i dopiero wtedy się wyświetla.',
    Platforms: 'Platformy',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` i `dialog.message` w systemach macOS, Linux, Windows, iOS i Android; `dialog.save` w systemach macOS, Linux i Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Na telefonie `dialog.open` pokazuje systemowe okno wyboru dokumentów, bez tytułu, i daje kopie wybranych plików w folderze tymczasowym, który system może opróżnić. Z `directory: true` aplikacja iOS dostaje sam folder, do którego ma dostęp, dopóki działa; Android wybiera tylko pliki. Android filtruje według typu tam, gdzie zna typ rozszerzenia nazwy pliku, a w przeciwnym razie pokazuje dowolny plik. Telefon zapisuje pliki strony jako pobrane: przez arkusz eksportu w systemie iOS i okno zapisywania w systemie Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `dialog`. Rozszerzenie z `replaces: 'dialog'` ją przejmuje; `app: { without: ['dialog'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) opisuje wszystkie opcje.',
};
