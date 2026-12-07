// The cpp extension's page, its README (extensions/cpp/README.md), in Chinese (China), keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'crossbind 通过 SWIG 暴露给 JavaScript 的 C 和 C++ 头文件，以及库为自己的头文件给出的设置。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        '这会用项目的包管理器安装它，并在 `crossbind.config.js` 中列出它，它在那里接收项目头文件的位置以及项目要暴露的内容：',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        '附带头文件的库会从自己的 `crossbind.extension.js` 带上它，以及 SWIG 读取这些头文件所需的内容，这些只作用于该库的头文件：只导入其库的头文件的项目什么都不用安装。',
    Use: '用法',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        '项目自己的头文件暴露每个函数和类，库的头文件暴露应用从中导入的内容，头文件旁的 SWIG 模块（`.i`）暴露它所写明的内容。[crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) 列出了每项设置，[cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) 说明了哪些内容会被暴露。',
    Platforms: '平台',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'crossbind 构建的所有平台。在 Mac 上，`@crossbind/bridge-tools` 为除 Android 之外的每个桥接运行 SWIG 和预处理器，其余的由工具链镜像运行。`crossbind doctor` 会检查桥接工具能否加载。',
};
