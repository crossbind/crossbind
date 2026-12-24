// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Chinese (Taiwan), keyed by its
// English.
export default {
    'Your first App Store release': '第一次發布到 App Store',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        '把全新的 iOS 或 macOS 應用程式從第一次上傳帶到 App Review：先決定什麼、crossbind 會送出什麼、哪些問題要由你自己回答，以及審查人員需要什麼。',
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        '第一次發布有一些之後不會再出現的步驟，其中有些只能由你在 App Store Connect 中完成。本頁依序列出這些步驟。所有指令、檔案和限制都在 [App Store](/guide/app-store/) 頁面。',
    Step: '步驟',
    'Who does it': '由誰完成',
    '[Decide what stays](#decide): the app ID and the name': '[決定不再更改的項目](#decide)：應用程式 ID 和名稱',
    You: '你',
    '[Upload a build](#upload) and create the app in App Store Connect':
        '[上傳一個建置](#upload)，並在 App Store Connect 建立應用程式',
    'crossbind uploads, you fill in one form': 'crossbind 上傳，你填寫一份表單',
    '[Write the store page](#store-page)': '[撰寫商店資訊頁](#store-page)',
    'You write files, crossbind sends them': '你撰寫檔案，crossbind 送出',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        '[回答 App Store Connect 的問題](#questions)：價格、隱私權、版權',
    'You, on its site': '你，在 Apple 的網站上',
    '[Prepare App Review](#review): a demo account, notes, a recording': '[準備 App Review](#review)：示範帳號、備註、螢幕錄影',
    '[Try the TestFlight build](#try) as the reviewer will': '像審查人員一樣[試用 TestFlight 建置](#try)',
    'You, on a real device': '你，在實機上',
    '[Submit](#submit)': '[送審](#submit)',
    'crossbind, when you run the command': '你執行指令後，由 crossbind 完成',
    'Decide what stays': '決定不再更改的項目',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**應用程式 ID**，也就是 `app({ id })`。App Store Connect 會永久保留它。Sign in with Apple 和用來開啟應用程式的連結也與它綁定，所以請在設定這些功能之前先決定好。使用你自己的網域並倒過來寫：`com.example.myapp`。',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**商店中的名稱**，最多 30 個字元。在同一種語言中，不能和其他應用程式同名。',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**圖示下方的名稱**，也就是 `app({ name })`。名稱放不下時，iOS 會將它縮短，也可能去掉其中的空格。請在手機上看看效果。',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        '接著對照 [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) 檢查應用程式。先從這四項開始：',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        '應用程式已經完成：不是示範版或測試版，沒有占位文字，也沒有失效連結（2.1、2.2）。',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        '可以建立帳號的應用程式，也必須能在應用程式內刪除帳號（5.1.1）。',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        '使用 Google 或其他公司的帳號登入的應用程式，也必須提供能隱藏電子郵件地址的登入方式，例如 Sign in with Apple（4.8）。',
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        '隱私權政策的連結不只要出現在商店資訊頁，也要出現在應用程式內（5.1.1）。',
    'Upload a build and create the app': '上傳建置並建立應用程式',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        '請先上傳：上傳時會向 Apple 註冊應用程式 ID，而新增應用程式的表單只會列出已註冊的 ID：',
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        '請在終端機中執行。由於應用程式還不存在，指令會停下來並開啟 App Store Connect。選擇 **Apps › + › New App**，勾選 iOS；如果應用程式也要發布到 macOS，就一併勾選；再選擇你的應用程式 ID 作為 bundle ID。SKU 是供你自己記錄用的名稱，其他人看不到，直接填應用程式 ID 即可。然後在終端機按下 Enter，上傳就會繼續，不必重新建置。',
    'Write the store page': '撰寫商店資訊頁',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        '商店資訊頁就是專案中的一個資料夾 `store/app-store`（[其中的檔案](/guide/app-store/#listing)）。第一次發布需要說明、關鍵字、支援網址、隱私權政策網址、類別、年齡分級、版權資訊和螢幕截圖。',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        '**螢幕截圖**：大尺寸 iPhone（`APP_IPHONE_67`）、13 吋 iPad（`APP_IPAD_PRO_3GEN_129`）和 Mac（`APP_DESKTOP`）各一組。App Store Connect 會為較小的 iPhone 縮小 iPhone 的那一組：對應的分頁中圖片會顯示得較淡，並標示 0 of 10，這是正常的。請呈現應用程式使用中的畫面。',
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**版權資訊**：年份以及擁有這個應用程式的個人或公司，例如 `2026 Example Ltd.` © 符號由 Apple 加上。',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        '接著在 App Store Connect 中檢視頁面。不滿意的地方請在檔案中修改後重新送出：下一次送出會取代你直接在那裡輸入的內容。關聯建置之後圖示才會顯示，這會由發布指令完成。',
    "Answer App Store Connect's questions": '回答 App Store Connect 的問題',
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple 只在自己的網站上接受這些回答。crossbind 無法看到全部內容，所以請自己逐項確認：',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**：價格（免費應用程式填 0）以及發布的國家或地區。',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**：應用程式、你的伺服器以及你使用的程式碼所收集的每一類資料。然後按一下 **Publish**：只儲存的回答不算數。',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**：應用程式是否包含或顯示他人的內容，以及你是否有權使用。',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        '**Business**：Apple 要求你接受的合約，以及依歐盟法律你是否屬於交易商（trader）。交易商的地址、電話和電子郵件會顯示在歐盟的商店資訊頁上。',
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        '**App Compliance**：針對中國大陸，應用程式是否使用 AI 產生內容，或是否需要安全評估。未回答只會影響應用程式在當地上架（[Apple 的頁面](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)）。',
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**，位於該版本自己的頁面：審查通過的版本會自動發布，還是等你操作。自動發布表示不會再向你確認。',
    'Prepare App Review': '準備 App Review',
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        'Apple 的審查人員開啟應用程式時，手邊只有你送出的內容。缺少資訊的送審會被退回（[Apple 的清單](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)）。所有內容都放在 `store/app-store/review_information/` 中：',
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        '**你的聯絡資訊**，放在 `private.json` 中：姓名、電話和電子郵件。不要把這個檔案提交到 Git。',
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        '**示範帳號**，如果應用程式需要登入，同樣放在 `private.json` 中。在審查結束之前，它必須在多部裝置上每次都能使用。透過電子郵件或簡訊傳送的驗證碼到不了審查人員手中，所以請只為這一個帳號設定固定驗證碼，並且不要在裡面存放任何重要內容。',
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**可供檢視的內容**：在這個帳號中放入範例內容，足以讓審查人員用到每項功能以及應用程式要求的每項權限。',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**備註**，放在 `notes.txt` 中：應用程式是什麼、如何登入、在哪裡要求各項權限、使用了哪些服務，以及你在哪些裝置上測試過。',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**螢幕錄影**，放在 `attachments/` 中：用一分鐘呈現主要用途和權限要求，iOS 和 macOS 各一段。只有需要其他硬體的應用程式，Apple 才強制要求影片，而且必須用攝影機拍攝。對其他應用程式來說，如果光是開啟還不足以了解主要用途，錄影會很有幫助。請檢查畫面中是否出現你的位置、訊息和通知。',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` 也會送出這些內容。如果 iOS 和 macOS 應用程式有所不同，請分別提供[各自的備註和檔案](/reference/app/stores/#store-metadata-files)。',
    'Try the TestFlight build': '試用 TestFlight 建置',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        '審查人員拿到的就是 TestFlight 中的那個建置。請把它安裝到實機上，而不是模擬器中，並依照你自己寫的備註逐行操作：',
    'Sign out, then sign in with the demo account.': '登出，然後用示範帳號登入。',
    'Create a new account, and delete it.': '建立一個新帳號，再將它刪除。',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        '先允許每項權限，再拒絕：應用程式應說明缺少什麼，並繼續運作。',
    'Open every link of the store page and of the app.': '開啟商店資訊頁和應用程式中的每個連結。',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        '在這裡發現問題，代價只是再上傳一次；同樣的問題如果由審查人員發現，代價就是被退回。',
    Submit: '送審',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        '這個指令會關聯最新的 TestFlight 建置，送出商店資訊頁，並把每個版本交給 App Review。Apple 會分開審查 iOS 和 macOS，所以其中一個可能先發布。指令執行前不會詢問：如果由代理程式替你工作，請讓它在執行這個指令之前等待你的明確指示。',
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        '版本在等待審查或審查期間，其建置和螢幕截圖會維持原樣；兩個平台共用的名稱、副標題、隱私權政策網址、類別和年齡分級也一樣。請讓伺服器持續運作，不要更動示範帳號及其內容。',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        '如要撤回，請在 App Store Connect 的側邊欄選擇 **App Review**，再選擇該次送審，然後選擇 **Cancel Submission**。之後再次發布時，審查會重新開始。',
    "After Apple's answer": '收到 Apple 的回覆之後',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**通過**：版本會自動發布，或在你按一下 **Release This Version** 後發布。在所有國家或地區顯示可能需要一天。之後請停用示範帳號的固定驗證碼，並把商店連結放到你的網站上。',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**被退回，但審查人員漏看了某些內容**：在 App Review 頁面使用 **Reply to App Review** 回覆。說明應該點一下哪裡，或附上螢幕錄影。這不需要新的建置。',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**因文字或圖片被退回**：取消送審，修正檔案，然後重新執行 `crossbind release app-store`。',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**因應用程式的問題被退回**：修正問題，取消送審，上傳新的建置並試用，然後重新發布。版本號碼可以不變：每次上傳都會使用下一個建置編號。',
};
