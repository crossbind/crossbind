export default {
    slug: 'customizing-a-build',
    title: 'Customizing a build',
    description: 'Start with one command, then move repeatable choices into the project.',
    lede: 'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.',
    blocks: [
        { type: 'h2', id: 'least-invasive', text: 'Select one build' },
        { type: 'code', file: 'shell', code: 'crossbind build -p wasm -o browser -t st -b debug' },
        { type: 'p', text: 'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.' },
        { type: 'code', file: 'crossbind.config.js', code: 'import cpp from \'@crossbind/extension-cpp\'\n\nexport default {\n    platforms: [\'wasm\'],\n    output: [\'browser\', \'node\'],\n    extensions: [cpp({ headerDir: \'include\' })],\n    compileFlags: ({ buildType }) => buildType === \'debug\' ? [\'-DTRACE\'] : [],\n    linkFlags: ({ output }) => output === \'browser\' ? [\'-sALLOW_MEMORY_GROWTH=1\'] : [],\n}' },
        { type: 'h2', id: 'dependencies', text: 'Choose dependencies' },
        { type: 'p', text: 'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.' },
        { type: 'h2', id: 'recipes', text: 'Change a recipe' },
        { type: 'p', text: 'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.' },
        { type: 'h2', id: 'anti-patterns', text: 'Keep the settings separate' },
        { type: 'p', text: 'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).' },
    ],
};
