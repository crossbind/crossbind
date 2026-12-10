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
};
