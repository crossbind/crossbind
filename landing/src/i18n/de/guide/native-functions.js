// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in German, keyed by its English.
export default {
    'Native functions and events': 'Native Funktionen und Ereignisse',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Rufe von der Seite einer App über @crossbind/extension-app/page auf, was ihr Host kann, füge mit Erweiterungen Funktionen hinzu und sende Fortschritt und Ereignisse aus C++ zurück an die Seite.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'Die Seite einer App ruft über `@crossbind/extension-app/page` auf, was ihr Host für sie tut, etwa ihre Dialoge, ihre Ordner und ihre Shell, und dein C++ über die Header-Dateien, die sie importiert, wie es eine Webseite tut. Nativer Code antwortet über Callbacks und Ereignisse.',
    'Call the host': 'Den Host aufrufen',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Importiere die Funktionen des Hosts aus `@crossbind/extension-app/page`. Jede gibt ein Promise zurück, sobald `initNative()` gelaufen ist, und lehnt auf einer Plattform ab, die sie nicht hat. Ein Speichern-Dialog, der seinen Pfad an dein C++ übergibt, und die eigenen Ordner der App:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Dein C++ erreicht dieselben Ordner und das Beenden über `<crossbind/app.h>`, die der Build einer App findet, mit definiertem `CROSSBIND_APP`:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Ein Meldungsdialog antwortet mit dem Index der angeklickten Schaltfläche. Setze die Wahl, die nichts ändert, an das Ende, wo jede Plattform „Abbrechen“ platziert:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Jede Funktion, ihre Optionen und was jede Plattform tut: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Weitere Funktionen aus Erweiterungen',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Eine App erhält weitere Funktionen aus Erweiterungen: `extensions` in `crossbind.config.js` listet sie auf, und der Host der App baut ihren nativen Code ein. `crossbind add <package>` installiert eine und trägt sie ein:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) zum Beispiel liest und schreibt auf jeder Plattform den Text der Zwischenablage. Das Paket einer Erweiterung ruft seine Funktionen über ihren Namen mit `invoke` aus `@crossbind/extension-app/page` auf, etwa `invoke('clipboard.readText')`, und die Seite importiert die eigenen Funktionen des Pakets:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Eine schreiben: [Eine Erweiterung schreiben](/guide/writing-an-extension/).',
    'Progress through a callback': 'Fortschritt über einen Callback',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Nativer Code erreicht die Seite auf zwei Wegen, jeder in eine Richtung. Eine Funktion, die die Seite an das Modul übergibt, etwa ein Fortschritts-Callback, läuft in der Seite, wenn nativer Code sie aufruft:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Nativer Code läuft sofort weiter und erhält `undefined` als Antwort, daher übergib eine Funktion dort, wo nativer Code eine aufruft, deren Antwort er nicht verwendet, etwa als `emscripten::val`, als `JsFunction` von Rust oder als `void`-Callback. Er ruft sie im Thread des Moduls auf; sende aus einem anderen Thread stattdessen ein Ereignis. Die Regeln: [Ereignisse und Callbacks](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Ereignisse aus C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Ein Ereignis, das das C++ der App sendet, erreicht die Listener jeder Seite für seinen Namen, mit dem Wert, den sein JSON-Text enthält. Jeder Thread darf eines senden:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` gibt sofort die Funktion zurück, die das Zuhören beendet.',
    'Events a page must not miss': 'Ereignisse, die eine Seite nicht verpassen darf',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Ein Ereignis, das kommen kann, bevor die Seite zuhört, etwa eines beim Start, hält das C++ mit `holdEvent` zurück. Die Seite hört zuerst zu und fragt dann mit `events.held()` nach denen, die sie verpasst hat:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Jedes zurückgehaltene Ereignis erreicht eine Seite einmal. Wie lange der Host sie aufbewahrt und welche Seite jedes der eigenen Ereignisse des Hosts erreicht, etwa `suspend`, `resume`, `active`, `inactive` und `drop`: [Ereignisse und Callbacks](/reference/js/app/#events-and-callbacks).',
};
