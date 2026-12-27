// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Chinese (China), keyed by its English.
export default {
    Configuration: '配置',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        '在项目根目录的 crossbind.config.js 或 crossbind.config.mjs 中设置构建默认值。',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        '在项目根目录的 `crossbind.config.js` 或 `crossbind.config.mjs` 中设置构建默认值。该文件导出一个对象。运行时选项属于 [initNative](/reference/js/init-native/)。',
    'A browser project': '浏览器项目',
    'Project and extensions': '项目和扩展',
    'Base name for files. Defaults to the package name without its scope.': '文件的基本名称，默认为去掉作用域的包名。',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        '扩展描述符的数组，或以 `{ platform }` 为参数并返回这样一个数组的函数。导入包，并用它的选项调用它的默认导出。',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "要去掉的扩展名称，例如 `['deb', 'zip']`。必需的包可能会使这一选择无效。",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '按扩展名称修改[库设置](/reference/config/overrides/)。',
    Directories: '目录',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        '包含原生源码的一个文件夹或文件夹列表。路径相对于项目。',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        '存放最终文件的文件夹，默认为 `dist`。如果应用的 Web 工具写入 `dist`，请使用 `release`。两个目录必须分开，通过符号链接也不能重叠。',
    'C++ sources': 'C++ 源码',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "把任何额外的目录交给 [C++ 扩展](/reference/extension-options/cpp/)，例如 `cpp({ headerDir: ['include'] })`。",
    Targets: '目标',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        '一个名称或列表。内置选项包括 `browser`、`edge`、`node`、`node-addon`、`executable`、`wasi-cli` 和 `wasi-http`。扩展可以添加 `app` 和 `react-native` 等输出。',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        '平台列表。用 `host` 表示本机，或选择 `macos`、`windows`、`linux`、`linuxmusl`、`ios`、`android`、`wasm` 或 `wasi`。',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        '一个架构、一个数组，或选择架构的函数。macOS 应用默认合并 arm64 和 x64。',
    'Select `st` or `mt`, or an array, for outputs that support a choice.': '对于可以选择的输出，选择 `st` 或 `mt`，或者一个数组。',
    'Settings that vary by target': '随目标变化的设置',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        '以下设置也接受以目标为参数的函数。返回 `null` 或 `undefined` 会让该目标的设置保持默认值。直接写出的设置要给出声明类型的值。',
    'List of compiler arguments for project sources.': '用于项目源码的编译器参数列表。',
    'List of linker arguments.': '链接器参数列表。',
    'Map environment names to string values.': '把环境变量名称映射到字符串值。',
    'Map data files to their destinations in the build.': '把数据文件映射到它们在构建中的目标位置。',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "要转发给 WASI 程序的名称，或以 `*` 结尾的前缀。只有应用项目可以用 `['*']` 选择全部变量。",
    'Apps and stores': '应用和商店',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "有多个工具都有配置文件时，按名称选择一个工具。自定义构建请给出命令数组，例如 `['node', 'build.mjs']`。",
    'List of store names to use by default for upload, release and store commands.': '上传、发布和商店命令默认使用的商店名称列表。',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '输出扩展声明它生成的内容。应用的标识和显示选项在 [app()](/reference/app/window/) 上设置。库的归档和配方细节在 [library](/reference/extension-api/libraries/) 上设置。',
    'Type declarations': '类型声明',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        '用 `sync` 或 `promise` 指定生成的声明风格。如果 `linkFlags` 中有 `-sJSPI`，它会自动成为 `promise`。',
    'License metadata': '许可证元数据',
    'Tag identifying the source revision in the license information.': '在许可证信息中标识源码修订版本的标签。',
    'Runtime settings': '运行时设置',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        '一次构建可以同时面向多个平台。[在命令行中选择输出](/reference/cli/build/)可以缩小范围。worker 和文件在初始化模块时配置。',
    none: '无',
    App: '应用',
    Export: '导出',
};
