// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Japanese, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'crossbind がソースからビルドする ConanCenter の C や C++ のライブラリを、conan: スキームでインポートします。',
    "Declare a ConanCenter package in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a port's.":
        '`crossbind.config.js` で ConanCenter のパッケージを宣言し、`conan:` プレフィックスでそのヘッダーファイルをインポートします。crossbind はパッケージをソースからビルドして静的にリンクし、ポートのものと同じようにヘッダーをバインドします。',
    'What you need': '必要なもの',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        '既定の Docker ランナーでは、Web、Android、Linux、Windows のビルドに何もインストールする必要はありません。イメージに Conan が入っているからです。iOS と macOS のパッケージは、どのランナーでも Mac 上の Xcode でビルドされるので、`PATH` 上に Conan 2.19 以降と CMake が必要です。パッケージの最初のビルドにはネットワークが必要です。',
    'Under `RUNNER=LOCAL`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        '`RUNNER=LOCAL` では、Web のビルドに `PATH` 上の Conan 2.19 以降、Emscripten、CMake が必要です。Android、Linux、Windows のパッケージはそこではビルドできません。',
    'Declare the package': 'パッケージを宣言する',
    "`packages.conan` holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`packages.conan` には `conan:` がインポートするものを入れます。キーは Conan のパッケージ名で、値はバージョン、Conan のバージョン範囲、またはレシピのオプションを文字列、数値、真偽値で指定する `{ version, options }` です。',
    '`shared` cannot be set: every package links statically.': '`shared` は設定できません。どのパッケージも静的にリンクされます。',
    'Import a header': 'ヘッダーファイルをインポートする',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `packages.conan` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too.":
        '`conan:<package>/<header>` は、サブフォルダーを含め、パッケージの include フォルダーにあるヘッダーファイルを指します：`conan:libxml2/libxml/parser.h`。`packages.conan` が宣言していないパッケージをインポートすると、ビルドは失敗します。別のパッケージが必要とするパッケージ（libpng の下の zlib）は、どちらにしてもビルドされてリンクされます。それもインポートするには宣言してください。',
    'The header binds like any [library header](/guide/bindings/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'ヘッダーは、ほかの[ライブラリのヘッダーファイル](/guide/bindings/#imports)と同じようにバインドされます。バンドラーなしの Node.js は、`crossbind build -e node` が書き出すフックを通して `conan:` のインポートを解決します（[Node.js](/guide/node/)）。',
    'Through your own header': '独自のヘッダーファイルを通して',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'どのパッケージのヘッダーファイルもネイティブのインクルードパスにあるので、独自のヘッダーファイルから使えます。テンプレートやヘッダーオンリーのライブラリのように、直接バインドできないものに到達する方法でもあります：',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'libfmt の `fmt::format_error` のように、パッケージの中で投げられた例外は、`catch` に届きます。ソースは、Windows での libcurl の `CURL_STATICLIB` のように、レシピが利用者向けに宣言する定義付きでコンパイルされます。',
    'React Native and Node.js': 'React Native と Node.js',
    'The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator; run `pod install` again after you change `packages.conan`.':
        '同じインポートは、Android と iOS の React Native アプリでも動きます。Android のパッケージは API レベル 33 向けにビルドされます。`minSdkVersion` がそれより低いアプリでは、新しい libc の関数を呼び出すパッケージはリンクに失敗します。iOS のパッケージは iOS 15.1 向けに、デバイスとシミュレーターの両方でビルドされます。`packages.conan` を変更した後は、もう一度 `pod install` を実行してください。',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'macOS、Linux、Windows 向けの [Node.js のアドオン](/guide/node/#addon)は、そのターゲット向けのパッケージを、レシピが求めるシステムライブラリとともにリンクします。それらのシンボルはアドオンの中にとどまるので、Node.js がエクスポートする zlib や OpenSSL と衝突することはありません。',
    'What a build does': 'ビルドの処理',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=LOCAL`). A target installs again only when `packages.conan`, the toolchain or `conan.lock` changes. A debug build links the release archives.':
        'ConanCenter はこれらのツールチェーン向けのバイナリを公開していないので、パッケージの最初のビルドではソースからコンパイルします。ビルドしたパッケージは、すべてのプロジェクトが共有する `~/.crossbind/cache/conan/store` に残ります（iOS、macOS、`RUNNER=LOCAL` では `~/.crossbind/cache/conan-local/store`）。ターゲットが再インストールされるのは、`packages.conan`、ツールチェーン、`conan.lock` のいずれかが変わったときだけです。デバッグビルドはリリースのアーカイブをリンクします。',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        '各インストールは Conan のログ全体を `.crossbind/conan/logs/<target>.log` に書き出します。失敗したインストールは、その末尾も表示します。',
    'What a recipe can reach': 'レシピが到達できるもの',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'レシピはパッケージ自身のビルドシステムを実行する Python なので、crossbind はランナーが許す限りそれを囲い込みます：',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        '各 `conan install` には専用の作業ディレクトリと Conan ホームが与えられ、終了時に削除されます。レシピが書き込むプラグイン、フック、リモート、設定が、次のインストールに及ぶことはありません。',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        '既定の Docker ランナーでは、コンテナーに見えるのはパッケージストアとその作業ディレクトリだけで、プロジェクトは見えません。また、コンテナーが返すパスはすべて、何かをコピーする前に確認されます。[リモートランナー](/guide/remote-builds/)が送り返すのは、ビルドしたパッケージだけです。',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'ストアは共有されていて書き込み可能なので、あるプロジェクトのためにビルドしたレシピが、後で別のプロジェクトがそこから取り出すものを変えることがあります。すべてのパッケージをビルドし直すには、`~/.crossbind/cache/conan/store` を削除してください。',
    'Under `RUNNER=LOCAL`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        '`RUNNER=LOCAL` では、またどのランナーでも iOS と macOS では、レシピはお使いのマシン上で、お使いの権限で実行されます。',
    'The lockfile': 'ロックファイル',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        '最初のインストールで、`crossbind.config.js` の隣に `conan.lock` が書き出されます。すべてのパッケージのバージョンとレシピのリビジョンを固定するので、コミットしてください。以降のインストールはそれに従います。削除すると、すべてのバージョンが改めて解決されます。',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        '各 `conan:` インポートは `.crossbind/conan/types/` の宣言で型付けされ、`@crossbind/typescript-config` がそれを含めます。独自の `include` を持つ tsconfig には、`.crossbind/conan/types/**/*.d.ts` を入れる必要があります。型にはヘッダーのすべての関数が載りますが、組み込んでコンパイルされるのはインポートしたものだけです。',
    Licenses: 'ライセンス',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/guide/cli/#licenses)).':
        '`crossbind licenses` は、ビルドのすべての Conan パッケージを、そのライセンス、ソース、ライセンスの本文とともに一覧表示します。最後のビルドがインストールしたものを読むので、チェックアウトしたばかりの場合は先にビルドしてください（[CLI](/guide/cli/#licenses)）。',
    Limits: '制限',
    'No WASI: Conan has no WASI target. While `packages.conan` declares a package, name your platforms with `-p` so `crossbind build` skips WASI.':
        'WASI はありません。Conan には WASI のターゲットがないからです。`packages.conan` がパッケージを宣言している間は、`crossbind build` が WASI を飛ばすように、`-p` でプラットフォームを指定してください。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Emscripten、NDK、iOS、macOS、Linux の sysroot、llvm-mingw 向けにビルドできないレシピは、Conan 自身のエラーで失敗します。多くの場合、そのオプションで失敗する部分をオフにできます。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Web と React Native のビルドは、パッケージ自身のアーカイブだけをリンクします。レシピが求めるシステムライブラリや Apple のフレームワークは追加されません。',
    "A header binds as far as a port's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'ヘッダーはポートのものと同じ範囲でバインドされます。C の API はバインドされ、可変長引数の関数は名前でインポートした場合にバインドされ、テンプレートはバインドされません。',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'パッケージは ConanCenter からのみ取得します。ほかのリモートや、そこへのログインには対応していません。',
};
