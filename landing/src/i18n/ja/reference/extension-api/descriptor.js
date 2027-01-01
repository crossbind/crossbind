// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Japanese, keyed by its English.
export default {
    'Extension descriptors': '拡張機能の記述子',
    'Import the package root in the build config and call its default export.':
        'ビルドの設定でパッケージのルートをインポートし、そのデフォルトエクスポートを呼び出します。',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'ビルドの設定でパッケージのルートをインポートし、そのデフォルトエクスポートを呼び出します。返される記述子は、この拡張機能が何を提供し、どの拡張機能を必要とするかを示します。',
    'A native app part': 'アプリのネイティブパーツ',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        '診断、`without`、拡張機能のコマンドで使われる、拡張機能の固定の名前。',
    'Absolute package folder for the extension’s files.': '拡張機能のファイル用の、パッケージフォルダーの絶対パス。',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'この拡張機能が持ち込むほかの拡張機能。インポートするパッケージは依存関係として宣言します。',
    'Platforms where the extension works.': '拡張機能が動作するプラットフォーム。',
    'Options received from the project.': 'プロジェクトから受け取ったオプション。',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'ほかの拡張機能が開いたチャンネルへの提供内容。アプリは `app:part` を開きます。',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` は、拡張機能が対象とするこの API のバージョンを示します。この crossbind はバージョン `13` から `15` までに対応します。拡張機能が使うものをすべて含む、最も古いバージョンを指定してください。そうすれば、できるだけ多くの crossbind のバージョンでビルドできます。',
    'The oldest version this crossbind takes.': 'この crossbind が対応する最も古いバージョンです。',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        '[ネイティブコード](/reference/extension-api/native/)に `usePage()` と `nativePart()` を、[Android のパート](/reference/extension-api/mobile/)に `assets`、`hybridManifests` と `window.hybrid` を、[パーツ](/reference/extension-api/descriptor/#parts)に `inStore` を、[コマンド](/reference/extension-api/publishers/#commands)に `output()` を追加します。',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        '[Android のパート](/reference/extension-api/mobile/)に `tv` と Java クラス `BackHolder` を、[出力](/reference/extension-api/api/#the-api)に `optIn: false` を追加します。[パッケージソース](/reference/extension-api/libraries/#package-sources)の `install` は、プロジェクトがリンクするライブラリを `libraries` として受け取ります。',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'それ以外のバージョンではビルドが停止し、拡張機能と crossbind のどちらを更新すべきかを示します。破壊的変更より前のバージョンでも動く拡張機能は、`contract: [12, 13]` のように列挙します。新しい関数をホストにある場合だけ使うには、C++ では `#if CROSSBIND_EXTENSION_CONTRACT >= 15`、Java では `Extension.CONTRACT` を確認します。どの変更でバージョンが上がるかは[契約](/guide/using-extensions/#contract)にあります。',
    'Parts and roles': 'パーツと役割',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        '`roles` には、パーツが実装する役割を設定します。パーツが macOS でだけ `tray` を担う場合、ほかのプラットフォームではホストのトレイが残ります。`app:part.options` には JSON の値を設定するか、`{ platform, app, project }` の関数からそれを返します。ネイティブのエントリは `registry.options()` でそれを読みます。アプリを更新するパーツは `update` を提供します。`crossbind licenses` が含められるよう、サードパーティのコードを `bundled` に挙げてください。',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        '自らアプリを更新するストア向けのビルドは、パーツに `update` がある拡張機能を除外します。代わりに別のパーツを入れるには、`update` の隣に `inStore` として指定します。',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        '共有のファイルは `sources` の下に、プラットフォーム固有のファイルは `macos`、`linux`、`windows`、`ios`、`android` の下に置きます。プラットフォームは必要に応じて `frameworks`、`libraries`、`plist`、`entitlements`、`manifest`、`maven` を追加できます。[モバイルのパーツ](/reference/extension-api/mobile/)、[ネイティブコード](/reference/extension-api/native/)、[ページからの要求](/reference/extension-api/page/)を参照してください。',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "macOS と iOS では、`localizedPlist` が `plist` の文言をアプリのほかの言語で指定します。例：`{ tr: { NSLocalNetworkUsageDescription: '…' } }`。ビルドは、`app({ languages })` に列挙した言語の文言を書き込みます。",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        '`app:part` では、特定のバージョンに固定した Swift 製品には `ios.swiftPackages`、アプリのターゲットでコンパイルする Swift ファイルには `ios.xcodeSources`、Android リソースの公開識別子には `android.strings` を使います。',
    'Other contributions': 'そのほかの提供内容',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[アーカイブ、レシピ、パッケージソース](/reference/extension-api/libraries/)。',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[ソースファイルとバインディング](/reference/extension-api/languages/)。',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[ページのビルドと配信](/reference/extension-api/languages/#integrations)。',
    'Describe a platform’s machines and toolchain.': 'プラットフォームのマシンとツールチェーンを記述します。',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        '各ステップについて、1 つのコマンドを文字列の配列として返します。ステップは `image`、`argv`、`cwd`、`env`、`mounts`、`tools`、`secrets`（名前のみ）、`hasNetwork`、`isHeavy` を提供します。パッケージソースでは、`step.sourceRoot` が、ストアと作業ディレクトリを含む固定の `{ host, container }` マウントを与えます。常駐するランナーは、個別のマウントの代わりにこれを使えます。ツールのマウント方法と、重いジョブを順番に実行する必要があるかどうかは、ランナーが決めます。アプリの拡張機能は、ローカルでの Docker イメージのビルドに `runner.usesDocker = true` を必要とします。ランナーは自身の `settings` を読めます。これらはステップをシリアライズするときに省かれます。ファイルを転送するランナーは `runner.transfersFiles = true` を設定するので、パッケージソースは返すべきストアのフォルダーを宣言する必要があります。`step.cache`（ローカルのディレクトリと sccache の変数名）を扱うランナーは `runner.supportsSccache = true` を設定します。省略可能な `runner.describe(settings, { exec, hasImage })` は、`crossbind doctor` 用の行を返します。',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[選択したターゲット向けのファイルをビルドします](/reference/extension-api/api/)。',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[配布用のファイルを作ります](/reference/extension-api/publishers/#installers)。',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[ファイルかプロジェクトを送ります](/reference/extension-api/publishers/)。',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '拡張機能の名前の下に[コマンドを追加します](/reference/extension-api/publishers/#commands)。',
    'Declare settings the extension reads on this machine.': '拡張機能がこのマシンで読む設定を宣言します。',
    'Describe keys the project can manage with `crossbind key`.': 'プロジェクトが `crossbind key` で管理できる鍵を記述します。',
};
