// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Chinese (China), keyed by its English.
export default {
    'Library recipes': '库配方',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        '在扩展描述符的 library.recipe 下描述如何构建库。',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        '在扩展描述符的 `library.recipe` 下描述如何构建库。其中的路径从包的根开始。',
    'A local CMake library': '本地 CMake 库',
    'Source trees': '源码树',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        '本地目录或下载 URL。函数可以为某个版本或平台选择源码。',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        '下载时必需。固定源码版本，并在更新它时校验摘要。',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        '本地复制会跳过 `.git`、`node_modules`、`.crossbind`、package.json 旁边的 `dist`、构建、缓存和输出文件夹、库自己的 `outDir`，以及包内的独立项目。嵌套项目有自己的 package.json 和 crossbind 配置。当包是源码的子文件夹时，这同样适用。',
    'Prepare a copy': '准备副本',
    'Patch files applied to the prepared source.': '应用到所准备源码上的补丁文件。',
    'Text changes, each with `files`, `find` and a string `replace`.': '文本修改，每项都带有 `files`、`find` 和一个字符串 `replace`。',
    'Map files from the package to paths inside the prepared source.': '把包中的文件映射到所准备源码中的路径。',
    'Map files to destinations in the package.': '把文件映射到包中的目标位置。',
    'Build the archive': '构建归档',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        '构建系统的参数。函数可以检查平台和 `deps` 中的路径。',
    'Environment for the build tools.': '构建工具的环境变量。',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        '使用 `crossbind/kit` 中的 `cmake`、`configure` 或 `make`，或者提供你自己的构建函数。',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'kit 还提供 `download`、`cacheDir`、`withLock`、`withLockSync`、`findFiles`、`writeIfChanged`、`copySource`、`joinPrograms`、`iconIco` 和 `iconPng`。',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        '要输出页面，请从 `crossbind/kit` 导入 `localPage`，设置 `name` 和 `files`。指定 `source` 目录，或让项目构建页面。使用 `prepare(directory, context)` 编辑为打包准备的副本。',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` 通过文件路径或 `Buffer` 检查 ELF64 可执行文件。`abi`、`libraries` 和 `allowStatic` 均为可选项。',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` 会拒绝重复路径和符号链接。`copyPage(page, directory, files)` 会检查列出的文件，并将其复制到新目录或空目录。`await embedWasm(file, bytes)` 会将唯一的 `/* crossbind.wasm */` 标记替换为已验证的 Wasm 字节组成的十进制数列表。',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        '项目特有的配置选项放在 `args` 中。依赖路径从 `deps` 中解析，包括包来源提供的包。',
    Reuse: '复用',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        '多个目标可以共享同一棵准备好的源码树。源码或编辑内容改变时会创建新的树。一旦没有目标使用旧树，构建就可以丢弃它。',
    'Consumer builds': '在使用库的项目中构建',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '发布新版本之前，可以[覆盖配方](/reference/config/overrides/#dependencies)来试用补丁。',
    Source: '来源',
};
