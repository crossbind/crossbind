// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Japanese, keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.':
        'ネイティブの依存関係のライセンスを一覧表示し、ライセンス表示と SBOM を書き出します。',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` は、ビルドが同梱するネイティブコードをそのライセンスとともに一覧表示し、リリースに含めるライセンス表示と SBOM のファイルを書き出します。',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '同梱される各ネイティブの依存関係を、SPDX のライセンス、ネイティブのバージョン、ソースの URL とともに表示し、コピーレフトのものには `!` を付けます。ファイルを書き出すのは、オプションで求めた場合だけです。',
    'Writes a third-party notices file in Markdown.': 'サードパーティのライセンス表示のファイルを Markdown で書き出します。',
    'Writes a CycloneDX SBOM.': 'CycloneDX の SBOM を書き出します。',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`、またはパッケージの `crossbind.provenance.sbom` のパス',
    'Writes the list with each license text.': '各ライセンスの本文を含む一覧を書き出します。',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'ライセンスのフィールドがない場合や有効な SPDX でない場合は、0 以外で終了します。`-e` を付けると、同梱されるランタイムのライセンスが求める表示がバイナリにない場合も同様です。',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'そのプラットフォームのバイナリが、パッケージのグラフ以外に静的にリンクするものを追加します：同梱されたコピーとツールチェーンのランタイム。',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '`--platform` 向けのアドオンが組み込む crossbind のランタイムを追加します。`--platform` がなければ、ローダーが同梱するものを追加します。',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '`--platform` が指定するアプリについて、アプリがパッケージ以外に持つものを追加します：crossbind のランタイム、Hermes、JSI の `jsi.cpp`、webview/webview。',
    "Adds musl's libc, which a static musl executable links.": '静的な musl の実行可能ファイルがリンクする musl の libc を追加します。',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '`-e node` と一緒に：Node-API のパッケージの `LICENSE`、`sbom.cdx.json`、`package.json` の license フィールドを書き出します。',
};
