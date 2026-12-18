// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Japanese, keyed by its English.
export default {
    'Publishing packages': 'パッケージの公開',
    'A library package exports its descriptor from the package root.': 'ライブラリのパッケージは、パッケージのルートから記述子をエクスポートします。',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'ライブラリのパッケージは、パッケージのルートから記述子をエクスポートします。プロジェクトはビルド用にそれをインストールし、設定に拡張機能を挙げます。',
    'Choose the package layout': 'パッケージの構成を選ぶ',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'ビルド済みのライブラリには `npm create crossbind@beta -- my-lib Library Prebuilt` から始めます。ソースと対応するアーキテクチャが一緒に収まるなら、パッケージは 1 つで構いません。アーカイブが大きい場合は、記述子をベースパッケージに置き、[プラットフォームパッケージ](/reference/extension-api/libraries/#libraries)を `library.packages` に挙げます。',
    'Write the descriptor': '記述子を書く',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        '記述子がインポートするパッケージを依存関係として宣言します。`type` を `module` にし、`./index.js` をエクスポートし、キーワード `crossbind-extension` を含めます。ヘッダーファイルとアーカイブを公開するファイルに含めます。ビルドツールは開発用の依存関係としてインストールします。',
    'Build and try it': 'ビルドして試す',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        '`npm pack` で tarball を作ります。ライブラリを使うクリーンなプロジェクトで `crossbind add ./paper-1.0.0.tgz` を実行し、その関数の 1 つを呼び出します。公開する予定のアーキテクチャをすべて確認してください。',
    'Platform packages': 'プラットフォームパッケージ',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'ベースパッケージは、各プラットフォームのアーカイブがどこにあるかを crossbind に伝えます。各プラットフォームパッケージは、パックする前にビルドしてください。iOS のビルドは、要求された SDK 用のアーカイブを React Native モジュールを通じてリンクします。',
    'Building upstream sources': 'アップストリームのソースをビルドする',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[レシピ](/reference/config/crossbind-build/)は、ソースアーカイブをダウンロードし、検証し、パッチを当てられます。アップストリームのバージョンは `nativeVersion` で、ダウンロードは `sha256` で固定します。',
    'Native dependencies': 'ネイティブの依存関係',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        '拡張機能の依存関係と、その npm パッケージを一緒に宣言します。解決された依存関係のグラフが、ビルドの順序と、ライブラリを使うプロジェクトがリンクするアーカイブを決めます。',
    Licenses: 'ライセンス',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'アップストリームのライセンスを同梱し、ソースのリビジョンを示し、同梱したコードのライセンス表示を含めます。公開する前に、パッケージを使うプロジェクトのビルドで[ライセンスを確認](/reference/cli/licenses/)してください。',
    'Rust crates': 'Rust クレート',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Rust のクレートを配布するパッケージは、記述子に `rust({ crate: '.' })` を挙げます。パッケージを使うプロジェクトがバインディングを生成できるよう、そのソースと Cargo.toml を含めてください。",
};
