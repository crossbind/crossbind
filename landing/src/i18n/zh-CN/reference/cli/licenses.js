// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Chinese (China), keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.': '列出原生依赖的许可证，并写出许可声明和 SBOM。',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` 列出构建所打包的原生代码及其许可证，并写出发布时附带的许可声明和 SBOM 文件。',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '输出每个打包进来的原生依赖，以及它的 SPDX 许可证、原生版本和源码 URL，并用 `!` 标记采用 copyleft 许可证的依赖。只有在选项要求时，它才会写入文件。',
    'Writes a third-party notices file in Markdown.': '写入 Markdown 格式的第三方许可声明文件。',
    'Writes a CycloneDX SBOM.': '写入 CycloneDX SBOM。',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`，或包的 `crossbind.provenance.sbom` 中指定的路径',
    'Writes the list with each license text.': '写入附带每个许可证全文的列表。',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        '当许可证字段缺失或不是有效的 SPDX 时，以非零状态退出。使用 `-e` 时，如果二进制文件缺少某个打包进来的运行时的许可证所要求的声明，也会以非零状态退出。',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        '加入该平台的二进制文件在包依赖图之外静态链接的内容：内置的第三方代码副本和工具链运行时。',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '加入面向 `--platform` 的插件编译进去的 crossbind 运行时；未指定 `--platform` 时，加入其加载器打包的运行时。',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '为 `--platform` 指定的应用，加入应用在其包之外附带的内容：crossbind 的运行时、Hermes、JSI 的 `jsi.cpp` 和 webview/webview。',
    "Adds musl's libc, which a static musl executable links.": '加入 musl 的 libc，静态 musl 可执行文件会链接它。',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '与 `-e node` 一起使用：写入 Node-API 包的 `LICENSE`、`sbom.cdx.json`，以及其 `package.json` 中的许可证字段。',
};
