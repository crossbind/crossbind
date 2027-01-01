// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Chinese (China), keyed by its English.
export default {
    'login, logout, usage and account': 'login、logout、usage 和 account',
    account: 'account',
    'The commands of your crossbind cloud account.': '你的 crossbind cloud 账号的命令。',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        '登录 crossbind cloud、查看用量、退出登录，以及删除账号。',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        '登录 crossbind cloud：在 crossbind.dev/device 上用 Apple、Google 或 GitHub 登录，输入终端中显示的验证码，然后在终端中输入页面显示的数字，因此它需要在终端中运行。令牌保存在 `~/.crossbind/credentials.json` 中。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '清除并吊销本机的令牌。`--all` 会吊销已登录该账号的所有机器的令牌。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '按镜像显示本月的云端构建时长及剩余时长，以及今天剩余的演练场编译次数。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '删除账号并让所有机器退出登录。不加 `--yes` 时，它不会删除任何内容。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '它们与 `CLOUD_URL` 通信：默认为 `https://api.crossbind.dev`，除非 `~/.crossbind/config.json` 或 `CROSSBIND_CLOUD_URL` 指定了其他地址。限制以及云端保存的内容：[远程构建](/guide/remote-builds/#cloud)。',
    "List workspaces, view usage and list or create projects.":
        "列出工作区、查看用量并列出或创建项目。",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "构建 Playground JSON 文件，列出构建并查看日志或结果。重试时请使用相同的键。",
    "List shared previews or upload a web build for project members.":
        "列出共享预览或为项目成员上传网页构建。",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "选择工作区和项目。使用 CI 时，设置 `CROSSBIND_API_KEY`，或向 GitHub Actions 工作流授予 `id-token: write` 并设置 `CROSSBIND_OIDC_GRANT`。",
    'Limits of an upload': '上传限制',
    'At most 50 MB and 500 files, with `index.html` at the root.': '最多 50 MB 和 500 个文件，根目录下要有 `index.html`。',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.': '每次上传保留 30 天。你下一次上传到同一项目时会替换它。',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        '一个账号最多同时保留十个上传，包括通过 `crossbind app preview --cloud` 上传的。',
    'Every member of the workspace can open them. A viewer cannot upload.': '工作区的每位成员都可以打开它们。只有查看权限的成员（viewer）不能上传。',
};
