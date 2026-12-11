// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Chinese (China), keyed by its English.
export default {
    'Migrating from cpp.js 1.x': '从 cpp.js 1.x 迁移',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        '从 cpp.js 1.0.4 到 crossbind 2.0 有哪些变化：名称、包、配置、CLI 和 Runtime API，以及迁移项目的步骤。',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind 就是改名后的 cpp.js，沿用相同的头文件导入模型。请按顺序完成以下步骤；大多数项目只需要前五步。[cpp.js 1.x 文档](https://v1.crossbind.dev)仍然在线。',
    'What was renamed': '改名的内容',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`，即 CLI 和核心',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`，共七个插件',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '来自 `crossbind` 的 `crossbind()`，一个插件适用于所有打包工具（[第 4 步](#bundler)）',
    '`@cpp.js/package-<name>`, every platform in one package': '`@cpp.js/package-<name>`，所有平台都在一个包中',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`，按平台拆分：`-wasm`、`-android`、`-ios`、`-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`，仅限包作者',
    '`.cppjs/` cache directory': '`.cppjs/` 缓存目录',
    '`~/.cppjs.json` system config': '`~/.cppjs.json` 系统配置',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': '`env` 中的 `_CPPJS_DATA_PATH_` 占位符',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers': '`org.js.cpp.<name>` iOS bundle 和 framework 标识符',
    '`bugra9/cpp.js` Docker image': '`bugra9/cpp.js` Docker 镜像',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` 和 `ghcr.io/crossbind/android`，在 CLI 中按摘要固定版本',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4（2025年1月）是 1.x 的最后一个版本。当前版本是 crossbind {release}，位于 npm 的 `{tag}` 标签下；[更新日志](/changelog/)涵盖这两条版本线。',
    'Coming from a cpp.js 2.0 beta?': '从 cpp.js 2.0 beta 版迁移？',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        '以 cpp.js 名义发布的 2.0 beta 版已经具备这里介绍的配置、CLI 和 Runtime API；对你来说，只有表中的改名适用：包名、配置文件名、CLI 名称和原生标识符。cpp.js 的最后一版文档仍可在 [cpp.js.org](https://cpp.js.org/) 上访问。',
    '1. Requirements': '1. 环境要求',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind 需要 **Node.js 24.20 或更高版本**；cpp.js 需要的是 18。Docker、移动端所需的 CMake 3.28+，以及 iOS 所需的 Xcode 和 CocoaPods 都没有变化。在第一个稳定版本发布之前，crossbind 的包位于 npm 的 `{tag}` 标签下，因此安装命令要带上 `{suffix}`。',
    '2. Replace the packages': '2. 替换包',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        '1.x 的包把 Web、Android 和 iOS 的二进制文件放在一起。2.x 的库按平台拆分：`-wasm` 用于浏览器、Node.js 和边缘环境，`-android` 和 `-ios` 用于应用和 React Native，`-wasi` 用于 WASI。`crossbind add` 会安装元包 `@crossbind/extension-gdal`，以及你构建的每个平台的变体。',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        '1.x 的全部十一个库（expat、GDAL、GEOS、GeoTIFF、iconv、PROJ、SpatiaLite、SQLite3、libTIFF、WebP 和 zlib）都已发布，另外还有新的库；[库](/extensions/#libraries)页面列出了它们。',
    '3. Rename and update the config': '3. 重命名并更新配置',
    'Rename `cppjs.config.js` to `crossbind.config.js`. `general`, `paths`, `ext` and `export` keep their shape; two things change inside.':
        '把 `cppjs.config.js` 重命名为 `crossbind.config.js`。`general`、`paths`、`ext` 和 `export` 保持原有结构；内部有两处变化。',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj/crossbind.extension.js`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**库变成扩展。** `dependencies: [proj]` 变为 `extensions: [proj()]`，从 `@crossbind/extension-proj/crossbind.extension.js` 导入；`crossbind add @crossbind/extension-proj` 会连同你构建的平台对应的包一起安装它。',
    "**Per-platform settings move.** `platform` becomes `targetSpecs`: its 1.x keys `Emscripten-x86_64`, `Android-arm64-v8a` and `iOS-iphoneos` become filters (`platform: 'wasm' | 'android' | 'ios' | 'wasi'`, with optional `arch`, `runtime`, `buildType` and `runtimeEnv`), and `data`, `env` and `ignoreLibName` move under `specs`.":
        "**按平台的设置换了位置。**`platform` 变为 `targetSpecs`：它在 1.x 中的键 `Emscripten-x86_64`、`Android-arm64-v8a` 和 `iOS-iphoneos` 变为筛选条件（`platform: 'wasm' | 'android' | 'ios' | 'wasi'`，以及可选的 `arch`、`runtime`、`buildType` 和 `runtimeEnv`），`data`、`env` 和 `ignoreLibName` 则移到 `specs` 下。",
    'Everything else in the file is new and optional; see [Configuration](/reference/config/crossbind-config/).':
        '文件中的其他内容都是新增的可选项；参见[配置](/reference/config/crossbind-config/)。',
    '4. Swap the bundler plugin': '4. 更换打包工具插件',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup、Webpack 和 Rspack 在原来放 cpp.js 插件的位置使用同一个 `crossbind()`；Webpack 和 Rspack 还要删掉插件的 `getRule()` 和 `getDevServerConfig()` 这两行，因为 `crossbind()` 会添加这两者。Metro 的配置要放进 `crossbind(...)` 中，React Native 应用则安装 `@crossbind/extension-react-native` 和 `@crossbind/extension-react-native-ios`，以替代 `@cpp.js/plugin-react-native`。参见[打包工具插件](/reference/extension-options/tools/)和 [React Native](/guide/react-native/#metro)。',
    '5. Update the JavaScript': '5. 更新 JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        '头文件导入保持原来的路径，只是库要使用新的包名，例如 `@crossbind/extension-gdal/gdal.h`。`initNative()` 接受选项，而 `initCppJs()` 不接受：worker 模式、持久化存储、环境变量（[Runtime API](/reference/js/init-native/#options)）。',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        '返回的模块上的辅助函数保持原名：`toArray`、`toVector`、`getFileBytes`、`getFileList` 和 `autoMountFiles`。有两处变化：',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` 现在是 `getRandomPath()`。',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        '浏览器中的文件不再位于 `/virtual/` 下。它们挂载在 `/memfs/<app>/` 下，使用持久化存储时则挂载在 `/opfs/<app>/` 下（[文件](/guide/files/)）。`autoMountFiles` 返回的是新路径，因此只使用其返回值的代码可以继续工作；硬编码的 `/virtual/...` 路径则不行。',
    '6. CLI and output names': '6. CLI 和输出文件名',
    '`crossbind build -p wasm|android|ios|wasi`, with `-a` arch, `-r` runtime (`st`, `mt`), `-e` runtime env (`browser`, `node`, `edge`, `wasi`: the binary to make) and `-b` build type.':
        '`crossbind build -p wasm|android|ios|wasi`，以及 `-a` 架构、`-r` 运行时（`st`、`mt`）、`-e` 运行环境（`browser`、`node`、`edge`、`wasi`：要生成的二进制文件）和 `-b` 构建类型。',
    '`crossbind config ...`, the same subcommands.': '`crossbind config ...`，子命令相同。',
    '`crossbind docker ...`, the same subcommands.': '`crossbind docker ...`，子命令相同。',
    'New in 2.x.': '2.x 新增。',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`、`.node.js`、`.edge.js`：目标是文件名的一部分。',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`，例如 `wasm-wasm32-mt-release` 或 `android-arm64-v8a-mt-release`。',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        '按文件名导入构建好的模块的脚本或 Cloudflare Worker 需要使用新路径；[Node.js](/guide/node/) 和[边缘](/guide/edge/)页面列出了当前的名称。',
    '7. Rebuild native apps': '7. 重新构建原生应用',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'iOS framework 的标识符从 `org.js.cpp.<name>` 变为 `dev.crossbind.<name>`。在 React Native 项目中，请再次运行 `pod install` 并重新构建两个平台；JavaScript 部分除第 5 步之外无需其他改动。',
    'What you gain, optional': '你可以获得的新功能（可选）',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/)：`.rs` 导入、`cargo({ … })` 和 `rust({ crate })` 包。',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[可执行文件](/guide/executables/)：`platform: 'wasi'` 构建和 `-standalone-wasi` 命令行工具。",
    "[Threads and workers](/guide/threads/): `target.runtime: 'mt'` and worker mode.":
        "[线程与 worker](/guide/threads/)：`target.runtime: 'mt'` 和 worker 模式。",
    '[Files](/guide/files/): persistent OPFS storage in the browser.': '[文件](/guide/files/)：浏览器中的 OPFS 持久化存储。',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        '通过 `dts` 生成的 TypeScript 类型，参见[配置](/reference/config/crossbind-config/)。',
    Checklist: '检查清单',
    'Node.js 24.20 or newer.': 'Node.js 24.20 或更高版本。',
    'Packages swapped; one library variant per platform.': '已替换包；每个平台各一个库变体。',
    '`crossbind.config.js` renamed, dependency imports and `targetSpecs` updated.':
        '已重命名为 `crossbind.config.js`，并更新了依赖导入和 `targetSpecs`。',
    'Bundler plugin import renamed.': '已更改打包工具插件的导入名称。',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` 已改为 `initNative`；没有硬编码的 `/virtual/` 路径。',
    'Build scripts use the new CLI flags and output names.': '构建脚本使用新的 CLI 选项和输出文件名。',
    'Mobile: pods reinstalled, both apps rebuilt.': '移动端：已重新安装 pod，并重新构建了两个应用。',
    Versions: '版本',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4（2025年1月）是 1.x 的最后一个版本。当前版本是 crossbind {release}；[更新日志](/changelog/)涵盖这两条版本线。',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind 需要 **Node.js 24.20 或更高版本**；cpp.js 需要的是 18。Docker、移动端所需的 CMake 3.28+，以及 iOS 所需的 Xcode 和 CocoaPods 都没有变化。',
};
