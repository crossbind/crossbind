// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        '在 Meta Horizon Store 發布 Quest 應用程式：從驗證你的組織、使用非公開測試頻道，到通過 Meta 的審查。',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` 會建置應用程式的 APK，並把它放到 Meta Horizon Store 的非公開測試頻道。`crossbind release meta-horizon-store -p android` 會把測試過的組建複製到商店自己的頻道，不需要重新建置。新的應用程式在提供給所有人之前，會由 Meta 審查。',
    'What it needs': '需要的條件',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        '商店的擴充功能：`crossbind add @crossbind/extension-meta-horizon-store` 會安裝並列出它。在視窗中執行的應用程式還需要 [`quest()`](/guide/virtual-reality/#quest)。',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        '[Meta 主控台](https://developers.meta.com/vr/manage/)中的一個應用程式。它的 App ID 位於 **Development › API**。',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[Meta 的 `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)，也就是送出組建的程式。',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        '一把[發布金鑰](/guide/google-play/#upload-key)。請保存它和密碼的副本：Meta 只接受[以第一個組建的金鑰簽署](https://developers.meta.com/vr/resources/publish-mobile-app-signing/)的更新。',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` 說明應用程式適合哪些人：`TEENS_AND_ADULTS`、`MIXED_AGES` 或 `CHILDREN`。如果該程式不在 `PATH` 中，請指出它的位置：',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` 可以隨時列出還有哪些事要做，以及每個頻道目前的內容。',
    'Verifying your organization': '驗證你的組織',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta 不會發布[未經其驗證的組織](https://developers.meta.com/vr/resources/publish-organization-verification/)的應用程式，所以請從這裡開始。如果你沒有登記的公司，在主控台詢問時回答 **No / I'm not sure**。接著的[管理員驗證](https://developers.meta.com/vr/resources/publish-organization-verification-admin/)會檢查你本人附照片的身分證件：",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        '你的 Meta 帳號中的姓名和出生日期必須與證件相符。請先更正：出生日期總共只能變更四次，每次間隔一週。',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        '準備好證件正本（護照、駕照或身分證），以及一支有相機的手機。',
    'The token': '權杖',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta 憑你帳號的權杖接收組建。在主控台的 **Account › Account settings › Get Oculus platform utility token** 下建立一個。在終端機中第一次上傳時會詢問它，並由系統鑰匙圈保存；`crossbind config delete META_HORIZON_STORE_TOKEN` 會將它移除。Meta 的程式在命令列上接收權杖，執行期間這台機器的其他使用者可以看到它。',
    'Testing on a headset': '在頭戴裝置上測試',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        '上傳放置組建的測試頻道：`alpha`、`beta`、`rc` 或你自己的頻道。',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        '`store/meta-horizon-store/release_notes.txt` 中的文字會作為版本資訊隨組建一起送出。接著：',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        '在主控台的 **Release Channels** 下，以電子郵件邀請測試人員。也要邀請你自己的帳號並接受邀請：即使應用程式是你的，Meta 也只向頻道的成員顯示該頻道，而發布需要能看到其中的組建。',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        '等候 Meta 檢查完組建。結果會顯示在主控台中該組建的頁面上。',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        '如果頭戴裝置上的應用程式是用 `crossbind app open` 安裝的，請將它移除。那個組建使用另一把金鑰，所以商店的組建無法覆蓋安裝。應用程式的資料也會一併刪除。',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        '用受邀的帳號從商店安裝應用程式，並用控制器和雙手把所有功能都試一遍。',
    "The app's page": '應用程式的頁面',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta 只在自己的主控台中、在應用程式的送審內容裡接收頁面，因此 crossbind 不會送出其中的任何內容。名稱最多 40 個字元，簡短說明 500 個，完整說明 1500 個。請準備以下 PNG 圖片（[Meta 的規則](https://developers.meta.com/vr/resources/asset-guidelines/)）：',
    'Store image': '商店圖片',
    Pixels: '像素',
    'Hero cover': '主視覺封面',
    '3000 × 900': '3000 × 900',
    'Landscape cover': '橫式封面',
    '2560 × 1440': '2560 × 1440',
    'Square cover': '方形封面',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': '直式封面',
    '1008 × 1440': '1008 × 1440',
    Icon: '圖示',
    '512 × 512': '512 × 512',
    'Logo, transparent': '標誌，透明背景',
    'at most 9000 × 1440': '最大 9000 × 1440',
    'Five screenshots': '五張螢幕截圖',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        '封面上要有應用程式的名稱，並與邊緣保持距離。螢幕截圖如實呈現應用程式的五個不同場景，不加上文字或外框。送審內容還有兩個部分：',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**年齡分級**：如果內容和功能相同，已由其他商店分級的應用程式可以[使用同一份 IARC 證書](https://developers.meta.com/vr/policy/app-policies/)。Play Console 在 **App content › Content rating** 下顯示證書編號。如果沒有證書，主控台會開啟 IARC 的免費問卷。',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**資料使用**：只有透過 Meta 的 Platform SDK 取得使用者資料的應用程式才需要 [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/)。',
    "Meta's review": 'Meta 的審查',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '在 Production 頻道有組建之前，**Submit for Review** 會一直停用。把測試人員手上的組建複製過去：',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        '對於新的應用程式，[此時還不會發布任何內容](https://developers.meta.com/vr/resources/publish-release-channels/)。請先填寫送審內容的其餘部分：',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        '應用程式為什麼需要主控台列出的每項權限，例如相機、麥克風或位置。請寫出使用該權限的功能。',
    'Whether the app shows ads.': '應用程式是否顯示廣告。',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        '如果應用程式需要登入，請提供一個裡面有內容可看的測試帳號。請專為審查建立，因為審查人員可能會刪除它。',
    "A contact address you read: Meta's questions go there.": '一個你會查看的聯絡地址：Meta 的問題會寄到那裡。',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        '然後在你希望應用程式上架的日期之前[至少兩週](https://developers.meta.com/vr/resources/publish-submit/)，按下 **Submit for Review**。Meta 核准應用程式之後，由你設定發布日期。',
    Updates: '更新',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Meta 核准應用程式之後，`crossbind release meta-horizon-store` 會把測試過的最新組建一次提供給所有人。想先提供給一部分使用者，請在主控台設定[分階段發布](https://developers.meta.com/vr/resources/publish-phased-releases/)：這個命令不接受 `--rollout`。',
    'From CI': '在 CI 中',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI 不會詢問任何內容，因此它從機密變數 `CROSSBIND_META_HORIZON_STORE_TOKEN` 取得權杖。Meta 的程式必須在 CI 的 `PATH` 中。發布金鑰的提供方式與 [Google Play](/guide/google-play/#ci) 相同。Meta 稱其 Linux 程式為實驗性程式。',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        '這個發布器就是 [meta-horizon-store](/extensions/meta-horizon-store/) 擴充功能；你自己的同名擴充功能會取代它（[擴充功能](/guide/using-extensions/#replace)）。完整參考：[應用程式商店](/reference/app/stores/)。',
};
