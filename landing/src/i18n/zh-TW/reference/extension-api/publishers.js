// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Publishers, packagers and commands': '發布器、封裝器和指令',
    'A publisher declares the files it accepts.': '發布器宣告它接受的檔案。',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        '發布器宣告它接受的檔案。crossbind 會從每個輸出出發，經過能產生所要求形式的封裝器，找出一條路徑。',
    'What a store takes': '商店接受什麼',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        '使用平台名稱表示每個平台呼叫一次，`any` 表示跨所有平台只呼叫一次，`project` 表示接收專案本身。',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        '從一個輸出要求一種形式。如果有兩個輸出符合條件，請用 `-o` 選擇其中一個。省略形式即可接收所有相符的檔案。',
    'Declare options for the upload command.': '宣告上傳指令的選項。',
    'Validate the request before building. A returned session is available to the upload.': '在建置之前驗證要求。傳回的工作階段可供上傳使用。',
    'Send the selected files or the project.': '傳送所選的檔案或專案。',
    'A project upload': '專案上傳',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        '一次呼叫對應一個版本。crossbind 在傳送檔案之前會拒絕不同的版本和衝突的檔名。',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` 包含每個檔案的路徑、形式、架構和產品資訊。呼叫層級的 `product` 包含整組共用的資訊。',
    'A packager': '封裝器',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        '把 `packager.from` 宣告為從平台到輸入形式的對應。`makes` 指定產生的形式。`make` 回呼函式接收檔案、平台、架構、產品資訊和工作目錄，並傳回它產生的檔案。安裝程式是封裝器的一種用途。',
    'Extension commands': '擴充功能指令',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        '名為 `notes` 的擴充功能以 `crossbind notes open todo.md --theme dark` 的形式提供該指令。缺少參數、多餘的字詞和未知選項都會使指令停止。',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "設定 `platform: true` 後，指令針對 `-p` 指定的一個平台執行。`run` 還會得到 `output(name)`，即專案某個輸出的發布建置：`await output('app')` 提供它的 `product`（發布器得到的資訊）和 `page()`，後者建置其頁面並回傳所在資料夾。",
    'Settings and keys': '設定和金鑰',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        '設定宣告 `help`，並且可以提供預設值，或標記為路徑或機密資訊。用 `keys` 描述如何建立或匯入金鑰。核心會儲存已宣告的設定，並在可用時把機密資訊放進系統鑰匙圈。請參閱 [crossbind config](/reference/cli/config/)。',
    Installers: '安裝程式',
};
