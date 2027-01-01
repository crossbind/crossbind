// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Japanese, keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': 'Godot のゲームを実行、テスト、共有します。',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        'Godot のゲームを実行、テスト、共有します。[Godot 拡張機能](/extensions/godot/)をインストールし、`project.godot` のあるフォルダーでコマンドを実行します。ゲームのエクスポートには [crossbind build](/reference/cli/build/) を使います。',
    Commands: 'コマンド',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        '接続したスマートフォンまたはヘッドセットに最新の Android ビルドをインストールして開き、ゲームが終わるまでログを表示します。Quest では、ログにフレームレートも含まれます。',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        '接続したスマートフォンまたはヘッドセットにデバッグビルドをインストールし、保存するたびに変更を表示します。Godot 4.4 以降が必要です。シーンやゲームが最初から始まる変更については、[拡張機能](/extensions/godot/)をご覧ください。',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        'ゲームを `dist/preview` に書き出し、[ヘッドセットの crossbind Lab で共有](/guide/virtual-reality/#share-godot)できるようにします。`outDir` を設定している場合は、その中の `preview` フォルダーになります。',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        '`node_modules` に `.gdignore` を置き、Godot のエディターが中のパッケージをインポートしないようにします。ビルドでも同じ処理を行います。',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        'Apple シリコン搭載の Mac で、プロジェクトを Meta XR Simulator で開きます。`@crossbind/extension-openxr` に含まれるコマンドです。`--` より後の引数はゲームに渡されます。',
    Options: 'オプション',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        '`android` を選びます。`godot open` と `godot dev` が対応する唯一のプラットフォームです。',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.':
        '`godot dev` がビルドするアーキテクチャを選びます。デフォルトは `arm64` です。',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        '`test/walk.vrs` など、シミュレーターの記録を再生します。ゲームがエラーをログに出すと、コマンドは失敗します。',
    'What a preview takes': 'プレビューに必要なもの',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        'メインシーンと Android のエクスポートプリセットがある、Godot 4.8 用のプロジェクト。',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        'C++ もほかの GDExtension も含まないゲーム。Lab が内蔵する Godot OpenXR Vendors だけは例外です。C++ を含むゲームは `godot dev` で実行します。',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        'プロジェクトフォルダーの `openxr_action_map.tres` に入ったコントローラーのアクション。Lab は、ほかのファイルのアクションマップを読み込みません。',
};
