// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Save a release in a new directory without uploading. Set `CROSSBIND_BUILD_NUMBER` and choose `-p android` or `-p ios`.':
        '將發行版本儲存至新目錄而不上傳。設定 `CROSSBIND_BUILD_NUMBER` 並選擇 `-p android` 或 `-p ios`。',
    'crossbind build': 'crossbind build',
    build: 'build',
    'Build the outputs and platforms selected by the command or the project.': '建置指令或專案選擇的輸出和平台。',
    'Build the outputs and platforms selected by the command or the project. The [configuration](/reference/config/crossbind-config/) sets the output folder and the project defaults.':
        '建置指令或專案選擇的輸出和平台。[設定](/reference/config/crossbind-config/)決定輸出資料夾和專案預設值。',
    'Choose platforms, separated by commas. `host` selects this machine.': '選擇平台，以逗號分隔。`host` 表示這台機器。',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '選擇一個或多個輸出。當另一個輸出產生相同的形式時，用 `-o app` 選擇應用程式。',
    'Choose architectures, such as `arm64` or `x64`.': '選擇架構，例如 `arm64` 或 `x64`。',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '在輸出同時支援兩者時，選擇 `st` 產生單執行緒程式碼，或選擇 `mt` 產生多執行緒程式碼。',
    'Select `debug` or `release`.': '選擇 `debug` 或 `release`。',
    'Build dependencies from source. [Clear these builds](/reference/cli/clean-deps/) to use prebuilt archives again.':
        '從原始碼建置依賴套件。[清除這些建置](/reference/cli/clean-deps/)即可重新使用預編譯封存檔。',
    'Include JavaScript imports in a browser build when the page resolves them itself. Node always includes imports.':
        '當頁面自己解析 JavaScript 匯入時，在瀏覽器建置中包含這些匯入。Node 一律包含匯入。',
    'For an output with a page, put the bundler’s arguments after `--`. The bundler builds the page first. The output then assembles the application.':
        '對於帶頁面的輸出，把打包工具的參數放在 `--` 之後。打包工具先建置頁面，然後由輸出組合應用程式。',
};
