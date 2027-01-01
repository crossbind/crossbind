// The /privacy/ page (src/pages/privacy.js) in Chinese (China), keyed by its English. The English text is the binding one.
export default {
    Privacy: '隐私',
    'What crossbind.dev, the playground and crossbind cloud keep about you, for how long, how to delete it, and where a Google sign-in for publishing stays.':
        'crossbind.dev、演练场和 crossbind cloud 会保存你的哪些信息、保存多久、如何删除，以及用于发布的 Google 登录凭据保存在哪里。',
    "crossbind.dev has no analytics and sets no tracking cookies. The playground and crossbind cloud keep what they need to run and to stop abuse: your email address, your GitHub id and name, or Apple's or Google's id for you, once you sign in, how much you used, the apps you make with an assistant, and a project's web build that you upload as a snapshot. No GitHub or Google token, nothing to pay with. Apple's token is kept encrypted, only to end your Sign in with Apple. The CLI's Google sign-in for publishing to Google Play stays on your machine; an upload from a chat uses its own once, and crossbind cloud does not keep it. Last changed 29 December 2026.":
        'crossbind.dev 不做任何统计分析，也不设置跟踪 Cookie。演练场和 crossbind cloud 只保存运行和防止滥用所需的信息：登录后你的电子邮件地址，你的 GitHub id 和用户名，或 Apple 或 Google 为你提供的 id；你的用量；你用助手创建的应用；以及你作为快照上传的项目 Web 构建产物。不保存 GitHub 或 Google 令牌，也不保存任何支付信息。Apple 令牌会加密保存，仅用于终止你的“通过 Apple 登录”。CLI 用于发布到 Google Play 的 Google 登录凭据保留在你自己的机器上；从聊天中上传时会单独登录，只用一次，crossbind cloud 不会保存。最后修改于 2026年12月29日。',
    'This site': '本站',
    'The pages are static files served by Cloudflare. Your browser keeps your theme and your edits to the samples in the playground and the tutorial in its local storage; none of it leaves your browser.':
        '这些页面是由 Cloudflare 提供的静态文件。你的浏览器会在本地存储中保存你的主题，以及你在演练场和教程中对示例所做的修改；这些数据都不会离开你的浏览器。',
    'The playground': '演练场',
    'An unedited sample runs a module built along with this site and sends nothing. Once its native files, packages or imports change, Run sends the project to the playground compiler: `main.js`, the files under `native/` and the names of its packages. It builds them in a sandbox without network access, reads `main.js` only for its imports, and deletes them afterwards. The result, the module with its build log, is cached under a hash of the project for up to a week, or ten minutes when the build failed, so the same code compiles once.':
        '未修改的示例运行的是随本站一起构建的模块，不会发送任何内容。一旦它的原生文件、包或导入发生变化，“运行”会把项目发送给演练场编译器：`main.js`、`native/` 下的文件以及所用包的名称。编译器在没有网络访问的沙盒中构建它们，只读取 `main.js` 中的导入，之后即删除这些文件。构建结果（模块及其构建日志）以项目的哈希为键缓存最多一周，构建失败时缓存十分钟，因此相同的代码只编译一次。',
    'Compiles count per network (your IP address, or the /64 an IPv6 address belongs to) or per account, for the day. Without an account, Cloudflare Turnstile checks your browser before a compile.':
        '编译次数按网络（你的 IP 地址，或 IPv6 地址所属的 /64）或按账号逐日计算。没有账号时，Cloudflare Turnstile 会在编译前检查你的浏览器。',
    "Signing in, with Apple, Google or GitHub, asks for your email address alone. It records that address, your GitHub id and name, and when GitHub made a GitHub account younger than 30 days, or Apple's or Google's id for you, and sets a cookie that keeps you signed in for 30 days or until you sign out.":
        '使用 Apple、Google 或 GitHub 登录时，只会请求你的电子邮件地址。登录会记录该地址、你的 GitHub id 和用户名（对于注册不满 30 天的 GitHub 账号，还会记录其创建时间），或 Apple 或 Google 为你提供的 id，并设置一个 Cookie，让你保持登录 30 天或直到你退出登录。',
    'An account with no GitHub account linked, one made by signing in with Apple, Google or an email code, compiles 20 a day of its own, with no browser check, and has no cloud build minutes for its first 30 days, or until it links a GitHub account at least 30 days old. An account that a GitHub account younger than 30 days made, or was linked to, has the same until that GitHub account is 30 days old.':
        '未关联 GitHub 账号的账号（即通过 Apple、Google 或电子邮件验证码登录创建的账号）每天可单独编译 20 次，无需浏览器检查；在创建后的前 30 天内，或在关联一个注册至少 30 天的 GitHub 账号之前，它没有云构建时长。由注册不满 30 天的 GitHub 账号创建或关联的账号也是如此，直到该 GitHub 账号满 30 天。',
    '`main.js` runs only in your browser, in a sandboxed frame.': '`main.js` 只在你的浏览器中、在沙盒框架里运行。',
    'crossbind cloud': 'crossbind cloud',
    "`crossbind login` signs in as a device does, below: with a code you approve on crossbind cloud's device page, signed in there with Apple, Google or GitHub. crossbind cloud gives your machine a token of its own, which it keeps only as a hash and your machine keeps in `~/.crossbind/credentials.json`.":
        '`crossbind login` 的登录方式与下文的设备登录相同：在 crossbind cloud 的设备页面上用 Apple、Google 或 GitHub 登录后，批准一个验证码。crossbind cloud 会给你的机器一个专属令牌，它只以哈希形式保存该令牌，而你的机器将其保存在 `~/.crossbind/credentials.json` 中。',
    'A cloud build sends your native sources and build files to a runner of your own, a virtual machine that only your builds use. It reaches crates.io, ConanCenter and GitHub, and only to download. It is stopped and wiped a minute after your last step; the files a step produces come back to your machine.':
        '云构建会把你的原生源码和构建文件发送到你专属的运行器，这是一台只供你的构建使用的虚拟机。它只会访问 crates.io、ConanCenter 和 GitHub，而且只用于下载。在你的最后一个步骤结束一分钟后，它会被停止并清空；各步骤生成的文件会传回你的机器。',
    'crossbind cloud records how long your runners were up, per month and toolchain image, against your monthly minutes; `crossbind usage` shows it.':
        'crossbind cloud 会按月份和工具链镜像记录你的运行器运行了多长时间，并从你的每月时长中扣除；`crossbind usage` 可以查看这些记录。',
    "While `crossbind app preview` runs, crossbind cloud keeps its session on your account's list, for your own devices: the project's name, an id made from its name and folder, the dev server's address on your network, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. Stopping the preview deletes its session; one that ends without stopping, as when its machine sleeps, leaves your devices' list within ten minutes, and is deleted within a day.":
        '`crossbind app preview` 运行期间，crossbind cloud 会把它的会话保存在你账号的列表中，供你自己的设备使用：项目名称、由名称和文件夹生成的 id、开发服务器在你网络中的地址，以及用于与设备配对的密钥。只有登录了你账号的 crossbind 应用能读取这些信息。停止预览会删除其会话；未经停止就结束的会话（例如机器进入睡眠时）会在十分钟内从你的设备列表中移除，并在一天内被删除。',
    "`crossbind app preview --cloud` uploads your project's web build to crossbind cloud as a snapshot, which the crossbind app signed in to your account opens from anywhere: its files, kept at Cloudflare (R2), with the project's name, an id made from its name and folder, and the key that pairs a device with it. Only the crossbind app signed in to your account reads them. A snapshot is kept for 30 days after its last upload; a new upload replaces it, and removing it, in the crossbind app or with `crossbind app preview --cloud --remove`, or deleting your account, deletes it at once. Its files are looked at only to answer a report of abuse.":
        '`crossbind app preview --cloud` 会把你项目的 Web 构建产物作为快照上传到 crossbind cloud，登录了你账号的 crossbind 应用可以在任何地方打开它：快照的文件保存在 Cloudflare（R2），同时保存项目名称、由名称和文件夹生成的 id，以及用于与设备配对的密钥。只有登录了你账号的 crossbind 应用能读取这些信息。快照在最后一次上传后保留 30 天；新的上传会替换它，而在 crossbind 应用中或用 `crossbind app preview --cloud --remove` 移除它，或删除你的账号，都会立即删除它。只有在处理滥用举报时，才会查看快照的文件。',
    "Each time it starts, the crossbind app asks crossbind's server at Cloudflare whether there is an update of its page. The question names the platform and the app's build, not you or your account; as with any request, Cloudflare sees your IP address.":
        'crossbind 应用每次启动时，都会向 crossbind 位于 Cloudflare 的服务器询问其页面是否有更新。询问只说明平台和应用的构建版本，不涉及你或你的账号；与任何请求一样，Cloudflare 会看到你的 IP 地址。',
    "An app that you make with an assistant connected to crossbind cloud, or on crossbind cloud's own pages, is kept there: the source of every version you save, its name, its store texts and a note of what changed, with who saved each version and when. It is kept until the app, or the account that owns its workspace, is deleted. The members of that workspace can read it, and so can an assistant you let read it.":
        '你用连接到 crossbind cloud 的助手，或直接在 crossbind cloud 的页面上创建的应用，会保存在 crossbind cloud 中：每个已保存版本的源代码、应用名称、商店文案和更改说明，以及每个版本由谁在何时保存。这些内容会一直保留，直到该应用或其工作区所属的账号被删除。该工作区的成员可以读取这些内容，你允许读取的助手也可以。',
    "A connected assistant reads or changes only what you allow. crossbind cloud keeps which assistant it is, what you allowed and its tokens, as hashes, until you disconnect it or the connection ends, 30 days after you made it. What the assistant reads from your apps, their source included, also reaches the company that runs it, under that company's own privacy policy.":
        '已连接的助手只能读取或更改你允许的内容。crossbind cloud 会保存它是哪个助手、你允许了什么，以及它的令牌（以哈希形式），直到你断开连接，或连接在建立 30 天后结束。助手从你的应用中读取的内容，包括源代码，也会传到运营该助手的公司，并适用该公司自己的隐私政策。',
    'No link opens the app to someone who is signed out. A version you open in the crossbind app is kept as a snapshot is, for your account alone, and deleting the app deletes it too.':
        '未登录的人无法通过任何链接打开应用。你在 crossbind 应用中打开的版本会像快照一样保存，仅供你的账号使用；删除你创建的应用时，它也会一并删除。',
    "Your account's sign-ins": '你账号的登录方式',
    "Your account is crossbind's own. You sign in to it, on its page at [api.crossbind.dev/login](https://api.crossbind.dev/login), with an Apple ID, a Google account, a GitHub account or more than one of them: one of each can be linked to it, and one unlinked as long as another is left. A passkey you add, or a code sent to your email address, signs in too.":
        '你的账号是 crossbind 自己的账号。你可以在 [api.crossbind.dev/login](https://api.crossbind.dev/login) 页面上用 Apple ID、Google 账号、GitHub 账号或其中多个登录：每种各可关联一个，只要还保留另一个，就可以解除其中一个的关联。你添加的通行密钥（passkey），或发送到你电子邮件地址的验证码，也可以登录。',
    'A first sign-in with an Apple ID, a Google account or a GitHub account that crossbind does not know makes no account until you say so on that page. What the sign-in confirmed waits in your browser alone, for ten minutes.':
        '首次使用 crossbind 不认识的 Apple ID、Google 账号或 GitHub 账号登录时，在你于该页面上确认之前，不会创建账号。登录确认的信息只在你的浏览器中等待十分钟。',
    "Sign in with Apple asks Apple for your email address, and for no name. Hide My Email gives crossbind an address of Apple's that forwards to yours. crossbind keeps Apple's id for you, which Apple makes for crossbind alone, and the token of your last sign-in, encrypted, only to end crossbind's access at Apple. To end it, unlink the Apple ID on your account's page or delete the account: crossbind then revokes the token, and Apple may email you about it.":
        '“通过 Apple 登录”会向 Apple 请求你的电子邮件地址，但不索取姓名。使用“隐藏邮件地址”时，crossbind 得到的是 Apple 提供的地址，它会把邮件转发到你的地址。crossbind 保存 Apple 为你提供的 id（这是 Apple 专为 crossbind 生成的），以及你最近一次登录的令牌；该令牌加密保存，仅用于终止 crossbind 在 Apple 的访问权限。要终止它，请在账号页面上解除 Apple ID 的关联，或删除账号：届时 crossbind 会吊销该令牌，Apple 可能会发邮件通知你。',
    "Sign in with Google asks Google for your email address, and for no name. crossbind keeps Google's id for you and no Google token: the one a sign-in gives goes unused and expires within the hour. To end it, unlink the Google account on your account's page or delete the account; to also remove crossbind from your Google Account, remove it under Your connections to third-party apps & services, on its Security page.":
        '“使用 Google 账号登录”会向 Google 请求你的电子邮件地址，但不索取姓名。crossbind 保存 Google 为你提供的 id，不保存任何 Google 令牌：登录时得到的令牌不会被使用，并会在一小时内过期。要终止它，请在账号页面上解除 Google 账号的关联，或删除账号；如果还要从你的 Google 账号中移除 crossbind，请在该账号的 Security 页面中，于 Your connections to third-party apps & services 下移除 crossbind。',
    'A sign-in unlinked from an account that has used cloud build minutes this month stays with that account until the month ends, so that it cannot start a fresh month of minutes elsewhere: until then it signs in to nothing, and can be linked back. Unlinked from an account without them, it is deleted at once.':
        '如果某个登录方式从本月已使用云构建时长的账号上解除关联，它会一直保留在该账号下直到月底，以免它在别处重新开始一个月的时长：在此之前，它无法登录任何账号，但可以重新关联。如果从没有使用过时长的账号上解除关联，它会被立即删除。',
    "A device that runs `crossbind login` signs in with a code. You enter the code on [api.crossbind.dev/device](https://api.crossbind.dev/device), signed in there, and approve it. The page shows what asked (the CLI and its version) and the country it asked from, as Cloudflare reads it from the device's address, and once you approve, a number that you type on the device. The code works for ten minutes, and what it recorded, what asked and its country among it, is deleted within a day.":
        '运行 `crossbind login` 的设备通过验证码登录。你在 [api.crossbind.dev/device](https://api.crossbind.dev/device) 上登录后输入验证码并批准。该页面会显示请求方（CLI 及其版本）以及 Cloudflare 根据设备地址判断出的请求所在国家；你批准后，还会显示一个要在设备上输入的数字。验证码的有效期为十分钟，它所记录的信息（包括请求方及其国家）会在一天内被删除。',
    "The crossbind app signs in through your system's browser: you sign in on crossbind cloud's page there, or continue as the account that browser is signed in to, and the browser hands the app a code that the app trades for a token of its own. What the app asked waits in your browser alone, for half an hour; the code works once and for two minutes, is kept only as a hash, and is deleted within a day.":
        'crossbind 应用通过你系统的浏览器登录：你在该浏览器中登录 crossbind cloud 的页面，或以该浏览器已登录的账号继续，然后浏览器把一个验证码交给应用，应用用它换取自己的令牌。应用请求的信息只在你的浏览器中保留半小时；验证码只能使用一次，有效期两分钟，只以哈希形式保存，并会在一天内被删除。',
    'On a TV, which has no browser to sign in with, the crossbind app shows a code and its QR code. You approve it on your phone, in the crossbind app or on the page above, which show what asked and its country in the same way. Of the network the TV asked from, crossbind keeps only a keyed hash, never the address, so that a phone on the same network needs no number. It is deleted with the code, within a day.':
        '电视上没有可用于登录的浏览器，因此 crossbind 应用会显示一个验证码及其二维码。你在手机上的 crossbind 应用或上述页面中批准，两处都会以同样的方式显示请求方及其国家。对于电视发出请求时所在的网络，crossbind 只保存带密钥的哈希，绝不保存地址，这样同一网络中的手机就无需输入数字。该哈希会随验证码一起在一天内被删除。',
    "Your account's page lists the devices signed in to it, each machine of `crossbind login` and each crossbind app, by what asked and when each signed in and was last used: Sign out ends one, and Sign out everywhere ends them all, every browser included.":
        '你的账号页面会列出已登录的设备——每台使用 `crossbind login` 的机器和每个 crossbind 应用——并显示请求方、登录时间和最后使用时间：Sign out 会结束其中一个，Sign out everywhere 会结束全部，包括所有浏览器。',
    'Publishing to the app stores': '上架应用商店',
    '`crossbind upload` and `crossbind release` send your app from your machine, or from your CI, straight to Google Play, App Store Connect, the Microsoft Store, the Meta Horizon Store, the Snap Store or GitHub Releases, with your own accounts. None of it passes through crossbind.dev or crossbind cloud, and crossbind runs no server for it.':
        '`crossbind upload` 和 `crossbind release` 会使用你自己的账号，把你的应用从你的机器或 CI 直接发送到 Google Play、App Store Connect、Microsoft Store、Meta Horizon Store、Snap Store 或 GitHub Releases。整个过程不经过 crossbind.dev 或 crossbind cloud，crossbind 也不为此运行任何服务器。',
    "To publish to Google Play, the CLI can sign in with your Google account, in your browser, on Google's own page. It asks for one permission alone, to view and manage your Google Play Developer account (`androidpublisher`): not your email, your profile or anything else. Google sends your browser back to your own machine, and the CLI takes its tokens from Google directly.":
        '为了发布到 Google Play，CLI 可以在你的浏览器中、在 Google 自己的页面上用你的 Google 账号登录。它只请求一项权限：查看和管理你的 Google Play 开发者账号（`androidpublisher`），不会请求你的电子邮件、个人资料或其他任何信息。Google 会把你的浏览器重定向回你自己的机器，CLI 直接从 Google 获取令牌。',
    'Your machine keeps that sign-in in its own keychain: the macOS Keychain, a file only your Windows account can decrypt, or the Secret Service on Linux. An upload keeps the short-lived token it makes from it in memory alone.':
        '你的机器会把该登录凭据保存在它自己的钥匙串中：macOS 钥匙串、只有你的 Windows 账户才能解密的文件，或 Linux 上的 Secret Service。上传时由它生成的短期令牌只保存在内存中。',
    "The CLI uses the sign-in only for an upload you run: to read the version codes your app's tracks hold, upload the bundle and its native debug symbols, put the release on the track you name, and update your app's store listing from the files your project holds for it. It shares it with no one and uses it for nothing else.":
        'CLI 只在你执行上传时使用该登录凭据：读取应用各轨道中的版本代码，上传 bundle 及其原生调试符号，把版本发布到你指定的轨道，并根据项目中为此保存的文件更新应用的商店详情页。它不会与任何人共享该凭据，也不会将其用于其他用途。',
    'To end it, remove crossbind under Your connections to third-party apps & services, on the Security page of your Google Account, or run `crossbind config delete GOOGLE_PLAY_SIGN_IN` in a project that uses Google Play to remove the stored sign-in from this machine. Earlier versions used the keychain entries `crossbind google-play` and `crossbind google play`. Delete those entries too if you have them.':
        '要终止它，请在 Google 账号的 Security 页面中，于 Your connections to third-party apps & services 下移除 crossbind；或者在使用 Google Play 的项目中运行 `crossbind config delete GOOGLE_PLAY_SIGN_IN`，从这台机器上删除保存的登录凭据。早期版本使用钥匙串条目 `crossbind google-play` 和 `crossbind google play`，如果有这些条目，请一并删除。',
    'To publish to App Store Connect, the CLI uses the account Xcode is signed in to, or an App Store Connect API key you give it, which stays on your machine.':
        '为了发布到 App Store Connect，CLI 会使用 Xcode 已登录的账号，或你提供的 App Store Connect API 密钥，该密钥保留在你的机器上。',
    "To publish to the Microsoft Store, the CLI uses the Microsoft Entra ID application you give it. The application's key stays in your machine's keychain, and its tenant and client ids in crossbind's settings on your machine: `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` in a project that uses the Microsoft Store removes the key. With the key the CLI takes a short-lived token from Microsoft, which it keeps in memory alone.":
        '为了发布到 Microsoft Store，CLI 会使用你提供的 Microsoft Entra ID 应用。该应用的密钥保存在你机器的钥匙串中，租户 ID 和客户端 ID 保存在你机器上的 crossbind 设置中：在使用 Microsoft Store 的项目中运行 `crossbind config delete MICROSOFT_STORE_CLIENT_SECRET` 即可删除密钥。CLI 用这个密钥从 Microsoft 获取短期令牌，只保留在内存中。',
    "To publish to the Meta Horizon Store, the CLI uses the token you make in Meta's dashboard, and keeps it in your machine's keychain: `crossbind config delete META_HORIZON_STORE_TOKEN` in a project that uses the Meta Horizon Store removes it. It gives the token to Meta's own upload program on its command line, where other users of your machine can see it while the program runs.":
        '为了发布到 Meta Horizon Store，CLI 会使用你在 Meta 控制台中创建的令牌，并将其保存在你机器的钥匙串中：在使用 Meta Horizon Store 的项目中运行 `crossbind config delete META_HORIZON_STORE_TOKEN` 即可将其删除。CLI 通过命令行把令牌交给 Meta 自己的上传程序，程序运行期间，你机器上的其他用户可以看到它。',
    "To publish to the Snap Store, the CLI signs in with your Ubuntu One account, in your browser, on Ubuntu One's own page, and never sees your password. The sign-in it gets carries your account's name and e-mail address, lasts a year and stays in your machine's keychain, as Google's does: `crossbind config delete SNAP_STORE_CREDENTIALS` in a project that uses the Snap Store removes it.":
        '要发布到 Snap Store 时，CLI 会在你的浏览器中通过 Ubuntu One 自己的页面登录你的 Ubuntu One 账号，永远不会看到你的密码。获得的登录凭据包含你账号的名称和邮箱地址，有效期为一年，和 Google 的一样保存在你机器的钥匙串中：在使用 Snap Store 的项目中运行 `crossbind config delete SNAP_STORE_CREDENTIALS` 即可将其删除。',
    "To publish to GitHub Releases, the CLI uses the token you give it in `GH_TOKEN` or `GITHUB_TOKEN`, or the sign-in of the GitHub CLI, only for a release you publish: to find or make the release of your app's version, upload its files and put it out. It keeps no token of its own and passes none to your app's build.":
        '为了发布到 GitHub Releases，CLI 会使用你通过 `GH_TOKEN` 或 `GITHUB_TOKEN` 提供的令牌，或 GitHub CLI 的登录凭据，而且只用于你发布的版本：查找或创建与应用版本对应的 release，上传其文件并发布。它不保存自己的令牌，也不会把令牌传给你的应用构建。',
    "You can also send an app that you made with an assistant connected to crossbind cloud to Google Play from the chat, through crossbind cloud. You sign in with your Google account on Google's own page, which asks for the same one permission. crossbind cloud uses the token it gets for that upload alone, to put the bundle on your app's internal testing track. It never stores the token and asks for no lasting access; the token expires within the hour.":
        '你还可以在聊天中，通过 crossbind cloud，把用已连接到 crossbind cloud 的助手制作的应用发送到 Google Play。你在 Google 自己的页面上用你的 Google 账号登录，该页面只请求同样的那一项权限。crossbind cloud 仅将获得的令牌用于这一次上传，把 bundle 放到你的应用的内部测试轨道上。它从不保存令牌，也不请求长期访问权限；令牌会在一小时内过期。',
    "crossbind cloud makes such an app's upload key and signs with it. It keeps the key encrypted, to sign the next versions you send. You can download the key or remove it on the app's Publish page, and deleting the app or your account deletes it.":
        'crossbind cloud 会为这类应用生成上传密钥，并用它签名。密钥会加密保存，用于为你之后发送的版本签名。你可以在应用的 Publish 页面下载或移除该密钥；删除应用或你的账号时，密钥也会一并删除。',
    'How long it stays': '保留多久',
    What: '内容',
    Kept: '保留时长',
    'Playground sources': '演练场源码',
    'Until the compile ends': '直到编译结束',
    'Compile results and build logs': '编译结果和构建日志',
    'Up to a week, under a hash of the sources': '最多一周，以源码的哈希为键',
    'Compile counts per network and per account': '按网络和账号统计的编译次数',
    'A day or two': '一到两天',
    'Your GitHub id, name and sign-in times, and when GitHub made a GitHub account younger than 30 days':
        '你的 GitHub id、用户名和登录时间，以及注册不满 30 天的 GitHub 账号的创建时间',
    'Until you delete your account': '直到你删除账号',
    "Apple's id for you": 'Apple 为你提供的 id',
    'Until you unlink it or delete your account': '直到你解除关联或删除账号',
    "Google's id for you": 'Google 为你提供的 id',
    'A sign-in unlinked from an account with build minutes this month': '从本月有构建时长的账号上解除关联的登录方式',
    'Until the month ends': '直到月底',
    'A first sign-in waiting for your answer': '等待你确认的首次登录',
    'Ten minutes, in your browser alone': '十分钟，仅在你的浏览器中',
    "Apple's token of your last sign-in, encrypted": '你最近一次登录的 Apple 令牌（加密）',
    "Google's tokens": 'Google 令牌',
    'None: each expires within the hour': '不保留：每个令牌都会在一小时内过期',
    "A device's sign-in code, with what asked and its country": '设备的登录验证码，以及请求方及其国家',
    'It works ten minutes, and is deleted within a day': '有效期十分钟，一天内删除',
    'What the crossbind app asked, while you sign it in': '登录期间 crossbind 应用请求的信息',
    'Half an hour, in your browser alone': '半小时，仅在你的浏览器中',
    "The crossbind app's sign-in code, as a hash": 'crossbind 应用的登录验证码，以哈希形式',
    'It works two minutes and once, and is deleted within a day': '有效期两分钟，仅可使用一次，一天内删除',
    'Tokens of the CLI and the crossbind app, as hashes': 'CLI 和 crossbind 应用的令牌（以哈希形式）',
    'Until you sign out, or 90 days unused': '直到你退出登录，或 90 天未使用',
    "A preview's session: the project's name and id, the dev server's address, the key that pairs a device":
        '预览会话：项目名称和 id、开发服务器的地址、用于配对设备的密钥',
    'Until the preview stops; within ten minutes if it ends without stopping, and deleted within a day':
        '直到预览停止；未经停止就结束时，在十分钟内移除，并在一天内删除',
    "A snapshot: your project's web build, its name and id, the key that pairs a device":
        '快照：项目的 Web 构建产物、名称和 id、用于配对设备的密钥',
    'An app you make with an assistant: the source of each version, its name, store texts and notes': '你用助手创建的应用：每个版本的源代码、名称、商店文案和说明',
    'Until the app, or the account that owns its workspace, is deleted': '直到该应用或其工作区所属的账号被删除',
    'An assistant you connect: which one, what you allowed, and its tokens as hashes': '你连接的助手：是哪个助手、你允许的内容，以及它的令牌（以哈希形式）',
    'Until you disconnect it, or 30 days': '直到你断开连接，或 30 天',
    "A workspace's activity: who did what, and when": '工作区的活动记录：谁在何时做了什么',
    '90 days': '90 天',
    '30 days after its last upload, or until a new upload replaces it or you remove it': '最后一次上传后 30 天，或直到被新的上传替换或被你移除',
    "The CLI's Google sign-in for Google Play": 'CLI 用于 Google Play 的 Google 登录凭据',
    "In your machine's keychain alone, until you end it": '仅保存在你机器的钥匙串中，直到你终止它',
    'The upload key of an app you send to Google Play from a chat, encrypted': '从聊天中发送到 Google Play 的应用的上传密钥（加密）',
    'Until you remove it, or delete the app or your account': '直到你移除它，或删除应用或账号',
    "What you sent to Google Play from a chat: the app's ID and version, when, and how it ended":
        '从聊天中发送到 Google Play 的记录：应用的 ID 和版本、时间以及结果',
    'Until you delete the app or your account': '直到你删除应用或账号',
    'Cloud build minutes per month and image': '按月份和镜像统计的云构建时长',
    'The current month and the three before it': '当月及之前的三个月',
    'Files on your cloud runner': '云运行器上的文件',
    'Until it stops, a minute after your last step': '直到运行器停止，即最后一个步骤结束一分钟后',
    'Service logs: what happened, with your account id or network': '服务日志：发生了什么，以及你的账号 id 或网络',
    'Seven days, at Cloudflare': '七天，保存在 Cloudflare',
    'Totals for everyone together, which name no one, are kept to cap what a day and a month may cost.':
        '不指向任何个人的全体汇总数据会被保留，用于限制每天和每月的费用上限。',
    'Delete your account': '删除账号',
    "Sign in on [your account's page](https://api.crossbind.dev/login) and choose Delete account. In the crossbind app, open Settings, press Delete account… and type `delete`. From a machine signed in with `crossbind login`, run:":
        '在[你的账号页面](https://api.crossbind.dev/login)登录后选择 Delete account。在 crossbind 应用中，打开 Settings，点击 Delete account…，然后输入 `delete`。在已通过 `crossbind login` 登录的机器上，运行：',
    "Each of these deletes your account, with the sessions of its previews and its snapshots, and signs out every machine at once. Two things stay after it, under your account's id with its email address and the Apple ID, Google account or GitHub account it signed in with: this month's build minutes, until the month ends, so that signing in again does not bring a fresh month; and, for an account blocked for abuse, the block. To also remove crossbind from your GitHub account, revoke it under Settings, Applications, Authorized OAuth Apps.":
        '这些方式都会删除你的账号及其预览会话和快照，并立即让所有机器退出登录。删除后，有两项信息会以你的账号 id、其电子邮件地址以及登录所用的 Apple ID、Google 账号或 GitHub 账号为键保留下来：本月的构建时长，保留到月底，以免重新登录就能获得新一个月的时长；以及因滥用而被封禁的账号的封禁记录。如果还要从你的 GitHub 账号中移除 crossbind，请在 Settings、Applications、Authorized OAuth Apps 中撤销授权。',
    'Who runs it': '运营方',
    'crossbind and crossbind cloud are run by the crossbind open-source project, on Cloudflare (hosting, the compiler and the runners, email, Turnstile, logs) with Apple, Google and GitHub for signing in; each handles what passes through it under its own privacy policy. For anything about your data, write to [privacy@crossbind.dev](mailto:privacy@crossbind.dev). General questions go to [GitHub Discussions](https://github.com/crossbind/crossbind/discussions), without personal details there.':
        'crossbind 和 crossbind cloud 由 crossbind 开源项目运营，运行在 Cloudflare 上（托管、编译器和运行器、电子邮件、Turnstile、日志），并使用 Apple、Google 和 GitHub 提供登录；各方依照各自的隐私政策处理经过其服务的数据。凡与你的数据有关的事宜，请发邮件至 [privacy@crossbind.dev](mailto:privacy@crossbind.dev)。一般问题请到 [GitHub Discussions](https://github.com/crossbind/crossbind/discussions) 提出，但请勿在那里留下个人信息。',
    "Every account has one email address, which has to be verified: the one Apple, Google or GitHub gives when you sign in, or one you verify with a code. An account made without one takes it at its next sign-in with one of them. crossbind uses it to sign you in with a code and to write to you about your account, so whoever reads its mail can sign in to the account. You can change it on your account's page, not remove it; the one it replaces is handled as an unlinked sign-in is, below.":
        '每个账号都有一个经过验证的电子邮件地址：你登录时由 Apple、Google 或 GitHub 提供的地址，或你用验证码验证的地址。创建时没有地址的账号，会在下次用其中一种方式登录时获得地址。crossbind 用它让你通过验证码登录，并就你的账号与你联系，因此能读取该地址邮件的人就能登录此账号。你可以在账号页面上更改地址，但不能移除；被替换的地址会按下文所述的已解除关联的登录方式处理。',
    "No sign-in asks for a name; you can give your account one on its page. The members of an organization you join see your email address, and that name once you give it, and so does a person you invite. Anyone else, such as a person you share a preview with, sees that name, or without one your GitHub name or the last four digits of your account's id, and never your email address.":
        '任何登录方式都不索取姓名；你可以在账号页面上为账号设置名称。你加入的组织的成员会看到你的电子邮件地址，以及你设置的名称（如有）；你邀请的人也一样。其他人，例如你与之分享预览的人，会看到该名称；如果没有设置，则会看到你的 GitHub 用户名或账号 id 的后四位，绝不会看到你的电子邮件地址。',
    "Sign in with GitHub asks GitHub for permission to read your email addresses. crossbind keeps the primary one alone, beside your GitHub id and name, and no GitHub token: the one a sign-in gives is used for that sign-in alone. To end it, unlink the GitHub account on your account's page or delete the account.":
        '使用 GitHub 登录时，会向 GitHub 请求读取你的电子邮件地址的权限。crossbind 除你的 GitHub id 和用户名外，只保存其中的主要地址，不保存任何 GitHub 令牌：登录时得到的令牌只用于该次登录。要终止它，请在账号页面上解除 GitHub 账号的关联，或删除账号。',
    'A passkey you add to your account is a key pair that stays on your device or in your password manager. crossbind keeps its public key, its name and when you added and last used it, and nothing that could sign in as you.':
        '你添加到账号的通行密钥（passkey）是一对密钥，保留在你的设备或密码管理器中。crossbind 保存它的公钥、名称以及你添加和最后一次使用它的时间，不保存任何可以代替你登录的信息。',
    'Your email address': '你的电子邮件地址',
    'The name you give your account': '你为账号设置的名称',
    'A code sent to your email address, as a hash, with the address': '发送到你电子邮件地址的验证码（以哈希形式，连同该地址）',
    'How many emails an address got and a network asked for, under a hash': '某个地址收到的邮件数和某个网络请求的邮件数（以哈希记录）',
    'Up to 31 days': '最多 31 天',
    "A passkey's public key, name and times": '通行密钥的公钥、名称和时间',
    'Until you change it or delete your account': '直到你更改它或删除账号',
    'Until you remove it or delete your account': '直到你移除它或删除账号',
    'An email address that a team invites': '团队邀请的电子邮件地址',
    'Up to two days; if the invitation is accepted, until a day after the member leaves the team':
        '最多两天；如果邀请被接受，则保留到该成员离开团队后一天',
};
