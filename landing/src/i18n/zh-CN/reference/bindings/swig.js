// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Chinese (China), keyed by its English.
export default {
    'SWIG directives': 'SWIG 指令',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'crossbind 如何为每个头文件生成 SWIG 接口，以及手写接口时的注意事项。',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind 会为每个头文件生成一个 SWIG `.i` 接口文件。本页说明它是如何生成的，以及手写的接口文件必须保留哪些内容。',
    'How auto-generation works': '自动生成的工作方式',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        '对于 cpp 的 `paths.header`（默认为 `paths.native`，其默认为 `src/native`）中的每个头文件，crossbind 会生成一个 `.i` 文件，其中：',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        '头文件按原样包含，`shared_ptr` 支持处于开启状态，模块以文件命名。这对几乎所有头文件都是合适的。',
    Caveats: '注意事项',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**手写的 `.i` 会完全取代自动生成的文件。**你需要自己负责 `%feature("shared_ptr")` 等内容。如果忘了它们，`shared_ptr` 返回值在 JS 中会变成不透明指针。',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` 才是让 SWIG 知道你的符号的方式。**没有它，即使有 `%{ #include ... %}` 块，`.i` 也是空的（那个块只会注入到生成的包装代码中，而不会进入 SWIG 的符号表）。',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**`.i` 是构建缓存的一部分。**只编辑它，下一次构建也会重新生成桥接层；头文件无需改动。',
};
