// The godot extension's page, its README (extensions/godot/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    godot: 'godot',
    "A Godot project's app, with its C++ as a GDExtension: Godot's editor exports it with the project's export preset, and crossbind hands it to its installers and stores.":
        'Godot 專案的應用程式，以及作為 GDExtension 的 C++ 程式碼：Godot 編輯器以專案的匯出預設匯出應用程式，crossbind 再把它交給自己的安裝程式和應用程式商店。',
    npm: 'npm',
    Source: '來源',
    Install: '安裝',
    "After each install it puts a `.gdignore` in `node_modules`, so that Godot's editor, opened before the first build, does not import the packages' files or load a GDExtension it finds there. A build writes it too.":
        '每次安裝後，它會在 `node_modules` 中放一個 `.gdignore`，這樣在首次建置前開啟的 Godot 編輯器就不會匯入套件的檔案，也不會載入在那裡找到的 GDExtension。建置也會寫入它。',
    Use: '用法',
    "The build exports with Godot's editor of this machine, of the project's Godot version and with its export templates: the one `crossbind config set GODOT /path/to/Godot.app` names, else `godot` on the PATH, else `/Applications/Godot.app`. It exports with the platform's only export preset; `godot({ presets: { macos: 'Name' } })` names one where there are more. Where nothing changed, nothing is exported again.":
        "建置使用本機的 Godot 編輯器、專案的 Godot 版本及其匯出樣板進行匯出：編輯器是 `crossbind config set GODOT /path/to/Godot.app` 指定的那個，否則是 PATH 中的 `godot`，再否則是 `/Applications/Godot.app`。它使用平台唯一的匯出預設進行匯出；有多個時，以 `godot({ presets: { macos: 'Name' } })` 指定一個。沒有任何變更時，不會重新匯出任何內容。",
    "`npx crossbind godot open -p android` installs the last build on the connected phone or headset, opens it and shows its log until the game ends. Ctrl+C ends the game too.":
        "`npx crossbind godot open -p android` 會把最近一次建置安裝到已連接的手機或頭戴裝置上，開啟它，並顯示記錄直到遊戲結束。按 Ctrl+C 也會關閉遊戲。",
    "Before it exports, the build writes the project's `addons/crossbind`: crossbind's plugin and, for a game with C++, its libraries in `bin/`, which a `.gitignore` there keeps out of git. What crossbind sets over the preset, a build number and what a store asks of the app, the plugin gives Godot: commit its files and enable crossbind in Godot's Project > Project Settings > Plugins. Godot's editor turns off an enabled plugin that a clone lacks.":
        '匯出之前，建置會寫入專案的 `addons/crossbind`：crossbind 的外掛，以及含有 C++ 的遊戲放在 `bin/` 中的函式庫，那裡的 `.gitignore` 會讓它們不進入 git。crossbind 在預設之上設定的內容，即建置編號和應用程式商店對應用程式的要求，由外掛交給 Godot：請提交外掛的檔案，並在 Godot 的 Project > Project Settings > Plugins 中啟用 crossbind。Godot 編輯器會關閉複本中缺少的已啟用外掛。',
    'C++': 'C++',
    "The project's C++ in `src/native`, or the folders `nativeDir` names, becomes a GDExtension, with godot-cpp of this package and the crossbind packages the project depends on. crossbind's entry calls the project's two functions at each level from `SCENE` up:":
        '專案在 `src/native` 或 `nativeDir` 指定的資料夾中的 C++ 程式碼，會與本套件中的 godot-cpp 以及專案所依賴的 crossbind 套件一起成為一個 GDExtension。crossbind 的進入點會在 `SCENE` 及以上的每個層級呼叫專案的兩個函式：',
    "`godot({ buildProfile: 'profile.json' })` compiles only the engine classes the project's C++ uses, with those they need, instead of all of them. The path is from the project's folder, and the file names the classes:":
        "`godot({ buildProfile: 'profile.json' })` 只編譯專案的 C++ 所用的引擎類別及其所需的類別，而不是全部。路徑從專案資料夾算起，檔案中列出這些類別的名稱：",
    "A Mac build compiles with this machine's CMake and Xcode, and godot-cpp generates its bindings with Python 3.4 or later. The project's Godot is 4.3 or later. While Godot's editor is open, a debug build reloads the library in it.":
        'Mac 建置使用本機的 CMake 和 Xcode，godot-cpp 使用 Python 3.4 或更新版本產生其綁定。專案的 Godot 版本為 4.3 或更新。Godot 編輯器開啟時，偵錯建置會在其中重新載入函式庫。',
    Platforms: '平台',
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        '請參閱 [Godot 匯出選項](/reference/config/crossbind-config/#godot)。',
};
