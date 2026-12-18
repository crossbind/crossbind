// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Italian, keyed by its English.
export default {
    'Native functions and events': 'Funzioni native ed eventi',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Chiama ciò che fa l’host di un’app dalla sua pagina tramite @crossbind/extension-app/page, aggiungi funzioni con le estensioni e invia avanzamento ed eventi dal C++ alla pagina.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'La pagina di un’app chiama ciò che il suo host fa per lei, come le sue finestre di dialogo, le sue cartelle e la sua shell, tramite `@crossbind/extension-app/page`, e il tuo C++ tramite i file di intestazione (header) che importa, come fa una pagina web. Il codice nativo risponde tramite callback ed eventi.',
    'Call the host': 'Chiamare l’host',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Importa le funzioni dell’host da `@crossbind/extension-app/page`. Ognuna restituisce una Promise una volta eseguito `initNative()`, e viene rifiutata su una piattaforma che non la offre. Una finestra di dialogo di salvataggio che passa il suo percorso al tuo C++, e le cartelle dell’app stessa:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Il tuo C++ raggiunge le stesse cartelle, e la chiusura dell’app, tramite `<crossbind/app.h>`, che la build di un’app trova, con `CROSSBIND_APP` definito:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Una finestra di dialogo di messaggio risponde con l’indice del pulsante su cui chi la usa fa clic. Metti per ultima la scelta che non cambia nulla, dove ogni piattaforma mette Annulla:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Ogni funzione, le sue opzioni e cosa fa ogni piattaforma: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Altre funzioni dalle estensioni',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Un’app riceve altre funzioni dalle estensioni: `extensions` in `crossbind.config.js` le elenca, e l’host dell’app ne incorpora il codice nativo. `crossbind add <package>` ne installa una e la elenca:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), per esempio, legge e scrive il testo degli appunti su ogni piattaforma. Il pacchetto di un’estensione chiama le sue funzioni per nome con `invoke` da `@crossbind/extension-app/page`, come `invoke('clipboard.readText')`, e la pagina importa le funzioni del pacchetto stesso:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Scriverne una: [Scrivere un’estensione](/guide/writing-an-extension/).',
    'Progress through a callback': 'Avanzamento tramite una callback',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Il codice nativo raggiunge la pagina in due modi, ognuno in una sola direzione. Una funzione che la pagina passa al modulo, come una callback di avanzamento, viene eseguita nella pagina quando il codice nativo la chiama:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Il codice nativo prosegue subito e riceve `undefined` come risposta, quindi passa una funzione dove il codice nativo ne chiama una di cui non usa la risposta, come un `emscripten::val`, una `JsFunction` di Rust o una callback `void`. La chiama sul thread del modulo; da un altro thread, emetti invece un evento. Le regole: [Eventi e callback](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Eventi dal C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Un evento che il C++ dell’app emette raggiunge i listener con quel nome in ogni pagina, con il valore contenuto nel suo testo JSON. Qualsiasi thread può emetterne uno:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` restituisce subito la funzione che lo ferma.',
    'Events a page must not miss': 'Eventi che una pagina non deve perdere',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Un evento che può arrivare prima che la pagina sia in ascolto, come uno di avvio, il C++ lo trattiene con `holdEvent`. La pagina si mette prima in ascolto, poi chiede quelli persi con `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Ogni evento trattenuto raggiunge una sola pagina una volta. Per quanto tempo l’host li conserva, e quale pagina raggiunge ciascuno degli eventi propri dell’host, come `suspend`, `resume`, `active`, `inactive` e `drop`: [Eventi e callback](/reference/js/app/#events-and-callbacks).',
};
