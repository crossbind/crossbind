// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Chinese (China), keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.": '包的构建钩子文件的所有导出，以及 CLI 何时调用它们。',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '供包作者使用的文件：说明如何获取并构建包所封装的上游库。应用从不编写它。构建会把它的导出合并到同目录下 `crossbind.config.js` 的 `config.build` 中。',
    Shape: '结构',
    Source: '来源',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        '上游 tarball 的 URL，CLI 会下载它并解压到 `state.config.paths.build`。`version` 是 `package.json` 的 `nativeVersion` 字段。',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        '提供同一个 tarball 的其他 https URL。当从 `getURL` 下载失败，或其字节与 `sha256` 不符时，CLI 会按顺序尝试这些 URL。许可证和 SBOM 行中仍然写的是 `getURL`。',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        '`getURL` 返回的 tarball 的校验和，下载时会校验。许可证和 SBOM 行以及 `-bin` 包的来源信息块都从这里获取它，发布二进制文件的包必须提供它。',
    'Build system': '构建系统',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` 运行 CMake 的配置和构建步骤。`'configure'` 运行 `./configure && make`，用于 autotools 项目，例如 [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl)。",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "使用 `buildType: 'configure'` 时：要运行的配置脚本。OpenSSL 的是 `./Configure`，C 为大写。",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "使用 `buildType: 'configure'` 时：在一次 `make` 不够用的情况下，把 make 步骤拆分为多个阶段，例如 OpenSSL 需要先 `make all` 再 `make install`。",
    'Tools and vendored copies': '工具与随附副本',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        '仅限 `-bin` 包：其工具的映射。构建会据此生成 npm 命令 shim、`.npmignore`、`crossbind-bin.json` 和 multicall 工具，并把 `crossbind.provenance` 和复合许可证写入 `package.json`。其结构定义见 [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema)。',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        '上游按平台编译进产物的第三方代码，例如 GDAL 的内置编解码器。`crossbind licenses` 会为它们生成许可声明和 SBOM 行，许可证文本来自源码树，构建会把这些文本复制到 `dist/licenses/<name>/`，因此从 npm 安装的包中仍然有它们。',
    'Configure step': '配置步骤',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "额外的 CMake `-D` 标志，或 `configure` 的参数。`target` 是构建目标 `{ platform, arch, runtime, … }`；`depPaths` 是该目标的依赖路径，即 `depPaths.<libName>.header` 和 `.lib`；`ext` 在 Android 上为 `'so'`，其他平台为 `'a'`；`buildPath` 是该目标的构建文件夹。可以按 `target.platform`（例如 `'wasm'`、`'android'` 或 `'ios'`）以及 `target.runtime`（`'st'` 或 `'mt'`）分支。",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        '构建的环境变量，例如 `CFLAGS`、`CXXFLAGS` 和 `LDFLAGS`，每个都是 `NAME=value` 字符串。不同于 `crossbind.config.js` 的 `targetSpecs[].specs.env`，后者设置的是代码运行时的环境。',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        '在 `dependencies` 所链接的库之外，额外添加到链接命令行的库。很少需要：大多数上游库会声明自己的依赖。',
    'Changing the source': '修改源码',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        '在配置之前修改解压后的源码：`regex` 会在 `paths` 指定的文件（相对于 `state.config.paths.build` 的 glob）中匹配，并替换为 `replacement`。GDAL 的 wasm 构建就是这样屏蔽某个 CPU 内建函数的，curl 的 wasm 构建以此换上 Emscripten 的 Fetch API，SQLite 的 Android 构建则以此修正其 Makefile。',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '函数形式的 `replaceList`，用于根据目标及其依赖的路径生成正则表达式或替换内容。',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        '针对已发布源码的统一 diff，路径相对于其根目录，会在 `replaceList` 之前用 `git apply` 应用一次，因此 `PATH` 中必须有 git。无法应用的补丁会让构建停止；添加、修改或删除补丁会重新解压源码并重新构建所有目标。`advisories` 写明补丁修复了什么，这样依赖机器人就不会再针对所固定的版本报告这些安全公告。一旦某个版本包含了该补丁，补丁就应移除。zlib、jpegturbo 和 expat 就是这样附带上游安全修复的。',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        '在配置之前复制到构建文件夹中的文件，每个文件复制到它列出的路径。GDAL 就是这样添加一个空的 `.cpp`，让链接器包含它原本会遗漏的目标文件。',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        '随构建产物一起发布的文件，每个文件放到输出文件夹下它列出的路径。OpenSSL 就是这样附带它的 CA 证书包的。',
    Lifecycle: '生命周期',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        '在配置加载之后、任何目标构建之前修改一次 `state`。大多数包都不需要它。',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        '在 CMake 配置步骤之前运行的命令，例如 autotools 项目在 `replaceList` 修改配置脚本之后重新生成它。',
    'How the CLI uses these hooks': 'CLI 如何使用这些钩子',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        '对于每个平台包（`-wasm`、`-android`、`-ios` 等），构建会：',
    "Reads the package's `nativeVersion` from `package.json`.": '从 `package.json` 读取包的 `nativeVersion`。',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        '调用 `getURL(version)` 填充 `state.config.paths.build`；下载失败或与 `sha256` 不符时，依次尝试 `getMirrors(version)` 中的每一个。',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "构建它：使用 `buildType: 'cmake'` 时，运行 `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`；使用 `buildType: 'configure'` 时，运行 `[configureProgram || './configure'] [getBuildParams flags] && make && make install`。",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        '把产物（`.a`、`include/` 等）收集到 `state.config.paths.output`。',
};
