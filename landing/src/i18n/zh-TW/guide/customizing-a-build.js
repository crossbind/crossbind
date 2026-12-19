// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Customizing a build': '自訂建置',
    'Start with one command, then move repeatable choices into the project.': '先從一個指令開始，再把重複使用的選擇移到專案中。',
    'Start with one command, then move repeatable choices into the project. Look at the [configuration reference](/reference/config/crossbind-config/) for the complete set of settings.':
        '先從一個指令開始，再把重複使用的選擇移到專案中。完整的設定請參閱[設定參考](/reference/config/crossbind-config/)。',
    'Select one build': '選擇單次建置',
    'For a setting that varies with the target, write a function. Return the whole list for that target. A compiler can reuse an object across outputs, so select by platform or build type in `compileFlags`.':
        '隨目標變化的設定請寫成函式，並傳回該目標的完整清單。編譯器可能在不同輸出之間重複使用同一個目的檔，因此請在 `compileFlags` 中依平台或建置類型選擇。',
    'Choose dependencies': '選擇依賴套件',
    'Install a library with `crossbind add`. To choose a dependency per platform, make `extensions` a function of `{ platform }`. Use `without` to leave out a named extension brought in by another package.':
        '用 `crossbind add` 安裝函式庫。要依平台選擇依賴套件，請把 `extensions` 寫成以 `{ platform }` 為參數的函式。用 `without` 移除由其他套件帶入的指定擴充功能。',
    'Change a recipe': '修改配方',
    'Set [overrides](/reference/config/overrides/) to patch one library in this project. Rebuild after changing the recipe. Use `crossbind clean-deps` to discard locally rebuilt dependencies when you return to the published archives.':
        '設定[覆寫](/reference/config/overrides/)，在這個專案中修補某個函式庫。修改配方後要重新建置。回到已發布的封存檔時，用 `crossbind clean-deps` 捨棄本機重新建置的依賴套件。',
    'Keep the settings separate': '把設定分開',
    'Use `outDir` for files and `output` for the kind of build. Put C++ options on [cpp()](/reference/extension-options/cpp/), bundler arguments after `--` and runtime options in [initNative](/reference/js/init-native/).':
        '用 `outDir` 指定檔案位置，用 `output` 指定建置類型。C++ 選項放在 [cpp()](/reference/extension-options/cpp/) 上，打包工具參數放在 `--` 之後，執行階段選項放在 [initNative](/reference/js/init-native/) 中。',
};
