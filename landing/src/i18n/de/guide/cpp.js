// The guide's "C++" page (src/guide/pages/cpp.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Die Teilmenge von C++, die automatisch in JavaScript verfügbar wird, die Typentabelle und wie du den Rest mit einem Wrapper versiehst.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Du schreibst keine Binding-Makros: Der Generator liest deine Header-Datei und schreibt die Bridge. Er beherrscht eine Teilmenge von C++. Innerhalb davon wird alles in JavaScript verfügbar; außerhalb davon umschließt du die API mit etwas, das es wird.',
    'The rules': 'Die Regeln',
    'The public surface belongs in the header': 'Die öffentliche Schnittstelle gehört in die Header-Datei',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Der Binder liest nur Header-Dateien: Eine Klasse, die nur in der `.cpp`-Datei definiert ist, ein anonymer Namespace um die API oder eine `static`-Funktion auf Dateiebene ist für ihn unsichtbar. Öffentliche Member sind in JavaScript verfügbar, private nicht.',
    'A class binds with its first base': 'Eine Klasse wird mit ihrer ersten Basisklasse verfügbar',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'Einfachvererbung funktioniert, `virtual`-Methoden eingeschlossen. Eine Klasse mit mehreren Basisklassen wird trotzdem verfügbar, aber nur mit ihrer ersten Basisklasse: Die Member der anderen fehlen in JavaScript, und das Objekt wird nicht angenommen, wo eine andere Basisklasse erwartet wird. Gib der Klasse für einen solchen Member eine eigene Methode, die ihn aufruft, oder nutze Komposition.',
    'Templates bind through a plain class or function':
        'Templates werden über eine einfache Klasse oder Funktion verfügbar',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Ein Template wird nicht verfügbar, und eine explizite Instanziierung oder ein Alias ändert daran nichts. Lege eine einfache Klasse oder Funktion über die Instanziierung, die du in JavaScript brauchst:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Um `Buffer<int>` selbst unter einem Namen verfügbar zu machen, registriere es von Hand: [der Ausweg](#escape).',
    'Overloads differ by argument count': 'Überladungen unterscheiden sich durch die Anzahl der Argumente',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Ein Aufruf erreicht die Überladung, die so viele Argumente annimmt, wie er übergibt. Von zwei Überladungen mit derselben Anzahl wird die zuerst deklarierte verfügbar, und der Build gibt für die andere `embind cannot bind another overload of …, ignored.` aus: Gib ihr einen anderen Namen.',
    'Fields are properties': 'Felder sind Eigenschaften',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Öffentliche Felder mit Zahlen, `bool` und `std::string` in einer Klasse oder einem C-Struct werden als Eigenschaften gelesen und geschrieben. Felder vom Typ Vektor, `shared_ptr` oder einer Klasse brauchen Zugriffsmethoden, und Arrays werden nicht verfügbar gemacht.',
    'Three static names are taken': 'Drei statische Namen sind vergeben',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Eine JavaScript-Klasse ist eine Funktion, die bereits `length`, `name` und `prototype` hat. Eine statische Methode mit einem dieser Namen wird übersprungen, und der Build meldet es: `Static method length cannot become a property of a JavaScript class, skipped.` Gib ihr in einem Wrapper einen anderen Namen.',
    'unique_ptr parameters': 'unique_ptr-Parameter',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Eine Funktion darf einen `std::unique_ptr` zurückgeben: JavaScript erhält das Objekt und besitzt es. Eine Funktion, Methode oder ein Konstruktor, die einen annimmt, wird ausgelassen, und der Build gibt dafür eine Zeile aus: Der Aufruf würde das Objekt zerstören, das das JavaScript-Handle noch hält. Nimm eine Referenz an oder einen `std::shared_ptr`, wenn C++ das Objekt behält.',
    'Primitive types': 'Primitive Typen',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` und ihre unsigned-Formen',
    'a `char` parameter also takes a one-character string':
        'ein `char`-Parameter nimmt auch einen String aus einem Zeichen an',
    'takes a `BigInt` or a safe-integer `Number`':
        'nimmt einen `BigInt` oder eine `Number` im sicheren Ganzzahlbereich an',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` auf wasm32, `BigInt` auf React Native',
    'see [pointers](#pointers)': 'siehe [Zeiger](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'der Wert oder `null`, wenn leer; ein Parameter nimmt auch `undefined` an',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; darf als letztes Argument einer Funktion weggelassen werden. `T` ist ein Typ, den ein [Vektor](#containers) enthält',
    anything: 'beliebig',
    'the untyped escape hatch': 'der untypisierte Ausweg',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Ein Argument vom falschen Typ wirft einen `TypeError`, statt als 0 durchzugehen. Ein Enum-Parameter nimmt einen Member des Enums oder seine Zahl an.',
    'Vectors, maps and enums': 'Vektoren, Maps und Enums',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Vektoren werden unter generierten Namen verfügbar: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` und `VectorString`. Ein Vektor von Objekten ist ein `std::vector<std::shared_ptr<MyClass>>`, der zu `VectorMyClass` wird; ein Vektor einer Klasse als Wert wird nicht verfügbar.',
    'To work with plain arrays, convert with two module helpers:':
        'Um mit einfachen Arrays zu arbeiten, konvertiere mit zwei Hilfsfunktionen des Moduls:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Maps werden auf dieselbe Weise verfügbar (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` wie `enum class`, kommen als Objekte an, deren Schlüssel die Namen ihrer Member sind.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Eine Funktion mit einem anderen Typ (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, ein Vektor von `bool` oder von Vektoren) wird trotzdem verfügbar und wirft beim Aufruf: `Cannot call … due to unbound types`. Gib ein Struct oder einen der Container oben zurück oder registriere den Typ [von Hand](#escape).',
    'Worker mode returns arrays': 'Der Worker-Modus gibt Arrays zurück',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'Im Worker-Modus kommt ein zurückgegebener `std::vector` als einfaches Array statt als Vektor an. `m.toArray()` nimmt beides an, daher funktioniert Code, der es nutzt, in beiden Fällen.',
    Pointers: 'Zeiger',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Rohe Zeiger werden verfügbar. Was nicht zu einem Objekt werden kann, wird als Handle übergeben: ein opakes `NativePointer`, das die Adresse hält und besitzt, was crossbind dafür reserviert hat.',
    '`const char *` parameter': '`const char *`-Parameter',
    'a string, a handle or `null`': 'ein String, ein Handle oder `null`',
    '`const char *` return': '`const char *` als Rückgabe',
    'a string or `null`': 'ein String oder `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, Zeiger auf Zahlen',
    'a handle': 'ein Handle',
    '`T *` to a class or struct the header binds':
        '`T *` auf eine Klasse oder ein Struct, das die Header-Datei verfügbar macht',
    'an instance': 'eine Instanz',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` auf einen Typ, den die Header-Datei nur deklariert (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'Ausgabeparameter `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'ein Handle aus `allocPointer` oder `allocString`, danach zurückgelesen',
    'function pointer': 'Funktionszeiger',
    'a JavaScript function, a handle or `null`': 'eine JavaScript-Funktion, ein Handle oder `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Jedes Modul, das einen Zeiger verfügbar macht, exportiert auch Hilfsfunktionen, um Handles zu erzeugen und zu lesen: `cstring` und `readCString`, `allocBuffer` und `allocPointer` (mit Nullen gefüllt), `allocString` und `readString`, `readNumberAt` und `writeNumberAt`, `readPointerAt` und `writePointerAt`, `readBuffer` (eine Kopie als `Uint8Array`) und `writeBuffer` sowie `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Nur `const char *` wird in einen String umgewandelt. Ein Ergebnis vom Typ `char *` ist Speicher, den die Bibliothek übergibt: Es bleibt ein Handle, das du liest und dann so freigibst, wie es die Bibliothek vorsieht. Ein String, der für ein `const char *` übergeben wird, lebt nur für den Aufruf; behält C den Zeiger, übergib ein `cstring`-Handle und behalte es, bis C fertig ist.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Eine JavaScript-Funktion, die für einen Funktionszeiger übergeben wird, belegt einen Slot im Modul, bis `releaseCallback(fn)` ihn freigibt. Mit `useWorker: true` sind Handles Proxys, und JavaScript-Funktionen können nicht in den Worker übergeben werden.',
    'Constants and macros': 'Konstanten und Makros',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Ein `#define` mit einem Zahlen-, Zeichen-, String- oder booleschen Wert und eine globale `const`- oder `constexpr`-Variable dieser Typen werden als Modulkonstanten verfügbar. Nur die Namen, die du importierst, werden verfügbar, daher kosten Tausende Makros nichts, bis du eines nutzt:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Ein funktionsartiges Makro, das eine verfügbare Funktion aufruft, ein Makro, das eine umbenennt, eine variadische Funktion und eine veränderliche globale Variable werden ebenfalls in JavaScript verfügbar, aber nur, wenn du sie in einem `import { ... }` nennst; `import * as` erreicht keine davon. Details: [C++-Typen](/reference/bindings/cpp/).',
    'What a library header binds': 'Was die Header-Datei einer Bibliothek verfügbar macht',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'Deine eigenen Header-Dateien machen jede Funktion und Klasse verfügbar. Die Header-Datei einer Abhängigkeit (eine der [Bibliotheken](/guide/prebuilt-libraries/) von crossbind oder ein Paket aus [ConanCenter](/guide/conan/)) macht ihre Enums verfügbar, die Funktionen, die du importierst, und die Klassen, die diese erreichen, samt ihren Basisklassen. Was keiner deiner Importe erreicht, wird ausgelassen, ebenso der Bibliothekscode, den nur es nutzt.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, ein bloßes `import 'x.h'` und ein Import nur von `initNative` machen die ganze Header-Datei verfügbar. Andernfalls braucht eine Funktion, die du über das Modulobjekt aufrufst (`m.GDALVersionInfo()`), trotzdem einen benannten Import; ohne ihn schlägt der Aufruf mit `m.GDALVersionInfo is not a function` fehl. Entwicklungsserver machen eine neu importierte Funktion verfügbar, sobald du die Datei speicherst.",
    Exceptions: 'Ausnahmen',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Melde einen Fehler, indem du in C++ wirfst und in JavaScript fängst, statt mit Statuscodes oder Ausgabeparametern.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'Auf wasm lautet die Meldung `"<type>: <what()>"`, die beiden Hälften stehen auch als `e.cppType` und `e.cppMessage` bereit. Auf React Native (JSI) und in einem Node-API-Add-on ist es nur der Text von `what()`.',
    Memory: 'Speicher',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Ein Handle gibt nur frei, was crossbind dafür reserviert hat. Wann Objekte freigegeben werden und wann du `.delete()` aufrufen solltest: [Lebensdauer von Objekten](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Wrapper für das, was nicht passt',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Stelle einer Bibliothek voller Templates, Mehrfachvererbung oder zeigerlastiger Aufrufe eine saubere Klasse voran. Der Wrapper wird verfügbar; der Upstream-Typ bleibt darin verborgen.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Eine App bewahrt ihre Wrapper in `src/native` auf. Ein veröffentlichtes Paket bringt seine eigenen mit, sodass alle, die es installieren, sie bekommen.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Typen für jede Header-Datei und jeden Rust-Import werden unter `.crossbind/` generiert. Wie du sie einrichtest und `dts: 'promise'` für den Worker-Modus: [Runtime-API](/reference/js/init-native/#types).",
    'The escape hatch': 'Der Ausweg',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Wenn weder die Regeln noch ein Wrapper passen, schreib neben der Header-Datei eine SWIG-Interface-Datei von Hand. Sie macht eine Template-Instanz unter einem Namen verfügbar, registriert einen Container, den der Generator nicht abdeckt, oder fügt eine Methode hinzu, die einer Klasse fehlt: siehe [Eigene Bindings](/guide/custom-bindings/).',
    Note: 'Hinweis',
};
