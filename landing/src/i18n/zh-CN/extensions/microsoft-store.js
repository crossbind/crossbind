// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Chinese (China), keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        '通过 Partner Center 的提交 API，把 Windows 应用的 MSIX 包和商店详情页发送到 Microsoft Store，并提交认证。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` 会列出只能在 Partner Center 中完成的事项：以“MSIX or PWA app”的形式保留应用名称，其标识要写入 `app.windows.msix`；其 API 所需的 Entra ID 应用，账号所有者需要先关联它的租户；以及应用的第一份提交在那里仍需完成的内容，首先是年龄分级。上传会构建 x64 和 arm64 两种 MSIX 包，并把它们连同 `store/microsoft-store` 中的商店详情页一起放进应用的一份提交中，但暂不提交认证；应用的第一份提交也以同样的方式上传，然后在 Partner Center 中完成。发布会把商店详情页再次放入这份提交，并在无需构建的情况下将其提交认证，`--rollout` 会先把这些包提供给一部分用户。`crossbind app store microsoft-store --send` 会在无需构建的情况下单独发送商店详情页，放进一份使用 Partner Center 现有包的提交中；如果遇到上传留下的提交，它会停止并提示改用发布命令。',
    Platforms: '平台',
    'A Windows app.': 'Windows 应用。',
    'Replace or leave out': '替换或去掉',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名为 `microsoft-store` 且带有发布器的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['microsoft-store'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 说明了发布器需要提供什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) 介绍了它需要什么、商店详情页的文件，以及上传如何询问缺少的内容。',
};
