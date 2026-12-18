// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Chinese (China), keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.': '安装扩展并把它列入 crossbind.config.js。',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` 会安装扩展的包，并把它列入 `crossbind.config.js`。',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '用项目的包管理器安装一个扩展包（名称、`name@version` 或路径），并把它添加到 `crossbind.config.js` 的 `extensions` 中。库会连同项目所构建平台（或 `-p` 指定的平台）的包一起安装。对同一个包再次运行不会改变任何内容。在 Windows 上，名称或路径不能包含空格、引号或其他 shell 会解析的字符。',
    "The platforms to install a library's packages for, as `-p wasm,macos`.": '要为哪些平台安装库的包，例如 `-p wasm,macos`。',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        '`crossbind.config.js` 中的平台。如果省略 `platforms`，请给 `crossbind add` 传入 `-p`。',
};
