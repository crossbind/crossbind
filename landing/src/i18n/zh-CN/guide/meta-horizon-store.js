// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Chinese (China), keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        '在 Meta Horizon Store 中发布 Quest 应用：从验证你的组织、使用非公开测试渠道，到通过 Meta 的审核。',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` 会构建应用的 APK，并把它放到 Meta Horizon Store 的非公开测试渠道。`crossbind release meta-horizon-store -p android` 会把测试过的构建复制到商店自己的渠道，无需重新构建。新应用在面向所有人发布之前，由 Meta 审核。',
    'What it needs': '所需条件',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        '商店的扩展：`crossbind add @crossbind/extension-meta-horizon-store` 会安装并列出它。在窗口中运行的应用还需要 [`quest()`](/guide/virtual-reality/#quest)。',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        '[Meta 控制台](https://developers.meta.com/vr/manage/)中的一个应用。它的 App ID 位于 **Development › API**。',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[Meta 的 `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)，即发送构建的程序。',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '一个[发布密钥](/guide/google-play/#upload-key)。请保存它和密码的副本：Meta 只接受[用首个构建的密钥签名](https://developers.meta.com/vr/resources/publish-mobile-app-signing/)的更新。',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` 说明应用面向哪些人：`TEENS_AND_ADULTS`、`MIXED_AGES` 或 `CHILDREN`。如果该程序不在 `PATH` 中，请指明它的位置：',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` 可以随时列出还有哪些事要做，以及每个渠道当前的内容。',
    'Verifying your organization': '验证你的组织',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta 不会发布[未经其验证的组织](https://developers.meta.com/vr/resources/publish-organization-verification/)的应用，所以请从这里开始。如果你没有注册企业，在控制台询问时回答 **No / I'm not sure**。随后的[管理员验证](https://developers.meta.com/vr/resources/publish-organization-verification-admin/)会检查你本人的带照片身份证件：",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        '你的 Meta 账号中的姓名和出生日期必须与证件一致。请先更正它们：出生日期总共只能修改四次，每次间隔一周。',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        '准备好证件原件（护照、驾照或身份证），以及一部带摄像头的手机。',
    'The token': '令牌',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta 凭你账号的令牌接收构建。在控制台的 **Account › Account settings › Get Oculus platform utility token** 下创建一个。在终端中首次上传时会询问它，并由系统钥匙串保存；`crossbind config delete META_HORIZON_STORE_TOKEN` 可将其删除。Meta 的程序在命令行上接收令牌，运行期间这台机器的其他用户可以看到它。',
    'Testing on a headset': '在头显上测试',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        '上传放置构建的测试渠道：`alpha`、`beta`、`rc` 或你自己的渠道。',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        '`store/meta-horizon-store/release_notes.txt` 中的文本会作为版本说明随构建一起发送。然后：',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        '在控制台的 **Release Channels** 下，通过电子邮件邀请测试人员。也要邀请你自己的账号并接受邀请：即使应用归你所有，Meta 也只向渠道的成员显示该渠道，而发布需要能看到其中的构建。',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        '等待 Meta 检查完构建。结果显示在控制台中该构建的页面上。',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        '如果头显上的应用是用 `crossbind app open` 安装的，请将其删除。那个构建使用另一个密钥，所以商店中的构建无法覆盖安装。应用的数据也会随之删除。',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        '用受邀的账号从商店安装应用，并用手柄和双手把所有功能都试一遍。',
    "The app's page": '应用的页面',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta 只在自己的控制台中、在应用的提交内容里接收页面，因此 crossbind 不会发送其中的任何内容。名称最多 40 个字符，简短说明 500 个，详细说明 1500 个。请准备以下 PNG 图片（[Meta 的规则](https://developers.meta.com/vr/resources/asset-guidelines/)）：',
    'Store image': '商店图片',
    Pixels: '像素',
    'Hero cover': '主视觉封面',
    '3000 × 900': '3000 × 900',
    'Landscape cover': '横版封面',
    '2560 × 1440': '2560 × 1440',
    'Square cover': '方形封面',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': '竖版封面',
    '1008 × 1440': '1008 × 1440',
    Icon: '图标',
    '512 × 512': '512 × 512',
    'Logo, transparent': '徽标，透明背景',
    'at most 9000 × 1440': '最大 9000 × 1440',
    'Five screenshots': '五张截图',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        '封面上要有应用的名称，并与边缘保持距离。截图按原样展示应用的五个不同场景，不添加文字或边框。提交内容还有两个部分：',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**年龄分级**：如果内容和功能相同，已由其他商店分级的应用可以[使用同一份 IARC 证书](https://developers.meta.com/vr/policy/app-policies/)。Play Console 在 **App content › Content rating** 下显示证书编号。如果没有证书，控制台会打开 IARC 的免费问卷。',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**数据使用**：只有通过 Meta 的 Platform SDK 获取用户数据的应用才需要 [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/)。',
    "Meta's review": 'Meta 的审核',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '在 Production 渠道有构建之前，**Submit for Review** 一直不可用。把测试人员手中的构建复制过去：',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        '对于新应用，[此时还不会发布任何内容](https://developers.meta.com/vr/resources/publish-release-channels/)。请先填写提交内容的其余部分：',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        '应用为什么需要控制台列出的每项权限，例如摄像头、麦克风或位置信息。请写明使用该权限的功能。',
    'Whether the app shows ads.': '应用是否显示广告。',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        '如果应用需要登录，请提供一个里面有内容可看的测试账号。请专门为审核创建，因为审核人员可能会删除它。',
    "A contact address you read: Meta's questions go there.": '一个你会查看的联系地址：Meta 的问题会发到那里。',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        '然后在你希望应用上线的日期之前[至少两周](https://developers.meta.com/vr/resources/publish-submit/)，按下 **Submit for Review**。Meta 批准应用之后，由你设定发布日期。',
    Updates: '更新',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Meta 批准应用之后，`crossbind release meta-horizon-store` 会把测试过的最新构建一次性提供给所有人。如果想先面向一部分用户，请在控制台中设置[分阶段发布](https://developers.meta.com/vr/resources/publish-phased-releases/)：该命令不接受 `--rollout`。',
    'From CI': '在 CI 中',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI 不会询问任何内容，因此它从机密变量 `CROSSBIND_META_HORIZON_STORE_TOKEN` 中获取令牌。Meta 的程序必须在 CI 的 `PATH` 中。发布密钥的提供方式与 [Google Play](/guide/google-play/#ci) 相同。Meta 称其 Linux 程序为实验性程序。',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '这个发布器就是 [meta-horizon-store](/extensions/meta-horizon-store/) 扩展；你自己的同名扩展会替换它（[扩展](/guide/using-extensions/#replace)）。完整参考：[应用商店](/reference/app/stores/)。',
};
