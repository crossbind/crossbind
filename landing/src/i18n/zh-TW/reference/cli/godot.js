// The reference's "crossbind godot" page (src/reference/pages/cli/godot.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind godot': 'crossbind godot',
    godot: 'godot',
    'Run, test and share a Godot game.': '執行、測試和分享 Godot 遊戲。',
    'Run, test and share a Godot game. Install [the Godot extension](/extensions/godot/) and run the commands in the folder of `project.godot`. [crossbind build](/reference/cli/build/) exports the game.':
        '執行、測試和分享 Godot 遊戲。安裝 [Godot 擴充功能](/extensions/godot/)，並在 `project.godot` 所在的資料夾中執行這些指令。遊戲由 [crossbind build](/reference/cli/build/) 匯出。',
    Commands: '指令',
    'Install the last Android build on the attached phone or headset, open it and show its log until the game ends. On a Quest the log includes the frame rate.':
        '把最近一次的 Android 建置安裝到已連接的手機或頭戴裝置上，開啟它，並顯示記錄直到遊戲結束。在 Quest 上，記錄還包含影格率。',
    'Install a debug build on the attached phone or headset and show each edit as you save it. It needs Godot 4.4 or later. [The extension](/extensions/godot/) says which edits restart the scene or the game.':
        '把偵錯建置安裝到已連接的手機或頭戴裝置上，並在你儲存時顯示每項變更。需要 Godot 4.4 或更新版本。哪些變更會重新啟動場景或遊戲，請參閱[該擴充功能](/extensions/godot/)。',
    'Write the game to `dist/preview`, to [share it in crossbind Lab on a headset](/guide/virtual-reality/#share-godot). With `outDir` set, the folder is `preview` in it.':
        '把遊戲寫入 `dist/preview`，以便[在頭戴裝置上的 crossbind Lab 中分享](/guide/virtual-reality/#share-godot)。如果設定了 `outDir`，則為其中的 `preview` 資料夾。',
    "Put a `.gdignore` in `node_modules`, so that Godot's editor does not import the packages in it. A build does it too.":
        '在 `node_modules` 中放置一個 `.gdignore`，讓 Godot 編輯器不匯入其中的套件。建置時也會這樣做。',
    'Open the project in Meta XR Simulator on a Mac with Apple silicon. It comes with `@crossbind/extension-openxr`. Arguments after `--` go to the game.':
        '在搭載 Apple 晶片的 Mac 上，用 Meta XR Simulator 開啟專案。這個指令來自 `@crossbind/extension-openxr`。`--` 之後的引數會傳給遊戲。',
    Options: '選項',
    'Choose `android`, the only platform of `godot open` and `godot dev`.':
        '選擇 `android`，這是 `godot open` 和 `godot dev` 唯一支援的平台。',
    'Choose the architecture `godot dev` builds for. The default is `arm64`.': '選擇 `godot dev` 建置的目標架構。預設為 `arm64`。',
    'Play back a recording of the simulator, such as `test/walk.vrs`. The command fails if the game logs an error.':
        '重播模擬器的錄製檔案，例如 `test/walk.vrs`。如果遊戲在記錄中寫入錯誤，指令就會失敗。',
    'What a preview takes': '預覽需要什麼',
    'A project for Godot 4.8 with a main scene and an Android export preset.':
        '一個用於 Godot 4.8 的專案，包含主場景和 Android 匯出預設。',
    'A game without C++ or other GDExtensions. Godot OpenXR Vendors is the exception, as Lab carries it. Run a game with C++ with `godot dev`.':
        '不含 C++ 或其他 GDExtension 的遊戲。Lab 內建的 Godot OpenXR Vendors 是例外。含有 C++ 的遊戲請用 `godot dev` 執行。',
    "The controllers' actions in `openxr_action_map.tres`, in the project's folder. Lab does not read an action map from another file.":
        '控制器的動作放在專案資料夾的 `openxr_action_map.tres` 中。Lab 不會讀取其他檔案中的動作對應。',
};
