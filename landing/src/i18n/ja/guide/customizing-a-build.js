// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Japanese, keyed by its English.
export default {
    'Customizing a build': 'ビルドのカスタマイズ',
    'Start with one command, then move repeatable choices into the project.': '1 つのコマンドから始め、繰り返す選択をプロジェクトに移します。',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        '1 つのコマンドから始め、繰り返す選択をプロジェクトに移します。設定の全体は[設定のリファレンス](/reference/config/crossbind-config/)を参照してください。',
    'Select one build': '1 つのビルドを選択する',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        'ターゲットによって変わる設定には、関数を書きます。そのターゲット用のリスト全体を返してください。コンパイラーはオブジェクトを複数の出力で再利用することがあるので、`compileFlags` ではプラットフォームかビルドの種類で選択します。',
    'Choose dependencies': '依存関係を選ぶ',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        '`crossbind add` でライブラリをインストールします。プラットフォームごとに依存関係を選ぶには、`extensions` を `{ platform }` の関数にします。ほかのパッケージが持ち込む、名前を指定した拡張機能を除外するには `without` を使います。',
    'Change a recipe': 'レシピを変更する',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        'このプロジェクトで 1 つのライブラリにパッチを当てるには、[上書き](/reference/config/overrides/)を設定します。レシピを変更したら再ビルドしてください。公開済みのアーカイブに戻るときは、`crossbind clean-deps` でローカルに再ビルドした依存関係を破棄します。',
    'Keep the settings separate': '設定を分けておく',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        'ファイルには `outDir` を、ビルドの種類には `output` を使います。C++ のオプションは [cpp()](/reference/extension-options/cpp/) に、バンドラーの引数は `--` の後に、ランタイムのオプションは [initNative](/reference/js/init-native/) に置きます。',
};
