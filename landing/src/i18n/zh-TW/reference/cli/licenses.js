// The reference's "crossbind licenses" page (src/reference/pages/cli/licenses.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind licenses': 'crossbind licenses',
    licenses: 'licenses',
    'Lists the licenses of the native dependencies, and writes notices and an SBOM.': '列出原生依賴套件的授權條款，並寫出授權聲明和 SBOM。',
    '`crossbind licenses` lists the native code a build bundles, with its license, and writes the notices and SBOM files a release ships.':
        '`crossbind licenses` 會列出建置所封裝的原生程式碼及其授權條款，並寫出發布時附帶的授權聲明和 SBOM 檔案。',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '印出每個打包進來的原生依賴套件，以及它的 SPDX 授權條款、原生版本和原始碼 URL，並用 `!` 標示採用 copyleft 授權的套件。只有在選項要求時，它才會寫出檔案。',
    'Writes a third-party notices file in Markdown.': '寫出 Markdown 格式的第三方授權聲明檔案。',
    'Writes a CycloneDX SBOM.': '寫出 CycloneDX SBOM。',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`，或套件的 `crossbind.provenance.sbom` 中指定的路徑',
    'Writes the list with each license text.': '寫出附有每份授權條款全文的清單。',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        '當授權條款欄位缺少或不是有效的 SPDX 時，以非零狀態結束。使用 `-e` 時，如果二進位檔缺少某個打包進來的執行階段的授權條款所要求的聲明，也會以非零狀態結束。',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        '加入該平台的二進位檔在套件依賴關係圖之外靜態連結的內容：內建的第三方程式碼副本和工具鏈的執行階段函式庫。',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '加入針對 `--platform` 的附加元件編譯進去的 crossbind 執行階段；未指定 `--platform` 時，加入它的載入器打包的執行階段。',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '為 `--platform` 指定的應用程式，加入應用程式在其套件之外附帶的內容：crossbind 的執行階段、Hermes、JSI 的 `jsi.cpp` 和 webview/webview。',
    "Adds musl's libc, which a static musl executable links.": '加入 musl 的 libc，靜態的 musl 執行檔會連結它。',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '搭配 `-e node`：寫出 Node-API 套件的 `LICENSE`、`sbom.cdx.json`，以及它 `package.json` 中的授權條款欄位。',
};
