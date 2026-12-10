// The guide's "Custom bindings" page (src/guide/pages/custom-bindings.js) in Polish, keyed by its English.
export default {
    'Custom bindings': 'Niestandardowe bindingi',
    'Write a SWIG interface by hand where the generated one is not enough: type mappings, a template registered by hand, a method a class lacks.':
        'Napisz ręcznie interfejs SWIG tam, gdzie wygenerowany nie wystarcza: mapowania typów, szablon zarejestrowany ręcznie, metoda, której brakuje klasie.',
    'crossbind generates a SWIG `.i` interface for every header it binds. Write one by hand only when the generated one is not enough; for anything else a [C++ wrapper](/guide/cpp/#wrapper) is easier to reason about, and does not drift when SWIG changes.':
        'crossbind generuje interfejs SWIG `.i` dla każdego pliku nagłówkowego, który udostępnia. Pisz go ręcznie tylko wtedy, gdy wygenerowany nie wystarcza; w każdym innym przypadku [klasę opakowującą w C++](/guide/cpp/#wrapper) łatwiej zrozumieć i nie przestaje ona pasować, gdy zmienia się SWIG.',
    'When to write one': 'Kiedy go napisać',
    'Write your own `.i` for one of these:': 'Napisz własny plik `.i` w jednym z tych przypadków:',
    '**Type mappings** with `%typemap`, as turning an unusual upstream type into one JavaScript takes.':
        '**Mapowania typów** z `%typemap`, na przykład aby zamienić nietypowy typ z projektu źródłowego na typ, który przyjmuje JavaScript.',
    '**Some names only:** a header has 100 and you want 10, while a generated `.i` binds them all.':
        '**Tylko niektóre nazwy:** plik nagłówkowy ma ich 100, a potrzebujesz 10, podczas gdy wygenerowany plik `.i` udostępnia wszystkie.',
    '**Renaming** with `%rename`, for a C++ name that is a reserved word in JavaScript, or a more idiomatic one.':
        '**Zmiana nazw** z `%rename` dla nazwy C++, która jest słowem zarezerwowanym w języku JavaScript, albo na nazwę bardziej idiomatyczną.',
    "**Leaving members out** with `%ignore`: a declaration the library never defines, or a member you do not want bound, in a header you cannot change. For whole names, cpp's `ignoredDeclarations` does the same without a `.i` file ([cpp()](/reference/extension-options/cpp/)).":
        '**Pomijanie składowych** z `%ignore`: deklaracja, której biblioteka nigdy nie definiuje, albo składowa, której nie chcesz udostępniać, w pliku nagłówkowym, którego nie możesz zmienić. Dla całych nazw to samo robi opcja `ignoredDeclarations` rozszerzenia cpp, bez pliku `.i` ([cpp()](/reference/extension-options/cpp/)).',
    '**Directors**, for polymorphism across the two languages (rare).':
        '**Directors** do polimorfizmu między oboma językami (rzadko).',
    '**A type the generator leaves out**, as a template instance or a container outside the [type table](/guide/cpp/#types), registered by hand ([below](#register)).':
        '**Typ, który generator pomija**, na przykład instancja szablonu albo kontener spoza [tabeli typów](/guide/cpp/#types), zarejestrowany ręcznie ([poniżej](#register)).',
    "**A method or a constructor the class lacks**, with `%extend`, written in the `.i` and called from JavaScript as the class's own ([below](#extend)).":
        '**Metoda lub konstruktor, których brakuje klasie**, z `%extend`, zapisane w pliku `.i` i wywoływane z kodu JavaScript jak własne metody klasy ([poniżej](#extend)).',
    'Where crossbind finds it': 'Gdzie crossbind go znajduje',
    'crossbind uses a hand-written `.i` instead of generating one when it finds it in one of two places, in this order.':
        'crossbind używa ręcznie napisanego pliku `.i` zamiast generować własny, gdy znajdzie go w jednym z dwóch miejsc, w tej kolejności.',
    'Beside the header': 'Obok pliku nagłówkowego',
    'When `src/native/foo.h` has `src/native/foo.i` beside it, crossbind uses that file:':
        'Gdy obok `src/native/foo.h` jest `src/native/foo.i`, crossbind używa tego pliku:',
    'In another folder': 'W innym folderze',
    'Point cpp at the folder that holds the `.i` files, in `crossbind.config.js`:':
        'Wskaż rozszerzeniu cpp folder z plikami `.i` w pliku `crossbind.config.js`:',
    "cpp reads `paths.module`, which defaults to `paths.native`, for `.i` files, and `ext.module` names the endings it takes, `['i']` by default.":
        "cpp szuka plików `.i` w `paths.module`, którego wartość domyślna to `paths.native`, a `ext.module` wymienia przyjmowane końcówki nazw, domyślnie `['i']`.",
    'A minimal interface': 'Minimalny interfejs',
    'Name the module after the file in upper case, as generated files do, and save the file beside the header it includes.':
        'Nazwij moduł tak jak plik, wielkimi literami, jak robią to pliki generowane, i zapisz plik obok pliku nagłówkowego, który dołącza.',
    'Register a type by hand': 'Zarejestruj typ ręcznie',
    'A `.i` file can carry embind registrations of its own, for a type the generator leaves out: a template instantiation, or a container outside the type table. This one stands beside `box.h`, whose `Box<T>` is a template, as `src/native/boxes.i`:':
        'Plik `.i` może zawierać własne rejestracje embind dla typu, który generator pomija: instancjacji szablonu albo kontenera spoza tabeli typów. Ten plik leży obok `box.h`, którego `Box<T>` jest szablonem, jako `src/native/boxes.i`:',
    'Import it from JavaScript, beside the header:': 'Zaimportuj go w kodzie JavaScript obok pliku nagłówkowego:',
    "The module then has the classes `BoxInt` and `MapStringDouble`, and a function of `box.h` that takes or returns a `Box<int>` can be called. A template instance also binds through SWIG's own `%template`, in the `.i` beside its header after the `%include`: `%template(BoxInt) Box<int>;` binds the class `BoxInt`, and `%template(largerInt) larger<int>;` the function `largerInt`.":
        'Moduł ma wtedy klasy `BoxInt` i `MapStringDouble`, a funkcję z `box.h`, która przyjmuje lub zwraca `Box<int>`, można wywołać. Instancję szablonu można też udostępnić przez własną dyrektywę SWIG `%template` w pliku `.i` obok jej pliku nagłówkowego, po `%include`: `%template(BoxInt) Box<int>;` udostępnia klasę `BoxInt`, a `%template(largerInt) larger<int>;` funkcję `largerInt`.',
    'Add a method to a class': 'Dodaj metodę do klasy',
    "`%extend` gives a class methods its header does not have. A method's body is C++ and reaches the object as `$self`. This one stands beside `reading.h` as `src/native/reading.i`. `Reading::as<T>()` is a member template, which the generator leaves out, and the added methods call it with a type:":
        '`%extend` daje klasie metody, których nie ma jej plik nagłówkowy. Ciało metody to kod C++, który sięga obiektu jako `$self`. Ten plik leży obok `reading.h` jako `src/native/reading.i`. `Reading::as<T>()` to szablon składowej, który generator pomija, a dodane metody wywołują go z typem:',
    'An added method takes strings, numbers and objects as a method of the class does, may be `static`, and may overload a method the class has itself under another argument count.':
        'Dodana metoda przyjmuje ciągi znaków, liczby i obiekty tak jak metoda klasy, może być `static` i może przeciążać metodę, którą klasa sama ma, z inną liczbą argumentów.',
    'A constructor is added the same way, as a function that returns the new object: with `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` in the block, `new m.Reading(21, 6).value()` is `21.6`. Its argument count must be one that no constructor of the class has. When the class has a constructor of the same argument count, the build leaves the added one out with a line; give the class a static method that returns the object instead, as `fromFahrenheit` does.':
        'Konstruktor dodaje się w ten sam sposób, jako funkcję zwracającą nowy obiekt: z `Reading(int whole, int tenths) { return new Reading(whole + tenths / 10.0); }` w bloku `new m.Reading(21, 6).value()` zwraca `21.6`. Jego liczba argumentów musi być inna niż w każdym konstruktorze klasy. Gdy klasa ma konstruktor o tej samej liczbie argumentów, budowanie pomija dodany konstruktor i wypisuje o tym wiersz; zamiast tego daj klasie metodę statyczną, która zwraca obiekt, tak jak `fromFahrenheit`.',
    'When a .i file is not enough': 'Gdy plik .i nie wystarcza',
    'Wrap the code in C++: a plain class over it, with types that bind, binds as any other ([Wrapping what does not fit](/guide/cpp/#wrapper)). How the generator writes an interface, and what it cannot do: [SWIG directives](/reference/bindings/swig/).':
        'Opakuj kod w C++: zwykła klasa nad nim, z typami, które da się udostępnić, jest udostępniana jak każda inna ([Opakowywanie tego, co się nie mieści](/guide/cpp/#wrapper)). Jak generator pisze interfejs i czego nie potrafi: [Dyrektywy SWIG](/reference/bindings/swig/).',
};
