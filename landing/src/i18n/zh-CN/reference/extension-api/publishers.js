// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Chinese (China), keyed by its English.
export default {
    'Publishers, installers, commands and keys': '发布器、安装程序、命令与密钥',
    'How an extension adds a store, an installer, commands of crossbind app and keys.':
        '扩展如何添加商店、安装程序、crossbind app 的命令以及密钥。',
    'What an extension adds to shipping an app: a store it publishes to, an installer, commands of `crossbind app` and the keys they use.':
        '扩展能为应用的分发添加的内容：它发布到的商店、安装程序、`crossbind app` 的命令以及这些命令使用的密钥。',
    Publishers: '发布器',
    "An extension's `publisher` sends the app to a store: `crossbind app upload <name>` runs it, with the extension's name, to the store's testers, and `crossbind app release <name>` puts out to everyone what they have. crossbind's own `google-play`, `app-store`, `microsoft-store` and `github` are publishers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with a publisher, replaces it; one with an `app` alone leaves it as it is.":
        '扩展的 `publisher` 把应用发送到商店：`crossbind app upload <name>` 以扩展的名称运行它，把应用交给商店的测试人员；`crossbind app release <name>` 则把测试人员手中的版本发布给所有人。crossbind 自带的 `google-play`、`app-store`、`microsoft-store` 和 `github` 都是这类发布器，它们只使用同一个 [`api`](/reference/extension-api/api/#the-api)；`extensions` 以其中某个名称列出的、带有发布器的扩展会取代它，只带有 `app` 的扩展则让它保持原样。',
    'The platform of the apps it takes: `android`, `ios`, `macos`, `linux`, `windows`, or `desktop` for the last three; or a list of them.':
        '它接收的应用的平台：`android`、`ios`、`macos`、`linux`、`windows`，或者代表后三者的 `desktop`；也可以是它们的列表。',
    "True for the store an upload of its platforms goes to where it names none, or the list of those of them it does: the last that says so, an app's after crossbind's, whose `google-play` does for Android and `app-store`, `['ios']`, for iOS alone of its two.":
        "为 true 时，表示在上传未指定商店时，其平台的上传会发往这个商店；也可以是它适用的那些平台的列表：以最后一个这样声明的为准，应用的扩展排在 crossbind 的之后，crossbind 的 `google-play` 为 Android 这样声明，`app-store` 则以 `['ios']` 只为其两个平台中的 iOS 这样声明。",
    "The name the store goes by in crossbind's messages; the extension's name without it.":
        '商店在 crossbind 消息中使用的名称；没有时为扩展的名称。',
    "The options it takes after its name, by camelCase names the command line writes in `--kebab-case`: `{ help }` for a flag, which is true or false, and `{ help, value, default }` for one that takes a value, which `value` names as `'<channel>'`. `platform`, `help` and `version` are the command's own, and those of the Vite build the upload runs, as `mode` and `debug`, are Vite's, so no publisher takes their names; two publishers of one upload take an option of one name alike.":
        "它在名称之后接受的选项，以 camelCase 名称给出，命令行中写成 `--kebab-case`：标志（取值为 true 或 false）为 `{ help }`，接受值的选项为 `{ help, value, default }`，由 `value` 给出值的名称，例如 `'<channel>'`。`platform`、`help` 和 `version` 属于命令本身，上传所运行的 Vite 构建的选项（例如 `mode` 和 `debug`）属于 Vite，因此任何发布器都不能使用这些名称；同一次上传的两个发布器会以相同的方式接受同名选项。",
    'The publisher it comes after: the upload runs that one first, from the same build. A publisher after another takes no `build`, `buildNumber` or `buildEnv`, and asks for no other build.':
        '它排在其后的发布器：上传会先用同一个构建运行那个发布器。排在另一个之后的发布器不接受 `build`、`buildNumber` 或 `buildEnv`，也不会请求其他构建。',
    'True where its `release` reaches a share of the users at first, as `--rollout` asks. A release with `--rollout` below 100 stops before any store releases where one of its stores has none.':
        '当它的 `release` 能按 `--rollout` 的要求先发布给一部分用户时为 true。如果某个商店没有这项能力，`--rollout` 低于 100 的发布会在任何商店发布之前停止。',
    "The changes the upload's build makes to `crossbind.config.js`, the app's other builds keeping it as it is: a JSON merge patch of its export, in which objects merge, `null` removes a key and any other value takes the place of the one there. `{ app: { updater: null } }` builds the app without its updater, as a store that updates apps itself takes it, and signs no update whatever `CROSSBIND_UPDATER_PRIVATE_KEY` holds.":
        '上传的构建对 `crossbind.config.js` 所做的修改，应用的其他构建则保持原样：对其导出内容的 JSON merge patch，其中对象会合并，`null` 会删除一个键，其他任何值会取代原有的值。`{ app: { updater: null } }` 会构建不带更新程序的应用，这正是自行更新应用的商店所接受的形式，而且无论 `CROSSBIND_UPDATER_PRIVATE_KEY` 中是什么，都不会为更新签名。',
    'All the store needs, before the build: `{ missing }` lists what is not there, and `{ session }` is what the steps after it get. On a terminal, `api.isGuided`, it may ask for what is missing and set it up.':
        '在构建之前检查商店所需的一切：`{ missing }` 列出缺少的内容，`{ session }` 是之后的步骤会得到的内容。在终端中（`api.isGuided`），它可以询问缺少的内容并完成设置。',
    "The build number, a whole number from 1 to 2100000000, as both stores take, which the build gets as `CROSSBIND_APP_BUILD_NUMBER`, or null for the app's own.":
        '构建号，一个 1 到 2100000000 之间的整数（两个商店都接受这个范围），构建会以 `CROSSBIND_APP_BUILD_NUMBER` 得到它；为 null 时使用应用自己的构建号。',
    "Variables the build runs with beside crossbind's; one set to `undefined` is left out.":
        '构建在 crossbind 的变量之外使用的变量；设为 `undefined` 的变量会被省略。',
    "Sends what the build made to the store's testers, changing nothing its users see. It returns `{ isRebuildAsked: true }` for another build, after which it runs again, four builds in all at most, or `{ published }`: what it put out, which a publisher after it gets as `published`.":
        '把构建产出的内容发送给商店的测试人员，不改变用户看到的任何内容。它返回 `{ isRebuildAsked: true }` 以请求再构建一次，之后会再次运行，总共最多四次构建；或者返回 `{ published }`：它发布的内容，排在它之后的发布器会以 `published` 得到它。',
    "Puts out to everyone what the store's testers have, with no build, and the page `store/` holds with it, as `crossbind app release` runs it for each platform the publisher takes, or the one `-p` names. `api.options.rollout` is the share of the users it reaches at first, a percent below 100, or null for all of them. It returns `{ missing }` as `send` does.":
        '在无需构建的情况下，把商店测试人员手中的版本连同 `store/` 中的商店页面一起发布给所有人，`crossbind app release` 会为发布器支持的每个平台（或 `-p` 指定的平台）运行它。`api.options.rollout` 是最先覆盖的用户比例，一个低于 100 的百分比，为 null 时表示所有用户。它像 `send` 那样返回 `{ missing }`。',
    "Sends the store's page, the listing, screenshots and settings the project's `store/` folder holds, with no build, as `crossbind app store --send` runs it for each platform the publisher takes, or the one `-p` names. It returns `{ missing }` for what is not there, which the command names with every other store's at once, and asks for it and sets it up on a terminal, `api.isGuided`, as `check` does.":
        '在无需构建的情况下，发送商店页面，即项目的 `store/` 文件夹中的商店详情页、截图和设置，`crossbind app store --send` 会为发布器支持的每个平台（或 `-p` 指定的平台）运行它。它返回 `{ missing }` 列出缺少的内容，命令会把它与其他所有商店缺少的内容一次性列出；在终端中（`api.isGuided`），它会像 `check` 那样询问这些内容并完成设置。',
    'What the store has of the app now, as lines `crossbind app store` writes under its guide: it asks for nothing, and tells with the credentials an upload takes where they are at hand, or how to see it where they are not. A failure is written as a line of its own.':
        '商店目前拥有的该应用的内容，以 `crossbind app store` 写在其指南下方的若干行给出：它不询问任何内容，在手头有上传所需的凭据时用这些凭据查询并告知，没有时则说明如何查看。失败会单独写成一行。',
    "What `crossbind app store` says of the store, with no build and no credentials: `{ uploads, sends, releases, problems, where, steps }`, the lines of what an upload sends, of what `--send` sends and of what a release puts out, every problem the store would refuse of the project's files, where the steps are done, and the steps only the store's own site takes, once for the app, each `{ text, url, details }`, its details a list of lines. A store whose publisher has none is left out of `crossbind app store`.":
        '`crossbind app store` 在无需构建和凭据的情况下对该商店的说明：`{ uploads, sends, releases, problems, where, steps }`，即上传发送的内容、`--send` 发送的内容以及发布所发布的内容各自的若干行，商店会因项目文件而拒绝的每个问题，这些步骤在哪里完成，以及只能在商店自己的网站上完成、每个应用只需做一次的步骤，每一步都是 `{ text, url, details }`，其中 details 是若干行组成的列表。发布器没有提供这一项的商店不会出现在 `crossbind app store` 中。',
    "All but `platform` and `upload` are optional. A step that fails with a message not crossbind's own stops the upload with one that names the publisher and the step, as `demo-store's check failed: …`.":
        "除 `platform` 和 `upload` 之外都是可选的。某一步以非 crossbind 自己的消息失败时，上传会停止，并给出指出该发布器和该步骤的消息，例如 `demo-store's check failed: …`。",
    'An upload': '一次上传',
    '`crossbind app upload demo-store --channel stable --mode staging`:':
        '`crossbind app upload demo-store --channel stable --mode staging`：',
    "finds the publisher, after those it comes after, and says so of one an extension lists in the place of crossbind's own;":
        '找到该发布器及其之前的发布器，如果某个扩展列出了取代 crossbind 自带发布器的发布器，会对此给出说明；',
    "builds for the platform `-p` names, else the publisher's only one, else `CROSSBIND_APP_PLATFORM`'s, else this machine's desktop one for a store of desktop apps alone, else each one it takes, one after the other, as `app-store`'s iOS, then macOS;":
        '为 `-p` 指定的平台构建；否则为发布器唯一的平台；否则为 `CROSSBIND_APP_PLATFORM` 的平台；对于只接收桌面应用的商店，否则为这台机器的桌面平台；否则依次为它支持的每个平台构建，例如 `app-store` 先构建 iOS，再构建 macOS；',
    "takes each publisher's options from the command line, after the store's name: one of another store's is refused, naming whose it is, and any other goes on to Vite, as `--mode` does;":
        '从命令行中商店名称之后的部分获取每个发布器的选项：属于其他商店的选项会被拒绝，并指出它属于哪个商店，其他任何选项都会传给 Vite，例如 `--mode`；',
    "runs the first publisher's `build`, then every `check`, for each platform before the first build: without a terminal, as in CI, every missing piece is named at once;":
        '在第一次构建之前，为每个平台运行第一个发布器的 `build`，然后运行每个 `check`：没有终端时（例如在 CI 中），会一次性列出缺少的每一项；',
    "builds each platform's app once, with the first publisher's changes, build number and environment;":
        '用第一个发布器的修改、构建号和环境，为每个平台构建一次应用；',
    "hands the build's output to each `upload` in turn. Where a platform fails after another went to the store, the error says which went and the `-p` that publishes the rest.":
        '依次把构建的输出交给每个 `upload`。如果某个平台在另一个平台已经发往商店后失败，错误会说明哪个平台已经发出，以及发布其余平台要用的 `-p`。',
    "Without a name, `-p android` publishes to `google-play` and `-p ios` to `app-store`. `crossbind app upload --help` lists the app's stores, crossbind's own and its extensions', with their options. Without a name, an upload goes to each store `app({ stores })` names, as a release does.":
        '不指定名称时，`-p android` 发布到 `google-play`，`-p ios` 发布到 `app-store`。`crossbind app upload --help` 会列出应用的商店（crossbind 自带的商店和其扩展的商店）及其选项。不指定名称时，上传会像发布那样发往 `app({ stores })` 指定的每个商店。',
    'What the build made': '构建产出的内容',
    '`{ project, apk, bundle, symbols }`: the Gradle project, and beside it the APK, the bundle and the zip of the native debug symbols, each null where the build made none, as the bundle without an upload key.':
        '`{ project, apk, bundle, symbols }`：Gradle 项目，以及它旁边的 APK、bundle 和原生调试符号的 zip，构建没有生成某一项时它为 null，例如没有上传密钥时的 bundle。',
    '`{ project }`: the Xcode project, which a store archives.': '`{ project }`：Xcode 项目，由商店对其进行归档。',
    "`{ apps }`, one `{ app, arch, installers }` for each arch: the app, and what each installer that made any made, as `[{ name: 'dmg', files: ['…/demo.dmg'] }]`, in the order they ran. Where `updater()` and its key made an update, `updater`'s files are its file and its manifest, the file one that an installer before it made on Linux and Windows.":
        "`{ apps }`，每个架构一个 `{ app, arch, installers }`：应用，以及每个生成了内容的安装程序所生成的内容，例如 `[{ name: 'dmg', files: ['…/demo.dmg'] }]`，按它们运行的顺序排列。如果 `updater()` 及其密钥生成了更新，`updater` 的文件就是更新文件及其清单，在 Linux 和 Windows 上，该更新文件是它之前的某个安装程序生成的文件。",
    Installers: '安装程序',
    "An extension's `installer` makes what installs a desktop app, beside it, in each build of the app. crossbind's own `dmg` on macOS, `deb` and `tar-gz` on Linux, and `nsis`, `zip` and `msix` on Windows are installers of this kind, which use the same [`api`](/reference/extension-api/api/#the-api) alone, and an extension `extensions` lists under one of their names, with an installer, replaces it. So is `updater`, which makes a desktop app's update after them, and whose place an extension takes with `replaces`.":
        '扩展的 `installer` 会在应用的每次构建中，在桌面应用旁边生成安装它的文件。crossbind 自带的 `dmg`（macOS）、`deb` 和 `tar-gz`（Linux）以及 `nsis`、`zip` 和 `msix`（Windows）都是这类安装程序，它们只使用同一个 [`api`](/reference/extension-api/api/#the-api)；`extensions` 以其中某个名称列出的、带有安装程序的扩展会取代它。`updater` 也是如此，它在这些安装程序之后生成桌面应用的更新，扩展可以用 `replaces` 取代它。',
    'The platform of the apps it makes what installs: `macos`, `linux`, `windows`, or `desktop` for the three; or a list of them.':
        '它为之生成安装文件的应用的平台：`macos`、`linux`、`windows`，或者代表这三者的 `desktop`；也可以是它们的列表。',
    'True for one that runs after every other, whatever `app({ installers })` names, as `updater` does.':
        '为 true 时，无论 `app({ installers })` 指定了什么，它都在其他所有安装程序之后运行，`updater` 就是这样。',
    "The code of others what it makes carries, as `app.licenses` lists it, which the app's license report lists where it runs.":
        '它所生成的内容中附带的他人代码，格式与 `app.licenses` 相同，在它运行的地方，应用的许可证报告会列出这些代码。',
    'What it takes, checked before anything compiles: what it throws stops the build. `installers` names those that run.':
        '它接受的内容，在任何编译开始之前检查：它抛出的异常会让构建停止。`installers` 指定要运行的安装程序。',
    "Makes what installs the app, once every app of the build has its page: `app` is the app's bundle on macOS and its folder on Linux and Windows, beside which it writes, and `arch` is `x64` or `arm64`. A Linux or Windows app's folder holds its executable, named as `general.name`, with `.exe` on Windows, and its resources in `resources/`, a Linux app's icon as `resources/icon.png`. `made` is what those before it made, as `[{ name, files }]`. It returns the paths of the files it made, a relative one beside the app, or none.":
        '在构建的每个应用都有了页面之后，生成安装该应用的文件：`app` 在 macOS 上是应用的 bundle，在 Linux 和 Windows 上是应用的文件夹，它会把文件写在其旁边；`arch` 为 `x64` 或 `arm64`。Linux 或 Windows 应用的文件夹包含其可执行文件（以 `general.name` 命名，在 Windows 上带有 `.exe`），以及位于 `resources/` 中的资源，Linux 应用的图标为 `resources/icon.png`。`made` 是排在它之前的安装程序生成的内容，形式为 `[{ name, files }]`。它返回所生成文件的路径（相对路径以应用所在位置为准），或者什么都不返回。',
    "`make` alone is required. A step that fails with a message not crossbind's own stops the build with one that names the installer and the step, as a publisher's does.":
        '只有 `make` 是必需的。某一步以非 crossbind 自己的消息失败时，构建会停止，并像发布器那样给出指出该安装程序和该步骤的消息。',
    "A desktop build runs every installer of its platform: crossbind's, then those of the extensions `extensions` lists, in its order, and says so of one listed in the place of crossbind's own. `app({ installers })` names those alone that run, as `installers: ['deb']` builds a Linux app without its tar.gz, and a publisher's `build` may narrow them for its own build, as `{ app: { installers: ['pkg'] } }` would for a store that takes a package. Those with `isLast` run after the others, whatever it names. A name that is no installer stops the build. The build's output gives each one's files to the publishers, in the order they ran.":
        "桌面构建会运行其平台的每个安装程序：先是 crossbind 的，然后是 `extensions` 中列出的扩展的，按列表顺序；如果某个安装程序取代了 crossbind 自带的安装程序，会对此给出说明。`app({ installers })` 只指定要运行的安装程序，例如 `installers: ['deb']` 构建的 Linux 应用不带 tar.gz；发布器的 `build` 可以为它自己的构建进一步缩小范围，例如对于接收安装包的商店，可以用 `{ app: { installers: ['pkg'] } }`。无论它指定了什么，带有 `isLast` 的安装程序都在其他安装程序之后运行。不是安装程序的名称会让构建停止。构建的输出会按运行顺序把每个安装程序的文件交给发布器。",
    "A Linux or Windows app that lists `updater()` updates itself from an installer's first file: a Linux app from `tar-gz`'s, which it unpacks with tar, and a Windows app from `nsis`'s, a setup program it runs with `/S /UPDATE /D=<its folder>`. Its build takes that installer: one where `app({ installers })` leaves it out stops, naming it; an extension's installer in its place makes a file of the same kind. A macOS app's update is a zip of its own. `updater` makes the update last, with the key `CROSSBIND_UPDATER_PRIVATE_KEY` gives, beside the app: its file, and `<name>-<platform>-<arch>.update.json`, the manifest that signs it. Without the key it makes none.":
        '列出了 `updater()` 的 Linux 或 Windows 应用会用某个安装程序的第一个文件更新自己：Linux 应用使用 `tar-gz` 的文件，用 tar 解包；Windows 应用使用 `nsis` 的文件，这是一个安装程序，它以 `/S /UPDATE /D=<its folder>` 运行。它的构建需要该安装程序：`app({ installers })` 省略了它的构建会停止，并指出它；取代它的扩展安装程序会生成同类文件。macOS 应用的更新是它自己的 zip。`updater` 最后生成更新，使用 `CROSSBIND_UPDATER_PRIVATE_KEY` 给出的密钥，放在应用旁边：更新文件，以及为它签名的清单 `<name>-<platform>-<arch>.update.json`。没有密钥时，它不生成任何更新。',
    Commands: '命令',
    "An extension's `commands` add commands under `crossbind app`, which run in crossbind's process with the [`api`](/reference/extension-api/api/#the-api).":
        '扩展的 `commands` 会在 `crossbind app` 下添加命令，这些命令在 crossbind 的进程中运行，并使用 [`api`](/reference/extension-api/api/#the-api)。',
    'Its line in `crossbind app --help`.': '它在 `crossbind app --help` 中的那一行说明。',
    "The options it takes, as a publisher's are: by camelCase names the command line writes in `--kebab-case`, `{ help }` for a flag and `{ help, value, default }` for one that takes a value.":
        '它接受的选项，与发布器的选项相同：以 camelCase 名称给出，命令行中写成 `--kebab-case`，标志为 `{ help }`，接受值的选项为 `{ help, value, default }`。',
    "Does its work, with the options in `api.options`. A failure with a message not crossbind's own stops the command with one that names the extension and the command.":
        '执行它的工作，选项在 `api.options` 中。以非 crossbind 自己的消息失败时，命令会停止，并给出指出该扩展和该命令的消息。',
    "A command has no platform, so its `api.platform` is null and `api.run`, an installer's, refuses it. It is there only in a project whose `target.runtimeEnv` names no environment but `app`. A name that `crossbind app` has already, of crossbind's or of another extension's, stops `crossbind app` in the project, naming both; an extension that takes the place of one of crossbind's own, by its name or with `replaces`, takes the place of that one's commands too.":
        '命令没有平台，因此它的 `api.platform` 为 null，安装程序的 `api.run` 会拒绝它。只有在 `target.runtimeEnv` 除 `app` 之外不指定任何环境的项目中，才会有这些命令。如果名称与 `crossbind app` 已有的命令（crossbind 的或其他扩展的）相同，`crossbind app` 在该项目中会停止，并指出两者；以名称或 `replaces` 取代 crossbind 自带扩展的扩展，也会取代那个扩展的命令。',
    Keys: '密钥',
    "An extension's `keys` add the keys it signs with under `crossbind app key`, which makes one by its name and, with no name, says where each is kept, beside this machine's upload key. crossbind's own `updater` gives `crossbind app key updater` this way.":
        '扩展的 `keys` 会在 `crossbind app key` 下添加它签名所用的密钥，该命令按名称生成一个密钥，不带名称时则说明每个密钥（以及这台机器的上传密钥）保存在哪里。crossbind 自带的 `updater` 就是这样提供 `crossbind app key updater` 的。',
    "`help`, `options` and `run(api)`: As a command's, its line in `crossbind app key --help` and the step that makes the key.":
        '`help`、`options` 和 `run(api)`：与命令的相同：它在 `crossbind app key --help` 中的那一行说明，以及生成密钥的步骤。',
    '`state(api)`: Optional: lines of where the key is kept, which `crossbind app key` writes after its name, with no question; without it, the line says that `crossbind app key <name>` makes it.':
        '`state(api)`：可选：说明密钥保存在哪里的若干行，`crossbind app key` 会把它们写在密钥名称之后，不询问任何内容；没有它时，那一行会说明 `crossbind app key <name>` 可以生成该密钥。',
    "A name `crossbind app key` has already, `upload` or another extension's, stops `crossbind app` in the project, naming both, and an extension that takes the place of one of crossbind's own takes the place of its keys too.":
        '如果名称与 `crossbind app key` 已有的密钥（`upload` 或其他扩展的密钥）相同，`crossbind app` 在该项目中会停止，并指出两者；取代 crossbind 自带扩展的扩展，也会取代它的密钥。',
};
