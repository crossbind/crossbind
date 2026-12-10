// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in German, keyed by its English.
export default {
    'Custom bindings': 'Eigene Bindings',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Schreib ein SWIG-Interface von Hand, wo das generierte nicht reicht: Typ-Mappings, ein von Hand registriertes Template, eine Methode, die einer Klasse fehlt.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind generiert für jede Header-Datei, die es verfügbar macht, ein SWIG-Interface (`.i`). Schreib eines nur dann von Hand, wenn das generierte nicht reicht; für alles andere ist ein [C++-Wrapper](/guide/cpp/#wrapper) leichter zu durchschauen und driftet nicht ab, wenn sich SWIG ändert.',
    'When to write one': 'Wann du eines schreibst',
    'Write your own `.i` for one of these:': 'Schreib dein eigenes `.i` für einen dieser Fälle:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Typ-Mappings** mit `%typemap`, etwa um einen ungewöhnlichen Upstream-Typ in einen zu verwandeln, den JavaScript annimmt.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Nur einige Namen:** Eine Header-Datei hat 100 und du willst 10, während ein generiertes `.i` alle verfügbar macht.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Umbenennen** mit `%rename`, für einen C++-Namen, der in JavaScript ein reserviertes Wort ist, oder für einen idiomatischeren.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Member weglassen** mit `%ignore`: eine Deklaration, die die Bibliothek nie definiert, oder ein Member, den du nicht verfügbar machen willst, in einer Header-Datei, die du nicht ändern kannst. Für ganze Namen erledigt das `ignoredDeclarations` von cpp ohne `.i`-Datei ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Directors**, für Polymorphie über beide Sprachen hinweg (selten).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Ein Typ, den der Generator weglässt**, etwa eine Template-Instanz oder ein Container außerhalb der [Typtabelle](/guide/cpp/#types), von Hand registriert ([unten](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Eine Methode oder ein Konstruktor, der der Klasse fehlt**, mit `%extend`, im `.i` geschrieben und aus JavaScript wie ein eigener der Klasse aufgerufen ([unten](#extend)).',
    'Where crossbind finds it': 'Wo crossbind es findet',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind verwendet ein handgeschriebenes `.i`, statt eines zu generieren, wenn es dieses an einer von zwei Stellen findet, in dieser Reihenfolge.',
    'Beside the header': 'Neben der Header-Datei',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Liegt neben `src/native/foo.h` eine `src/native/foo.i`, verwendet crossbind diese Datei:',
    'In another folder': 'In einem anderen Ordner',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Verweise cpp in `crossbind.config.js` auf den Ordner mit den `.i`-Dateien:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp liest `.i`-Dateien aus `paths.module`, standardmäßig `paths.native`, und `ext.module` nennt die Endungen, die es annimmt, standardmäßig `['i']`.",
    'A minimal interface': 'Ein minimales Interface',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Benenne das Modul nach der Datei in Großbuchstaben, wie es generierte Dateien tun, und speichere die Datei neben der Header-Datei, die sie einbindet.',
    'Register a type by hand': 'Einen Typ von Hand registrieren',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Eine `.i`-Datei kann eigene embind-Registrierungen enthalten, für einen Typ, den der Generator weglässt: eine Template-Instanziierung oder einen Container außerhalb der Typtabelle. Diese liegt als `src/native/boxes.i` neben `box.h`, dessen `Box<T>` ein Template ist:',
    'Import it from JavaScript, beside the header:': 'Importiere sie aus JavaScript, neben der Header-Datei:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Das Modul hat dann die Klassen `BoxInt` und `MapStringDouble`, und eine Funktion aus `box.h`, die ein `Box<int>` annimmt oder zurückgibt, lässt sich aufrufen. Eine Template-Instanz wird auch über SWIGs eigenes `%template` verfügbar, im `.i` neben ihrer Header-Datei nach dem `%include`: `%template(BoxInt) Box<int>;` macht die Klasse `BoxInt` verfügbar und `%template(largerInt) larger<int>;` die Funktion `largerInt`.',
    'Add a method to a class': 'Einer Klasse eine Methode hinzufügen',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` gibt einer Klasse Methoden, die ihre Header-Datei nicht hat. Der Rumpf einer Methode ist C++ und erreicht das Objekt als `$self`. Diese Datei liegt als `src/native/reading.i` neben `reading.h`. `Reading::as<T>()` ist ein Member-Template, das der Generator weglässt, und die hinzugefügten Methoden rufen es mit einem Typ auf:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Eine hinzugefügte Methode nimmt Strings, Zahlen und Objekte wie eine Methode der Klasse an, darf `static` sein und darf eine eigene Methode der Klasse mit einer anderen Anzahl von Argumenten überladen.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Ein Konstruktor wird genauso hinzugefügt, als Funktion, die das neue Objekt zurückgibt: Mit `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` im Block ergibt `new m.Reading(21, 6).value()` den Wert `21.6`. Seine Anzahl von Argumenten muss eine sein, die kein Konstruktor der Klasse hat. Hat die Klasse einen Konstruktor mit derselben Anzahl, lässt der Build den hinzugefügten mit einer Meldung weg; gib der Klasse stattdessen eine statische Methode, die das Objekt zurückgibt, wie `fromFahrenheit`.',
    'When a .i file is not enough': 'Wenn eine .i-Datei nicht reicht',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Kapsle den Code in C++: Eine einfache Klasse darüber, mit Typen, die verfügbar werden, wird wie jede andere verfügbar ([Wrapper für das, was nicht passt](/guide/cpp/#wrapper)). Wie der Generator ein Interface schreibt und was er nicht kann: [SWIG-Direktiven](/reference/bindings/swig/).',
};
