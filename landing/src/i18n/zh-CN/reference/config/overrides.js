// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Chinese (China), keyed by its English.
export default {
    '33': '33',
    'Override points': '覆盖点',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        '可以修改构建的十六个位置（从侵入性最小到最大），以及它们所修改的默认值。',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind 为每个构建标志、环境变量、路径和工具链都选择了默认值。下面是可以修改它们的十六个位置，分为五层，从侵入性最小到最大；请从能完成任务的、侵入性最小的那个开始。',
    'Layer 1: Target filter (narrow the build matrix)': '第 1 层：目标过滤器（缩小构建矩阵）',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        '限制要构建哪些内置目标。它不改变任何默认值，只是跳过你不需要的目标。',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        '何时**首先**考虑它：想更快交付时（不要为内部 Node 工具构建 iOS），或者想约束单个包的构建时（只面向 wasm 的包没有理由定义 ios/android 变体）。',
    'Layer 2: Per-target declarative overrides': '第 2 层：按目标的声明式覆盖',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        '为匹配的目标中 crossbind 用自己的 CMakeLists 编译的源码（你的原生源码和生成的绑定）添加编译器标志。来自依赖的条目也会被加上。上游库的 CMake 配置标志（`-D…`）应放在其配方的 `getBuildParams` 中（#11）；`specs.cmake` 下的数组会被拒绝。',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': '向 emcc 命令追加 `-s` / `-O` 标志。仅限 Wasm。',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        '运行中模块的环境变量。值可以是 `(state, target)` 的纯函数，crossbind 在任何读取 env 的地方都会调用它（[ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)），值中的 `_CROSSBIND_DATA_PATH_` 会变成运行时的数据文件夹。`crossbind.config.js` 没有顶层的 `env`。',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': '把数据文件打包进 `.data` 预加载。',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        '从链接命令行中去掉特定的 `.a` 名称。在上游库与另一个传递依赖冲突时使用。',
    'Layer 3: crossbind.config.js global': '第 3 层：crossbind.config.js 全局设置',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        '覆盖默认的“这个目标是否可构建？”检查（默认：如果目标的输出二进制文件已经存在，则返回 true）。可用于在 CI 子集中跳过耗时的目标。',
    '8. extensions: [...], without and overrides': '8. extensions: [...]、without 和 overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` 列出项目构建时使用的内容：库、包来源、语言和应用的扩展，每一项都以其选项调用，例如 `gdal({ features: ['jpeg2000'] })`（[依赖图](/reference/extension-api/libraries/#the-graph)）。库的平台包按其 `package.json` 文件给出的顺序链接（按 ADR-0002 采用 pnpm 拓扑顺序），依赖图中只要有一个库的 `target.runtime` 为 `'mt'`，就会自动把你提升为 `mt`。",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` 会排除依赖图本会带来的库或扩展，`overrides: { proj: { getBuildParams } }` 会用其他标志从源码重新构建某个库（[自定义构建](/guide/customizing-a-build/)）。两者都只在被构建的项目中读取。",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        '指向自定义的 `CMakeLists.txt`，而不是项目默认的。很少需要：crossbind 自带的 CMakeLists 适用于几乎所有项目。',
    'Layer 4: crossbind.build.js hooks (package authors only)': '第 4 层：crossbind.build.js 钩子（仅限包作者）',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        '这些供 `extensions/` 中封装上游库的库系列的作者使用。使用这些库的应用不需要编写 `crossbind.build.js`。',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        '获取源码：CLI 会下载这个 URL 上的 tarball 并解压。',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "返回追加到 `cmake configure` 的标志（如果是 `buildType: 'configure'`，则追加到 `configureProgram`，默认为 `./configure`）。它接收当前的 `target`、该目标的依赖路径（`depPaths.<libName>.header`、`.lib`）、库的扩展名（Android 上为 `'so'`，其他平台为 `'a'`）以及该目标的构建目录。",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        '返回在 `dependencies` 已经接入的库之外，要添加到链接命令行的额外库。',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        '构建时的环境变量（CFLAGS、CXXFLAGS、LDFLAGS，以字符串字面量给出）。不同于 `targetSpecs[].specs.env`（#4），后者作用于运行时。',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] 或 sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        '用正则表达式修补上游源码。在上游库含有 CPU 内建函数、裸指针或平台特定的汇编、无法为你的目标编译时使用。',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        '真实示例：gdal-wasm 用它屏蔽 CPU 内建函数；curl-wasm 用它把套接字调用换成 `emscripten_fetch`。',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` 为所有目标修补一次解压后的源码。`sourceReplaceList` 在 `configure` 构建中按目标运行，作用于该目标的源码副本。',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "所固定的版本缺少的上游修复则放在 `patches` 中，使用上游发布的统一 diff：`patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`。它会在 `replaceList` 之前用 `git apply` 应用，无法应用的补丁会让构建停止（[crossbind.build.js](/reference/config/crossbind-build/)）。",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        '在 cmake 配置之前运行 shell 命令（例如为 autotools 项目运行 `autoreconf -fi`）。',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` 在配置之前把文件注入构建目录（gdal 用于提示链接器的 empty.cpp）。`copyToDist` 随产物一起附带额外的文件（openssl 的 cacert.pem）。',
    'Layer 5: System (machine-wide)': '第 5 层：系统（整台机器）',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json：整台主机的键',
    'Required for iOS device builds (not the simulator).': '为 iOS 真机构建时必需（模拟器不需要）。',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        '本机的上传密钥，用于为 Android 应用的发布版及其 bundle 签名；由 `crossbind app key upload` 设置（[上传密钥](/guide/google-play/#upload-key)）。环境变量：`CROSSBIND_ANDROID_KEYSTORE`。',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        '上传密钥在 `ANDROID_KEYSTORE` 中的别名。环境变量：`CROSSBIND_ANDROID_KEY_ALIAS`。',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect API 密钥的 `.p8` 文件：`crossbind app store --send` 和 `crossbind app release` 用它访问 App Store Connect，上传用它代替 Xcode 的账号，Apple 也用它为 macOS 应用公证（[为 macOS 应用签名](/reference/app/installers/#signing-a-macos-app)）。`crossbind config set` 保存它的完整路径，并拒绝密钥本身的文本。环境变量：`CROSSBIND_APPLE_API_KEY`。',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        '密钥的 ID；如果文件名是 `AuthKey_<key id>.p8`，文件名本身就给出了 ID。环境变量：`CROSSBIND_APPLE_API_KEY_ID`。',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        '密钥的 issuer ID，App Store Connect 会在密钥列表上方显示它。环境变量：`CROSSBIND_APPLE_API_ISSUER`。',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "工具链步骤在哪里运行。`'DOCKER_EXEC'` 复用一个由你自己创建的长期运行的容器。crossbind 从不创建它；容器缺失或不正确时，crossbind 会输出确切的 `docker run` 命令、名称和两个挂载。`'LOCAL'` 跳过 Docker，需要安装所有工具链。`'REMOTE'` 把每个镜像的步骤发送到该镜像的运行器，不等待下面的锁，并会停止镜像没有地址的步骤（[远程构建](/guide/remote-builds/)）。在 Mac 上，无论使用哪种运行器，`@crossbind/bridge-tools` 都会生成除 Android 之外的所有桥接层，因此由 Xcode 编译的 macOS 或 iOS 构建只在 Mac 上运行。在任一种 Docker 运行器下，同时运行的构建会逐个编译，因为它们的容器共享 Docker 虚拟机的内存；正在等待的构建会给出提示，并指出 `~/.crossbind/docker-compile.lock`。环境变量：`CROSSBIND_RUNNER`。",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        '在 `RUNNER=REMOTE` 下，该镜像的运行器的地址。它的令牌只来自环境中的 `CROSSBIND_TOKEN_<IMAGE>`。环境变量：`CROSSBIND_REMOTE_URL_<IMAGE>`。',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        '在 `RUNNER=REMOTE` 下，所有没有自己地址的镜像所用的运行器；它的令牌来自 `CROSSBIND_TOKEN`。环境变量：`CROSSBIND_REMOTE_URL`。',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        '拉取构建镜像所用的镜像仓库前缀，例如 `registry.example.dev/crossbind`。crossbind 会附加发布版的摘要，因此构建仍然可复现。环境变量：`CROSSBIND_REGISTRY_MIRROR`。',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        '代替固定镜像、用于 wasm 和 wasi 构建的镜像。不带发布版摘要的引用会失去可复现性保证。环境变量：`CROSSBIND_IMAGE_WEB`。',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.': '同上，用于 android 构建。环境变量：`CROSSBIND_IMAGE_ANDROID`。',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        '同上，用于在 android-app 镜像中构建和打包的 Android 应用。环境变量：`CROSSBIND_IMAGE_ANDROID_APP`。',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        '仅限环境变量。本机 Docker 中的一个镜像，使用该镜像的构建会把它挂载为 Rust 的工具镜像，用于测试某个工具镜像。它会失去可复现性保证。挂载镜像需要 Docker Engine 28 或更高版本。',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        '这些设置适用于这台机器上的每个 crossbind 项目。请谨慎使用：它们不会随项目一起转移。',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` 保存 crossbind 在这台机器上的其他内容：crossbind cloud 的登录信息（`credentials.json`）、Android 上传密钥（`keys/`）、Android 的调试密钥（`android/`），以及在 Windows 上扩展的机密信息（`secrets/`）。crossbind 会重新下载或重新构建的内容（crate、Conan 包、Hermes、Gradle 的缓存）位于 `~/.crossbind/cache/` 中，在没有构建运行时可以随时删除。早期版本把设置保存在 `~/.crossbind.json` 中，把缓存直接保存在 `~/.crossbind/` 中；从这些版本升级后的第一次运行会把设置移到 `~/.crossbind/config.json`，并删除那些缓存，之后构建会把它们重新下载到 `cache/` 中。`RUNNER=DOCKER_EXEC` 容器会挂载 `cache/` 的一部分：升级之后以及删除 `cache/` 之后，请重新创建该容器。',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`（只能在环境中设置）会让每次 C、C++、Objective-C 和 Objective-C++ 编译都经过 [sccache](https://github.com/mozilla/sccache)，由 sccache 自己的 `SCCACHE_*` 变量指定缓存位置：默认为一个文件夹，或者通过 `SCCACHE_BUCKET`、`SCCACHE_ENDPOINT`、`SCCACHE_REGION` 和 `AWS_*` 密钥使用 S3 和 R2。',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'wasm 构建不使用它进行编译：sccache 无法缓存 Emscripten 的任何编译。',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind 会把目标的平台和架构附加到 `SCCACHE_C_CUSTOM_CACHE_BUSTER`，sccache 会把它哈希进每个键，因为 Windows 镜像中的编译器是从自己的名称获取目标的。',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Mac 需要 `PATH` 中有 sccache（`brew install sccache`）。Docker 构建从镜像系列 1.0.21 起运行镜像自带的 sccache，并按名称获取设置，因此命令行上不会出现任何密钥；`SCCACHE_DIR` 会被挂载，在 `DOCKER_EXEC` 下它必须位于项目内部。',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.": '`RUNNER=REMOTE` 会拒绝它，因为运行器将需要你的缓存的密钥。',
    'Defaults reference': '默认值参考',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Emscripten 标志（始终开启，由 buildWasm.js 设置）',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.': '🔒 保持不变，✅ 可以安全覆盖，⚠️ 只在给出的理由下修改。',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**，release：最大程度的优化。除非你在调试代码生成问题，否则保持不变。',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**，debug：不优化。',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**，wasm：SIMD128 指令集。',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**，仅限 wasm64：64 位内存，由 `target.arch` 设置，而不是由标志设置。',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`**（debug 中还有 `-sSTACK_OVERFLOW_CHECK=1`），在链接包含 Rust 时：用于 Rust 代码的栈；C++ 构建保持 Emscripten 的 64KB。配置中指定的大小优先（见下文的 `STACK_SIZE`）。',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** 和 **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**，仅限 mt：最多 2 个 worker 的线程池，在无法获取 `hardwareConcurrency` 时为 1 个。`PTHREAD_POOL_SIZE` 可以调整（见下文）。',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**，仅限 mt：请求的 pthread 超过线程池容量时中止；不扩容。只有在你的代码会无限制地启动线程时，才把它降到 `1`（警告并扩容）或 `0`（静默扩容）。',
    '🔒 **`-lembind`**, always: the embind binding library. Required.': '🔒 **`-lembind`**，始终：embind 绑定库。必需。',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**，仅限 Bridge 归档：保留 embind 注册（静态初始化器）。在应用上设置 `export.wholeArchive: true` 会恢复旧的全部归档布局；库也可以在自己的配置中声明同样的设置。',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**，始终：通过 Wasm EH 实现 C++ 异常。`throw` 要正常工作就必须有它。',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**，始终：输出 wasm，而不是 asm.js。',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**，始终：crossbind 的打包所依赖的 ES 模块包装。',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**，始终：不使用 `eval` 或 `new Function`。在严格的内容安全策略下必需。',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**，始终：函数表的大小。出现“Cannot enlarge function table”时调大它。',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**，始终：堆在运行时增长。不要禁用它。',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**，始终：总是包含文件系统，crossbind 的 fs 适配器依赖它。',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**，browser 和 node：新的文件系统后端，OPFS 依赖它。',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`、`-Wl,--wrap=__syscall_fdatasync`**，node：对宿主文件的 `fsync` 和 `fdatasync` 会成功，而不会在 WasmFS 的 Node 后端中触发陷阱。',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**，始终：crossbind 的打包所依赖的 JavaScript 命名空间。',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 为每个受支持的引擎启用了 WebAssembly BigInt 集成。因此，crossbind 依赖工具链的这一默认设置，而不再传递已弃用的 `WASM_BIGINT` 设置；`i64` 值仍然以 `bigint` 跨越 JavaScript 边界。',
    'Per-runtimeEnv flags': '按 runtimeEnv 的标志',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'CMake 标志（由 getCmakeParameters.js 设置）',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**：`general.name`；内部使用。',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**：平台、架构、运行时和 buildType，用于路由。',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**，wasm 和 ios：静态库，emcc 和 iOS 框架需要它。',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**，android：共享库，Android 的动态加载需要它。',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**，wasm 和 ios：与上一项相反。',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**，按平台：工具链的固定版本。',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**，android：NDK API 级别，固定不变（见下文的 Android API 级别）。',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**，android：单一的 C++ 运行时。应用的每个库都链接应用附带的那一个 `libc++_shared.so`，因为 Android 按地址比较 `type_info`。',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**，ios：iOS 最低版本，固定不变（见下文的 iOS 部署目标）。',
    'System defaults': '系统默认值',
    Variable: '变量',
    Source: '来源',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Docker 镜像固定版本',
    'Android API': 'Android API',
    'CMake flag': 'CMake 标志',
    'iOS deployment': 'iOS 部署目标',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': '嵌入（release）/ 标记（debug）',
    'iOS only': '仅限 iOS',
    'Emscripten cache': 'Emscripten 缓存',
    '`/emsdk/upstream/emscripten/cache` in the web image': 'web 镜像中的 `/emsdk/upstream/emscripten/cache`',
    'WASI flags (`-p wasi`)': 'WASI 标志（`-p wasi`）',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        '编译（C 和 C++）：`--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false`（C++ 还要加上 `-fwasm-exceptions`）。显式的 `--target` 很重要：sdk 的 clang 默认仍是 wasip1。`-mexception-handling` 这一目标特性才能启用 wasi-libc 的 `setjmp.h`；引擎只运行标准的 EH 格式，因此需要关闭 legacy 选项。',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        '链接（放在所有归档之后，因为顺序很重要）：`-lunwind -lsetjmp -lwasi-emulated-*`，外加 `assets/wasi-runtime/stubs.c`（干净地失败的 `dlopen` 系列函数，以及空操作的 `pthread_atfork`）。',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` 会把 `SEEK_END` 转为 `fstat` 加上绝对的 `SEEK_SET`。这样，在 wasi-sdk 34 的 p3 libc 中，后续写入会落在返回的位置上，包括相对于末尾的负偏移。',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        '按目标的额外标志：`targetSpecs[].specs.binary.wasiFlags`。',
};
