// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Italian, keyed by its English.
export default {
    'SWIG directives': 'Direttive SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Come crossbind genera un’interfaccia SWIG per ogni file di intestazione, e le avvertenze per scriverne una a mano.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind genera un file di interfaccia SWIG `.i` per ogni file di intestazione. Questa pagina spiega come, e cosa deve mantenere uno scritto a mano.',
    'How auto-generation works': 'Come funziona la generazione automatica',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Per ogni file di intestazione in `paths.header` di cpp (che per impostazione predefinita è `paths.native`, a sua volta `src/native` per impostazione predefinita), crossbind genera un file `.i` con:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'Il file di intestazione viene incluso così com’è, il supporto per `shared_ptr` è attivo e il modulo prende il nome dal file. Va bene per quasi ogni file di intestazione.',
    Caveats: 'Avvertenze',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Un `.i` manuale sostituisce interamente quello generato.** Sei tu responsabile di `%feature("shared_ptr")` e del resto. Se li dimentichi, i valori restituiti `shared_ptr` diventano puntatori opachi in JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**È `%include "myheader.h"` a comunicare a SWIG i tuoi simboli.** Senza di esso, il `.i` è vuoto anche con il blocco `%{ #include ... %}` (quello inserisce codice solo nel wrapper generato, non nella tabella dei simboli di SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**Il `.i` fa parte della cache della build.** Modifica solo quello e la build successiva ne ricrea il bridge; il file di intestazione non deve cambiare.',
};
