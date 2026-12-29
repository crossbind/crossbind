// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Chinese (China), keyed by its English.
export default {
    'Publishers, packagers and commands': '发布器、打包器和命令',
    'A publisher declares the files it accepts.': '发布器声明它接受的文件。',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        '发布器声明它接受的文件。crossbind 会从每个输出出发，经过能生成所请求形式的打包器，找出一条路径。',
    'What a store takes': '商店接受什么',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        '使用平台名称表示每个平台调用一次，`any` 表示跨所有平台只调用一次，`project` 表示接收项目本身。',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        '从一个输出请求一种形式。如果有两个输出符合条件，请用 `-o` 选择其中一个。省略形式即可接收所有匹配的文件。',
    'Declare options for the upload command.': '声明上传命令的选项。',
    'Validate the request before building. A returned session is available to the upload.': '在构建之前校验请求。返回的会话可供上传使用。',
    'Send the selected files or the project.': '发送所选的文件或项目。',
    'A project upload': '项目上传',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        '一次调用对应一个版本。crossbind 在发送文件之前会拒绝不同的版本和冲突的文件名。',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` 包含每个文件的路径、形式、架构和产品信息。调用层级的 `product` 包含整组共享的信息。',
    'A packager': '打包器',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        '把 `packager.from` 声明为从平台到输入形式的映射。`makes` 指定生成的形式。`make` 回调函数接收文件、平台、架构、产品信息和工作目录，并返回它生成的文件。安装程序是打包器的一种用途。',
    'Extension commands': '扩展命令',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        '名为 `notes` 的扩展以 `crossbind notes open todo.md --theme dark` 的形式提供该命令。缺少参数、多余的词和未知选项都会使命令停止。',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "设置 `platform: true` 后，命令针对 `-p` 指定的一个平台运行。`run` 还会得到 `output(name)`，即项目某个输出的发布构建：`await output('app')` 给出它的 `product`（发布器得到的信息）和 `page()`，后者构建其页面并返回所在文件夹。",
    'Settings and keys': '设置和密钥',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        '设置声明 `help`，并且可以提供默认值，或标记为路径或机密。用 `keys` 描述如何创建或导入密钥。核心会保存已声明的设置，并在可用时把机密放进系统钥匙串。参见 [crossbind config](/reference/cli/config/)。',
    Installers: '安装程序',
};
