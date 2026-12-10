// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Chinese (Taiwan), keyed by its English.
export default {
    'SWIG directives': 'SWIG 指示詞',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'crossbind 如何為每個標頭檔產生 SWIG 介面，以及手寫介面時的注意事項。',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind 會為每個標頭檔產生一個 SWIG `.i` 介面檔。本頁說明它是如何產生的，以及手寫的介面檔必須保留哪些內容。',
    'How auto-generation works': '自動產生的運作方式',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        '對於 cpp 的 `paths.header`（預設為 `paths.native`，其預設為 `src/native`）中的每個標頭檔，crossbind 會產生一個 `.i` 檔案，其中：',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        '標頭檔照原樣引入，`shared_ptr` 支援處於開啟狀態，模組以檔案命名。這對幾乎所有標頭檔都是適當的。',
    Caveats: '注意事項',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**手寫的 `.i` 會完全取代自動產生的檔案。**你需要自己負責 `%feature("shared_ptr")` 等內容。如果忘了它們，`shared_ptr` 回傳值在 JS 中會變成不透明的指標。',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` 才是讓 SWIG 知道你的符號的方式。**沒有它，即使有 `%{ #include ... %}` 區塊，`.i` 也是空的（那個區塊只會注入到產生的包裝程式碼中，而不會進入 SWIG 的符號表）。',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**`.i` 是建置快取的一部分。**只編輯它，下一次建置也會重新產生橋接層；標頭檔不需要變更。',
};
