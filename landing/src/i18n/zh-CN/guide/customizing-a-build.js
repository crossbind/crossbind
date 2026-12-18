// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Chinese (China), keyed by its English.
export default {
    'Customizing a build': '自定义构建',
    'Start with one command, then move repeatable choices into the project.': '先从一条命令开始，再把重复使用的选择移到项目中。',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        '先从一条命令开始，再把重复使用的选择移到项目中。完整的设置见[配置参考](/reference/config/crossbind-config/)。',
    'Select one build': '选择单次构建',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        '随目标变化的设置请写成函数，并返回该目标的完整列表。编译器可能在不同输出之间复用同一个对象文件，因此请在 `compileFlags` 中按平台或构建类型选择。',
    'Choose dependencies': '选择依赖',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        '用 `crossbind add` 安装库。要按平台选择依赖，请把 `extensions` 写成以 `{ platform }` 为参数的函数。用 `without` 去掉由其他包带入的指定扩展。',
    'Change a recipe': '修改配方',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        '设置[覆盖](/reference/config/overrides/)，在本项目中修补某个库。修改配方后要重新构建。回到已发布的归档时，用 `crossbind clean-deps` 丢弃本地重新构建的依赖。',
    'Keep the settings separate': '把设置分开',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        '用 `outDir` 指定文件位置，用 `output` 指定构建类型。C++ 选项放在 [cpp()](/reference/extension-options/cpp/) 上，打包工具参数放在 `--` 之后，运行时选项放在 [initNative](/reference/js/init-native/) 中。',
};
