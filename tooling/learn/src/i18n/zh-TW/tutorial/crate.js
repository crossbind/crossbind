// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Libraries: '函式庫',
    'A crate': '一個 crate',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        '依名稱從 crates.io 匯入 crate，並在 JavaScript 中使用它的型別。',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        '來自 crates.io 的 crate 會依名稱匯入：`cargo:semver` 就是 `semver` 這個 crate。',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` 列出了這個 crate 及其版本，`main.js` 則匯入 crate 自己的型別。`VersionReq::parse` 對應 `VersionReq.parse`；它回傳 `Result`，所以它無法解析的版本需求會拋出錯誤。',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind 讀取 crate 公開 API 的方式，和讀取你自己的 Rust 檔案一樣：不需要包裝用的 crate，也不需要屬性（attribute）。並不是每個 crate 都適用；[crates.io](/guide/crates-io/) 說明了哪些內容可以綁定。',
    'Try it': '試試看',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        '把版本需求改成 `>=1.0, <1.4`。然後傳給 `VersionReq.parse` 一段不是版本需求的文字，並捕捉錯誤。',
    'Tutorial: {title}': '教學：{title}',
};
