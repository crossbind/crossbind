// The guide's "C++" page (src/guide/pages/cpp.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Il sottoinsieme del C++ che viene esposto automaticamente, la tabella dei tipi e come incapsulare il resto.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Non ci sono macro di binding da scrivere: il generatore legge il tuo file di intestazione (header) e scrive il bridge. Gestisce un sottoinsieme del C++. Al suo interno tutto viene esposto; al di fuori, incapsula l’API in qualcosa che vi rientri.',
    'The rules': 'Le regole',
    'The public surface belongs in the header': 'L’interfaccia pubblica va nel file di intestazione',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Il generatore dei binding legge solo i file di intestazione: una classe definita solo nel `.cpp`, uno spazio dei nomi anonimo attorno all’API o una funzione `static` a livello di file gli restano invisibili. I membri pubblici vengono esposti; quelli privati no.',
    'A class binds with its first base': 'Una classe viene esposta con la sua prima classe base',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'L’ereditarietà singola funziona, metodi `virtual` compresi. Una classe con più classi base viene comunque esposta, ma solo con la prima: i membri delle altre mancano in JavaScript, e l’oggetto non viene accettato dove è prevista un’altra classe base. Per un membro di questo tipo, dai alla classe un suo metodo che lo chiami, oppure usa la composizione.',
    'Templates bind through a plain class or function':
        'I template si espongono tramite una semplice classe o funzione',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Un template non viene esposto, e un’istanziazione esplicita o un alias non cambiano le cose. Metti una semplice classe o funzione sopra l’istanziazione che vuoi in JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Per esporre `Buffer<int>` stesso con un nome, registralo a mano: [la via d’uscita](#escape).',
    'Overloads differ by argument count': 'Gli overload si distinguono per numero di argomenti',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Una chiamata raggiunge l’overload che accetta tanti argomenti quanti ne passa. Di due overload con lo stesso numero di argomenti viene esposto il primo dichiarato, e per l’altro la build stampa `embind cannot bind another overload of …, ignored.`: dagli un altro nome.',
    'Fields are properties': 'I campi sono proprietà',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'I campi pubblici numerici, `bool` e `std::string`, in una classe o in una struct C, si leggono e si scrivono come proprietà. I campi di tipo vettore, `shared_ptr` o classe richiedono metodi di accesso, e gli array non vengono esposti.',
    'Three static names are taken': 'Tre nomi statici sono già occupati',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Una classe JavaScript è una funzione, che ha già `length`, `name` e `prototype`. Un metodo statico con uno di questi nomi viene saltato, e la build lo segnala: `Static method length cannot become a property of a JavaScript class, skipped.` Dagli un altro nome in un wrapper.',
    'unique_ptr parameters': 'Parametri unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Una funzione può restituire uno `std::unique_ptr`: JavaScript riceve l’oggetto e ne diventa proprietario. Una funzione, un metodo o un costruttore che ne accetta uno viene escluso, e la build lo segnala con una riga: la chiamata distruggerebbe l’oggetto a cui l’handle JavaScript fa ancora riferimento. Accetta un riferimento, oppure uno `std::shared_ptr` quando il C++ conserva l’oggetto.',
    'Primitive types': 'Tipi primitivi',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` e le forme unsigned',
    'a `char` parameter also takes a one-character string':
        'un parametro `char` accetta anche una stringa di un carattere',
    'takes a `BigInt` or a safe-integer `Number`': 'accetta un `BigInt` o un `Number` intero sicuro',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` su wasm32, `BigInt` su React Native',
    'see [pointers](#pointers)': 'vedi [puntatori](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'il valore, o `null` quando è vuoto; un parametro accetta anche `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; può essere omesso come ultimo argomento di una funzione. `T` è un tipo che un [vettore](#containers) può contenere',
    anything: 'qualsiasi cosa',
    'the untyped escape hatch': 'la via d’uscita senza tipi',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Un argomento di tipo sbagliato lancia un `TypeError` invece di arrivare come 0. Un parametro enum accetta un membro dell’enum o il suo numero.',
    'Vectors, maps and enums': 'Vettori, mappe ed enum',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'I vettori vengono esposti con nomi generati: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` e `VectorString`. Un vettore di oggetti è uno `std::vector<std::shared_ptr<MyClass>>`, che diventa `VectorMyClass`; un vettore di una classe per valore non viene esposto.',
    'To work with plain arrays, convert with two module helpers:':
        'Per lavorare con semplici array, converti con due funzioni di supporto del modulo:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Le mappe vengono esposte allo stesso modo (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Gli enum, sia `enum` sia `enum class`, arrivano come oggetti che hanno come chiavi i nomi dei loro membri.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Una funzione su un altro tipo (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, un vettore di `bool` o di vettori) viene comunque esposta, e lancia un errore quando la chiami: `Cannot call … due to unbound types`. Restituisci una struct o uno dei contenitori qui sopra, oppure registra il tipo [a mano](#escape).',
    'Worker mode returns arrays': 'La modalità worker restituisce array',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'In modalità worker uno `std::vector` restituito arriva come semplice array invece che come vettore. `m.toArray()` accetta entrambi, quindi il codice che lo usa funziona in tutti e due i casi.',
    Pointers: 'Puntatori',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'I puntatori non elaborati vengono esposti. Ciò che non può diventare un oggetto passa come handle: un `NativePointer` opaco che contiene l’indirizzo ed è proprietario di ciò che crossbind ha allocato per esso.',
    '`const char *` parameter': 'parametro `const char *`',
    'a string, a handle or `null`': 'una stringa, un handle o `null`',
    '`const char *` return': 'valore restituito `const char *`',
    'a string or `null`': 'una stringa o `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, puntatori a numeri',
    'a handle': 'un handle',
    '`T *` to a class or struct the header binds': '`T *` a una classe o struct che il file di intestazione espone',
    'an instance': 'un’istanza',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` a un tipo che il file di intestazione si limita a dichiarare (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'parametri di output `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'un handle da `allocPointer` o `allocString`, da rileggere dopo la chiamata',
    'function pointer': 'puntatore a funzione',
    'a JavaScript function, a handle or `null`': 'una funzione JavaScript, un handle o `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Ogni modulo che espone un puntatore esporta anche funzioni di supporto per creare e leggere handle: `cstring` e `readCString`, `allocBuffer` e `allocPointer` (inizializzati a zero), `allocString` e `readString`, `readNumberAt` e `writeNumberAt`, `readPointerAt` e `writePointerAt`, `readBuffer` (una copia `Uint8Array`) e `writeBuffer`, e `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Solo `const char *` viene convertito in stringa. Un risultato `char *` è memoria che la libreria ti consegna: resta un handle che leggi e poi liberi nel modo previsto dalla libreria. Una stringa passata per un `const char *` vive solo per la durata della chiamata; se il C conserva il puntatore, passa un handle `cstring` e tienilo finché il C non ha finito.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Una funzione JavaScript passata per un puntatore a funzione occupa uno slot nel modulo finché `releaseCallback(fn)` non lo libera. Con `useWorker: true`, gli handle sono proxy e le funzioni JavaScript non possono passare nel worker.',
    'Constants and macros': 'Costanti e macro',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Un `#define` con un valore numerico, carattere, stringa o booleano, e una variabile globale `const` o `constexpr` di questi tipi, vengono esposti come costanti del modulo. Vengono esposti solo i nomi che importi, quindi migliaia di macro non costano nulla finché non ne usi una:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Anche una macro simile a una funzione che chiama una funzione esposta, una macro che ne rinomina una, una funzione variadica e una variabile globale modificabile vengono esposte, ma solo quando le nomini in un `import { ... }`; `import * as` non ne raggiunge nessuna. Dettagli: [Tipi C++](/reference/bindings/cpp/).',
    'What a library header binds': 'Cosa espone il file di intestazione di una libreria',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'I tuoi file di intestazione espongono ogni funzione e classe. Il file di intestazione di una dipendenza (una delle [librerie](/guide/prebuilt-libraries/) di crossbind o un pacchetto di [ConanCenter](/guide/conan/)) espone i suoi enum, le funzioni che importi e le classi che queste raggiungono, con le loro classi base. Ciò che nessuno dei tuoi import raggiunge viene escluso, e con esso il codice della libreria che solo quello usa.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, un semplice `import 'x.h'` e un import della sola `initNative` espongono l’intero file di intestazione. Altrimenti una funzione che chiami tramite l’oggetto modulo (`m.GDALVersionInfo()`) richiede comunque un import con nome; senza, la chiamata fallisce con `m.GDALVersionInfo is not a function`. I server di sviluppo espongono una funzione appena importata quando salvi il file.",
    Exceptions: 'Eccezioni',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Segnala un errore lanciando un’eccezione in C++ e catturandola in JavaScript, invece che con codici di stato o parametri di output.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'Su wasm il messaggio è `"<type>: <what()>"`, con le due parti disponibili anche come `e.cppType` ed `e.cppMessage`. Su React Native (JSI) e in un addon Node-API è il semplice testo di `what()`.',
    Memory: 'Memoria',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Un handle libera solo ciò che crossbind ha allocato per esso. Quando gli oggetti vengono liberati, e quando chiamare `.delete()`: [Ciclo di vita degli oggetti](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Incapsulare ciò che non rientra',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Per una libreria piena di template, ereditarietà multipla o chiamate basate sui puntatori, metti davanti una classe pulita. Il wrapper viene esposto; il tipo upstream resta al suo interno.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Un’app tiene i suoi wrapper in `src/native`. Un pacchetto pubblicato include i propri, così chiunque lo installi li riceve.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "I tipi per ogni file di intestazione e ogni import Rust vengono generati in `.crossbind/`. Come configurarli, e `dts: 'promise'` per la modalità worker: [API runtime](/reference/js/init-native/#types).",
    'The escape hatch': 'La via d’uscita',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Quando né le regole né un wrapper bastano, scrivi a mano un file di interfaccia SWIG accanto al file di intestazione. Espone un’istanza di template con un nome, registra un contenitore che il generatore non copre o aggiunge un metodo che manca a una classe: vedi [Binding personalizzati](/guide/custom-bindings/).',
    Note: 'Nota',
};
