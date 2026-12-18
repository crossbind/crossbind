// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Chinese (China), keyed by its English.
export default {
    'Changing a build': '修改构建',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        '单次构建用命令选项，重复使用的选择用项目设置，依赖用库覆盖。',
    'Select targets': '选择目标',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        '用 `-b release` 测量性能。调试构建使用 `-O0`，不做优化。明确的选择必须有要运行的作业。默认列表可以涵盖多个平台和输出。参见[配置](/reference/config/crossbind-config/#target)。',
    'Choose flags per target': '按目标选择选项',
    'Change a dependency': '修改依赖',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        '`overrides` 的每个键都指定一个扩展。把字段直接写在该键下，[配方](/reference/config/crossbind-build/)字段也是如此。函数在 `own` 中接收原始值，同时接收配方上下文。',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        '修改配方、版本、原生文件夹、归档类型或依赖会要求从源码构建。覆盖中的相对路径从项目开始。原始配方中的相对路径仍相对于它的包。',
    Defaults: '默认值',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        '省略某项设置即可保留扩展的默认值。在函数形式的设置中，返回 `null` 可让该目标保持不变。用 [crossbind config](/reference/cli/config/) 设置本机的运行器。',
    Source: '来源',
};
