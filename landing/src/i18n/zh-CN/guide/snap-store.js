// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Chinese (China), keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        '用一条命令在 Snap Store 发布 Linux 应用，先提供给测试人员，再面向所有人，并把它的页面保存在文件中。',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` 会构建 Linux 应用的 x64 和 arm64 snap，并把它们发布给 Snap Store 某个渠道的测试人员，除非你指定其他渠道，否则为 `edge`；之后 `crossbind release snap-store -p linux` 会把它们发布给所有人。',
    'What it needs': '所需条件',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        '两个扩展：`crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` 会安装并列出它们。',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'snap 的名称，在[商店的页面](https://dashboard.snapcraft.io/register-snap/)上注册到你的账号。它就是 `crossbind.config.js` 中的 `name`，使用小写字母，并把每个下划线和点换成连字符。',
    'A [sign-in](#sign-in) to that account.': '对该账号的[登录](#sign-in)。',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        '上传会在构建之前检查以上所有内容；`crossbind store snap-store` 可以随时列出它们，以及每个渠道当前的内容。',
    'Signing in': '登录',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store 接受来自 Ubuntu One 账号的上传。在终端中首次上传时，会在浏览器中通过 Ubuntu One 自己的页面让你登录，因此 crossbind 永远不会看到你的密码。浏览器必须在同一台机器上运行。登录有效期为一年，由系统钥匙串保存；`crossbind config delete SNAP_STORE_CREDENTIALS` 可将其删除。',
    'Channels and rollouts': '渠道与分阶段发布',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        '上传时放置 snap 的测试渠道：`edge`、`beta` 或 `candidate`。`1.2.3-beta.1` 这样的预发布版本只能进入 `edge` 和 `beta`。',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        '测试人员用 `sudo snap install <name> --edge` 获取应用。商店会检查每个 snap，第一个 snap 以及需要新权限的 snap 还可能由人工查看：上传会说明这一点，通过后 snap 就会出现在它的渠道中。',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` 会先发送[页面](#page)，再把测试渠道中最新的 snap 放到 `stable`，无需构建。`--rollout 10` 会先把它们提供给该百分比的设备；之后用更高的 `--rollout` 发布，或不带它发布，就会提高比例。',
    "The app's page": '应用的页面',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        '第一个 snap 会把它的标题、摘要和描述带到页面上。如果页面还没有图标，发布或 `crossbind store snap-store --send` 会添加应用的图标。其余内容放在 `store/snap-store` 中，只用一种语言，因为 Snap Store 只以一种语言显示页面：',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` 会发送与商店现有页面不同的内容，发布时也会发送。文件夹中没有的内容保持商店中的原样。图片为 PNG 或 JPEG；如果有商店会拒绝的图片，命令会在发送任何内容之前停止。',
    Permissions: '权限',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'snap 的摄像头和麦克风由用户开启，参见 [`snap()`](/extensions/snap/#permissions)。对于确实需要的应用，商店的审核人员可以让其中一项从一开始就开启：请在[商店的论坛](https://forum.snapcraft.io/c/store-requests/19)中提出申请。',
    'From CI': '在 CI 中',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI 不会询问任何问题，因此它从 `CROSSBIND_SNAP_STORE_CREDENTIALS` 获取登录凭据。这个 secret 的内容是 Canonical 的 snapcraft 用以下命令输出的内容：',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'snap 在 crossbind 的 linux 镜像中构建，因此任何带有 Docker 的 Linux 运行器都可以上传它们。发布不构建任何内容，可以在任何地方运行。',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '这个发布器就是 [snap-store](/extensions/snap-store/) 扩展；你自己的同名扩展会替换它（[扩展](/guide/using-extensions/#replace)）。完整参考：[应用商店](/reference/app/stores/)。',
};
