// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Japanese, keyed by its
// English.
export default {
    'Your first App Store release': 'はじめての App Store リリース',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        '新しい iOS アプリや macOS アプリを、最初のアップロードから App Review まで進める手順です。先に決めること、crossbind が送るもの、自分で答えること、審査に必要なものをまとめています。',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        '最初のリリースには 2 回目以降にはない手順があり、その一部は App Store Connect で自分で行うしかありません。このページでは、それらを順番に並べます。コマンド、ファイル、上限の詳細は [App Store](/guide/app-store/) のページにあります。',
    Step: '手順',
    'Who does it': '誰が行うか',
    '[Decide what stays](#decide): the app ID and the name': '[後から変えられないものを決める](#decide)：アプリ ID と名前',
    You: '自分',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[ビルドをアップロードし](#upload)、App Store Connect でアプリを作成する',
    'crossbind uploads, you fill in one form': 'crossbind がアップロードし、自分でフォームを 1 つ入力',
    '[Write the store page](#store-page)': '[ストアの掲載情報を書く](#store-page)',
    'You write files, crossbind sends them': '自分でファイルを書き、crossbind が送信',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[App Store Connect の質問に答える](#questions)：価格、プライバシー、権利',
    'You, on its site': '自分（Apple のサイトで）',
    '[Prepare App Review](#review): a demo account, notes, a recording': '[App Review の準備をする](#review)：デモアカウント、メモ、画面収録',
    '[Try the TestFlight build](#try) as the reviewer will': '審査担当者と同じように [TestFlight のビルドを試す](#try)',
    'You, on a real device': '自分（実機で）',
    '[Submit](#submit)': '[提出する](#submit)',
    'crossbind, when you run the command': '自分がコマンドを実行すると crossbind が行う',
    'Decide what stays': '後から変えられないものを決める',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**アプリ ID**（`app({ id })`）。App Store Connect では後から変更できません。Sign in with Apple や、アプリを開くリンクもこの ID に結び付くので、それらを設定する前に決めてください。自分が所有するドメインを逆順にして使います：`com.example.myapp`。',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**ストアでの名前**。30 文字までです。同じ言語で、ほかのアプリと同じ名前は使えません。',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**アイコンの下の名前**（`app({ name })`）。iOS は収まらない名前を短くし、スペースを省くことがあります。スマートフォンで確認してください。',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        '次に、アプリを [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) と照らし合わせます。まずは次の 4 つです。',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'アプリが完成していること。デモ版、ベータ版、仮のテキスト、リンク切れは認められません（2.1、2.2）。',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'アカウントを作成できるアプリは、アプリ内でアカウントを削除できること（5.1.1）。',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        'Google など他社のアカウントでサインインするアプリは、Sign in with Apple のように、メールアドレスを非公開にできるサインイン方法も用意すること（4.8）。',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'プライバシーポリシーへのリンクが、ストアの掲載情報だけでなくアプリ内にもあること（5.1.1）。',
    'Upload a build and create the app': 'ビルドをアップロードしてアプリを作成する',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        '先にアップロードします。アプリ ID はアップロード時に Apple に登録され、新規アプリのフォームには登録済みの ID だけが表示されるからです。',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        'ターミナルで実行してください。アプリがまだないためコマンドは途中で止まり、App Store Connect を開きます。**Apps › + › New App** を選び、iOS と、macOS でも公開する場合は macOS にチェックを入れ、Bundle ID に自分のアプリ ID を選びます。SKU は自分の管理用の名前で、ほかの人には見えません。アプリ ID で十分です。ターミナルに戻って Enter を押すと、ビルドし直さずにアップロードが続きます。',
    'Write the store page': 'ストアの掲載情報を書く',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        '掲載情報は、プロジェクト内のフォルダー `store/app-store` にあるファイルです（[ファイルの一覧](/guide/app-store/#listing)）。最初のリリースには、説明文、キーワード、サポート用のアドレス、プライバシーポリシーのアドレス、カテゴリ、年齢区分、著作権表示、スクリーンショットが必要です。',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**スクリーンショット**：大きい iPhone（`APP_IPHONE_67`）、13 インチ iPad（`APP_IPAD_PRO_3GEN_129`）、Mac（`APP_DESKTOP`）に 1 セットずつ。小さい iPhone には App Store Connect が縮小して使います。そのタブでは画像が薄く表示され 0 of 10 と出ますが、問題ありません。アプリを使っている画面を見せてください。',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**著作権表示**：年と、アプリを所有する個人または会社の名前。例：`2026 Example Ltd.` © 記号は Apple が付けます。',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        '次に、App Store Connect でページを確認します。直したいところはファイルで変更し、もう一度送信してください。App Store Connect に直接入力した内容は、次の送信で上書きされます。アイコンはビルドが関連付けられると表示され、それはリリースのときに行われます。',
    "Answer App Store Connect's questions": 'App Store Connect の質問に答える',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'これらの回答は、Apple のサイトでしか受け付けられません。crossbind からすべてを確認することはできないので、自分で一覧を確かめてください。',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**：価格（無料アプリは 0）と、公開する国。',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**：アプリ、自分のサーバー、使用しているコードが収集するデータの種類すべて。最後に **Publish** を押してください。保存しただけの回答は有効になりません。',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**：アプリが他者のコンテンツを含むか表示するか、そしてそれを使う権利があること。',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**：Apple が同意を求める契約と、欧州連合の法律で取引業者（trader）に当たるかどうか。取引業者の住所、電話番号、メールアドレスは、欧州連合のストアの掲載情報に表示されます。',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**：中国本土向けに、アプリが AI でコンテンツを生成するか、セキュリティ評価が必要か。未回答の場合、公開が保留されるのは中国本土だけです（[Apple のページ](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)）。',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**（バージョンのページ）：承認されたバージョンを自動で公開するか、自分の操作を待つか。自動にすると、公開前にもう一度確認されることはありません。',
    'Prepare App Review': 'App Review の準備をする',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Apple の担当者は、送られてきた情報だけを頼りにアプリを開きます。不足がある提出は却下されます（[Apple の一覧](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)）。必要なものはすべて `store/app-store/review_information/` に置きます。',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**連絡先**（`private.json`）：名前、電話番号、メールアドレス。このファイルは Git に入れないでください。',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**デモアカウント**（同じく `private.json`）：アプリにサインインがある場合に必要です。審査が終わるまで、複数のデバイスで、いつでも使えなければなりません。メールや SMS で送るコードは審査担当者に届かないので、このアカウントだけに固定のコードを設定し、大切なものは入れないでください。',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**見てもらう内容**：そのアカウントにサンプルのコンテンツを入れます。すべての機能と、アプリが求めるすべての権限にたどり着ける量にしてください。',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**メモ**（`notes.txt`）：アプリの概要、サインインの方法、それぞれの権限を求める場所、使用しているサービス、テストしたデバイス。',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**画面収録**（`attachments/`）：主な使い方と権限の確認を見せる 1 分ほどの動画を、iOS 用と macOS 用に 1 本ずつ。Apple が動画を必須としているのは、別のハードウェアが必要なアプリだけで、その場合はカメラで撮影します。それ以外のアプリでも、開くだけでは主な使い方がわからない場合に役立ちます。自分の位置情報、メッセージ、通知が映っていないか確かめてください。',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        'これらも `crossbind store app-store --send` で送信されます。iOS アプリと macOS アプリに違いがある場合は、[それぞれのメモとファイル](/reference/app/stores/#store-metadata-files)を用意してください。',
    'Try the TestFlight build': 'TestFlight のビルドを試す',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        '審査されるのは、TestFlight にあるビルドです。シミュレーターではなく実機にインストールし、自分で書いたメモを 1 行ずつたどってください。',
    'Sign out, then sign in with the demo account.': 'サインアウトしてから、デモアカウントでサインインする。',
    'Create a new account, and delete it.': '新しいアカウントを作成し、削除する。',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'それぞれの権限を許可し、次に拒否する。アプリが不足しているものを伝え、動き続けることを確かめる。',
    'Open every link of the store page and of the app.': '掲載情報とアプリのすべてのリンクを開く。',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'ここで見つけた不具合は、アップロードを 1 回やり直せば済みます。同じ不具合を審査担当者が見つけると、却下されます。',
    Submit: '提出する',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        'このコマンドは、TestFlight の最新のビルドを関連付け、掲載情報を送信し、それぞれのバージョンを App Review に提出します。iOS と macOS は別々に審査されるため、片方が先に公開されることがあります。実行前の確認はありません。エージェントに作業を任せている場合は、このコマンドの前に必ず自分の指示を待たせてください。',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'バージョンが審査待ちや審査中の間は、ビルドとスクリーンショットを変更できません。両方のプラットフォームで共有する名前、サブタイトル、プライバシーポリシーのアドレス、カテゴリ、年齢区分も同じです。サーバーを動かし続け、デモアカウントとその内容には手を付けないでください。',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        '取り下げるには、App Store Connect のサイドバーで **App Review** を選び、該当する提出を開いて **Cancel Submission** を選びます。その後のリリースでは、審査が最初からやり直しになります。',
    "After Apple's answer": 'Apple から回答が来たら',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**承認された場合**：バージョンは自動で、または **Release This Version** を押すと公開されます。すべての国で表示されるまで 1 日ほど見ておいてください。その後、デモアカウントの固定コードを無効にし、ストアへのリンクを自分のサイトに載せます。',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**却下されたが、審査担当者が見落としている場合**：App Review のページで **Reply to App Review** から返信します。どこをタップすればよいかを書くか、画面収録を添付してください。新しいビルドは不要です。',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**テキストや画像が原因で却下された場合**：提出を取り消し、ファイルを直して、もう一度 `crossbind release app-store` を実行します。',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**アプリが原因で却下された場合**：不具合を直し、提出を取り消し、新しいビルドをアップロードして試してから、もう一度リリースします。バージョン番号はそのままでかまいません。アップロードのたびに次のビルド番号が付きます。',
};
