// The tutorial's "A crate" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Libraries: '库',
    'A crate': '一个 crate',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Import a crate from crates.io by name and use its types from JavaScript.':
        '按名称从 crates.io 导入 crate，并在 JavaScript 中使用它的类型。',
    'A crate from crates.io is imported by its name: `cargo:semver` is the `semver` crate.':
        '来自 crates.io 的 crate 按名称导入：`cargo:semver` 就是 `semver` crate。',
    "`crossbind.config.js` lists the crate with its version, and `main.js` imports the crate's own types. `VersionReq::parse` is `VersionReq.parse`; it returns a `Result`, so a requirement it cannot read throws.":
        '`crossbind.config.js` 列出了这个 crate 及其版本，`main.js` 导入了 crate 自己的类型。`VersionReq::parse` 对应 `VersionReq.parse`；它返回 `Result`，所以无法解析的版本要求会抛出异常。',
    "crossbind reads the crate's public API as it reads a Rust file of yours: no wrapper crate and no attributes. Not every crate fits; [crates.io](/guide/crates-io/) says what binds.":
        'crossbind 读取 crate 公开 API 的方式，和读取你自己的 Rust 文件一样：无需包装 crate，也无需属性。并非所有 crate 都适用；[crates.io](/guide/crates-io/) 说明了哪些内容可以绑定。',
    'Try it': '试一试',
    'Change the requirement to `>=1.0, <1.4`. Then give `VersionReq.parse` a text that is no requirement and catch the error.':
        '把版本要求改为 `>=1.0, <1.4`。然后给 `VersionReq.parse` 传一段不是版本要求的文本，并捕获错误。',
    'Tutorial: {title}': '教程：{title}',
};
