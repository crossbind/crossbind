// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Chinese (China), keyed by its English.
export default {
    'Publishing packages': '发布包',
    'A library package exports its descriptor from the package root.': '库包从包的根导出它的描述符。',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        '库包从包的根导出它的描述符。项目为构建安装它，并在配置中列出该扩展。',
    'Choose the package layout': '选择包的结构',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        '预编译库从 `npm create crossbind@beta -- my-lib Library Prebuilt` 开始。如果源码和支持的架构能放在一起，就用一个包。归档较大时，把描述符放在基础包中，并在 `library.packages` 中列出[平台包](/reference/extension-api/libraries/#libraries)。',
    'Write the descriptor': '编写描述符',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        '把描述符导入的包声明为依赖。把 `type` 设为 `module`，导出 `./index.js`，并加上 `crossbind-extension` 关键字。把头文件和归档包含在发布的文件中。把构建工具安装为开发依赖。',
    'Build and try it': '构建并试用',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        '用 `npm pack` 生成 tarball。在一个干净的、使用该库的项目中运行 `crossbind add ./paper-1.0.0.tgz`，并调用它的一个函数。检查你打算发布的每种架构。',
    'Platform packages': '平台包',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        '基础包告诉 crossbind 每个平台的归档在哪里。打包每个平台包之前先构建它。iOS 构建会通过 React Native 模块为所请求的 SDK 链接归档。',
    'Building upstream sources': '构建上游源码',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[配方](/reference/config/crossbind-build/)可以下载、校验并修补源码压缩包。用 `nativeVersion` 固定上游版本，用 `sha256` 固定下载内容。',
    'Native dependencies': '原生依赖',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        '同时声明扩展依赖和它们的 npm 包。解析后的依赖图决定构建顺序，以及使用该库的项目会链接哪些归档。',
    Licenses: '许可证',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        '随包发布上游许可证，注明源码的修订版本，并包含捆绑代码的许可声明。发布之前，在使用该库的项目的构建中[检查许可证](/reference/cli/licenses/)。',
    'Rust crates': 'Rust crate',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "发布 Rust crate 的包在描述符中列出 `rust({ crate: '.' })`。请包含它的源码和 Cargo.toml，以便使用它的项目生成绑定。",
};
