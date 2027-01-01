// The godot extension's page, its README (extensions/godot/README.md), in Chinese (China), keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Godot 项目的应用，以及作为 GDExtension 的 C++ 代码：Godot 编辑器用项目的导出预设导出应用，crossbind 再把它交给自己的安装程序和应用商店。',
    npm: 'npm',
    Source: '来源',
    Install: '安装',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        '每次安装后，它会在 `node_modules` 中放一个 `.gdignore`，这样在首次构建前打开的 Godot 编辑器就不会导入包的文件，也不会加载在那里找到的 GDExtension。构建也会写入它。',
    Use: '用法',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "构建使用本机的 Godot 编辑器、项目的 Godot 版本及其导出模板进行导出：编辑器是 `crossbind config set GODOT /path/to/Godot.app` 指定的那个，否则是 PATH 中的 `godot`，再否则是 `/Applications/Godot.app`。它使用平台唯一的导出预设进行导出；有多个时，用 `godot({ presets: { macos: 'Name' } })` 指定一个。没有任何变化时，不会重新导出任何内容。",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. On a Quest the log also has the frame rate: as the game starts, and for each second with late frames. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` 会把最近一次构建安装到已连接的手机或头显上，打开它，并显示日志直到游戏结束。在 Quest 上，日志还会显示帧率：游戏启动时，以及每个出现延迟帧的一秒。按 Ctrl+C 也会关闭游戏。",
    "`npx crossbind godot dev -p android` installs a debug build and hands it the project's edits as it runs. An edited script, material, shader or texture shows while the game goes on. An edited scene starts the current scene over. For edited C++ or project settings the game opens anew, without another install. It needs Godot 4.4 or later.":
        "`npx crossbind godot dev -p android` 会安装一个调试构建，并在游戏运行时把项目的改动传给它。修改脚本、材质、着色器或纹理后，游戏不中断即可看到效果。修改场景会让当前场景重新开始。修改 C++ 或项目设置后，游戏会重新打开，无需再次安装。需要 Godot 4.4 或更高版本。",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        '导出之前，构建会写入项目的 `addons/crossbind`：crossbind 的插件，以及带有 C++ 的游戏放在 `bin/` 中的库，那里的 `.gitignore` 会让它们不进入 git。crossbind 在预设之上设置的内容，即构建号和应用商店对应用的要求，由插件交给 Godot：请提交插件的文件，并在 Godot 的 Project > Project Settings > Plugins 中启用 crossbind。Godot 编辑器会关闭克隆中缺失的已启用插件。',
    "On Android the export makes what the preset names, an APK or an app bundle, and the bundle for a store that takes one, as [Google Play](/guide/google-play/) does. A bundle needs the Android build template and Use Gradle Build in the preset, or the stock template and `godot({ androidBundle: true })`. A release is signed with the key that Godot's preset or environment names, else with crossbind's [upload key](/guide/google-play/#upload-key).":
        "在 Android 上，导出会生成预设指定的 APK 或 app bundle；对于要求 app bundle 的商店，例如 [Google Play](/guide/google-play/)，则生成 app bundle。app bundle 需要 Android 构建模板，并在预设中启用 Use Gradle Build；也可以使用标准模板和 `godot({ androidBundle: true })`。发布版使用 Godot 预设或环境变量指定的密钥签名，没有时使用 crossbind 的[上传密钥](/guide/google-play/#upload-key)。",
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        '项目在 `src/native` 或 `nativeDir` 指定的文件夹中的 C++ 代码，会与本包中的 godot-cpp 以及项目所依赖的 crossbind 包一起成为一个 GDExtension。crossbind 的入口会在 `SCENE` 及以上的每个级别调用项目的两个函数：',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` 只编译项目的 C++ 所用的引擎类及其所需的类，而不是全部。路径从项目文件夹算起，文件中列出这些类的名称：",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Mac 构建使用本机的 CMake 和 Xcode，godot-cpp 使用 Python 3.4 或更高版本生成其绑定。项目的 Godot 版本为 4.3 或更高。Godot 编辑器打开时，调试构建会在其中重新加载库。',
    Platforms: '平台',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '请参阅 [Godot 导出选项](/reference/config/crossbind-config/#godot)。',
    '`npx crossbind godot preview` writes a game without C++ as a preview to [share in crossbind Lab on a headset](/guide/virtual-reality/#share-godot), with no APK to install. [crossbind godot](/reference/cli/godot/) lists every command.':
        '`npx crossbind godot preview` 把不含 C++ 的游戏写成预览，以便[在头显上的 crossbind Lab 中分享](/guide/virtual-reality/#share-godot)，无需安装 APK。[crossbind godot](/reference/cli/godot/) 列出了所有命令。',
};
