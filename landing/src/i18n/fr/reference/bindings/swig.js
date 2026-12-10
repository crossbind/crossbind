// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in French, keyed by its English.
export default {
    'SWIG directives': 'Directives SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'Comment crossbind génère une interface SWIG pour chaque fichier d’en-tête, et les pièges d’une interface écrite à la main.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind génère un fichier d’interface SWIG `.i` pour chaque fichier d’en-tête. Cette page explique comment, et ce que doit conserver un fichier écrit à la main.',
    'How auto-generation works': 'Comment fonctionne la génération automatique',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'Pour chaque fichier d’en-tête de `paths.header` de cpp (par défaut `paths.native`, lui-même `src/native` par défaut), crossbind génère un fichier `.i` contenant\u00a0:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'Le fichier d’en-tête est inclus tel quel, la prise en charge de `shared_ptr` est activée, et le module porte le nom du fichier. Cela convient à presque tous les fichiers d’en-tête.',
    Caveats: 'Mises en garde',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**Un `.i` manuel remplace entièrement la génération automatique.** C’est à vous de gérer `%feature("shared_ptr")` et le reste. Oubliez-les, et les retours `shared_ptr` deviennent des pointeurs opaques en JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**C’est `%include "myheader.h"` qui fait connaître vos symboles à SWIG.** Sans lui, le `.i` est vide même avec le bloc `%{ #include ... %}` (celui-ci n’injecte que dans la surcouche générée, pas dans la table des symboles de SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**Le `.i` fait partie du cache de build.** Modifiez-le seul, et le build suivant recrée son bridge\u202f; le fichier d’en-tête n’a pas besoin de changer.',
};
