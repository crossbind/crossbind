// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Chinese (China), keyed by its English.
export default {
    'Outputs and build services': '输出和构建服务',
    'An output declares how to make its files and what kind of file each one is.': '输出声明如何生成它的文件，以及每个文件是什么类型。',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        '输出声明如何生成它的文件，以及每个文件是什么类型。扩展使用传入其回调函数的服务。',
    'Output callbacks': '输出回调函数',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        '`outputs` 映射的键就是 `-o` 选择的名称。需要网页的输出会设置 `page: true`。核心在调用 `assemble` 之前向所选的工具请求页面。开发会话会单独提供页面。',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` 和 `assemble` 返回从生成的文件到其发布名称的映射。普通名称会把文件逐个复制到输出目录中。可编辑的项目（由 Xcode 或 Gradle 向其中添加文件）请使用这种方式。这种模式无法发布符号链接。',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        '`{ name, form, arch }` 这样的对象会把该项作为一个整体发布，并保留符号链接。已有目录中的无关文件会阻止替换。macOS 应用这类自包含的 bundle 请选择这种方式。',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '输出的 `product` 描述应用标识等属性。[发布器](/reference/extension-api/publishers/)只接收一次共享属性，并在每个文件上接收平台专用的值。',
    Diagnostics: '诊断',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        '用 `crossbind doctor` 检查项目。自定义命令会接收它声明的参数和选项。运行程序请使用提供的 `run` 服务，本机设置请使用 `settings`。共享的构建工具函数可从 [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) 获取。',
};
