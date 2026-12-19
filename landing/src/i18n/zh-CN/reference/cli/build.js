// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Chinese (China), keyed by its English.
export default {
    'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.':
        '将发布版本保存到新目录而不上传。设置 `CROSSBIND_BUILD_NUMBER` 并选择 `-p android` 或 `-p ios`。',
    'crossbind build': 'crossbind build',
    build: 'build',
    'Build the outputs and platforms selected by the command or the project.': '构建命令或项目选择的输出和平台。',
    'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.':
        '构建命令或项目选择的输出和平台。[配置](/reference/config/crossbind-config/)设置输出文件夹和项目默认值。',
    'Choose platforms, separated by commas. `host` selects this machine.': '选择平台，以逗号分隔。`host` 表示本机。',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '选择一个或多个输出。当另一个输出生成相同的形式时，用 `-o app` 选择应用。',
    'Choose architectures, such as `arm64` or `x64`.': '选择架构，例如 `arm64` 或 `x64`。',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '在输出同时支持两者时，选择 `st` 生成单线程代码，或选择 `mt` 生成多线程代码。',
    'Select `debug` or `release`.': '选择 `debug` 或 `release`。',
    'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.':
        '从源码构建依赖。[清除这些构建](/reference/cli/clean-deps/)即可重新使用预编译归档。',
    'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.':
        '当页面自己解析 JavaScript 导入时，在浏览器构建中包含这些导入。Node 总是包含导入。',
    'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.':
        '对于带页面的输出，把打包工具的参数放在 `--` 之后。打包工具先构建页面，然后由输出组装应用。',
};
