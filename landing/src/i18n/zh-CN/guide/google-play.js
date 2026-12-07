// The guide's "Google Play" page (src/guide/pages/google-play.js) in Chinese (China), keyed by its English.
export default {
    'Google Play': 'Google Play',
    'Release an Android app on a Google Play track with one command, signed in with your Google account or a service account, with its listing kept in files.':
        '用一条命令把 Android 应用发布到 Google Play 的某个轨道，使用你的 Google 账号或服务账号登录，并把商店详情页保存在文件中。',
    "`crossbind app upload google-play` (or `crossbind app upload -p android`) builds the Android app and puts it out to the testers of a Google Play testing track, the internal one unless you name another, with the release's notes; `crossbind app release google-play` then puts it out on production. It signs in with your Google account on your machine, or with a service account in CI.":
        '`crossbind app upload google-play`（或 `crossbind app upload -p android`）会构建 Android 应用，并连同版本说明一起发布给 Google Play 某个测试轨道的测试人员（除非你指定其他轨道，否则为内部测试轨道）；之后 `crossbind app release google-play` 会把它发布到正式版轨道。在你的机器上，它用你的 Google 账号登录；在 CI 中，则用服务账号登录。',
    'What it needs': '所需条件',
    'Before the build, which takes minutes, the upload checks that it has:': '构建需要几分钟，在此之前，上传会检查是否具备以下条件：',
    "the store's extension, which `crossbind add @crossbind/extension-google-play` installs and lists;":
        '商店的扩展，由 `crossbind add @crossbind/extension-google-play` 安装并列出；',
    '`app({ id })`, the package name, which Play keeps for good;': '`app({ id })`，即软件包名称，Play 会永久保留它；',
    'an [upload key](#upload-key);': '一个[上传密钥](#upload-key)；',
    'credentials Play takes uploads with, from a [sign-in](#sign-in);': '通过[登录](#sign-in)获得的、Play 接受上传所用的凭据；',
    'and the highest versionCode Play has seen.': '以及 Play 见过的最高 versionCode。',
    "The build's versionCode is one above that, or the version's own when higher, so one `package.json` version can upload as often as needed; `CROSSBIND_APP_BUILD_NUMBER` overrides both. The bundle carries the native debug symbols of its libraries, so a crash in Play Console shows function names, except in Hermes and fbjni, which ship stripped.":
        '构建的 versionCode 比它大一，若版本本身的数字更大则取后者，因此同一个 `package.json` 版本可以根据需要多次上传；`CROSSBIND_APP_BUILD_NUMBER` 会覆盖这两者。bundle 中附带了其中各库的原生调试符号，因此 Play Console 中的崩溃会显示函数名称，但 Hermes 和 fbjni 除外，它们发布时已去除符号。',
    'The upload key': '上传密钥',
    '`crossbind app key upload` makes one, with no JDK needed: an RSA 2048 key valid for 10,000 days, in `~/.crossbind/keys/android-upload.p12`. Its password is 24 random characters, shown once, or one you type of 15 characters or more. The system keychain keeps the password, so builds sign without asking; `--show-password` prints it again, for another machine or CI.':
        '`crossbind app key upload` 会生成一个上传密钥，无需 JDK：一个有效期为 10,000 天的 RSA 2048 密钥，保存在 `~/.crossbind/keys/android-upload.p12` 中。它的密码是 24 个随机字符（只显示一次），也可以是你输入的 15 个或更多字符。系统钥匙串会保存该密码，因此构建签名时不会询问；`--show-password` 会再次显示它，供另一台机器或 CI 使用。',
    "Keep a copy of the keystore and its password somewhere safe, such as a password manager. Google Play keeps only the upload key's certificate: a lost key needs an upload key reset in Play Console, which takes effect 72 hours later. The app's own signing key stays with Google, so its users see no change.":
        '请把密钥库及其密码的副本保存在安全的地方，例如密码管理器中。Google Play 只保存上传密钥的证书：密钥丢失后，需要在 Play Console 中重置上传密钥，重置会在 72 小时后生效。应用自身的签名密钥由 Google 保管，因此用户不会察觉到任何变化。',
    "A key you already have, from Android Studio or `keytool`, works too: `crossbind app key upload --use <keystore> [--alias <alias>]` checks it and keeps it the same way. Or name it in the environment, which wins over the machine's, as in CI:":
        '你已有的密钥（来自 Android Studio 或 `keytool`）也可以使用：`crossbind app key upload --use <keystore> [--alias <alias>]` 会检查它并以同样的方式保存。也可以像在 CI 中那样，在环境中指定它，环境中的设置优先于本机保存的设置：',
    'The keystore that holds the upload key, or its base64 text, as a CI secret holds it.':
        '保存上传密钥的密钥库，或其 base64 文本（即 CI secret 中保存的形式）。',
    "The key's alias in it.": '密钥在其中的别名。',
    "The keystore's password.": '密钥库的密码。',
    "The key's password, when it is not the keystore's.": '密钥的密码（当它与密钥库的密码不同时）。',
    'Signing in': '登录',
    'Google Play takes uploads from your Google account or from a service account. With no service account set, an upload in a terminal signs you in to Google in your browser, and the system keychain keeps the sign-in for later uploads. The browser has to run on the same machine.':
        'Google Play 接受来自你的 Google 账号或服务账号的上传。未设置服务账号时，在终端中上传会在浏览器中让你登录 Google，系统钥匙串会保存登录凭据供之后的上传使用。浏览器必须在同一台机器上运行。',
    'Your account\'s rights in Play Console apply: it needs "Release apps to testing tracks" for the app, as its owner has, and for the production track and the listing the rights in [step 3](#setup). To sign out, remove crossbind in your Google account, under Security › Your connections to third-party apps & services.':
        '适用的是你的账号在 Play Console 中的权限：它需要拥有该应用的“Release apps to testing tracks”权限（应用所有者拥有该权限）；对于正式版轨道和商店详情页，还需要[第 3 步](#setup)中的权限。要退出登录，请在 Google 账号的 Security › Your connections to third-party apps & services 下移除 crossbind。',
    'A service account is for CI, where no one signs in, and wins over the sign-in when set: in the environment, or in `~/.crossbind/config.json` under the same name without `CROSSBIND_` (`crossbind config set GOOGLE_PLAY_SERVICE_ACCOUNT …`). Set only one of these:':
        '服务账号用于无人登录的 CI；设置后它优先于登录：可以设置在环境中，或以去掉 `CROSSBIND_` 的同名键设置在 `~/.crossbind/config.json` 中（`crossbind config set GOOGLE_PLAY_SERVICE_ACCOUNT …`）。以下各项只需设置一个：',
    "The service account's e-mail. Your own gcloud login gets an hour-long token for it at each upload, so no key of it exists anywhere.":
        '服务账号的电子邮件地址。每次上传时，你自己的 gcloud 登录会为它获取一个有效期一小时的令牌，因此任何地方都不存在它的密钥。',
    "The service account's JSON key, where there is no gcloud, as in CI: its file, or its text from the environment.":
        '服务账号的 JSON 密钥，用于没有 gcloud 的环境（例如 CI）：可以是密钥文件，也可以是来自环境的文本。',
    'An access token of the service account with the androidpublisher scope, from the environment only, as CI makes one with no key ([From CI](#ci)). It lasts an hour.':
        '服务账号的访问令牌，带有 androidpublisher 范围，只能来自环境，例如 CI 在没有密钥的情况下生成的令牌（[在 CI 中](#ci)）。它的有效期为一小时。',
    'Once for each app': '每个应用做一次',
    "In Play Console, create the app with `app({ id })` as its package name; Play's API cannot.":
        '在 Play Console 中创建应用，并以 `app({ id })` 作为软件包名称；Play 的 API 无法完成这一步。',
    'For a service account, enable the Google Play Android Developer API in a Google Cloud project and create the account there. For `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`, also enable the IAM Service Account Credentials API and give your gcloud account the Service Account Token Creator role on the service account: `gcloud iam service-accounts add-iam-policy-binding <e-mail> --member="user:$(gcloud config get-value account)" --role=roles/iam.serviceAccountTokenCreator`. For `CROSSBIND_GOOGLE_PLAY_KEY`, make a JSON key of it; an organization may refuse keys (`iam.disableServiceAccountKeyCreation`), so use the first way there, or a project with no organization.':
        '如果使用服务账号，请在某个 Google Cloud 项目中启用 Google Play Android Developer API，并在那里创建服务账号。对于 `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`，还要启用 IAM Service Account Credentials API，并在该服务账号上为你的 gcloud 账号授予 Service Account Token Creator 角色：`gcloud iam service-accounts add-iam-policy-binding <e-mail> --member="user:$(gcloud config get-value account)" --role=roles/iam.serviceAccountTokenCreator`。对于 `CROSSBIND_GOOGLE_PLAY_KEY`，请为它创建一个 JSON 密钥；组织可能会禁止创建密钥（`iam.disableServiceAccountKeyCreation`），这时请使用第一种方式，或使用不属于任何组织的项目。',
    'For a service account, invite its e-mail in Play Console, under Users and permissions, with "Release apps to testing tracks" for the app; for releases also "Release to production, exclude devices, and use Play App Signing", and for the listing "Manage store presence".':
        '如果使用服务账号，请在 Play Console 的 Users and permissions 下邀请它的电子邮件地址，并授予该应用的“Release apps to testing tracks”权限；若要发布，还需要“Release to production, exclude devices, and use Play App Signing”；若要管理商店详情页，还需要“Manage store presence”。',
    "Until an app's first release is out, Play takes only drafts, so the first upload leaves a draft. Roll it out once in Play Console, under Test and release; later uploads go out to their testers by themselves.":
        '在应用的首个版本发布之前，Play 只接受草稿，因此首次上传会留下一个草稿。请在 Play Console 的 Test and release 下手动发布一次；之后的上传会自动发布给测试人员。',
    'In a terminal, the upload asks for whatever is missing (the package name, the upload key, the Google sign-in) and sets it up before the build. When a step needs Play Console, such as creating the app or inviting a service account, the upload opens Play Console and checks again when you press Enter. In CI it asks nothing and lists everything missing.':
        '在终端中，上传会询问缺少的内容（软件包名称、上传密钥、Google 登录），并在构建之前设置好。当某个步骤需要 Play Console 时（例如创建应用或邀请服务账号），上传会打开 Play Console，并在你按下 Enter 后再次检查。在 CI 中它什么也不问，只会列出所有缺少的内容。',
    'Tracks and rollouts': '轨道与发布',
    'The testing track an upload puts the bundle on, out to its testers at once: `alpha`, `beta` or one of your own. `production` is refused, as a release puts out on production what the testers have had.':
        '上传时放置 bundle 的测试轨道，bundle 会立即发布给该轨道的测试人员：`alpha`、`beta` 或你自己的轨道。`production` 会被拒绝，因为发布会把测试人员已经拿到的版本发布到正式版轨道。',
    "`crossbind app release google-play` puts the newest release the testing tracks have out to testers on the production track, with no build, with its name and release notes, after the [listing](#listing). `--rollout 10` (or `10%`) makes it a staged rollout, which gives it to that share of the users first; raise it later in Play Console, under Test and release. `100` releases to every user, as no `--rollout` does. Play stages only updates, so an app's first release reaches all of its users.":
        '`crossbind app release google-play` 会在发送[商店详情页](#listing)之后，把测试轨道上最新的版本连同其名称和版本说明发布到正式版轨道，无需构建。`--rollout 10`（或 `10%`）会使其成为分阶段发布，先提供给这一比例的用户；之后可以在 Play Console 的 Test and release 下提高比例。`100` 会发布给所有用户，与不使用 `--rollout` 相同。Play 只对更新进行分阶段发布，因此应用的首个版本会提供给所有用户。',
    'The listing': '商店详情页',
    "A project's `store/google-play` folder holds its Google Play listing: a folder per language, named as Play names it (`en-US`, `tr-TR`), with these files:":
        '项目的 `store/google-play` 文件夹保存其 Google Play 商店详情页：每种语言一个文件夹，按 Play 的命名方式命名（`en-US`、`tr-TR`），其中包含以下文件：',
    "`crossbind app store google-play --send` sends what differs from Play's listing, its texts and images, with no build. The listing is the app's, not the track's, so it goes alone or with a release, and an upload sends only the release's notes from `changelogs/`. What the folder leaves out stays as Play has it. A language Play has no listing in yet needs `title` and `shortDescription` in `listing.json` and a `full_description.txt` file.":
        '`crossbind app store google-play --send` 会发送与 Play 商店详情页不同的内容（文本和图片），无需构建。商店详情页属于应用而不属于轨道，因此它单独发送或随发布一起发送，而上传只会发送 `changelogs/` 中的版本说明。文件夹中没有的内容保持 Play 中的原样。Play 中尚无商店详情页的语言，需要在 `listing.json` 中提供 `title` 和 `shortDescription`，并提供一个 `full_description.txt` 文件。',
    "Before anything goes, `--send` stops at anything Play would refuse: an empty or too long text (an empty `video` string removes the video), two files of one image, a file Play takes none of, an icon other than 512 × 512, a feature graphic other than 1024 × 500, a screenshot whose long side is more than twice its short one (as a 20:9 phone's is), and transparency in any image but the icon.":
        '在发送任何内容之前，`--send` 会在遇到 Play 会拒绝的任何内容时停止：空文本或过长的文本（空的 `video` 字符串会移除视频）、同一张图片对应两个文件、Play 不接受的文件、尺寸不是 512 × 512 的图标、尺寸不是 1024 × 500 的置顶大图、长边超过短边两倍的截图（例如 20:9 手机的截图），以及图标以外任何带有透明度的图片。',
    'Set `contactEmail`, `contactWebsite` and `contactPhone` in `store/google-play/store.json`. The `--send` command sends them along with the Data safety declaration in `data_safety.csv`. The guide displays `privacyUrl` and `category` from the same JSON file for entry in Play Console.':
        '在 `store/google-play/store.json` 中设置 `contactEmail`、`contactWebsite` 和 `contactPhone`。`--send` 命令会把它们连同 `data_safety.csv` 中的数据安全声明一起发送。指南会显示同一 JSON 文件中的 `privacyUrl` 和 `category`，供你在 Play Console 中填写。',
    'From CI': '在 CI 中',
    "CI asks nothing, so upload once on your own machine first: it writes the app's settings into `crossbind.config.js`, which you commit. CI then needs the upload key as a base64 secret (`base64 < <keystore>`), its alias and its password (`crossbind app key upload --show-password`), and a service account invited in Play Console, through Workload Identity Federation with no key, or its JSON key:":
        'CI 不会询问任何问题，所以请先在你自己的机器上上传一次：它会把应用的设置写入 `crossbind.config.js`，然后由你提交。之后 CI 需要：以 base64 secret 形式提供的上传密钥（`base64 < <keystore>`）、它的别名和密码（`crossbind app key upload --show-password`），以及一个已在 Play Console 中邀请的服务账号，可以通过无需密钥的 Workload Identity Federation 使用，也可以使用它的 JSON 密钥：',
    "Workload Identity Federation lets the repository's jobs act as the service account, with no key anywhere; [google-github-actions/auth](https://github.com/google-github-actions/auth) shows how to set it up, with `roles/iam.workloadIdentityUser` on the service account for the pool. The pool's provider trusts the tokens GitHub gives every repository's jobs, so give it an attribute condition that admits only yours, such as `assertion.repository_id == '<id>'` with the id `gh api repos/<owner>/<repo> --jq .id` prints.":
        "Workload Identity Federation 让仓库的作业以服务账号的身份运行，任何地方都不需要密钥；[google-github-actions/auth](https://github.com/google-github-actions/auth) 介绍了如何设置，需要在服务账号上为该池授予 `roles/iam.workloadIdentityUser`。池的提供方会信任 GitHub 发给所有仓库作业的令牌，因此请给它设置一个只允许你的仓库的属性条件，例如 `assertion.repository_id == '<id>'`，其中的 id 由 `gh api repos/<owner>/<repo> --jq .id` 输出。",
    "The token lasts an hour, so the upload's own job makes it, with the androidpublisher scope: the action's default, cloud-platform, does not cover Google Play. With a JSON key instead, pass its text from a secret in `CROSSBIND_GOOGLE_PLAY_KEY`. Keys go in as secret text, the upload key's as base64, so no step writes them to a file; where a tool takes a file, crossbind writes one only the job's user can read and removes it when the upload ends.":
        '令牌的有效期为一小时，因此由执行上传的作业自己生成，并带上 androidpublisher 范围：该 action 的默认范围 cloud-platform 不涵盖 Google Play。如果改用 JSON 密钥，请从 secret 中把它的文本传入 `CROSSBIND_GOOGLE_PLAY_KEY`。密钥以 secret 文本的形式传入（上传密钥以 base64 形式），因此没有任何步骤会把它们写入文件；当某个工具只接受文件时，crossbind 会写入一个只有该作业的用户才能读取的文件，并在上传结束时删除它。',
    'The [google-play](/extensions/google-play/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/extensions/#replace)). Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play).':
        '这个发布器就是 [google-play](/extensions/google-play/) 扩展；你自己的同名扩展会替换它（[扩展](/guide/extensions/#replace)）。完整参考：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play)。',
};
