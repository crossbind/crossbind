// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Chinese (China), keyed by its
// English.
export default {
    'Your first App Store release': '首次发布到 App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        '把一个新的 iOS 或 macOS 应用从首次上传带到 App Review：先决定什么、crossbind 发送什么、哪些问题需要你自己回答，以及审核人员需要什么。',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        '首次发布有一些以后不再需要的步骤，其中有些只能由你在 App Store Connect 中完成。本页按顺序列出这些步骤。所有命令、文件和限制请参阅 [App Store](/guide/app-store/) 页面。',
    Step: '步骤',
    'Who does it': '由谁完成',
    '[Decide what stays](#decide): the app ID and the name': '[确定不再更改的内容](#decide)：应用 ID 和名称',
    You: '你',
    '[Upload a build](#upload) and create the app in App Store Connect': '[上传一个构建](#upload)，并在 App Store Connect 中创建应用',
    'crossbind uploads, you fill in one form': 'crossbind 上传，你填写一份表单',
    '[Write the store page](#store-page)': '[编写商店详情页](#store-page)',
    'You write files, crossbind sends them': '你编写文件，crossbind 发送',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[回答 App Store Connect 的问题](#questions)：价格、隐私、版权',
    'You, on its site': '你，在 Apple 的网站上',
    '[Prepare App Review](#review): a demo account, notes, a recording': '[准备 App Review](#review)：演示账号、备注、录屏',
    '[Try the TestFlight build](#try) as the reviewer will': '像审核人员那样[试用 TestFlight 构建](#try)',
    'You, on a real device': '你，在真机上',
    '[Submit](#submit)': '[提交审核](#submit)',
    'crossbind, when you run the command': '你运行命令后，由 crossbind 完成',
    'Decide what stays': '确定不再更改的内容',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**应用 ID**，即 `app({ id })`。App Store Connect 会永久保留它。Sign in with Apple 和用来打开应用的链接也与它绑定，因此请在设置这些功能之前确定下来。使用你自己的域名并倒过来写：`com.example.myapp`。',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**商店中的名称**，最多 30 个字符。在同一种语言中，不能与其他应用重名。',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**图标下方的名称**，即 `app({ name })`。如果名称放不下，iOS 会将其缩短，还可能去掉其中的空格。请在手机上看一看效果。',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        '然后对照 [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) 检查应用。先从这四条开始：',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        '应用已经完成：不是演示版或测试版，没有占位文字，也没有失效链接（2.1、2.2）。',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        '允许用户创建账号的应用，也必须允许用户在应用内删除账号（5.1.1）。',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        '使用 Google 或其他公司的账号登录的应用，还必须提供一种可以隐藏电子邮件地址的登录方式，例如 Sign in with Apple（4.8）。',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        '隐私政策的链接不仅要出现在商店详情页中，也要出现在应用内（5.1.1）。',
    'Upload a build and create the app': '上传构建并创建应用',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        '请先上传：上传时会向 Apple 注册应用 ID，而新建应用的表单只列出已注册的 ID：',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        '请在终端中运行。由于应用尚不存在，命令会停下来并打开 App Store Connect。选择 **Apps › + › New App**，勾选 iOS；如果应用也要发布到 macOS，则一并勾选；再选择你的应用 ID 作为 Bundle ID。SKU 是供你自己记录用的名称，其他人看不到，直接填应用 ID 即可。然后在终端中按回车键，上传会继续进行，无需重新构建。',
    'Write the store page': '编写商店详情页',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        '商店详情页就是项目中的一个文件夹 `store/app-store`（[其中的文件](/guide/app-store/#listing)）。首次发布需要应用描述、关键字、技术支持网址、隐私政策网址、类别、年龄分级、版权信息和截图。',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**截图**：大屏 iPhone（`APP_IPHONE_67`）、13 英寸 iPad（`APP_IPAD_PRO_3GEN_129`）和 Mac（`APP_DESKTOP`）各一套。App Store Connect 会为较小的 iPhone 缩小 iPhone 的那一套：对应的标签页中图片显示得较淡，并标有 0 of 10，这是正常的。请展示应用的使用画面。',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**版权信息**：年份以及拥有该应用的个人或公司，例如 `2026 Example Ltd.` © 符号由 Apple 添加。',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        '然后在 App Store Connect 中查看页面。不满意的地方请在文件中修改并重新发送：下一次发送会覆盖你直接在那里输入的内容。关联构建之后图标才会显示，发布命令会完成这一步。',
    "Answer App Store Connect's questions": '回答 App Store Connect 的问题',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple 只在自己的网站上接受这些回答。crossbind 无法看到全部内容，因此请自己逐项核对：',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**：价格（免费应用填 0）以及发布的国家和地区。',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**：应用、你的服务器以及你所使用的代码收集的每一类数据。然后点击 **Publish**：仅保存的回答不算数。',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**：应用是否包含或展示他人的内容，以及你是否有权使用。',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**：Apple 要求你接受的协议，以及按照欧盟法律你是否属于交易商（trader）。交易商的地址、电话和电子邮件会显示在欧盟的商店详情页上。',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**：针对中国大陆，应用是否使用 AI 生成内容，或是否需要安全评估。未回答只会影响应用在中国大陆的上架（[Apple 的页面](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)）。',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**，位于该版本自己的页面上：审核通过的版本是自动发布，还是等你操作。自动发布意味着不会再向你确认。',
    'Prepare App Review': '准备 App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Apple 的审核人员打开应用时，手头只有你发送的内容。缺少信息的提交会被拒绝（[Apple 的清单](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)）。所有内容都放在 `store/app-store/review_information/` 中：',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**你的联系方式**，放在 `private.json` 中：姓名、电话和电子邮件。不要把这个文件提交到 Git。',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**演示账号**，如果应用需要登录，同样放在 `private.json` 中。在审核结束之前，它必须在多台设备上每次都能使用。通过电子邮件或短信发送的验证码到不了审核人员手中，因此请只为这一个账号设置固定验证码，并且不要在其中存放任何重要内容。',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**可供查看的内容**：在该账号中放入示例内容，足以让审核人员用到每项功能以及应用请求的每项权限。',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**备注**，放在 `notes.txt` 中：应用是什么、如何登录、在哪里请求各项权限、使用了哪些服务，以及你在哪些设备上测试过。',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**录屏**，放在 `attachments/` 中：用一分钟展示主要用途和权限请求，iOS 和 macOS 各一段。只有需要其他硬件的应用，Apple 才强制要求视频，而且必须用摄像机拍摄。对其他应用来说，如果打开应用还不足以了解主要用途，录屏会很有帮助。请检查画面中是否出现了你的位置、消息和通知。',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` 也会发送这些内容。如果 iOS 和 macOS 应用有所不同，请分别提供[各自的备注和文件](/reference/app/stores/#store-metadata-files)。',
    'Try the TestFlight build': '试用 TestFlight 构建',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        '审核人员拿到的就是 TestFlight 中的那个构建。请把它安装到真机上，而不是模拟器中，并按照你自己写的备注逐行操作：',
    'Sign out, then sign in with the demo account.': '退出登录，然后用演示账号登录。',
    'Create a new account, and delete it.': '创建一个新账号，再将其删除。',
    'Allow each permission, then refuse it: the app says what is missing and goes on.': '先允许每项权限，再拒绝：应用应说明缺少什么，并继续运行。',
    'Open every link of the store page and of the app.': '打开商店详情页和应用中的每个链接。',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        '在这里发现问题，代价只是再上传一次；同样的问题如果被审核人员发现，代价就是被拒绝。',
    Submit: '提交审核',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        '该命令会关联最新的 TestFlight 构建，发送商店详情页，并把每个版本提交给 App Review。Apple 分开审核 iOS 和 macOS，因此其中一个可能先发布。命令执行前不会询问：如果由智能体替你工作，请让它在运行这条命令之前等待你的明确指示。',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        '版本在等待审核或审核期间，其构建和截图保持不变；两个平台共用的名称、副标题、隐私政策网址、类别和年龄分级也是如此。请保持服务器运行，不要改动演示账号及其内容。',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        '如需撤回，请在 App Store Connect 的侧边栏中选择 **App Review**，再选择该提交，然后选择 **Cancel Submission**。之后再次发布时，审核会重新开始。',
    "After Apple's answer": '收到 Apple 的答复之后',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**通过**：版本会自动发布，或在你点击 **Release This Version** 后发布。在所有国家和地区显示可能需要一天。之后请停用演示账号的固定验证码，并把商店链接放到你的网站上。',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**被拒绝，但审核人员遗漏了某些内容**：在 App Review 页面使用 **Reply to App Review** 回复。说明应点按哪里，或附上录屏。这不需要新的构建。',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**因文字或图片被拒绝**：取消提交，修正文件，然后重新运行 `crossbind release app-store`。',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**因应用问题被拒绝**：修复问题，取消提交，上传新的构建并试用，然后重新发布。版本号可以不变：每次上传都会使用下一个构建号。',
};
