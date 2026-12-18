// The guide's "Open-source licenses" page (src/guide/pages/licenses.js) in Chinese (China), keyed by its English.
export default {
    'List the licenses a build carries, show them on a screen of the app, and keep a closed app that links LGPL libraries within the license.':
        '列出构建附带的许可证，在应用的某个界面中显示它们，并让链接了 LGPL 库的闭源应用遵守许可证。',
    'Every crossbind build knows what it carries, each component under its SPDX license: the native libraries, the runtime and the npm packages. `crossbind licenses` writes the notices and the SBOM, a page lists them with `licenses()`, and a closed app that links an LGPL library stays within the license by keeping the native code open and replaceable.':
        '每个 crossbind 构建都知道自己附带了什么，以及每个组件的 SPDX 许可证：原生库、运行时和 npm 包。`crossbind licenses` 会写出许可声明和 SBOM，页面可以用 `licenses()` 列出它们，而链接了 LGPL 库的闭源应用只要保持原生代码开源且可替换，就能遵守许可证。',
    'Notices and the SBOM': '许可声明和 SBOM',
    '`crossbind licenses` lists what a build bundles, under which license and from which source:':
        '`crossbind licenses` 会列出构建打包了哪些内容、它们使用什么许可证、来自哪个源码：',
    "`--platform` adds the copies a library vendors, as GDAL's own libpng and giflib, the toolchain runtime the build links statically (Emscripten's libraries and LLVM's libc++ for wasm, with the crossbind runtime its glue bundles; wasi-libc for wasi; libc++ and mingw-w64 for Linux and Windows addons) and the build's Rust, each crate it links and Rust's standard library ([Rust's licenses](/reference/extension-options/rust/#licenses)). Without it, `--notices` and `--sbom` warn when a library vendors copies. A Node-API package's `LICENSE`, SBOM and license field come from `--package` ([Publish addons as packages](/guide/node/#publish-addons)); every option is in [crossbind licenses](/reference/cli/licenses/).":
        '`--platform` 会加入库自带的副本（例如 GDAL 自带的 libpng 和 giflib）、构建静态链接的工具链运行时（wasm 为 Emscripten 的库和 LLVM 的 libc++，以及胶水代码打包的 crossbind 运行时；wasi 为 wasi-libc；Linux 和 Windows 插件为 libc++ 和 mingw-w64），以及构建中的 Rust：它链接的每个 crate 和 Rust 标准库（[Rust 的许可证](/reference/extension-options/rust/#licenses)）。不加这个选项时，如果某个库自带副本，`--notices` 和 `--sbom` 会给出警告。Node-API 包的 `LICENSE`、SBOM 和 license 字段来自 `--package`（[将插件发布为包](/guide/node/#publish-addons)）；所有选项见 [crossbind licenses](/reference/cli/licenses/)。',
    'A licenses screen': '许可证界面',
    'A page lists what it and its app carry, for a screen of open-source licenses, with `licenses()` from `crossbind/licenses`:':
        '页面可以用 `crossbind/licenses` 中的 `licenses()` 列出它自己和所属应用附带的内容，用于开源许可证界面：',
    'Each component is listed once:': '每个组件只列出一次：',
    'the libraries the module links, with the copies they vendor, by the names their projects give them;':
        '模块链接的库及其自带的副本，使用各自项目所起的名称；',
    "what the app's host carries, as `crossbind licenses -o app --platform <platform>` lists it: crossbind's runtime, Hermes, JSI's `jsi.cpp`, webview/webview and what the platform adds;":
        '应用的宿主附带的内容，与 `crossbind licenses -o app --platform <platform>` 列出的一致：crossbind 的运行时、Hermes、JSI 的 `jsi.cpp`、webview/webview，以及平台添加的内容；',
    "every npm package whose modules or files the page's bundle holds, the fonts a stylesheet takes from a package among them, with the license files the package carries (`LICENSE`, `COPYING`, `NOTICE`, `OFL`), but for the project's own package and private ones.":
        '页面的 bundle 中包含其模块或文件的每个 npm 包（样式表从包中引用的字体也算在内），连同包附带的许可证文件（`LICENSE`、`COPYING`、`NOTICE`、`OFL`），项目自己的包和私有包除外。',
    "In a build of a page that imports `crossbind/licenses`, every tool that builds the page with crossbind writes the list as `crossbind-licenses.json` beside crossbind's glue: Vite, Rollup, Rolldown, Rsbuild, Rspack, webpack, esbuild, Bun and Next under webpack. The app carries it beside the glue, and `licenses()` reads it from the base the page loads the glue from, which no route of the page moves: a page under a subfolder, Vite's `base`, webpack's public path or Next's `basePath` or `assetPrefix` finds it. esbuild and Bun write it where the build writes the page, which an `outdir` or an `outfile` names, and stop without one. The same page built for the web lists its wasm module's runtime in place of the host's: Emscripten's libraries, LLVM's C++ runtime and crossbind's runtime, the first two with the texts and versions the build copied out of the web image. The dev server has no list, so there `licenses()` rejects, saying so.":
        '在构建导入了 `crossbind/licenses` 的页面时，每个用 crossbind 构建页面的工具都会把列表写成 `crossbind-licenses.json`，放在 crossbind 的胶水代码旁：Vite、Rollup、Rolldown、Rsbuild、Rspack、webpack、esbuild、Bun，以及使用 webpack 的 Next。应用会把它放在胶水代码旁，`licenses()` 从页面加载胶水代码的基础路径读取它，页面的路由不会改变这个路径：位于子文件夹下的页面、Vite 的 `base`、webpack 的 public path，或 Next 的 `basePath` 或 `assetPrefix`，都能找到它。esbuild 和 Bun 会把它写在构建写出页面的位置（由 `outdir` 或 `outfile` 指定），两者都没有时会停止。同一个页面为 Web 构建时，会列出其 wasm 模块的运行时而不是宿主的：Emscripten 的库、LLVM 的 C++ 运行时和 crossbind 的运行时，前两者附带构建从 web 镜像中复制出来的文本和版本。开发服务器没有这个列表，因此在开发服务器上 `licenses()` 返回的 Promise 会被拒绝，并说明原因。',
    "Turbopack, Next's default, says nothing of the modules a build holds: `next build` under Turbopack stops at a page that imports `crossbind/licenses`, naming the fix, `next build --webpack` or `crossbind build --webpack`; `next dev` runs. A React Native app's bundle is no page, and Metro stops at the import.":
        'Next 默认使用的 Turbopack 不会提供构建中包含哪些模块的信息：在 Turbopack 下，`next build` 遇到导入 `crossbind/licenses` 的页面时会停止，并给出解决方法：`next build --webpack` 或 `crossbind build --webpack`；`next dev` 可以正常运行。React Native 应用的 bundle 不是页面，Metro 遇到该导入时会停止。',
    'A closed app with LGPL libraries': '使用 LGPL 库的闭源应用',
    "This is for an app whose crossbind dependencies include copyleft native libraries, as GEOS and libiconv in the geo stack today, and spatialite's license choice (`crossbind licenses` names them), while its own code is closed.":
        '本节适用于这样的应用：它的 crossbind 依赖包含 copyleft 原生库（例如目前地理技术栈中的 GEOS 和 libiconv，以及 spatialite 所选的许可证；`crossbind licenses` 会列出它们），而它自己的代码是闭源的。',
    'Not legal advice': '不构成法律建议',
    'This is engineering guidance. For a product where much is at stake, have a licensing lawyer review it.':
        '这是工程方面的指导。如果产品涉及重大利益，请让熟悉许可证的律师审查。',
    "crossbind's default architecture already follows the most defensible LGPL pattern: all native code lives in open packages, your closed code is JavaScript, and the native artifact is a separate file, loaded at run time, that a user can replace. What remains is the notices, a pointer to the public sources, and keeping the artifact replaceable.":
        'crossbind 的默认架构已经遵循了最站得住脚的 LGPL 模式：所有原生代码都在开源包中，你的闭源代码是 JavaScript，而原生产物是一个在运行时加载、用户可以替换的独立文件。剩下要做的是提供许可声明、指向公开源码的链接，并保持产物可替换。',
    'Why the pattern works': '这种模式为何可行',
    "The native artifact you ship, a wasm file, a `.so` or an xcframework, holds only open code: the LGPL libraries, the crossbind runtime and bridges (MIT), and openly published wrapper packages. Your closed part is JavaScript that calls the artifact's interface at run time, as a closed app that links an LGPL `.so` dynamically does (LGPL-3.0 §4(d)(1)). A user can take the public package sources, change the LGPL library, as `overrides` in `crossbind.config.js` does ([Build a dependency your way](/guide/customizing-a-build/#dependencies)), rebuild the artifact and swap the file, without touching your JavaScript.":
        '你发布的原生产物（wasm 文件、`.so` 或 xcframework）只包含开源代码：LGPL 库、crossbind 运行时和桥接层（MIT），以及公开发布的封装包。你的闭源部分是在运行时调用产物接口的 JavaScript，就像动态链接 LGPL `.so` 的闭源应用一样（LGPL-3.0 §4(d)(1)）。用户可以拿到公开的包源码，修改 LGPL 库（就像 `crossbind.config.js` 中的 `overrides` 所做的那样，见[按你的方式构建依赖](/guide/customizing-a-build/#dependencies)），重新构建产物并替换文件，而无需改动你的 JavaScript。',
    'The package recipes meet the duty to give the corresponding source and build scripts: `getURL(nativeVersion)` pins the exact upstream tarball, and `getBuildParams` holds the exact flags, both shown by `crossbind licenses`.':
        '包的配方满足了提供对应源码和构建脚本的义务：`getURL(nativeVersion)` 固定了确切的上游 tarball，`getBuildParams` 包含确切的选项，两者都会由 `crossbind licenses` 显示。',
    'Rules to keep it valid': '保持合规的规则',
    '**No closed native code in the same artifact.** Keep `nativeDir` empty in the closed app, and put any C++ you write, as the calls into the LGPL library, in an openly published crossbind package. Closed native code leaves this pattern: see the relink kit below.':
        '**同一产物中不要有闭源原生代码。**在闭源应用中保持 `nativeDir` 为空，并把你编写的任何 C++ 代码（例如对 LGPL 库的调用）放进公开发布的 crossbind 包中。闭源原生代码不属于这种模式：参见下文的重新链接套件。',
    '**Keep the artifact a separate file a user can replace.** Do not inline the wasm into the JavaScript bundle. On Android the `.so` already ships as a separate entry of the APK; on iOS, prefer a dynamic framework.':
        '**让产物保持为用户可以替换的独立文件。**不要把 wasm 内联到 JavaScript bundle 中。在 Android 上，`.so` 本来就是 APK 中的一个独立条目；在 iOS 上，请优先使用动态框架。',
    '**Pin and point.** Ship the notices `--notices` writes, which name the exact package versions, and keep the npm packages and their recipes public for those versions.':
        '**固定版本并给出指向。**发布 `--notices` 写出的许可声明（其中列出了确切的包版本），并让这些版本的 npm 包及其配方保持公开。',
    "**Keep the interface stable.** A user's modified library with the same interface has to work: document the API you call, and do not break it without need.":
        '**保持接口稳定。**用户修改过但接口相同的库必须能够工作：请为你调用的 API 编写文档，没有必要时不要破坏它。',
    'Per platform': '按平台',
    'The wasm file is fetched and instantiated at run time: the cleanest case. Serving the app is conveying it, so link the notices and the sources from the app.':
        'wasm 文件在运行时被获取和实例化：这是最简单清晰的情况。提供应用服务就相当于传递（convey）它，因此请在应用中链接许可声明和源码。',
    'The `.so` sits inside the APK, and a user can repack and re-sign the APK with a modified one, a widely accepted pattern.':
        '`.so` 位于 APK 内，用户可以用修改过的版本重新打包 APK 并重新签名，这是一种被广泛接受的模式。',
    'An xcframework or a dynamic framework. Code signing makes running a modified version contested even under the LGPL, as for every other way of shipping LGPL code on iOS: get legal review.':
        'xcframework 或动态框架。由于代码签名，即使在 LGPL 下，运行修改后的版本也存在争议，在 iOS 上以其他任何方式发布 LGPL 代码都是如此：请寻求法律审查。',
    'Sharp edges': '注意事项',
    "**Headers and templates.** LGPL §3 allows only small inline or template material, 10 lines or fewer, from a library's headers inside object code under another license. C APIs, as zlib's and iconv's, are safe; template-heavy C++ LGPL libraries are not. Keep closed native code free of LGPL headers: another reason to put the wrapper in an open package, and to license the wrapper's own headers permissively.":
        '**头文件和模板。**LGPL §3 只允许在其他许可证下的目标代码中包含来自库头文件的少量内联或模板内容（不超过 10 行）。C API（例如 zlib 和 iconv 的）是安全的；大量使用模板的 C++ LGPL 库则不然。让闭源原生代码不包含 LGPL 头文件：这也是把封装放进开源包、并以宽松许可证授权封装自身头文件的另一个理由。',
    "**The wrapper's license.** Your wrapper package may be MIT, friendlier to its users while the LGPL stays on the library, or LGPL, the simplest single license. Both comply.":
        '**封装的许可证。**你的封装包可以使用 MIT（对其用户更友好，而 LGPL 仍然只适用于库），也可以使用 LGPL（最简单的单一许可证）。两者都合规。',
    "**A relink kit, only for closed native code.** The LGPL then asks for your application's linkable objects and link commands, so users can relink with a modified library. crossbind already makes a static archive of your sources per target (`.crossbind/build/Source-*/…`); packaging them with the link command is by hand. On Android, the cleaner way is to build the LGPL dependency as its own `.so`, linked dynamically and replaceable in the APK, so your library never embeds it.":
        '**重新链接套件，仅用于闭源原生代码。**这种情况下，LGPL 要求提供你的应用的可链接目标文件和链接命令，以便用户用修改过的库重新链接。crossbind 已经为每个目标把你的源码生成静态归档（`.crossbind/build/Source-*/…`）；把它们和链接命令打包在一起需要手动完成。在 Android 上，更干净的做法是把 LGPL 依赖构建为独立的 `.so`，以动态方式链接并可在 APK 中替换，这样你的库就永远不会嵌入它。',
    "**Android and iOS differ.** With no closed native code, Android needs nothing more: the whole `libreact-native-crossbind.so` builds from open code, and the system loads it at run time. iOS is the constrained platform: static xcframeworks link into the closed app's executable, so prefer dynamic frameworks there.":
        '**Android 和 iOS 不同。**没有闭源原生代码时，Android 不需要再做什么：整个 `libreact-native-crossbind.so` 都由开源代码构建，系统在运行时加载它。iOS 是受限的平台：静态 xcframework 会链接进闭源应用的可执行文件，因此在 iOS 上请优先使用动态框架。',
    'Packages that link everything': '链接所有内容的包',
    "A standalone Node-API package (`@crossbind/extension-<family>-standalone-napi`) and a `-standalone-wasi` tool link every component statically, so each carries the derived `license` field, the AND of every component's (as `… AND LGPL-2.1-only`), a `LICENSE` with every component's text, and `sbom.cdx.json`. Where one links an LGPL library, its `LICENSE` also names the source's tag and the steps to relink it with a modified library, as a `-standalone-wasi` tool's `THIRD-PARTY-LICENSES.md` does too; the tag is `licenses.sourceTag` ([crossbind.config.js](/reference/config/crossbind-config/#advanced)), `{name}@{version}` unless the project sets another. A Node-API addon stays a separate file the app loads at run time, which keeps it replaceable.":
        '独立的 Node-API 包（`@crossbind/extension-<family>-standalone-napi`）和 `-standalone-wasi` 工具会静态链接所有组件，因此每个包都附带推导出的 `license` 字段（所有组件许可证的 AND，例如 `… AND LGPL-2.1-only`）、包含所有组件文本的 `LICENSE`，以及 `sbom.cdx.json`。如果其中链接了 LGPL 库，它的 `LICENSE` 还会写明源码的标签，以及用修改过的库重新链接的步骤（`-standalone-wasi` 工具的 `THIRD-PARTY-LICENSES.md` 也会写明）；标签是 `licenses.sourceTag`（[crossbind.config.js](/reference/config/crossbind-config/#advanced)），除非项目另行设置，否则为 `{name}@{version}`。Node-API 插件仍然是应用在运行时加载的独立文件，因此保持可替换。',
};
