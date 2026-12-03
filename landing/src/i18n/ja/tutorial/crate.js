// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Libraries: 'ライブラリ',
    'A crate': 'クレート',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        'crates.io のクレートを名前でインポートし、その型を JavaScript から使います。',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        'crates.io のクレートは名前でインポートします。`cargo:semver` は `semver` クレートです。',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` がクレートをバージョンとともに挙げ、`main.js` がクレート自身の型をインポートします。`VersionReq::parse` は `VersionReq.parse` になります。これは `Result` を返すので、読めない要件を渡すと例外が投げられます。',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind は、自分で書いた Rust ファイルと同じようにクレートの公開 API を読みます。ラッパーのクレートも属性も要りません。すべてのクレートが使えるわけではありません。何がバインドされるかは [crates.io](/guide/crates-io/) にあります。',
    'Try it': '試してみる',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        '要件を `>=1.0, <1.4` に変えてみましょう。次に、要件になっていないテキストを `VersionReq.parse` に渡し、エラーを捕捉してみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
