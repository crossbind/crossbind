export default {
    slug: 'config/crossbind-config',
    title: 'Configuration',
    description: 'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.',
    lede: 'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).',
    blocks: [
        { type: 'h2', id: 'minimal', text: 'A browser project' },
        { type: 'code', file: 'crossbind.config.js', code: 'import cpp from \'@crossbind/extension-cpp\'\n\nexport default {\n    output: \'browser\',\n    platforms: [\'wasm\'],\n    extensions: [cpp()],\n}' },
        { type: 'h2', id: 'identity', text: 'Project and extensions' },
        {
            type: 'entries',
            items: [
                { name: '`name`', text: 'Base name for files. Defaults to the package name without its scope.' },
                { name: '`extensions`', text: 'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.' },
                { name: '`without`', text: 'Names of extensions to leave out, for example `[\'deb\', \'zip\']`. A required package can make that selection invalid.' },
                { name: '`overrides`', text: 'Change [library settings](/reference/config/overrides/) by extension name.' },
            ],
        },
        { type: 'h2', id: 'paths', text: 'Directories' },
        {
            type: 'entries',
            items: [
                { name: '`nativeDir`', text: 'One folder or a list of folders containing native sources. Paths are relative to the project.' },
                { name: '`outDir`', text: 'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.' },
            ],
        },
        { type: 'h2', id: 'cpp', text: 'C++ sources' },
        { type: 'p', text: 'Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: [\'include\'] })`.' },
        { type: 'h2', id: 'target', text: 'Targets' },
        {
            type: 'entries',
            items: [
                { name: '`output`', text: 'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.' },
                { name: '`platforms`', text: 'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.' },
                { name: '`arch`', text: 'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.' },
                { name: '`threading`', text: 'Select `st` or `mt`, or an array, for outputs that support a choice.' },
            ],
        },
        { type: 'h2', id: 'target-specs', text: 'Settings that vary by target' },
        { type: 'p', text: 'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.' },
        {
            type: 'entries',
            items: [
                { name: '`compileFlags`', text: 'List of compiler arguments for project sources.' },
                { name: '`linkFlags`', text: 'List of linker arguments.' },
                { name: '`env`', text: 'Map environment names to string values.' },
                { name: '`data`', text: 'Map data files to their destinations in the build.' },
                { name: '`passEnv`', text: 'Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `[\'*\']`.' },
            ],
        },
        { type: 'code', file: 'crossbind.config.js', code: 'export default {\n    platforms: [\'wasm\', \'macos\'],\n    output: [\'browser\', \'node-addon\'],\n    compileFlags: ({ platform }) => platform === \'wasm\' ? [\'-DSMALL\'] : [],\n    arch: ({ platform }) => platform === \'macos\' ? \'arm64\' : null,\n}' },
        { type: 'h2', id: 'app', text: 'Apps and stores' },
        {
            type: 'entries',
            items: [
                { name: '`page`', text: 'Choose a tool by name when several have config files. For a custom build give a command array such as `[\'node\', \'build.mjs\']`.' },
                { name: '`stores`', text: 'List of store names to use by default for upload, release and store commands.' },
            ],
        },
        { type: 'h2', id: 'export', text: 'Publishing' },
        { type: 'p', text: 'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).' },
        { type: 'h2', id: 'godot', text: 'Godot' },
        {
            type: 'p',
            text: 'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK.',
        },
        {
            type: 'p',
            text: 'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import godot from '@crossbind/extension-godot';

export default {
    output: 'godot',
    platforms: ['android'],
    extensions: [godot({ androidBundle: true })],
};`,
        },
        {
            type: 'p',
            text: 'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.',
        },
        { type: 'code', file: 'shell', code: 'npx crossbind build -o godot -p android -b debug\nnpx crossbind build -o godot -p android -b release' },
        {
            type: 'p',
            text: 'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.',
        },
        {
            type: 'p',
            text: 'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).',
        },
        {
            type: 'p',
            text: 'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.',
        },
        {
            type: 'p',
            text: 'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.',
        },
        { type: 'h2', id: 'types', text: 'Type declarations' },
        {
            type: 'entries',
            items: [
                { name: '`dts`', text: 'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.' },
            ],
        },
        { type: 'h2', id: 'advanced', text: 'License metadata' },
        {
            type: 'entries',
            items: [
                { name: '`sourceTag`', text: 'Tag identifying the source revision in the license information.' },
            ],
        },
        { type: 'h2', id: 'runtime', text: 'Runtime settings' },
        { type: 'p', text: 'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.' },
    ],
};
