// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Chinese (China), keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': '运行、测试和分享 Godot 游戏。',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        '运行、测试和分享 Godot 游戏。安装 [Godot 扩展](/extensions/godot/)，并在 `project.godot` 所在的文件夹中运行这些命令。游戏由 [crossbind build](/reference/cli/build/) 导出。',
    Commands: '命令',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        '把最近一次的 Android 构建安装到已连接的手机或头显上，打开它，并显示日志直到游戏结束。在 Quest 上，日志还包含帧率。',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        '把调试构建安装到已连接的手机或头显上，并在你保存时显示每处改动。需要 Godot 4.4 或更高版本。哪些改动会重新启动场景或游戏，请参阅[该扩展](/extensions/godot/)。',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        '把游戏写入 `dist/preview`，以便[在头显上的 crossbind Lab 中分享](/guide/virtual-reality/#share-godot)。如果设置了 `outDir`，则为其中的 `preview` 文件夹。',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        '在 `node_modules` 中放置一个 `.gdignore`，让 Godot 编辑器不导入其中的包。构建时也会这样做。',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        '在搭载 Apple 芯片的 Mac 上，用 Meta XR Simulator 打开项目。该命令来自 `@crossbind/extension-openxr`。`--` 之后的参数会传给游戏。',
    Options: '选项',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        '选择 `android`，这是 `godot open` 和 `godot dev` 唯一支持的平台。',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.': '选择 `godot dev` 构建的目标架构。默认为 `arm64`。',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        '回放模拟器的录制文件，例如 `test/walk.vrs`。如果游戏在日志中记录了错误，命令就会失败。',
    'What a preview takes': '预览需要什么',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        '一个用于 Godot 4.8 的项目，包含主场景和 Android 导出预设。',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        '不含 C++ 或其他 GDExtension 的游戏。Lab 自带的 Godot OpenXR Vendors 是例外。含有 C++ 的游戏请用 `godot dev` 运行。',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        '控制器的动作放在项目文件夹的 `openxr_action_map.tres` 中。Lab 不会读取其他文件中的动作映射。',
};
