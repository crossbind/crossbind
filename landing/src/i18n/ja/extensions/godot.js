// The godot extension's page, its README (extensions/godot/README.md), in Japanese, keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Godot プロジェクトのアプリと、GDExtension としてのその C++ です。Godot のエディターがプロジェクトのエクスポートプリセットでアプリをエクスポートし、crossbind がそれをインストーラーやストアに渡します。',
    npm: 'npm',
    Source: 'ソース',
    Install: 'インストール',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        'インストールのたびに `node_modules` に `.gdignore` を置きます。これにより、最初のビルドより前に開いた Godot のエディターが、パッケージのファイルをインポートしたり、そこで見つけた GDExtension を読み込んだりしません。ビルドもこのファイルを書き込みます。',
    Use: '使い方',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "ビルドは、このマシンの Godot のエディターで、プロジェクトの Godot バージョンとそのエクスポートテンプレートを使ってエクスポートします。エディターは `crossbind config set GODOT /path/to/Godot.app` で指定したもの、なければ PATH 上の `godot`、それもなければ `/Applications/Godot.app` です。プラットフォームのエクスポートプリセットが 1 つだけならそれを使い、複数ある場合は `godot({ presets: { macos: 'Name' } })` で 1 つを指定します。何も変わっていなければ、何も再エクスポートしません。",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. On a Quest the log also has the frame rate: as the game starts, and for each second with late frames. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` は、接続したスマートフォンまたはヘッドセットに最新のビルドをインストールして開き、ゲームが終わるまでログを表示します。Quest では、ゲームの開始時と、フレームの遅れがあった 1 秒ごとに、フレームレートもログに表示します。Ctrl+C でゲームも終了します。",
    "`npx crossbind godot dev -p android` installs a debug build and hands it the project's edits as it runs. An edited script, material, shader or texture shows while the game goes on. An edited scene starts the current scene over. For edited C++ or project settings the game opens anew, without another install. It needs Godot 4.4 or later.":
        "`npx crossbind godot dev -p android` はデバッグビルドをインストールし、実行中のゲームにプロジェクトの変更を渡します。スクリプト、マテリアル、シェーダー、テクスチャの変更は、ゲームを続けたまま反映されます。シーンを変更すると、現在のシーンが最初から始まります。C++ やプロジェクト設定を変更すると、再インストールなしでゲームが開き直されます。Godot 4.4 以降が必要です。",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        'エクスポートの前に、ビルドはプロジェクトの `addons/crossbind` を書き込みます。中身は crossbind のプラグインと、C++ を持つゲームではそのライブラリです。ライブラリは `bin/` に入り、そこにある `.gitignore` が git の対象から外します。crossbind がプリセットの上に設定するもの、つまりビルド番号とストアがアプリに求めるものは、プラグインが Godot に渡します。プラグインのファイルをコミットし、Godot の Project > Project Settings > Plugins で crossbind を有効にしてください。Godot のエディターは、クローンに欠けている有効なプラグインを無効にします。',
    "On Android the export makes what the preset names, an APK or an app bundle, and the bundle for a store that takes one, as [Google Play](/guide/google-play/) does. A bundle needs the Android build template and Use Gradle Build in the preset, or the stock template and `godot({ androidBundle: true })`. A release is signed with the key that Godot's preset or environment names, else with crossbind's [upload key](/guide/google-play/#upload-key).":
        "Android では、プリセットで指定した APK または App Bundle を書き出します。[Google Play](/guide/google-play/) のように App Bundle を求めるストア向けには、App Bundle を書き出します。App Bundle には、Android ビルドテンプレートと、プリセットの Use Gradle Build が必要です。標準テンプレートを使う場合は `godot({ androidBundle: true })` を指定します。リリースは、Godot のプリセットまたは環境変数で指定した鍵で署名し、指定がなければ crossbind の[アップロード鍵](/guide/google-play/#upload-key)で署名します。",
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        '`src/native`、または `nativeDir` で指定したフォルダーにあるプロジェクトの C++ は、このパッケージの godot-cpp と、プロジェクトが依存する crossbind のパッケージとともに、GDExtension になります。crossbind のエントリーポイントは、`SCENE` 以上の各レベルでプロジェクトの 2 つの関数を呼び出します：',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` は、すべてのエンジンクラスではなく、プロジェクトの C++ が使うクラスと、それらに必要なクラスだけをコンパイルします。パスはプロジェクトのフォルダーから指定し、ファイルにはクラス名を書きます：",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Mac 向けのビルドはこのマシンの CMake と Xcode を使い、godot-cpp は Python 3.4 以降でバインディングを生成します。プロジェクトの Godot は 4.3 以降です。Godot のエディターが開いている間は、デバッグビルドがエディター内のライブラリを再読み込みします。',
    Platforms: 'プラットフォーム',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '[Godot のエクスポートオプション](/reference/config/crossbind-config/#godot)を参照してください。',
    '`npx crossbind godot preview` writes a game without C++ as a preview to [share in crossbind Lab on a headset](/guide/virtual-reality/#share-godot), with no APK to install. [crossbind godot](/reference/cli/godot/) lists every command.':
        '`npx crossbind godot preview` は、C++ を含まないゲームをプレビューとして書き出します。APK をインストールせずに[ヘッドセットの crossbind Lab で共有](/guide/virtual-reality/#share-godot)できます。すべてのコマンドは [crossbind godot](/reference/cli/godot/) にあります。',
};
