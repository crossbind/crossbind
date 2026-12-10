// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Japanese, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'パッケージのビルドフックのファイルのすべてのエクスポートと、CLI がそれぞれを呼び出すタイミング。',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'パッケージの作成者が書くファイルで、パッケージがラップするアップストリームのライブラリを取得してビルドする方法を記述します。アプリがこれを書くことはありません。ビルドは、そのエクスポートを隣の `crossbind.config.js` の `config.build` にマージします。',
    Shape: '形',
    Source: 'ソース',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'アップストリームの tarball の URL。CLI はこれをダウンロードして `state.config.paths.build` に展開します。`version` は `package.json` の `nativeVersion` フィールドです。',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        '同じ tarball を配信するほかの https の URL。`getURL` からのダウンロードが失敗するか、そのバイトが `sha256` と一致しない場合、CLI はこれらを順に試します。ライセンスと SBOM の行には引き続き `getURL` が記載されます。',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        '`getURL` が返す tarball のチェックサムで、ダウンロード時に確認されます。ライセンスと SBOM の行、そして `-bin` パッケージの来歴ブロックはここから値を取り、バイナリを公開するパッケージではこれが必要です。',
    'Build system': 'ビルドシステム',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` は CMake の configure とビルドの手順を実行します。`'configure'` は、[extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) のように、autotools のプロジェクト向けに `./configure && make` を実行します。",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "`buildType: 'configure'` の場合：実行する configure スクリプト。OpenSSL のものは大文字の C で始まる `./Configure` です。",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "`buildType: 'configure'` の場合：1 回の `make` では足りない場合に、段階に分けた make の手順。OpenSSL では `make all` の後に `make install` が必要です。",
    'Tools and vendored copies': 'ツールと同梱されたコピー',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        '`-bin` パッケージのみ：そのツールのマップ。ビルドはこれから npm のコマンドのシム、`.npmignore`、`crossbind-bin.json`、マルチコールのツールを導き出し、`crossbind.provenance` と複合ライセンスを `package.json` に書き込みます。そのスキーマは [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema) にあります。',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'GDAL の組み込みのコーデックのように、アップストリームが成果物にコンパイルするサードパーティのコードを、プラットフォームごとに指定します。`crossbind licenses` はそれらから、ソースツリーのライセンス文とともにライセンス表示と SBOM の行を作ります。ビルドはライセンス文を `dist/licenses/<name>/` にコピーするので、npm からインストールしたパッケージにも含まれます。',
    'Configure step': 'configure の手順',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "追加の CMake の `-D` フラグ、または `configure` の引数。`target` はビルドのターゲット `{ platform, arch, runtime, … }`、`depPaths` はこのターゲットの依存関係のパス `depPaths.<libName>.header` と `.lib`、`ext` は Android では `'so'`、それ以外では `'a'`、`buildPath` はターゲットのビルドフォルダーです。`'wasm'`、`'android'`、`'ios'` のような `target.platform` と、`'st'` か `'mt'` の `target.runtime` で分岐します。",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        '`CFLAGS`、`CXXFLAGS`、`LDFLAGS` のようなビルドの環境変数で、それぞれ `NAME=value` の文字列です。コードが実行される環境を設定する、`crossbind.config.js` の `targetSpecs[].specs.env` とは別のものです。',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        '`dependencies` がリンクするもの以外に、リンクの行に追加するライブラリ。必要になることはまれです：ほとんどのアップストリームのライブラリは自身の依存を宣言しています。',
    'Changing the source': 'ソースの変更',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'configure の前に展開したソースを変更します：`regex` を、`state.config.paths.build` からの相対の glob である `paths` が指定するファイルに照合し、`replacement` で置き換えます。GDAL の wasm ビルドはこの方法で CPU の組み込み関数を条件付きにし、curl のものは Emscripten の Fetch API に差し替え、SQLite の Android ビルドは Makefile を修正しています。',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        'ターゲットとその依存関係のパスから正規表現や置換文字列を作るための、関数としての `replaceList`。',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'リリースされたソースに対する unified diff で、パスはそのルートからの相対です。`replaceList` の前に `git apply` で一度だけ適用されるので、git が `PATH` 上にある必要があります。適用できないパッチはビルドを停止させ、パッチを追加、変更、削除するとソースが再び展開され、すべてのターゲットが再ビルドされます。`advisories` はパッチが修正するものを指定し、依存関係のボットは固定されたリリースに対してそれらのアドバイザリを報告しなくなります。リリースに含まれたパッチは削除します。zlib、jpegturbo、expat は、この方法でアップストリームのセキュリティ修正を取り込んでいます。',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'configure の前にビルドフォルダーにコピーするファイルで、それぞれ指定したパスにコピーされます。GDAL はこの方法で空の `.cpp` を追加し、リンカーが取りこぼすオブジェクトファイルを含めるようにしています。',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'ビルドした成果物の横に同梱するファイルで、それぞれ出力フォルダーの下の指定したパスに置かれます。OpenSSL はこの方法で CA バンドルを同梱しています。',
    Lifecycle: 'ライフサイクル',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        '設定の読み込み後、どのターゲットもビルドされる前に、`state` を一度だけ変更します。ほとんどのパッケージでは必要ありません。',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'CMake の configure の手順の前に実行するコマンド。autotools のプロジェクトが、`replaceList` による変更の後に configure スクリプトを再生成する場合などに使います。',
    'How the CLI uses these hooks': 'CLI がこれらのフックを使う方法',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        '各プラットフォームのパッケージ（`-wasm`、`-android`、`-ios` など）について、ビルドは次のことを行います：',
    "Reads the package's `nativeVersion` from `package.json`.": '`package.json` からパッケージの `nativeVersion` を読みます。',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        '`getURL(version)` を呼び出して `state.config.paths.build` を用意し、ダウンロードが失敗するか `sha256` と一致しない間は、`getMirrors(version)` の各 URL を順に試します。',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "ビルドします：`buildType: 'cmake'` では `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`、`buildType: 'configure'` では `[configureProgram || './configure'] [getBuildParams flags] && make && make install` です。",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        '成果物（`.a`、`include/` など）を `state.config.paths.output` に集めます。',
};
