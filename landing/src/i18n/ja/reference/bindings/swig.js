// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Japanese, keyed by its English.
export default {
    'SWIG directives': 'SWIG ディレクティブ',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'crossbind が各ヘッダーファイルの SWIG インターフェイスを生成する方法と、手作業で書く場合の注意点。',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'crossbind は、すべてのヘッダーファイルについて SWIG の `.i` インターフェイスファイルを生成します。このページでは、その方法と、手書きのファイルが守るべきことを説明します。',
    'How auto-generation works': '自動生成の仕組み',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'cpp の `paths.header`（既定値は `paths.native` で、その既定値は `src/native`）にある各ヘッダーファイルについて、crossbind は次の内容の `.i` ファイルを生成します：',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'ヘッダーファイルはそのままインクルードされ、`shared_ptr` のサポートが有効になり、モジュールにはファイルにちなんだ名前が付きます。ほとんどすべてのヘッダーファイルではこれで問題ありません。',
    Caveats: '注意点',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**手書きの `.i` は自動生成を完全に上書きします。** `%feature("shared_ptr")` などは自分で記述する必要があります。忘れると、`shared_ptr` の戻り値は JS で不透明なポインターになります。',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**SWIG にシンボルを伝えるのは `%include "myheader.h"` です。** これがないと、`%{ #include ... %}` ブロックがあっても `.i` は空になります（このブロックは生成されるラッパーに挿入されるだけで、SWIG のシンボルテーブルには入りません）。',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**`.i` はビルドキャッシュの一部です。** これだけを編集しても、次のビルドがそのブリッジを作り直します。ヘッダーファイルを変更する必要はありません。',
};
