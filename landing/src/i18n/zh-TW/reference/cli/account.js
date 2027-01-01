// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Chinese (Taiwan), keyed by its English.
export default {
    'login, logout, usage and account': 'login、logout、usage 和 account',
    account: 'account',
    'The commands of your crossbind cloud account.': '你的 crossbind cloud 帳號的指令。',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        '登入 crossbind cloud、查看用量、登出，以及刪除帳號。',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        '登入 crossbind cloud：在 crossbind.dev/device 用 Apple、Google 或 GitHub 登入，輸入終端機印出的代碼，再輸入頁面顯示的數字，所以它需要在終端機中執行。權杖保存在 `~/.crossbind/credentials.json` 中。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '清除並撤銷這台機器的權杖。`--all` 會撤銷所有登入該帳號之機器的權杖。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '依映像檔顯示本月的雲端建置時間和剩餘時間，以及今天 Playground 剩餘的編譯次數。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '刪除帳號，並讓所有機器登出。不加 `--yes` 時，它不會刪除任何內容。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '它們會與 `CLOUD_URL` 通訊：預設為 `https://api.crossbind.dev`，除非 `~/.crossbind/config.json` 或 `CROSSBIND_CLOUD_URL` 指定了其他位址。限制以及雲端保存的內容：[遠端建置](/guide/remote-builds/#cloud)。',
    "List workspaces, view usage and list or create projects.":
        "列出工作區、查看用量並列出或建立專案。",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "建置 Playground JSON 檔案，列出建置並查看記錄或結果。重試時請使用相同的鍵。",
    "List shared previews or upload a web build for project members.":
        "列出共用預覽或為專案成員上傳網頁建置。",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "選擇工作區和專案。使用 CI 時，設定 `CROSSBIND_API_KEY`，或授予 GitHub Actions 工作流程 `id-token: write` 並設定 `CROSSBIND_OIDC_GRANT`。",
    'Limits of an upload': '上傳限制',
    'At most 50 MB and 500 files, with `index.html` at the root.': '最多 50 MB 和 500 個檔案，根目錄下要有 `index.html`。',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.': '每次上傳保留 30 天。你下一次上傳到同一專案時會取代它。',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        '一個帳號最多同時保留十個上傳，包括透過 `crossbind app preview --cloud` 上傳的。',
    'Every member of the workspace can open them. A viewer cannot upload.': '工作區的每位成員都可以開啟它們。只有檢視權限的成員（viewer）不能上傳。',
};
