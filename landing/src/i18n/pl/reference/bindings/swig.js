// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Polish, keyed by its English.
export default {
    'SWIG directives': 'Dyrektywy SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Jak crossbind generuje interfejs SWIG dla każdego pliku nagłówkowego i na co uważać, pisząc go ręcznie.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind generuje plik interfejsu SWIG `.i` dla każdego pliku nagłówkowego. Ta strona opisuje, jak to robi i co musi zachować plik napisany ręcznie.',
    'How auto-generation works': 'Jak działa automatyczne generowanie',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Dla każdego pliku nagłówkowego w `paths.header` w cpp (domyślnie `paths.native`, a to domyślnie `src/native`) crossbind generuje plik `.i` z następującą zawartością:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'Plik nagłówkowy jest dołączany bez zmian, obsługa `shared_ptr` jest włączona, a moduł ma nazwę pliku. To właściwe ustawienie dla prawie każdego pliku nagłówkowego.',
    Caveats: 'Zastrzeżenia',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Ręczny plik `.i` całkowicie zastępuje automatycznie generowany.** Odpowiadasz wtedy za `%feature("shared_ptr")` i resztę. Jeśli o nich zapomnisz, zwracane `shared_ptr` staną się w JS nieprzezroczystymi wskaźnikami.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**To `%include "myheader.h"` informuje SWIG o Twoich symbolach.** Bez niego plik `.i` jest pusty, nawet z blokiem `%{ #include ... %}` (ten blok trafia tylko do wygenerowanego kodu opakowującego, a nie do tablicy symboli SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**Plik `.i` jest częścią pamięci podręcznej budowania.** Wystarczy edytować sam ten plik, a następne budowanie ponownie utworzy jego most; plik nagłówkowy nie musi się zmieniać.',
};
