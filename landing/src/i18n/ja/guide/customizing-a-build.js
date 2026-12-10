// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Japanese, keyed by its English.
export default {
    'Customizing a build': 'ビルドのカスタマイズ',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'crossbind がビルドするものを、影響の小さい方法から順に変更します：ターゲットごとの設定、独自の方法でビルドする依存関係、ライブラリ自身のレシピ。',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind は、すべてのビルドフラグ、環境変数、パス、ツールチェーンに既定値を選びます。合わないものがあれば、変更は最小限にしてください：依存関係の上書きより先に `targetSpecs` のエントリを、独自のレシピより先に上書きを検討します。',
    'Start with the least invasive': '影響の最も小さい方法から始める',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        '上書きはどれも、見落としやすい形でビルドを既定から変えます。`targetSpecs[].specs.binary.emccFlags` でできることを `crossbind.build.js` のフックで行うと、プロジェクトの保守も理解も難しくなります。優先する順に：',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        '上書きしない：制約を[ターゲットフィルター](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix)として書き直します。',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`：実行中のモジュールの環境変数を含め、ターゲットごとに宣言的に変更します（[targetSpecs](/reference/config/crossbind-config/#target-specs)）。',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        '`crossbind.build.js` のフック：ライブラリの作者が、ソースを取得してビルドを実行するために書きます（[下記](#recipes)）。',
    "`~/.crossbind/config.json`, for this machine's defaults.": '`~/.crossbind/config.json`：このマシンの既定値。',
    'You want to': 'やりたいこと',
    Use: '使い方',
    'Change something for every build': 'すべてのビルドで何かを変更する',
    'Probably nothing: a `targetSpecs` entry with a precise filter': 'おそらく何もしない：正確なフィルターを付けた `targetSpecs` のエントリ',
    'Change something for one platform, runtime or build type': '1 つのプラットフォーム、ランタイム、ビルドの種類で何かを変更する',
    'A `targetSpecs` entry with that filter': 'そのフィルターを付けた `targetSpecs` のエントリ',
    'Pass an environment variable to the running module': '実行中のモジュールに環境変数を渡す',
    '`targetSpecs[].specs.env`, a function where it depends on the state': '`targetSpecs[].specs.env`（状態によって変わる場合は関数）',
    'Build a dependency another way, or leave it out': '依存関係を別の方法でビルドする、または除外する',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`crossbind.config.js` の `overrides` か `without`（[下記](#dependencies)）',
    'Patch the source of a library you wrap': 'ラップするライブラリのソースにパッチを当てる',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        'その `crossbind.build.js` の `replaceList` か `sourceReplaceList`',
    'Set the Xcode team, or pick a runner other than Docker': 'Xcode のチームを設定する、または Docker 以外のランナーを選ぶ',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'すべての上書きポイントと、それぞれが変更するもの、その例：[上書きポイント](/reference/config/overrides/)。',
    'Build a dependency your way': '依存関係を独自の方法でビルドする',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        '`@crossbind/extension-zlib` のようなライブラリを、公開されたビルド済み版とは違う形（別のバージョン、追加のビルドフラグ、パッチを当てたソース、ビルド済み版にない feature）でビルドしたい場合や、除外または置き換えたい場合は、アプリの `crossbind.config.js` の `overrides` と `without` で指定します。すると crossbind は、指定したライブラリをすべてのプラットフォームでソースから再ビルドし（wasm はバンドラープラグイン、Android は React Native の Gradle プラグイン、iOS は `pod install` を通じて）、ビルド済みのものの代わりにリンクします。どちらも、ビルド中のプロジェクトでだけ読み込まれます。ライブラリ自身の設定は、それをリンクするアプリには何の影響もありません。',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        '`gdal({ features: { jpeg2000: true, curl: false } })` のようなライブラリ自身の feature には、上書きは不要です。その呼び出しで指定すれば、違う形でビルドされたビルド済み版は、レシピを上書きした場合と同じようにソースから再ビルドされます（[ライブラリ](/reference/extension-api/libraries/#libraries)）。',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        '上書きできるレシピのキー：`nativeVersion`、`getURL`、`buildType`、`env`、`copyToSource`、`copyToDist`、`beforeRun`、`useIOSCMake`、`sourceReplaceList`、`getExtraLibs`、`replaceList`（既定では追加。置き換えるには `{ set: [...] }`）、`getBuildParams`（チェーン：最初に元のレシピの関数を受け取り、続いてレシピ自身の引数を受け取ります。引数は `base` に渡す必要があります）、`targetSpecs`、`export`。',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'ファイルなしで一度だけ再ビルドするには：環境変数 `CROSSBIND_REBUILD_DEPS=all`（またはコンマ区切りの名前のリスト）か、`crossbind build --rebuild-deps <names>`。',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'ライブラリ自身のビルドでは、依存関係を変える上書きや `without` はビルドのたびに表示され、npm が公開前に実行するビルド（`prepublishOnly`、`prepack`）を停止させます。ライブラリの利用者は、依存関係をそのレシピのとおりにリンクするからです。古い `crossbind.overrides.js` はビルドを停止させ、そのエントリの新しい置き場所を示します。',
    'How a rebuild works': '再ビルドの仕組み',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'ビルドは依存関係をソースから `<app>/.crossbind/deps/<name>/` にコンパイルし、名前、`nativeVersion`、パッケージのバージョン、上書きのハッシュをキーとする `.crossbind-rebuild.json` マーカーを書き出します。依存関係のパッケージの新しいバージョンが出ると再ビルドされます。パッチを追加するレシピのように、同じアップストリームのバージョンを別の形でビルドするレシピもあるからです。',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        '設定を読み込むたびに、キーが一致するマーカーが使われ、依存関係のパスは再ビルドした `dist` に切り替わります。これはプロセスをまたいでも同じです：Android は Gradle の構成時に再ビルドし、CMake の configure ステップが新しいパスを取り込みます。',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Android プラグインは再ビルドしたもののスタンプを CMake に渡す（`-DCROSSBIND_DEPS_STAMP`）ので、上書きを変更すると CMake の configure が再び実行され、`.cxx` フォルダーを手作業で消す必要はありません。',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        '再ビルドはターゲットごとに行われます：後からプラットフォームや ABI を追加しても、コンパイルされるのは足りないターゲットだけです。同じ依存関係を同時にビルドすると、ロックファイル（`<name>.lock`）でお互いを待ちます。',
    'Removing an override': '上書きを削除する',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'レシピを変える上書き（`rebuild: true` 以外のすべて）はマーカーのキーを変えるので、上書きを削除すると、次のビルドでビルド済みの成果物に戻ります。',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        '`{ rebuild: true }` だけの場合は、出力が同じなので上書きなしと同じキーになり、削除した後もその成果物が使われ続けます。ビルド済みのものに戻すには、キャッシュを削除します：',
    'Sharp edges': '注意点',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**上書きの関数は、そのソースのテキストがキーになります。** 関数が外部から取り込む値はキーを変えないので、その値を編集しても古いキャッシュが使われます。値はすべて関数の中に書いてください。',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        '強制終了したビルドが残したものや、`dist/prebuilt/CMakeLists.txt` がないもののような不完全な再ビルドは、存在しないものとみなされて再びビルドされます。それを読むだけのプロセスは 1 行のログを出し、ビルド済みの成果物に戻ります。',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        '`crossbind.build` のレシピがない依存関係は、ソースからのビルドを公開していないので、`using prebuilt` とログを出し、再ビルドされません。',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS は pod のインストール時に上書きを取り込みます：** podspec の prepare コマンドが再ビルドを実行し、xcframework を同梱します。`overrides` や `without` を変更した後は、もう一度 `pod install` を実行してください。Xcode のビルドだけでは以前の成果物が使われ続けます。',
    "A library's recipe": 'ライブラリのレシピ',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'ライブラリの `crossbind.build.js` は、ラップするアップストリームのコードを取得してビルドする方法を記述します。アプリがこれを書くことはありません。crossbind 自身のライブラリでは、プラットフォームのバリアントごとに `extensions/<name>/<platform>/crossbind.build.js` があり、`extensions/<name>/base/build.mjs` の共有レシピをインポートまたは拡張します。ビルドは、そのエクスポートを隣にある `crossbind.config.js` の `config.build` にマージします。',
    'You need to': '必要なこと',
    'Download an upstream tarball': 'アップストリームの tarball をダウンロードする',
    'Pass CMake or configure flags': 'CMake や configure のフラグを渡す',
    'Patch source files between the download and the build': 'ダウンロードとビルドの間にソースファイルにパッチを当てる',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`、または `configure` のビルドではターゲットごとに `sourceReplaceList`',
    'Backport an upstream fix the pinned release lacks': '固定したバージョンにないアップストリームの修正をバックポートする',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        '動作する最も単純なフックから始めます：ほとんどのライブラリに必要なのは `getURL`、`buildType`、`getBuildParams` だけです。最も小さい zlib の例：',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'OpenSSL のような autotools のビルドは、configure プログラムを指定し、プラットフォームごとにフラグを渡します：',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` は、展開したソースにすべてのターゲット向けに一度だけパッチを当てます。`configure` のビルドでは、各ターゲットのコピーにもパッチを当てられます：`sourceReplaceList(target, depPaths)` はソースがターゲットのビルドディレクトリにコピーされた後に実行され、その `paths` はそのディレクトリからの相対パスです。',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'すべてのフックとその引数：[crossbind.build.js](/reference/config/crossbind-build/)。フックが受け取る `state` と `target`：[ビルドの状態とターゲット](/reference/config/build-state/)。独自のライブラリパッケージを作るには：[パッケージの公開](/guide/publishing-a-library/)。',
    'Anti-patterns': 'アンチパターン',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        '`getBuildParams` で足りるのに、`build: async (state)` でビルドの実行処理を置き換える：crossbind がすでに行っていることを再実装することになります。まずフラグを上書きしてください。',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'プロジェクトの設定を `~/.crossbind/config.json` に置く：これはこのマシンの設定で、CI にはありません。プロジェクトの設定は `crossbind.config.js` に書きます。',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Emscripten のフラグを `targetSpecs` と `getBuildParams` の両方に書く：どちらか 1 か所にしてください。',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        '展開したアップストリームのソースを `replaceList` ではなく手作業で編集する：`replaceList` のパッチはバージョンを上げても有効ですが、手作業の編集はそうではありません。',
};
