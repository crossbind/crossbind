export default {
    slug: 'config/overrides',
    title: 'Changing a build',
    description: 'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.',
    lede: 'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.',
    blocks: [
        { type: 'h2', id: 'layer-1-target-filter-narrow-the-build-matrix', text: 'Select targets' },
        { type: 'code', file: 'shell', code: 'crossbind build -p wasm -o browser -t st -b release' },
        { type: 'p', text: 'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).' },
        { type: 'h2', id: 'flags', text: 'Choose flags per target' },
        { type: 'code', file: 'crossbind.config.js', code: 'export default {\n    output: \'node-addon\',\n    platforms: [\'host\'],\n    compileFlags: ({ buildType }) => buildType === \'debug\' ? [\'-DTRACE\'] : [],\n}' },
        { type: 'h2', id: 'dependencies', text: 'Change a dependency' },
        { type: 'p', text: 'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.' },
        { type: 'code', file: 'crossbind.config.js', code: 'import zlib from \'@crossbind/extension-zlib\'\n\nexport default {\n    output: \'executable\', platforms: [\'host\'], extensions: [zlib()],\n    overrides: { zlib: { args: ({ own }) => [...own, \'-DZLIB_BUILD_EXAMPLES=OFF\'] } },\n}' },
        { type: 'p', text: 'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.' },
        { type: 'h2', id: 'defaults-reference', text: 'Defaults' },
        { type: 'p', text: 'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.' },
    ],
};
