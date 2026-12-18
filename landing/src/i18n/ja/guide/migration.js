// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Japanese, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'cpp.js 1.x からの移行',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'cpp.js 1.0.4 と crossbind 2.0 の間で変わったこと：名前、パッケージ、設定、CLI、ランタイム API と、プロジェクトを移行する手順。',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind は、同じヘッダーインポートのモデルを持つ、新しい名前の cpp.js です。手順を順に進めてください。ほとんどのプロジェクトに必要なのは最初の 5 つです。[cpp.js 1.x のドキュメント](https://v1.crossbind.dev)は引き続き公開されています。',
    'What was renamed': '名前が変わったもの',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`（CLI とコア）',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`（7 つのプラグイン）',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind` の `crossbind()`。すべてのバンドラーに 1 つのプラグイン（[手順 4](#bundler)）',
    '`@cpp.js/package-<name>`, every platform in one package': '`@cpp.js/package-<name>`（すべてのプラットフォームが 1 つのパッケージに）',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`（プラットフォームごとに分割：`-wasm`、`-android`、`-ios`、`-wasi`）',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`（パッケージの作成者のみ）',
    '`.cppjs/` cache directory': 'キャッシュディレクトリ `.cppjs/`',
    '`~/.cppjs.json` system config': 'システムの設定 `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': '`env` のプレースホルダー `_CPPJS_DATA_PATH_`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers': 'iOS のバンドルとフレームワークの識別子 `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'Docker イメージ `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` と `ghcr.io/crossbind/android`（CLI の中でダイジェストで固定）',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        '2025 年 1 月の cpp.js 1.0.4 が、1.x の最後のリリースでした。現在のバージョンは npm の `{tag}` タグの crossbind {release} です。[変更履歴](/changelog/)は両方の系列を扱っています。',
    'Coming from a cpp.js 2.0 beta?': 'cpp.js 2.0 のベータから移行する場合',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'cpp.js として公開された 2.0 のベータには、ここで説明する設定、CLI、ランタイム API がすでにありました。当てはまるのは表の名前の変更だけです：パッケージ名、設定ファイルの名前、CLI の名前、ネイティブの識別子。cpp.js の最後のドキュメントは [cpp.js.org](https://cpp.js.org/) で引き続き公開されています。',
    '1. Requirements': '1. 要件',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind には **Node.js 24.20 以降**が必要です（cpp.js は 18 でした）。Docker、モバイル向けの CMake 3.28 以降、iOS 向けの Xcode と CocoaPods は変わりません。最初の安定版のリリースまで、crossbind のパッケージは npm の `{tag}` タグにあるので、インストールコマンドには `{suffix}` が付きます。',
    '2. Replace the packages': '2. パッケージを置き換える',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        '1.x のパッケージは Web、Android、iOS のバイナリをまとめて持っていました。2.x のライブラリはプラットフォームごとに分かれています：ブラウザー、Node.js、エッジ向けの `-wasm`、アプリと React Native 向けの `-android` と `-ios`、WASI 向けの `-wasi`。`crossbind add` は、メタパッケージ `@crossbind/extension-gdal` を、ビルドする各プラットフォームのバリアントとともにインストールします。',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        '1.x の 11 個のライブラリ（expat、GDAL、GEOS、GeoTIFF、iconv、PROJ、SpatiaLite、SQLite3、libTIFF、WebP、zlib）はすべて公開されており、新しいライブラリも加わっています。[ライブラリ](/extensions/#libraries)に一覧があります。',
    '3. Rename and update the config': '3. 設定の名前を変えて更新する',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        '`cppjs.config.js` の名前を `crossbind.config.js` に変えます。プロジェクトの設定を最上位に移し、プロジェクトが使う拡張機能を挙げます。',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**ライブラリが拡張機能になります。** `dependencies: [proj]` は、`@crossbind/extension-proj` からインポートする `extensions: [proj()]` になります。`crossbind add @crossbind/extension-proj` は、ビルドするプラットフォーム向けのパッケージとともにこれをインストールします。',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**プラットフォームごとの設定の場所が変わります。** プラットフォームと出力はプロジェクトで選択します。ターゲットによって変わるデータ、環境、フラグは関数として書きます。',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        '新しい形式で使える設定は[設定](/reference/config/crossbind-config/)を参照してください。',
    '4. Swap the bundler plugin': '4. バンドラープラグインを入れ替える',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup、Webpack、Rspack では、cpp.js のプラグインがあった場所に同じ `crossbind()` を入れます。Webpack と Rspack では、プラグインの `getRule()` と `getDevServerConfig()` の行も削除します。`crossbind()` が両方を追加するからです。Metro の設定は `crossbind(...)` の中に入れ、React Native のアプリは `@cpp.js/plugin-react-native` の代わりに `@crossbind/extension-react-native` と `@crossbind/extension-react-native-ios` をインストールします。[バンドラープラグイン](/reference/extension-options/tools/)と [React Native](/guide/react-native/#metro) を参照してください。',
    '5. Update the JavaScript': '5. JavaScript を更新する',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'ヘッダーファイルのインポートは、`@crossbind/extension-gdal/gdal.h` のようにライブラリのパッケージ名が新しくなるほかは、パスが変わりません。`initNative()` は、`initCppJs()` にはなかったオプションを受け取ります：ワーカーモード、永続的なストレージ、環境変数（[Runtime API](/reference/js/init-native/#options)）。',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        '返されるモジュールのヘルパーは名前が変わりません：`toArray`、`toVector`、`getFileBytes`、`getFileList`、`autoMountFiles`。変わったことは 2 つです：',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` は `getRandomPath()` になりました。',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'ブラウザーのファイルは、もう `/virtual/` の下にはありません。`/memfs/<app>/` の下に、永続的なストレージでは `/opfs/<app>/` の下にマウントされます（[ファイル](/guide/files/)）。`autoMountFiles` は新しいパスを返すので、その戻り値だけを使うコードは引き続き動きますが、ハードコードした `/virtual/...` のパスは動きません。',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '以前の 2.0 ベータの `process.env.CROSSBIND_APP_PLATFORM` は `process.env.CROSSBIND_PLATFORM` になりました（[ページとデバイス](/reference/app/page/#the-device)）：ビルドが置き換えるのは新しい名前だけです。',
    '6. CLI and output names': '6. CLI と出力の名前',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        '`crossbind build` を実行します。プラットフォームには `-p`、アーキテクチャには `-a`、スレッド（`st` か `mt`）には `-t`、出力には `-o`、ビルドの種類には `-b` を使います。たとえば `crossbind build -p wasm -o node -t st` は、シングルスレッドの Node モジュールをビルドします。',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        '`crossbind config` で設定を確認し、`crossbind config set NAME value` で 1 つを変更し、`crossbind config delete NAME` で削除します。',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        '`CROSSBIND_RUNNER=docker-exec crossbind build` では、コンテナーが自動で起動します。`crossbind docker-exec delete` はワークスペースのコンテナーを削除し、それをまだ使っているビルドを中断します。',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        '以前のバージョンでは、別の設定を変えたときにデフォルトのランナーが保存されることがありました。crossbind は `~/.crossbind/config.json` の `DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL` を、ファイルを書き換えずに `docker`、`docker-exec`、`local` として読みます。新しい名前を保存するには、たとえば `crossbind config set RUNNER docker` を実行します。`REMOTE` の場合は、自分のサーバーなら `remote`、crossbind cloud なら `cloud` を選びます。`CROSSBIND_RUNNER` はファイルより優先され、新しい名前が必要です。',
    'New in 2.x.': '2.x で新しく追加。',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`、`.node.js`、`.edge.js`：ターゲットがファイル名に含まれます。',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`。たとえば `wasm-wasm32-mt-release` や `android-arm64-v8a-mt-release`。このフォルダーに書き込むのはライブラリだけです：アプリは自身のアーカイブを `.crossbind/prebuilt/` に置きます。以前のバージョンがアプリに残した `dist/prebuilt/` はもう使われないので、削除してください。',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'ビルドしたモジュールをファイル名でインポートするスクリプトや Cloudflare Worker には、新しいパスが必要です。現在の名前は [Node.js](/guide/node/) と[エッジ](/guide/edge/)にあります。',
    '7. Rebuild native apps': '7. ネイティブのアプリを再ビルドする',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'iOS のフレームワークは、`org.js.cpp.<name>` ではなく `dev.crossbind.<name>` で識別されます。React Native のプロジェクトでは `pod install` をもう一度実行し、両方のプラットフォームを再ビルドしてください。JavaScript 側には手順 5 以上のことは必要ありません。',
    'What you gain, optional': '得られるもの（任意）',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/)：`.rs` のインポート、`cargo({ … })`、`rust({ crate })` パッケージ。',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[実行可能ファイル](/guide/executables/)：`platform: 'wasi'` のビルドと、`-standalone-wasi` のコマンドツール。",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[スレッドとワーカー](/guide/threads/)：`threading: 'mt'` とワーカーモード。",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[ファイル](/guide/files/)：ブラウザーでの OPFS による永続的なストレージ。',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        '`dts` で生成される TypeScript の型。[設定](/reference/config/crossbind-config/)を参照してください。',
    Checklist: 'チェックリスト',
    'Node.js 24.20 or newer.': 'Node.js 24.20 以降。',
    'Packages swapped; one library variant per platform.': 'パッケージを入れ替えた。ライブラリのバリアントはプラットフォームごとに 1 つ。',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` に名前を変え、依存関係のインポートとターゲットの設定を更新した。',
    'Bundler plugin import renamed.': 'バンドラープラグインのインポートの名前を変えた。',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` は `initNative` に。ハードコードした `/virtual/` のパスはない。',
    'Build scripts use the new CLI flags and output names.': 'ビルドのスクリプトが新しい CLI のフラグと出力の名前を使っている。',
    'Mobile: pods reinstalled, both apps rebuilt.': 'モバイル：Pod を再インストールし、両方のアプリを再ビルドした。',
    Versions: 'バージョン',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        '2025 年 1 月の cpp.js 1.0.4 が、1.x の最後のリリースでした。現在のバージョンは crossbind {release} です。[変更履歴](/changelog/)は両方の系列を扱っています。',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind には **Node.js 24.20 以降**が必要です（cpp.js は 18 でした）。Docker、モバイル向けの CMake 3.28 以降、iOS 向けの Xcode と CocoaPods は変わりません。',
};
