// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in German, keyed by its English.
export default {
    'SWIG directives': 'SWIG-Direktiven',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Wie crossbind für jede Header-Datei eine SWIG-Schnittstelle generiert, und was beim Schreiben von Hand zu beachten ist.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind generiert für jede Header-Datei eine SWIG-Schnittstellendatei `.i`. Diese Seite beschreibt, wie, und was eine von Hand geschriebene beibehalten muss.',
    'How auto-generation works': 'Wie die automatische Generierung funktioniert',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Für jede Header-Datei in `paths.header` von cpp (standardmäßig `paths.native`, standardmäßig `src/native`) generiert crossbind eine `.i`-Datei mit:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'Die Header-Datei wird unverändert eingebunden, die Unterstützung für `shared_ptr` ist aktiv, und das Modul ist nach der Datei benannt. Das passt für fast jede Header-Datei.',
    Caveats: 'Fallstricke',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Eine manuelle `.i` ersetzt die automatische Generierung vollständig.** Du bist für `%feature("shared_ptr")` und den Rest verantwortlich. Vergisst du sie, werden `shared_ptr`-Rückgaben in JS zu undurchsichtigen Zeigern.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` teilt SWIG deine Symbole mit.** Ohne es ist die `.i` leer, selbst mit dem Block `%{ #include ... %}` (der nur in den generierten Wrapper einfügt, nicht in die Symboltabelle von SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**Die `.i` gehört zum Build-Cache.** Bearbeite nur sie, und der nächste Build erstellt ihre Bridge neu; die Header-Datei muss sich nicht ändern.',
};
