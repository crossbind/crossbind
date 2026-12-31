// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Chinese (China), keyed by its English.
export default {
    'Outputs and build services': '输出和构建服务',
    'An output declares how to make its files and what kind of file each one is.': '输出声明如何生成它的文件，以及每个文件是什么类型。',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        '输出声明如何生成它的文件，以及每个文件是什么类型。扩展使用传入其回调函数的服务。',
    'Output callbacks': '输出回调函数',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        '`outputs` 映射的键就是 `-o` 选择的名称。需要网页的输出会设置 `page: true`。核心在调用 `assemble` 之前向所选的工具请求页面。开发会话会单独提供页面。',
    'Return `true` from `optIn(target)` to require an explicit `arch` selection. Set `optIn: false` to also build by default the machines that their platform leaves to an explicit selection, as Android’s 32-bit `arm`. Set `native: false` on an output that handles its own native inputs. This requires `product` and excludes `binding` and `compiles`.':
        '从 `optIn(target)` 返回 `true` 可要求显式选择 `arch`。设置 `optIn: false` 后，平台留给显式选择的机器（例如 Android 的 32 位 `arm`）也会默认构建。对于自行处理原生输入的输出，请设置 `native: false`。该选项要求提供 `product`，且不能与 `binding` 或 `compiles` 同用。',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` 和 `assemble` 返回从生成的文件到其发布名称的映射。普通名称会把文件逐个复制到输出目录中。可编辑的项目（由 Xcode 或 Gradle 向其中添加文件）请使用这种方式。这种模式无法发布符号链接。',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        '`{ name, form, arch }` 这样的对象会把该项作为一个整体发布，并保留符号链接。已有目录中的无关文件会阻止替换。macOS 应用这类自包含的 bundle 请选择这种方式。',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '输出的 `product` 描述应用标识等属性。[发布器](/reference/extension-api/publishers/)只接收一次共享属性，并在每个文件上接收平台专用的值。',
    'An output with a `product` or a `page` can write a folder of the project, such as a game engine’s plugin folder. `into.folder` names it relative to the project. It lies outside `node_modules`, `.git`, `.crossbind` and the output directory, and no symbolic link leads to it.':
        '带有 `product` 或 `page` 的输出可以写入项目的一个文件夹，例如游戏引擎的插件文件夹。`into.folder` 以相对于项目的路径指定该文件夹。它位于 `node_modules`、`.git`、`.crossbind` 和输出目录之外，且不经过任何符号链接。',
    'The core calls `into.files` once, after all of a run’s builds and before `assemble`. The call receives every target of the config as `targets`, each with the files of its latest build: from this run, from an earlier one, or none. `into.files` returns a map from files to their paths in the folder. The core writes them in that order and skips those already in place. It removes a file it wrote earlier, unchanged since, that the map no longer names.':
        '核心在一次运行的所有构建完成之后、`assemble` 之前，调用 `into.files` 一次。该调用通过 `targets` 收到配置中的每个目标，每个目标都带有其最新构建的文件：来自本次运行、来自之前的运行，或者没有文件。`into.files` 返回从文件到其在文件夹中路径的映射。核心按此顺序写入这些文件，并跳过已就位的文件。对于它之前写入且此后未改动的文件，如果映射不再列出，核心会将其删除。',
    Diagnostics: '诊断',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        '用 `crossbind doctor` 检查项目。自定义命令会接收它声明的参数和选项。运行程序请使用提供的 `run` 服务，本机设置请使用 `settings`。共享的构建工具函数可从 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) 获取。',
};
