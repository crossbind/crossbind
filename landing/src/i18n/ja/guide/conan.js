// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Japanese, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'crossbind がソースからビルドする ConanCenter の C や C++ のライブラリを、conan: スキームでインポートします。',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'ConanCenter のパッケージを `crossbind.config.js` の `conan({ … })` に宣言し、そのヘッダーファイルを `conan:` プレフィックスでインポートします。crossbind はパッケージをソースからビルドし、静的にリンクし、ヘッダーファイルをビルド済みライブラリのものと同じように JavaScript にバインドします。',
    'What you need': '必要なもの',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        '既定の Docker ランナーでは、Web、Android、Linux、Windows のビルドに何もインストールする必要はありません。イメージに Conan が入っているからです。iOS と macOS のパッケージは、どのランナーでも Mac 上の Xcode でビルドされるので、`PATH` 上に Conan 2.19 以降と CMake が必要です。パッケージの最初のビルドにはネットワークが必要です。',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        '`RUNNER=local` では、Web のビルドに `PATH` 上の Conan 2.19 以降、Emscripten、CMake が必要です。Android、Linux、Windows のパッケージはそこではビルドできません。',
    'Declare the package': 'パッケージを宣言する',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` は conan をインストールして登録します。その呼び出しには `conan:` がインポートするものを書きます。キーは Conan パッケージ名、値はバージョン、Conan のバージョン範囲、またはレシピのオプションを文字列・数値・真偽値で指定する `{ version, options }` です。',
    '`shared` cannot be set: every package links statically.': '`shared` は設定できません。どのパッケージも静的にリンクされます。',
    'Import a header': 'ヘッダーファイルをインポートする',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` は、パッケージの include フォルダー（サブフォルダーを含む）にあるヘッダーファイルを指します：`conan:libxml2/libxml/parser.h`。`conan({ … })` が宣言していないパッケージをインポートすると、ビルドは失敗します。別のパッケージが必要とするパッケージ（libpng の下の zlib）はいずれにしてもビルドされリンクされます。インポートもする場合は宣言してください。プロジェクトが登録しているライブラリも conan にパッケージを宣言できます。各パッケージは 1 回だけビルドされ、プロジェクトが宣言したとおりに、なければオプションが一致する最も高いバージョンでビルドされます。',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'ヘッダーファイルは、ほかの[ライブラリのヘッダーファイル](/guide/cpp/#imports)と同じようにバインドされます。バンドラーなしの Node.js は、`crossbind build -o node` が書き出すフックを通して `conan:` のインポートを解決します（[Node.js](/guide/node/)）。',
    'Through your own header': '独自のヘッダーファイルを通して',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'どのパッケージのヘッダーファイルもネイティブのインクルードパスにあるので、独自のヘッダーファイルから使えます。テンプレートやヘッダーオンリーのライブラリのように、直接バインドできないものに到達する方法でもあります：',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'libfmt の `fmt::format_error` のように、パッケージの中で投げられた例外は、`catch` に届きます。ソースは、Windows での libcurl の `CURL_STATICLIB` のように、レシピが利用者向けに宣言する定義付きでコンパイルされます。',
    'React Native and Node.js': 'React Native と Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 31: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        '同じインポートは、Android と iOS の React Native アプリでも動きます。Android のパッケージは API レベル 31 向けにビルドされます。`minSdkVersion` がそれより低いアプリでは、新しい libc の関数を呼び出すパッケージはリンクに失敗します。iOS のパッケージは iOS 15.1 向けに、デバイスとシミュレーターの両方でビルドされ、`react-native-crossbind` の pod がそのアーカイブをリンクします。Metro は arm64-v8a 向けの Android のヘッダーファイルを読むので、x86_64 だけをビルドするアプリでもそれらのパッケージはビルドされます。ネイティブビルドは Metro がブリッジをバンドルする前にパッケージをインストールし、その最初のビルドより前に起動した Metro サーバーも、パッケージが配置されるとそれを取り込みます。',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'macOS、Linux、Windows 向けの [Node.js のアドオン](/guide/node/#addon)は、そのターゲット向けのパッケージを、レシピが求めるシステムライブラリとともにリンクします。それらのシンボルはアドオンの中にとどまるので、Node.js がエクスポートする zlib や OpenSSL と衝突することはありません。',
    'What a build does': 'ビルドの処理',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'パッケージはビルドの開始時にインストールされます：Vite と Rollup の `buildStart`、Webpack と Rspack の `beforeRun` と `watchRun`、`crossbind build`、React Native アプリの Gradle や Xcode のビルドが、それぞれ必要なすべてのリリースターゲットについて、crossbind が自身のツールチェーンから書き出すプロファイルを使って `conan install` を実行します：',
    Target: 'ターゲット',
    Built: 'ビルド場所',
    With: '使用するもの',
    wasm: 'wasm',
    'in the web image': 'web イメージ内',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        'イメージの `emcc`、`-fwasm-exceptions -msimd128`、`mt` では `-pthread`、wasm64 では `-sMEMORY64=1`',
    Android: 'Android',
    'in the android image': 'android イメージ内',
    "its NDK through the NDK's own CMake toolchain, API level 31 and `c++_static`":
        'NDK 自身の CMake ツールチェーンを通したイメージの NDK、API レベル 31、`c++_static`',
    iOS: 'iOS',
    'on your Mac': 'お使いの Mac 上',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        '`/Applications/Xcode.app` の clang とアーカイブツール、arm64、iOS 15.1、`libc++`',
    'Linux addons': 'Linux のアドオン',
    'in the linux image': 'linux イメージ内',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'glibc 2.28 または musl の sysroot に対する clang（`libc++`、`-fPIC`、`-pthread` 付き）',
    'macOS addons': 'macOS のアドオン',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        '`xcode-select` が選ぶ clang（macOS 11.0 向け、`libc++`、`-pthread` 付き）',
    'Windows addons': 'Windows のアドオン',
    'in the windows image': 'windows イメージ内',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'llvm-mingw の clang（`libc++`、`-pthread` 付き）',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'どれも crossbind 自身のライブラリのアーカイブと一致し、すべてのパッケージは静的にリンクされます。Mac では、Conan は `PATH` 上のもの（Apple のリンカーが読めないアーカイブを作る Homebrew の binutils など）より先に Xcode の `ar`、`nm`、`ranlib`、`strip` を見つけ、CMake と pkg-config は Homebrew と MacPorts がインストールしたものを除外します。',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter はこれらのツールチェーン向けのバイナリを公開していないため、パッケージの初回ビルドではソースからコンパイルします。Apple シリコンではエミュレーションで動く android イメージだと、さらに時間がかかります。crossbind は各パッケージをビルド済みライブラリと同じ構成の `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/` にコピーし、ビルド済みライブラリと同じようにリンクします。ビルドしたパッケージは `~/.crossbind/cache/conan/store` に残り、すべてのプロジェクトで共有されます（iOS、macOS、`RUNNER=local` では `~/.crossbind/cache/conan-local/store`）。ターゲットが再インストールされるのは、conan に宣言したパッケージ、ツールチェーン、`conan.lock` のいずれかが変わったときだけです。デバッグビルドはリリース用のアーカイブをリンクします。joltphysics のように、パッケージのヘッダーが `NDEBUG` によって変わる場合、そのビルドは自分のコードも `NDEBUG` 付きでコンパイルし、その旨を表示します。このとき `assert()` は無効になります。必要なファイルでは、パッケージのヘッダーの後に `#undef NDEBUG` と `#include <cassert>` を書きます。',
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
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        '`RUNNER=local` では、またどのランナーでも iOS と macOS では、レシピはお使いのマシン上で、お使いの権限で実行されます。',
    'The lockfile': 'ロックファイル',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        '最初のインストールで、`crossbind.config.js` の隣に `conan.lock` が書き出されます。すべてのパッケージのバージョンとレシピのリビジョンを固定するので、コミットしてください。以降のインストールはそれに従います。削除すると、すべてのバージョンが改めて解決されます。',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        '各 `conan:` インポートは `.crossbind/conan/types/` の宣言で型付けされ、`@crossbind/typescript-config` がそれを含めます。独自の `include` を持つ tsconfig には、`.crossbind/conan/types/**/*.d.ts` を入れる必要があります。型にはヘッダーファイルのすべての関数が載りますが、組み込んでコンパイルされるのはインポートしたものだけです。',
    Licenses: 'ライセンス',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` は、ビルドのすべての Conan パッケージを、そのライセンス、ソース、ライセンスの本文とともに一覧表示します。最後のビルドがインストールしたものを読むので、チェックアウトしたばかりの場合は先にビルドしてください（[CLI](/reference/cli/licenses/)）。',
    Limits: '制限',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'WASI は対象外です。Conan には WASI ターゲットがないため、conan が登録されている間は `crossbind build -p wasi` が停止します。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Emscripten、NDK、iOS、macOS、Linux の sysroot、llvm-mingw 向けにビルドできないレシピは、Conan 自身のエラーで失敗します。多くの場合、そのオプションで失敗する部分をオフにできます。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Web と React Native のビルドは、パッケージ自身のアーカイブだけをリンクします。レシピが求めるシステムライブラリや Apple のフレームワークは追加されません。',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'ヘッダーファイルはビルド済みライブラリのものと同じ範囲でバインドされます。C の API はバインドされ、可変長引数の関数は名前でインポートした場合にバインドされ、テンプレートはバインドされません。',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'パッケージは ConanCenter からのみ取得します。ほかのリモートや、そこへのログインには対応していません。',
};
