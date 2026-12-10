// The shell extension's page, its README (extensions/shell/README.md), in Polish, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Otwiera adresy i pliki poza aplikacją, pokazuje je w menedżerze plików, przenosi je do kosza.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Jest dostarczane z pakietem `@crossbind/extension-app`, który ma je w każdej aplikacji. Aplikacja, która ustawia jego opcje, instaluje je i wpisuje na listę razem z tymi opcjami w pliku `crossbind.config.js`:',
    Use: 'Użycie',
    Options: 'Opcje',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`openPath` wymienia miejsca, w których `shell.openPath` może otwierać pliki: `data`, `cache`, `logs` i `picked`. Bez niego – nigdzie, ponieważ otwarcie programu go uruchamia. `shell.revealInFolder` i `shell.trash` mają dostęp do własnych folderów aplikacji i do tego, co wybrano w oknie dialogowym podczas tego uruchomienia. Kod natywny aplikacji, który wywołuje te funkcje po nazwie przez `invoke()`, ma dostęp do dowolnej ścieżki. Strona z rolą `project`, ze źródła obsługiwanego przez rozszerzenie, ma dostęp tylko do `shell.openExternal`, dla adresu http, https lub mailto, jak każda strona.',
    Platforms: 'Platformy',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` w systemach macOS, Linux, Windows i iOS; pozostałe funkcje tylko na komputerach.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Pełni rolę `shell`. Rozszerzenie z `replaces: 'shell'` ją przejmuje; `without: ['shell']` w `crossbind.config.js` je pomija. [Przewodnik](/guide/using-extensions/#replace) pokazuje, jak to zrobić, a [dokumentacja referencyjna](/reference/extension-api/host/#the-host-s-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[The reference](/reference/js/app/#the-app-s-functions) has each function.':
        '[Dokumentacja referencyjna](/reference/js/app/#the-app-s-functions) opisuje każdą funkcję.',
};
