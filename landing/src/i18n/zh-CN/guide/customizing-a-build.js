// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Chinese (China), keyed by its English.
export default {
    'Customizing a build': '自定义构建',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        '改变 crossbind 构建的内容：按目标的设置、按你的方式构建的依赖，或库自己的配方，从侵入性最小的方式开始。',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind 为每个构建选项、环境变量、路径和工具链都选好了默认值。当某个默认值不合适时，尽量少改：先用 `targetSpecs` 条目，再考虑覆盖依赖；先用覆盖，再考虑编写自己的配方。',
    'Start with the least invasive': '从侵入性最小的方式开始',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        '每一处覆盖都会让构建以一种容易被忽视的方式偏离默认值：用 `crossbind.build.js` 钩子去做 `targetSpecs[].specs.binary.emccFlags` 就能做的事，会让项目更难维护、更难理解。按优先顺序：',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        '不做覆盖：把约束改写为一个[目标过滤器](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix)。',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`，用于按目标进行声明式修改，包括运行中模块的环境变量（[targetSpecs](/reference/config/crossbind-config/#target-specs)）。',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        '`crossbind.build.js` 钩子，由库的作者编写，用于获取源码并运行构建（[见下文](#recipes)）。',
    "`~/.crossbind/config.json`, for this machine's defaults.": '`~/.crossbind/config.json`，用于这台机器的默认值。',
    'You want to': '你想要',
    Use: '用法',
    'Change something for every build': '为所有构建修改某项设置',
    'Probably nothing: a `targetSpecs` entry with a precise filter': '多半不需要：改用带精确过滤条件的 `targetSpecs` 条目',
    'Change something for one platform, runtime or build type': '为某个平台、运行时或构建类型修改某项设置',
    'A `targetSpecs` entry with that filter': '带该过滤条件的 `targetSpecs` 条目',
    'Pass an environment variable to the running module': '向运行中的模块传入环境变量',
    '`targetSpecs[].specs.env`, a function where it depends on the state': '`targetSpecs[].specs.env`，依赖状态时写成函数',
    'Build a dependency another way, or leave it out': '以其他方式构建某个依赖，或将其去除',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`crossbind.config.js` 中的 `overrides` 或 `without`（[见下文](#dependencies)）',
    'Patch the source of a library you wrap': '为你封装的库的源码打补丁',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '其 `crossbind.build.js` 中的 `replaceList` 或 `sourceReplaceList`',
    'Set the Xcode team, or pick a runner other than Docker': '设置 Xcode 团队，或选择 Docker 以外的运行器',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        '每个覆盖点、它改变的内容及示例：[覆盖点](/reference/config/overrides/)。',
    'Build a dependency your way': '按你的方式构建依赖',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        '如果应用需要某个库（例如 `@crossbind/extension-zlib`）以不同于已发布预编译版本的方式构建（换一个版本、更多构建选项、打过补丁的源码、预编译版本缺少的 feature），或者要去除或替换它，就在应用的 `crossbind.config.js` 中用 `overrides` 和 `without` 声明。crossbind 随后会在每个平台上从源码重新构建这些库：wasm 通过打包工具插件，Android 通过 React Native Gradle 插件，iOS 通过 `pod install`，并链接它们而不是预编译版本。这两项只在正在构建的项目中读取：库自己的配置不会对链接它的应用产生任何影响。',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        '库自己的 feature（例如 `gdal({ features: { jpeg2000: true, curl: false } })`）不需要覆盖：调用本身就会请求它们，而以其他方式构建的预编译版本会像有配方覆盖的库一样从源码重新构建（[库](/reference/extension-api/libraries/#libraries)）。',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        '可覆盖的配方键：`nativeVersion`、`getURL`、`buildType`、`env`、`copyToSource`、`copyToDist`、`beforeRun`、`useIOSCMake`、`sourceReplaceList`、`getExtraLibs`、`replaceList`（默认追加；用 `{ set: [...] }` 替换）、`getBuildParams`（链式调用：先接收基础配方函数，再接收配方自己的参数，并且必须把这些参数传给 `base`）、`targetSpecs`、`export`。',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        '无需文件的一次性重新构建：设置环境变量 `CROSSBIND_REBUILD_DEPS=all`（或以逗号分隔的名称列表），或者运行 `crossbind build --rebuild-deps <names>`。',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        '在库自己的构建中，改变依赖的覆盖或 `without` 会在每次构建时提示，并且会让 npm 在发布前运行的构建（`prepublishOnly`、`prepack`）停止：库的用户会按照依赖的配方来链接它。旧的 `crossbind.overrides.js` 会让构建停止，并指出其中的条目现在应该放在哪里。',
    'How a rebuild works': '重新构建是如何进行的',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        '构建会把依赖从源码编译到 `<app>/.crossbind/deps/<name>/` 中，并写入一个 `.crossbind-rebuild.json` 标记，其键是依赖名称、`nativeVersion`、包版本和覆盖内容的哈希。依赖的包发布新版本时会重新构建它，因为新配方可能会以不同方式构建同一个上游版本，例如添加了补丁的配方。',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        '每次加载配置时都会采用键仍然匹配的标记，依赖的路径会切换到重新构建的 `dist`。这在不同进程之间同样有效：Android 在 Gradle 配置时重新构建，CMake 的配置步骤会获取新的路径。',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Android 插件会把重新构建集合的戳记传给 CMake（`-DCROSSBIND_DEPS_STAMP`），因此修改覆盖后 CMake 会重新运行配置步骤，无需手动清理 `.cxx` 文件夹。',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        '重新构建按目标逐个进行：之后再添加平台或 ABI 时，只会编译缺少的目标。同一依赖的多个构建同时进行时，会通过锁文件（`<name>.lock`）相互等待。',
    'Removing an override': '移除覆盖',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        '改变配方的覆盖（即 `rebuild: true` 之外的任何内容）会改变标记的键，因此删除它之后，下一次构建会回到预编译产物。',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        '单独的 `{ rebuild: true }` 与没有覆盖时的键相同，因为它的输出也相同，所以删除它之后，它的产物仍会继续使用。要恢复预编译产物，请删除缓存：',
    'Sharp edges': '注意事项',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**覆盖函数以其源码文本作为键。**函数从外部捕获的值不会改变键，因此修改这个值仍会使用旧缓存：请把所有值都写在函数内部。',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        '不完整的重新构建（例如被终止的构建留下的，或缺少 `dist/prebuilt/CMakeLists.txt` 的）会被视为缺失并重新构建；只读取它的进程会输出一行日志，并回退到预编译产物。',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        '没有 `crossbind.build` 配方的依赖（即没有发布源码构建的依赖）会输出 `using prebuilt`，不会被重新构建。',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS 在安装 pod 时应用覆盖：**podspec 的 prepare 命令会运行重新构建，并引入生成的 xcframework。修改 `overrides` 或 `without` 后，请重新运行 `pod install`，因为单独的 Xcode 构建会保留之前的产物。',
    "A library's recipe": '库的配方',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '库的 `crossbind.build.js` 说明如何获取并构建它所封装的上游代码；应用从不需要编写它。在 crossbind 自己的库中，每个平台变体都有一个，位于 `extensions/<name>/<platform>/crossbind.build.js`，它导入或扩展 `extensions/<name>/base/build.mjs` 中的共享配方。构建会把它的导出合并到旁边 `crossbind.config.js` 的 `config.build` 中。',
    'You need to': '你需要',
    'Download an upstream tarball': '下载上游 tarball',
    'Pass CMake or configure flags': '传入 CMake 或 configure 选项',
    'Patch source files between the download and the build': '在下载和构建之间给源文件打补丁',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`；在 `configure` 构建中按目标使用 `sourceReplaceList`',
    'Backport an upstream fix the pinned release lacks': '向后移植固定版本缺少的上游修复',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        '从最简单可行的钩子开始：大多数库只需要 `getURL`、`buildType` 和 `getBuildParams`。以最小的 zlib 为例：',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'autotools 构建（例如 OpenSSL 的）会指定它的 configure 程序，并按平台传入选项：',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` 会为所有目标对解压后的源码打一次补丁。`configure` 构建还可以给每个目标的副本打补丁：`sourceReplaceList(target, depPaths)` 在源码被复制到目标的构建目录后运行，它的 `paths` 相对于该目录。',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        '所有钩子及其参数：[crossbind.build.js](/reference/config/crossbind-build/)；钩子接收的 `state` 和 `target`：[构建状态与目标](/reference/config/build-state/)。制作你自己的库包：[发布库](/guide/publishing-a-library/)。',
    'Anti-patterns': '反模式',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        '在 `getBuildParams` 就够用的情况下，用 `build: async (state)` 替换构建运行器：你会重新实现 crossbind 已经做好的事情。请先覆盖选项。',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        '把项目的设置写在 `~/.crossbind/config.json` 中：这个文件属于这台机器，CI 上没有它。这些设置应该写在 `crossbind.config.js` 中。',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        '同时在 `targetSpecs` 和 `getBuildParams` 中设置 Emscripten 选项：请只选一处。',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        '手动编辑解压后的上游源码，而不是使用 `replaceList`：`replaceList` 补丁在版本升级后依然有效，手动编辑则不会。',
};
