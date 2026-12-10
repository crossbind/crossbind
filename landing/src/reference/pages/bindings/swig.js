export default {
    slug: 'bindings/swig',
    title: 'SWIG directives',
    description: 'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.',
    lede: 'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.',
    blocks: [
        { type: 'h2', id: 'how-auto-generation-works', text: 'How auto-generation works' },
        {
            type: 'p',
            text: 'For each header in cpp\'s `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:',
        },
        {
            type: 'code',
            file: 'SWIG',
            code: `%module FILENAME_UPPER

%feature("shared_ptr")
%feature("polymorphic_shared_ptr")
%include "path/to/header.h"`,
        },
        {
            type: 'p',
            text: 'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.',
        },

        { type: 'h2', id: 'caveats', text: 'Caveats' },
        {
            type: 'ol',
            items: [
                '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.',
                '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).',
                '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.',
            ],
        },
    ],
};
