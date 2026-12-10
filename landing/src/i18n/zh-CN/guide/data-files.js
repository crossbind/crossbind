// The guide's "Data files" page (src/guide/pages/data-files.js) in Chinese (China), keyed by its English.
export default {
    'Data files': '数据文件',
    'Ship the data files a native library needs, and point it at them on every platform.':
        '发布原生库所需的数据文件，并在每个平台上让库找到它们。',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        '许多 C++ 库都需要数据文件：PROJ 需要坐标数据库，GDAL 需要格式表，OpenSSL 需要 CA 证书包。在 `targetSpecs` 中声明一次，它们就会被复制到每个平台上的正确位置，并设置好相应的环境变量。',
    'The shape': '结构',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        '在 `targetSpecs` 条目中（[条目如何匹配](/reference/config/crossbind-config/#target-specs)），`specs.data` 负责复制文件，`specs.env` 负责在运行的模块中设置环境变量：',
    'How data paths resolve': '数据路径如何解析',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        '在 `data` 中，**键**是文件在构建中的位置（`share/proj`），**值**是它们在目标平台上的位置。',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        '以 `/` 开头的值是模块虚拟文件系统中的绝对路径，例如浏览器条目中的 `/usr/share/proj`。',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        '不以斜杠开头的值相对于该平台的数据文件夹，`_CROSSBIND_DATA_PATH_` 会展开为这个文件夹。',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        '所以浏览器条目有所不同：在浏览器中，一切都位于虚拟文件系统中，而 Node.js 和移动应用在磁盘上有真实的数据文件夹。',
    'Environment variables': '环境变量',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        '`specs.env` 的值会传给运行中的模块，其中的 `_CROSSBIND_DATA_PATH_` 会被替换为数据文件夹。值也可以是一个以 `(state, target)` 为参数并返回字符串的函数，用于只有在构建时才知道的路径。',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` 也接受 `env`，用于构建时还不知道的值（[Runtime API](/reference/js/init-native/#logging)）。',
    'Assets that come with a package': '随包附带的资源',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        '预编译包会声明自己的数据，因此安装 `@crossbind/extension-proj` 就会一并带来坐标数据库及其 `PROJ_LIB` 设置。只有在使用你自己的数据，或要改变某个依赖的数据存放位置时，才需要编写 `targetSpecs`。',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        '你自己的 WASI 命令旁会有一个 `data/` 文件夹：请自行向 `wasmtime run` 传入 `--dir` 和 `--env`（[可执行文件](/guide/executables/#wasi)）。预编译的命令行工具会为你设置好这两项。',
    'What else targetSpecs carries': 'targetSpecs 还包含什么',
    'The same entries hold the build settings of each target:': '同样的条目中还保存着每个目标的构建设置：',
    Key: '键',
    Effect: '作用',
    'extra compiler flags for the sources crossbind compiles itself': '用于 crossbind 自行编译的源码的额外编译器选项',
    'extra flags for the emscripten link (wasm only)': '用于 emscripten 链接的额外选项（仅限 wasm）',
    'extra flags for the wasi command link': '用于 WASI 命令链接的额外选项',
    'environment variables for the build and the running module': '用于构建和运行中模块的环境变量',
    'data files to ship, as described above': '要发布的数据文件，如上所述',
    'drop a specific `.a` from the link line': '从链接命令行中去掉特定的 `.a`',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        '更多内容见[配置](/reference/config/crossbind-config/#target-specs)。',
};
