// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Changing a build': '修改建置',
    'Use a command option for a single build, a project setting for a repeatable choice and a library override for a dependency.':
        '單次建置用指令選項，重複使用的選擇用專案設定，依賴套件用函式庫覆寫。',
    'Select targets': '選擇目標',
    'Measure performance with `-b release`. Debug builds use `-O0` and skip optimization. Explicit selections must have a job to run. A default list can cover several platforms and outputs. See [configuration](/reference/config/crossbind-config/#target).':
        '用 `-b release` 測量效能。偵錯建置使用 `-O0`，不做最佳化。明確的選擇必須有要執行的工作。預設清單可以涵蓋多個平台和輸出。請參閱[設定](/reference/config/crossbind-config/#target)。',
    'Choose flags per target': '依目標選擇選項',
    'Change a dependency': '修改依賴套件',
    'Each key of `overrides` names an extension. Write the field directly under that key, even for a [recipe](/reference/config/crossbind-build/) field. A function receives the original value in `own` together with the recipe context.':
        '`overrides` 的每個鍵都指定一個擴充功能。把欄位直接寫在該鍵下，[配方](/reference/config/crossbind-build/)欄位也是如此。函式在 `own` 中接收原始值，同時接收配方上下文。',
    'Changing a recipe, version, native folder, archive type or dependencies requests a source build. Relative override paths start in the project. Relative paths from the original recipe stay relative to its package.':
        '修改配方、版本、原生資料夾、封存檔類型或依賴套件會要求從原始碼建置。覆寫中的相對路徑從專案開始。原始配方中的相對路徑仍相對於它的套件。',
    Defaults: '預設值',
    'Omit a setting to keep the extension’s default. In a function setting, return `null` to leave the target unchanged. Use [crossbind config](/reference/cli/config/) to set the runner for this machine.':
        '省略某項設定即可保留擴充功能的預設值。在函式形式的設定中，傳回 `null` 可讓該目標保持不變。用 [crossbind config](/reference/cli/config/) 設定這台機器的執行器。',
    Source: '來源',
};
