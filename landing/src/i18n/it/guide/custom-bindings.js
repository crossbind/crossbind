// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Italian, keyed by its English.
export default {
    'Custom bindings': 'Binding personalizzati',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Scrivi a mano un’interfaccia SWIG dove quella generata non basta: mappature di tipi, un template registrato a mano, un metodo che manca a una classe.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind genera un’interfaccia SWIG `.i` per ogni file di intestazione (header) che espone. Scrivine una a mano solo quando quella generata non basta; per tutto il resto un [wrapper C++](/guide/cpp/#wrapper) è più semplice da capire e non diverge quando SWIG cambia.',
    'When to write one': 'Quando scriverne una',
    'Write your own `.i` for one of these:': 'Scrivi il tuo `.i` per uno di questi casi:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Mappature di tipi** con `%typemap`, come quella che serve per trasformare un tipo upstream insolito in uno JavaScript.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Solo alcuni nomi:** un file di intestazione ne ha 100 e tu ne vuoi 10, mentre un `.i` generato li espone tutti.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Rinominare** con `%rename`, per un nome C++ che è una parola riservata in JavaScript, o per uno più idiomatico.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Escludere membri** con `%ignore`: una dichiarazione che la libreria non definisce mai, o un membro che non vuoi esporre, in un file di intestazione che non puoi modificare. Per nomi interi, `ignoredDeclarations` di cpp fa lo stesso senza un file `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Director**, per il polimorfismo tra i due linguaggi (raro).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Un tipo che il generatore esclude**, come un’istanza di template o un contenitore fuori dalla [tabella dei tipi](/guide/cpp/#types), registrato a mano ([sotto](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Un metodo o un costruttore che manca alla classe**, con `%extend`, scritto nel `.i` e chiamato da JavaScript come se fosse della classe ([sotto](#extend)).',
    'Where crossbind finds it': 'Dove lo trova crossbind',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind usa un `.i` scritto a mano invece di generarne uno quando lo trova in uno di due posti, in quest’ordine.',
    'Beside the header': 'Accanto al file di intestazione',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Quando `src/native/foo.h` ha accanto `src/native/foo.i`, crossbind usa quel file:',
    'In another folder': 'In un’altra cartella',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Indica a cpp la cartella che contiene i file `.i`, in `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp legge `paths.module`, che per impostazione predefinita è `paths.native`, per i file `.i`, e `ext.module` indica le estensioni che accetta, `['i']` per impostazione predefinita.",
    'A minimal interface': 'Un’interfaccia minima',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Dai al modulo il nome del file in maiuscolo, come fanno i file generati, e salva il file accanto al file di intestazione che include.',
    'Register a type by hand': 'Registrare un tipo a mano',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Un file `.i` può contenere registrazioni embind proprie, per un tipo che il generatore esclude: un’istanziazione di template o un contenitore fuori dalla tabella dei tipi. Questo si trova accanto a `box.h`, il cui `Box<T>` è un template, come `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'Importalo da JavaScript, accanto al file di intestazione:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Il modulo ha allora le classi `BoxInt` e `MapStringDouble`, e una funzione di `box.h` che accetta o restituisce un `Box<int>` può essere chiamata. Un’istanza di template viene esposta anche tramite `%template` di SWIG, nel `.i` accanto al suo file di intestazione dopo `%include`: `%template(BoxInt) Box<int>;` espone la classe `BoxInt`, e `%template(largerInt) larger<int>;` la funzione `largerInt`.',
    'Add a method to a class': 'Aggiungere un metodo a una classe',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` dà a una classe metodi che il suo file di intestazione non ha. Il corpo di un metodo è C++ e raggiunge l’oggetto come `$self`. Questo si trova accanto a `reading.h` come `src/native/reading.i`. `Reading::as<T>()` è un template di membro, che il generatore esclude, e i metodi aggiunti lo chiamano con un tipo:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Un metodo aggiunto accetta stringhe, numeri e oggetti come un metodo della classe, può essere `static` e può fare l’overload di un metodo che la classe stessa ha con un numero di argomenti diverso.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Un costruttore si aggiunge allo stesso modo, come una funzione che restituisce il nuovo oggetto: con `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` nel blocco, `new m.Reading(21, 6).value()` vale `21.6`. Il suo numero di argomenti deve essere uno che nessun costruttore della classe ha. Quando la classe ha un costruttore con lo stesso numero di argomenti, la build esclude quello aggiunto segnalandolo con una riga; dai invece alla classe un metodo statico che restituisce l’oggetto, come fa `fromFahrenheit`.',
    'When a .i file is not enough': 'Quando un file .i non basta',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Incapsula il codice in C++: una semplice classe sopra di esso, con tipi che si possono esporre, viene esposta come qualsiasi altra ([Incapsulare ciò che non rientra](/guide/cpp/#wrapper)). Come il generatore scrive un’interfaccia, e cosa non può fare: [Direttive SWIG](/reference/bindings/swig/).',
};
