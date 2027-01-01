// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Japanese, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'conan() のオプション、レシピが到達できるもの、conan.lock、型、ライセンス、制限。',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` は、ConanCenter の C と C++ のパッケージをプロジェクトに提供します。このページでは、必要なもの、レシピが到達できるもの、ロックファイル、バインドする型、報告するライセンス、そして制限を挙げます。',
    Options: 'オプション',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` は、`conan:` がインポートするパッケージを、それぞれ Conan のパッケージ名で受け取ります：',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        '値はバージョン、Conan のバージョン範囲、または `{ version, options, cmake }` です。`options` にはレシピが定義するオプションを、`cmake` にはレシピにオプションがない項目の CMake 変数を書きます（例: `cmake: { HDF5_ENABLE_THREADS: false }`）。',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        '`gdal()` や `tiff()` のようにプロジェクトが zlib の移植版をリンクする場合、zlib を必要とするパッケージはその移植版を使い、そのバージョンでビルドされます。',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'プロジェクトが使うライブラリや拡張機能も、同じ方法で自身のパッケージを宣言できます。たとえば gdal の feature `jpeg2000` は openjpeg を宣言します。各パッケージは 1 回だけインストールされます：プロジェクト自身の宣言が優先され、なければオプションが一致する場合の最も高いバージョンが採用され、そのことが 1 行で示されます。オプションが異なる場合は、プロジェクトがそのパッケージを宣言するまでビルドが停止します。',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'レシピにないオプションは、`conan install` の後でビルドを停止させます。zlib が Windows で `fPIC` を外すように、レシピがターゲットで外す既定のオプションは、そこではスキップされます。',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` は、パッケージのインクルードディレクトリの下にあるヘッダーファイルを、サブディレクトリも含めて指定します：`conan:libxml2/libxml/parser.h`。',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        '`conan({ … })` が宣言していないパッケージをインポートすると、ビルドは失敗します。libpng の下の zlib のように、別のパッケージが必要とするパッケージは、いずれにせよビルドされてリンクされ、宣言すればインポートできます。',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'conan を登録していないプロジェクトでの `conan:` インポートは、`crossbind add @crossbind/extension-conan` を示してビルドを停止させます。',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` は設定できるオプションではありません：すべてのパッケージはモジュールに静的にリンクされます。',
    Requirement: '要件',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        '既定の Docker ランナーでは、Web、Android、Linux アドオン、Windows アドオンのビルドに何もインストールする必要はありません：ツールチェーンのイメージに Conan（イメージファミリ 1.0.11 からは 2.33）が入っているからです。iOS と macOS のパッケージは、どのランナーでも Mac 上の Xcode でビルドされるので、`PATH` 上に Conan 2.19 以降と CMake が必要です（`brew install conan` または `pipx install conan`）。Xcode より古い Conan のリリースでも、Xcode の clang を受け付けます。`PATH` 上の `conan` が受け付けるかどうかは、`crossbind doctor` が示します。パッケージの最初のビルドには、ConanCenter と、レシピがダウンロードするソースのためにネットワークが必要です。',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        '`RUNNER=local` では、Web のビルドに `PATH` 上の Conan 2.19 以降、Emscripten、CMake が必要です。Android、Linux、Windows のパッケージはそこでは拒否されます：イメージの NDK、sysroot、llvm-mingw が必要だからです。',
    'What a recipe can reach': 'レシピが到達できるもの',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'レシピは Python で、パッケージ自身のビルドシステムを実行します。crossbind はそれをほかのすべてから切り離します：',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        '各 `conan install` には専用の作業ディレクトリと Conan ホームが与えられ、どちらも終了時に削除されます。レシピがそこに書き込むプラグイン、フック、リモート、設定が次のインストールに及ぶことはなく、リモートへのログインも引き継がれません：パッケージは Conan の既定のリモートである ConanCenter から取得します。',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        '既定の `RUNNER=docker` では、コンテナーに見えるのはパッケージストアとその作業ディレクトリで、プロジェクトは見えません。コンテナーが返すものは、何かをコピーする前に確認されます：名前とライブラリ名は単純な名前でなければならず、すべてのパスは、リンクをたどった後も、ストア内のパッケージ自身のフォルダーの中になければなりません。',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'レシピが、それを使うコードのために宣言する define は、1 つの引数として、単純な名前と単純な値（英字、数字、`_`、値では `. + - / , :` も）の場合にだけコンパイルに届きます。それ以外は通知とともに除かれます。',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'ストア自体は共有されていて書き込み可能です：クレートのビルドスクリプトが cargo のレジストリキャッシュを変えうるのと同じく、あるプロジェクトのためにビルドしたレシピが、後で別のプロジェクトがそこから取り出すものを変えることがあります。すべてのパッケージをビルドし直すには、`~/.crossbind/cache/conan/store` を削除してください。',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        '`CROSSBIND_RUNNER=docker-exec` では、Conan は、ランナーがワークスペース用に起動する常駐コンテナーで実行されます。',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        '`RUNNER=remote` では、conan はパッケージのイメージのランナーで実行されます：作業ディレクトリが送られ、ソースとビルドフォルダーはランナーに残り、ビルドされたパッケージはローカルのストアに戻ります（[リモートビルド](/guide/remote-builds/)）。',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        '`RUNNER=local` では、また iOS と macOS ではどのランナーでも、レシピはほかのホストのビルドと同じく、お使いのマシン上で、お使いの権限で実行されます。',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        '最初のインストールで、`crossbind.config.js` の隣に `conan.lock` が書き出されます。すべてのパッケージのバージョンとレシピのリビジョンを固定するので、コミットしてください。以降のインストールはそれに従い、まだ挙げられていない依存関係を追加します。削除すると、すべてのバージョンが改めて解決されます。',
    Types: '型',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "各 `conan:` インポートは、`.crossbind/conan/types/` にあるアンビエントモジュール `declare module 'conan:zlib/zlib.h'` で型付けされ、`@crossbind/typescript-config` がそれを含めます（[TypeScript](/reference/js/typescript/) を参照）。",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        '宣言には、アプリがインポートする前から、ヘッダーファイルのバインド可能なすべての関数が並びます。コンパイルに組み込まれるのはインポートしたものだけです。パッケージの `ignoredDeclarations` は引き続き適用されます。',
    Licenses: 'ライセンス',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` は、ビルドのすべての Conan パッケージを、レシピが宣言するライセンス（レシピのリストはそのすべてとして `AND` で結合）、レシピがダウンロードするソースの URL と SHA-256、パッケージが同梱するライセンスの本文とともに一覧表示します。SBOM ではそれを `pkg:conan/<package>@<version>` と示します。最後のビルドがインストールしたものを読むので、チェックアウトしたばかりの場合は先にビルドしてください。それまでは、パッケージを除く代わりにエラーで停止します。',
    Limits: '制限',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'WASI のビルドはできません：Conan には WASI ターゲットがまったくないため、conan が登録されている間は `-p wasi` が停止します。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Emscripten、NDK、iOS、macOS、Linux の sysroot、llvm-mingw 向けにビルドできないレシピは、Conan 自身のエラーでビルドを失敗させます。多くの場合、レシピのオプションで失敗する部分をオフにできます。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Web と React Native のビルドは、パッケージ自身のアーカイブだけをリンクします：レシピが求めるシステムライブラリや Apple のフレームワークは追加されないので、そこでそれらを必要とするパッケージは、そのシンボルでビルドを停止させます。',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'ヘッダーファイルはビルド済みライブラリのヘッダーファイルと同じ範囲でバインドされます（[C++ の型](/reference/bindings/cpp/)）：C の API はバインドされ、`gzprintf` のような可変長引数の関数は名前でインポートした場合にバインドされます。テンプレートはバインドされません。',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'パッケージは ConanCenter からのみ取得します。ほかのリモートや、そこへのログインには対応していません。',
};
