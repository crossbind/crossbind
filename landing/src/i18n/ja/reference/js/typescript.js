// The reference's "TypeScript" page (src/reference/pages/js/typescript.js) in Japanese, keyed by its English.
export default {
    TypeScript: 'TypeScript',
    'The .d.ts files crossbind writes for the headers and crates you import, and what they leave as any.':
        'インポートするヘッダーファイルとクレートについて crossbind が書き出す .d.ts ファイルと、それが any のまま残すもの。',
    'crossbind writes a `.d.ts` for each header and crate you import, so an editor knows every bound function and class.':
        'crossbind はインポートする各ヘッダーとクレートについて `.d.ts` を書き出すので、エディターはバインドされたすべての関数とクラスを把握できます。',
    'Declarations of every native import, C++ headers, app-local `.rs` files, `cargo:` crates and `conan:` headers, go under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`, never next to your sources. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'すべてのネイティブのインポート（C++ のヘッダーファイル、アプリ内の `.rs` ファイル、`cargo:` のクレート、`conan:` のヘッダーファイル）の宣言は、ソースの隣ではなく、`.crossbind/types/`、`.crossbind/rust-crates/types/`、`.crossbind/conan/types/` の下に置かれます。共有の設定をインストールし、一度だけそれを継承します（TypeScript 5.5 以降）：',
    'It overlays `.crossbind/types/` on the project with `rootDirs`, so `./native/x.h` and `./native/x.rs` find their declarations, and includes those of `cargo:` and `conan:`. A tsconfig with an `include` of its own replaces that list: keep `.crossbind/rust-crates/types/**/*.d.ts` and `.crossbind/conan/types/**/*.d.ts` in yours. With another `paths.cache`, write both settings with that folder in place of `.crossbind`; when you extend another config too, give `extends` both, as an array.':
        'これは `rootDirs` で `.crossbind/types/` をプロジェクトに重ねるので、`./native/x.h` と `./native/x.rs` はそれぞれの宣言を見つけられます。また、`cargo:` と `conan:` の宣言も含めます。独自の `include` を持つ tsconfig はそのリストを置き換えるので、自分のものに `.crossbind/rust-crates/types/**/*.d.ts` と `.crossbind/conan/types/**/*.d.ts` を残してください。別の `paths.cache` を使う場合は、`.crossbind` の代わりにそのフォルダーで両方の設定を書きます。ほかの設定も継承する場合は、`extends` に両方を配列で指定します。',
    'What an import gets': 'インポートで得られるもの',
    "From a C++ header, classes get typed constructors, fields and methods, for what the bindings take: primitives, `std::string` and `shared_ptr<Class>`. A Rust import's types follow [Rust types](/reference/bindings/rust/). `initNative` returns `Promise<unknown>`.":
        'C++ のヘッダーからは、バインディングが受け付けるもの（プリミティブ、`std::string`、`shared_ptr<Class>`）について、クラスに型付きのコンストラクター、フィールド、メソッドが付きます。Rust のインポートの型は [Rust の型](/reference/bindings/rust/)に従います。`initNative` は `Promise<unknown>` を返します。',
    'What the parser does not understand is left out with a log line, and its name typed `any`, as vector classes are: the list of names always comes from the bridge, so none is missing. Wrap one in a typed facade where it matters.':
        'パーサーが理解できないものは、ログの 1 行とともに除外され、ベクターのクラスと同じく、その名前は `any` で型付けされます：名前のリストは常にブリッジから来るので、欠けるものはありません。重要な場合は、型付きのファサードで包んでください。',
    'Worker mode': 'ワーカーモード',
    "The declarations describe the module as it is called on the page thread. In worker mode every call returns a promise: set `dts: 'promise'` in `crossbind.config.js` so every generated return type is a `Promise` too. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) gets such types by itself.":
        "宣言は、ページのスレッドで呼び出す場合のモジュールを表します。ワーカーモードではすべての呼び出しが Promise を返すので、`crossbind.config.js` で `dts: 'promise'` を設定し、生成されるすべての戻り値の型も `Promise` にしてください。[`-sJSPI`](/reference/bindings/cpp/#jspi) でリンクしたモジュールは、自動的にそのような型になります。",
    'Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X(...)` anyway, which does nothing on a sync runtime and is needed under a worker.':
        'TypeScript には非同期のコンストラクターがないので、コンストラクターは同期的なものとして型付けされたままです：それでも `await new X(...)` と書いてください。同期のランタイムでは何もせず、ワーカーでは必要になります。',
    "A package's types": 'パッケージの型',
    "An app does not type the headers of the packages it uses: each package publishes its own. `cpp({ types: true })` in the package's `crossbind.config.js` writes one declaration over every public header, in `dist/types/index.d.ts`, and sets `types` and `typesVersions` in its `package.json`; a package meant for worker mode adds `dts: 'promise'`. Only the module's own helpers, as `FS`, still need typings by hand.":
        "アプリは、使うパッケージのヘッダーファイルを型付けしません：各パッケージが自身の型を公開します。パッケージの `crossbind.config.js` の `cpp({ types: true })` は、すべての公開ヘッダーを対象とする 1 つの宣言を `dist/types/index.d.ts` に書き出し、その `package.json` に `types` と `typesVersions` を設定します。ワーカーモード向けのパッケージは `dts: 'promise'` を追加します。手書きの型定義が必要なのは、`FS` のようなモジュール自身のヘルパーだけです。",
};
