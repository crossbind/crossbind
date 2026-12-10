// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Japanese, keyed by its English.
export default {
    '33': '33',
    'Override points': '上書きポイント',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'ビルドを変更できる 16 か所（影響の小さいものから大きいものへ）と、それらが変える既定値。',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind は、すべてのビルドフラグ、環境変数、パス、ツールチェーンについて既定値を選びます。それを変更できる 16 か所を、影響の小さいものから大きいものへ 5 つの層に分けて示します。目的を果たせる最も影響の小さいものから始めてください。',
    'Layer 1: Target filter (narrow the build matrix)': '層 1：ターゲットのフィルター（ビルドの組み合わせを絞る）',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'ビルドする組み込みのターゲットを制限します。既定値は何も変えず、不要なターゲットを省きます。',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'これを**最初に**使う場面：より早くリリースしたい場合（社内向けの Node のツールに iOS はビルドしない）や、パッケージごとのビルドを制約する場合（wasm 専用のパッケージに ios/android の版を定義する理由はない）。',
    'Layer 2: Per-target declarative overrides': '層 2：ターゲットごとの宣言的な上書き',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        '一致するターゲットについて、crossbind が独自の CMakeLists でコンパイルするソース（ネイティブのソースと生成されたバインディング）にコンパイラーフラグを追加します。依存関係のエントリも追加されます。アップストリームのライブラリの CMake の configure フラグ（`-D…`）は、そのレシピの `getBuildParams`（#11）に書きます。`specs.cmake` の下の配列は拒否されます。',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'emcc のコマンドに `-s` / `-O` のフラグを追加します。Wasm のみです。',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        '実行中のモジュールの環境変数。値は `(state, target)` の純粋関数にでき、crossbind は env を読むたびにそれを呼び出します（[ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)）。値の中の `_CROSSBIND_DATA_PATH_` は実行時のデータフォルダーになります。`crossbind.config.js` にトップレベルの `env` はありません。',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'データファイルを `.data` のプリロードに同梱します。',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        '特定の `.a` の名前をリンクの行から外します。アップストリームのライブラリが別の推移的な依存関係と衝突する場合に使います。',
    'Layer 3: crossbind.config.js global': '層 3：crossbind.config.js のグローバル',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        '既定の「このターゲットはビルドできるか」のチェックを上書きします（既定：ターゲットの出力バイナリがすでに存在すれば true を返します）。CI の一部で重いターゲットを省くのに便利です。',
    '8. extensions: [...], without and overrides': '8. extensions: [...]、without と overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` には、プロジェクトのビルドに使うもの（ライブラリ、パッケージソース、言語、アプリの拡張機能）を、`gdal({ features: ['jpeg2000'] })` のようにそれぞれオプション付きで並べます（[グラフ](/reference/extension-api/libraries/#the-graph)）。ライブラリのプラットフォームのパッケージは、それぞれの `package.json` が示す順（ADR-0002 による pnpm のトポロジカル順）でリンクされ、グラフ内に `target.runtime` が `'mt'` のライブラリがあると、自動的に `mt` に昇格します。",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` はグラフが持ち込むはずのライブラリや拡張機能を除外し、`overrides: { proj: { getBuildParams } }` は別のフラグでライブラリをソースから再ビルドします（[ビルドのカスタマイズ](/guide/customizing-a-build/)）。どちらもビルドしているプロジェクトでだけ読まれます。",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'プロジェクトの既定の代わりに独自の `CMakeLists.txt` を指定します。必要になることはまれです：crossbind に同梱の CMakeLists はほとんどすべてのプロジェクトで動きます。',
    'Layer 4: crossbind.build.js hooks (package authors only)': '層 4：crossbind.build.js のフック（パッケージの作成者のみ）',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'これらは、アップストリームのライブラリをラップする `extensions/` のライブラリファミリの作成者向けです。利用する側のアプリは `crossbind.build.js` を書きません。',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'ソースの取得：CLI はこの URL の tarball をダウンロードして展開します。',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "`cmake configure`（`buildType: 'configure'` の場合は `configureProgram`、既定値は `./configure`）に追加するフラグを返します。現在の `target`、このターゲットの依存関係のパス（`depPaths.<libName>.header`、`.lib`）、ライブラリの拡張子（Android では `'so'`、それ以外では `'a'`）、ターゲットのビルドディレクトリを受け取ります。",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        '`dependencies` がすでにつなぐもの以外に、リンクの行に追加するライブラリを返します。',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'ビルド時の環境変数（文字列リテラルとしての CFLAGS、CXXFLAGS、LDFLAGS）。実行時のものである `targetSpecs[].specs.env`（#4）とは別です。',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] または sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        '正規表現でアップストリームのソースにパッチを当てます。アップストリームのライブラリに、ターゲット向けにコンパイルできない CPU の組み込み関数、生ポインター、プラットフォーム固有のアセンブリがある場合に使います。',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        '実例：gdal-wasm はこれで CPU の組み込み関数を条件付きにし、curl-wasm はソケットの呼び出しを `emscripten_fetch` に差し替えています。',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` は、展開したソースにすべてのターゲットのために一度だけパッチを当てます。`sourceReplaceList` は、`configure` のビルドでターゲットごとに、そのターゲットのソースのコピーに対して実行されます。',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "固定したリリースにないアップストリームの修正は、代わりに、アップストリームが公開した unified diff として `patches` に入れます：`patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`。これは `replaceList` の前に `git apply` で適用され、適用できないパッチはビルドを停止させます（[crossbind.build.js](/reference/config/crossbind-build/)）。",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'cmake の configure の前にシェルコマンドを実行します（例：autotools のプロジェクトでの `autoreconf -fi`）。',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` は configure の前にビルドディレクトリにファイルを入れます（gdal の empty.cpp によるリンカーへのヒント）。`copyToDist` は成果物と一緒に追加のファイルを同梱します（openssl の cacert.pem）。',
    'Layer 5: System (machine-wide)': '層 5：システム（マシン全体）',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json：マシン全体のキー',
    'Required for iOS device builds (not the simulator).': 'iOS のデバイス向けのビルドに必要です（シミュレーターには不要）。',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Android アプリのリリースとそのバンドルに署名する、このマシンのアップロード鍵。`crossbind app key upload` が設定します（[アップロード鍵](/guide/google-play/#upload-key)）。環境変数：`CROSSBIND_ANDROID_KEYSTORE`。',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        '`ANDROID_KEYSTORE` 内のアップロード鍵のエイリアス。環境変数：`CROSSBIND_ANDROID_KEY_ALIAS`。',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect の API キーの `.p8` ファイル。このキーで、`crossbind app store --send` と `crossbind app release` は App Store Connect にアクセスし、アップロードは Xcode のアカウントの代わりにこのキーで送られ、Apple は macOS アプリを公証します（[macOS アプリへの署名](/reference/app/installers/#signing-a-macos-app)）。`crossbind config set` はフルパスを保存し、キーの本文は受け付けません。環境変数：`CROSSBIND_APPLE_API_KEY`。',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'キーの ID。ファイル名が `AuthKey_<key id>.p8` のままなら、ファイル名からわかります。環境変数：`CROSSBIND_APPLE_API_KEY_ID`。',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'キーの発行者 ID。App Store Connect がキーの上に表示します。環境変数：`CROSSBIND_APPLE_API_ISSUER`。',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "ツールチェーンの手順を実行する場所。`'DOCKER_EXEC'` は、自分で作成した長時間動作するコンテナーを再利用します。crossbind がそれを作成することはなく、コンテナーがないか誤っている場合は、正確な `docker run` コマンド、名前、2 つのマウントを表示します。`'LOCAL'` は Docker を使わず、すべてのツールチェーンのインストールが必要です。`'REMOTE'` は、各イメージの手順をそのイメージのランナーに、下記のロックを待たずに送り、アドレスのないイメージの手順は停止させます（[リモートビルド](/guide/remote-builds/)）。Mac では、どのランナーでも `@crossbind/bridge-tools` が Android 以外のすべてのブリッジを作るので、Xcode がコンパイルする macOS や iOS のビルドは Mac だけで実行されます。どちらの Docker のランナーでも、同時に実行されるビルドは一度に 1 つずつコンパイルします。それらのコンテナーは Docker の VM のメモリを共有するからです。待っているビルドはその旨を表示し、`~/.crossbind/docker-compile.lock` を示します。環境変数：`CROSSBIND_RUNNER`。",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        '`RUNNER=REMOTE` での、そのイメージのランナーのアドレス。そのトークンは環境変数の `CROSSBIND_TOKEN_<IMAGE>` からだけ取得されます。環境変数：`CROSSBIND_REMOTE_URL_<IMAGE>`。',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        '`RUNNER=REMOTE` での、独自のアドレスを持たないすべてのイメージのランナー。そのトークンは `CROSSBIND_TOKEN` から取得されます。環境変数：`CROSSBIND_REMOTE_URL`。',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        '`registry.example.dev/crossbind` のような、ビルドイメージの取得元のレジストリのプレフィックス。crossbind はリリースのダイジェストを付け加えるので、ビルドは再現可能なままです。環境変数：`CROSSBIND_REGISTRY_MIRROR`。',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        '固定したイメージの代わりに wasm と wasi のビルドに使うイメージ。リリースのダイジェストのない参照では、再現性の保証が失われます。環境変数：`CROSSBIND_IMAGE_WEB`。',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'android のビルドでの同様のもの。環境変数：`CROSSBIND_IMAGE_ANDROID`。',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'android-app イメージの中でビルドしてパッケージにする、Android アプリでの同様のもの。環境変数：`CROSSBIND_IMAGE_ANDROID_APP`。',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        '環境変数のみ。Rust のツールイメージを試すために、そのイメージのビルドが Rust のツールイメージとしてマウントする、このマシンの Docker のイメージ。再現性の保証は失われます。イメージのマウントには Docker Engine 28 以降が必要です。',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'これらはマシン上のすべての crossbind のプロジェクトに適用されます。控えめに使ってください：プロジェクトと一緒には移動しません。',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` には、crossbind がマシン上に持つそのほかのものが保存されます：crossbind cloud のサインイン（`credentials.json`）、Android のアップロード鍵（`keys/`）、Android のデバッグ鍵（`android/`）、Windows では拡張機能のシークレット（`secrets/`）です。crossbind がダウンロードしたり再びビルドしたりできるもの（クレート、Conan のパッケージ、Hermes、Gradle のキャッシュ）は `~/.crossbind/cache/` にあり、ビルドが実行されていないときはいつでも削除できます。以前のリリースは設定を `~/.crossbind.json` に、キャッシュを `~/.crossbind/` 自体に保存していました。そこから更新した後の最初の実行で、設定は `~/.crossbind/config.json` に移され、それらのキャッシュは削除されます。ビルドはその後それらを `cache/` に再びダウンロードします。`RUNNER=DOCKER_EXEC` のコンテナーは `cache/` の一部をマウントするので、更新の後と `cache/` を削除した後には、コンテナーを作り直してください。',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '環境変数でのみ設定する `CROSSBIND_SCCACHE=1` は、C、C++、Objective-C、Objective-C++ のすべてのコンパイルを [sccache](https://github.com/mozilla/sccache) を通して行います。sccache は独自の `SCCACHE_*` 変数でキャッシュを指します：既定ではフォルダー、または `SCCACHE_BUCKET`、`SCCACHE_ENDPOINT`、`SCCACHE_REGION`、`AWS_*` のキーで S3 や R2 を指せます。',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'wasm のビルドはこれを使わずにコンパイルします：sccache は emscripten のコンパイルを一切キャッシュできないからです。',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'Windows のイメージのコンパイラーは自身の名前からターゲットを決めるので、crossbind はターゲットのプラットフォームとアーキテクチャを `SCCACHE_C_CUSTOM_CACHE_BUSTER` に付け加え、sccache はそれをすべてのキーのハッシュに含めます。',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Mac では `PATH` 上に sccache が必要です（`brew install sccache`）。Docker のビルドは、イメージファミリ 1.0.21 以降のイメージに含まれる sccache を実行し、設定を名前で受け取るので、キーがコマンドラインに載ることはありません。`SCCACHE_DIR` はマウントされ、`DOCKER_EXEC` ではプロジェクトの中にある必要があります。',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        'ランナーがキャッシュのキーを必要とすることになるので、`RUNNER=REMOTE` はこれを拒否します。',
    'Defaults reference': '既定値のリファレンス',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Emscripten のフラグ（常に有効、buildWasm.js が設定）',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 変更しない、✅ 安全に上書きできる、⚠️ 示した理由がある場合だけ変更する。',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**、release：最大の最適化。コード生成の問題をデバッグしている場合以外は変更しないでください。',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**、debug：最適化なし。',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**、wasm：SIMD128 命令セット。',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**、wasm64 のみ：64 ビットのメモリ。フラグではなく `target.arch` で設定されます。',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`**（デバッグでは `-sSTACK_OVERFLOW_CHECK=1` も）、リンクに Rust が含まれる場合：Rust のコードのためのスタック。C++ のビルドは Emscripten の 64KB のままです。設定でサイズを指定すると、そちらが優先されます（下記の `STACK_SIZE` を参照）。',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** と **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**、mt のみ：最大 2 つのワーカーのスレッドプール（`hardwareConcurrency` を使えない場合は 1 つ）。`PTHREAD_POOL_SIZE` は調整できます（下記を参照）。',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**、mt のみ：プールが保持する数より多くの pthread が求められると中止し、プールは拡張しません。`1`（警告して拡張）や `0`（何も表示せずに拡張）に下げるのは、コードが際限なくスレッドを開始する場合だけにしてください。',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**、常時：embind のバインディングライブラリ。必須です。',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**、Bridge のアーカイブのみ：embind の登録（静的初期化子）を保持します。アプリで `export.wholeArchive: true` を指定すると、すべてのアーカイブを丸ごとリンクする以前のレイアウトに戻ります。ライブラリも自身の設定で同じことを宣言できます。',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**、常時：Wasm EH による C++ の例外。`throw` が動くために必須です。',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**、常時：asm.js ではなく wasm を出力します。',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**、常時：crossbind のバンドルが依存する ES モジュールのラッパー。',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**、常時：`eval` も `new Function` も使いません。厳格な Content Security Policy の下で必須です。',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**、常時：関数テーブルのサイズ。「Cannot enlarge function table」が出たら増やします。',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**、常時：ヒープが実行時に拡張します。無効にしないでください。',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**、常時：crossbind の fs アダプターが依存するファイルシステムを常に含めます。',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**、browser と node：OPFS が依存する新しいファイルシステムのバックエンド。',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`、`-Wl,--wrap=__syscall_fdatasync`**、node：ホストのファイルに対する `fsync` と `fdatasync` が、WasmFS の Node のバックエンドでトラップせずに成功します。',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**、常時：crossbind のバンドルが依存する JavaScript の名前空間。',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 は、サポートするすべてのエンジンで WebAssembly の BigInt 統合を有効にします。そのため crossbind は、非推奨の `WASM_BIGINT` 設定を渡す代わりに、ツールチェーンのその既定値に頼っています。`i64` の値は引き続き `bigint` として JavaScript の境界を越えます。',
    'Per-runtimeEnv flags': 'runtimeEnv ごとのフラグ',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'CMake のフラグ（getCmakeParameters.js が設定）',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**：`general.name`。内部用です。',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**：振り分けのための platform、arch、runtime、buildType。',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**、wasm と ios：emcc と iOS のフレームワークが必要とする静的ライブラリ。',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**、android：Android の動的読み込みが必要とする共有ライブラリ。',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**、wasm と ios：上の逆。',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**、プラットフォームごと：ツールチェーンの固定。',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**、android：NDK の API レベル。固定です（下記の Android の API レベルを参照）。',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**、android：1 つの C++ ランタイム。Android は `type_info` をアドレスで比較するので、アプリのすべてのライブラリは、アプリに同梱する 1 つの `libc++_shared.so` をリンクします。',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**、ios：iOS の最小バージョン。固定です（下記の iOS のデプロイメントターゲットを参照）。',
    'System defaults': 'システムの既定値',
    Variable: '変数',
    Source: 'ソース',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Docker イメージの固定',
    'Android API': 'Android API',
    'CMake flag': 'CMake のフラグ',
    'iOS deployment': 'iOS のデプロイメント',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': '埋め込み（release）／マーカー（debug）',
    'iOS only': 'iOS のみ',
    'Emscripten cache': 'Emscripten のキャッシュ',
    '`/emsdk/upstream/emscripten/cache` in the web image': 'web イメージの `/emsdk/upstream/emscripten/cache`',
    'WASI flags (`-p wasi`)': 'WASI のフラグ（`-p wasi`）',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'コンパイル（C と C++）：`--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false`（C++ では + `-fwasm-exceptions`）。明示的な `--target` が重要です：sdk の clang の既定は依然として wasip1 だからです。wasi-libc の `setjmp.h` を使えるようにするのは `-mexception-handling` のターゲット機能で、エンジンは標準の EH 形式しか実行しないので、legacy の切り替えがあります。',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'リンク（順序が重要なので、すべてのアーカイブの後）：`-lunwind -lsetjmp -lwasi-emulated-*` と `assets/wasi-runtime/stubs.c`（きれいに失敗する `dlopen` 系の関数と、何もしない `pthread_atfork`）。',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` は、`SEEK_END` を `fstat` と絶対位置の `SEEK_SET` に置き換えます。これにより、wasi-sdk 34 の p3 の libc で、末尾からの負のオフセットも含め、その後の書き込みが返された位置で行われます。',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'ターゲットごとの追加のフラグ：`targetSpecs[].specs.binary.wasiFlags`。',
};
