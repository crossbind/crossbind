// The guide's "Your first App Store release" page (src/guide/pages/first-app-store-release.js) in Turkish, keyed by its
// English.
export default {
    'Your first App Store release': 'İlk App Store sürümünüz',
    'Take a new iOS or macOS app from its first upload to App Review: what to decide first, what crossbind sends, what you answer yourself and what a reviewer needs.':
        "Yeni bir iOS ya da macOS uygulamasını ilk yüklemesinden App Review'a kadar götürün: önce neye karar vereceğiniz, crossbind'in neyi gönderdiği, neyi sizin yanıtladığınız ve inceleyen kişiye ne gerektiği.",
    'A first release has steps no later one has, and some of them only you can do, in App Store Connect. This page puts them in order. The [App Store](/guide/app-store/) page has each command, file and limit.':
        "İlk sürümde, sonrakilerde olmayan adımlar vardır ve bazılarını yalnızca siz, App Store Connect'te yapabilirsiniz. Bu sayfa onları sıraya koyar. Her komut, dosya ve sınır [App Store](/guide/app-store/) sayfasındadır.",
    Step: 'Adım',
    'Who does it': 'Kim yapar',
    '[Decide what stays](#decide): the app ID and the name':
        '[Kalıcı olanlara karar verin](#decide): uygulama kimliği ve ad',
    You: 'Siz',
    '[Upload a build](#upload) and create the app in App Store Connect':
        "[Bir derleme yükleyin](#upload) ve uygulamayı App Store Connect'te oluşturun",
    'crossbind uploads, you fill in one form': 'crossbind yükler, siz bir form doldurursunuz',
    '[Write the store page](#store-page)': '[Mağaza sayfasını yazın](#store-page)',
    'You write files, crossbind sends them': 'Siz dosyaları yazarsınız, crossbind gönderir',
    "[Answer App Store Connect's questions](#questions): price, privacy, rights":
        "[App Store Connect'in sorularını yanıtlayın](#questions): fiyat, gizlilik, haklar",
    'You, on its site': "Siz, Apple'ın sitesinde",
    '[Prepare App Review](#review): a demo account, notes, a recording':
        "[App Review'a hazırlanın](#review): deneme hesabı, notlar, ekran kaydı",
    '[Try the TestFlight build](#try) as the reviewer will':
        '[TestFlight derlemesini](#try) inceleyen kişi gibi deneyin',
    'You, on a real device': 'Siz, gerçek bir cihazda',
    '[Submit](#submit)': '[Gönderin](#submit)',
    'crossbind, when you run the command': 'crossbind, siz komutu çalıştırınca',
    'Decide what stays': 'Kalıcı olanlara karar verin',
    '**The app ID**, `app({ id })`. App Store Connect keeps it for good. Sign in with Apple and the links that open your app are tied to it too, so settle it before you set those up. Use a domain you own, reversed: `com.example.myapp`.':
        '**Uygulama kimliği**, `app({ id })`. App Store Connect onu kalıcı olarak tutar. Sign in with Apple ve uygulamanızı açan bağlantılar da ona bağlıdır; bu yüzden onları kurmadan önce kesinleştirin. Sahibi olduğunuz bir alan adını tersten yazın: `com.example.myapp`.',
    '**The name in the store**, at most 30 characters. No other app may have it in the same language.':
        '**Mağazadaki ad**, en fazla 30 karakter. Aynı dilde başka hiçbir uygulama bu adı taşıyamaz.',
    '**The name under the icon**, `app({ name })`. iOS shortens one that does not fit, and may drop its space. Look at it on a phone.':
        '**Simgenin altındaki ad**, `app({ name })`. iOS sığmayan bir adı kısaltır ve boşluğunu atabilir. Bir telefonda nasıl göründüğüne bakın.',
    'Then check the app against the [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/). Start with these four:':
        'Sonra uygulamayı [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) kurallarıyla karşılaştırın. Şu dördüyle başlayın:',
    'The app is finished: no demo, no beta, no placeholder text, no dead link (2.1, 2.2).':
        'Uygulama bitmiştir: demo ya da beta değildir, yer tutucu metin ve ölü bağlantı içermez (2.1, 2.2).',
    'An app that lets people create an account lets them delete it too, inside the app (5.1.1).':
        'Hesap oluşturmaya izin veren bir uygulama, hesabı uygulamanın içinden silmeye de izin verir (5.1.1).',
    "An app that signs people in with Google or another company's account also offers a login that lets them hide their email address, such as Sign in with Apple (4.8).":
        "Google'ın ya da başka bir şirketin hesabıyla oturum açtıran bir uygulama, Sign in with Apple gibi e-posta adresini gizlemeye izin veren bir oturum açma yöntemi de sunar (4.8).",
    'The privacy policy is linked in the app as well as on its store page (5.1.1).':
        'Gizlilik politikasının bağlantısı mağaza sayfasında olduğu gibi uygulamanın içinde de vardır (5.1.1).',
    'Upload a build and create the app': 'Bir derleme yükleyin ve uygulamayı oluşturun',
    'Upload first, as the upload registers the app ID with Apple, and the form for a new app lists only registered ones:':
        "Önce yükleyin; çünkü uygulama kimliğini Apple'a yükleme kaydeder ve yeni uygulama formu yalnızca kayıtlı kimlikleri listeler:",
    'Run it in a terminal. It stops at the missing app and opens App Store Connect. Choose **Apps › + › New App**, tick iOS, and macOS if the app goes there too, and pick your app ID as the bundle ID. The SKU is a name for your own records, which nobody else sees: the app ID will do. Then press Enter in the terminal, and the upload goes on without building again.':
        "Komutu bir terminalde çalıştırın. Uygulama olmadığı için durur ve App Store Connect'i açar. **Apps › + › New App** yolunu izleyin, iOS'u ve uygulama oraya da gidecekse macOS'u işaretleyin, bundle ID olarak uygulama kimliğinizi seçin. SKU, kendi kayıtlarınız için bir addır ve onu başka kimse görmez: uygulama kimliği yeterlidir. Sonra terminalde Enter'a basın; yükleme yeniden derlemeden devam eder.",
    'Write the store page': 'Mağaza sayfasını yazın',
    'The page is a folder of files in your project, `store/app-store` ([its files](/guide/app-store/#listing)). A first release needs a description, keywords, a support address, a privacy policy address, a category, the age rating, a copyright line and screenshots.':
        'Mağaza sayfası, projenizdeki bir dosya klasörüdür: `store/app-store` ([dosyaları](/guide/app-store/#listing)). İlk sürüm için bir açıklama, anahtar kelimeler, bir destek adresi, bir gizlilik politikası adresi, bir kategori, yaş derecelendirmesi, bir telif satırı ve ekran görüntüleri gerekir.',
    "**Screenshots**: one set for the large iPhone (`APP_IPHONE_67`), one for the 13-inch iPad (`APP_IPAD_PRO_3GEN_129`) and one for the Mac (`APP_DESKTOP`). App Store Connect scales the iPhone's down for smaller ones: their tabs show the pictures faded, with 0 of 10, and that is fine. Show the app in use.":
        "**Ekran görüntüleri**: büyük iPhone (`APP_IPHONE_67`), 13 inç iPad (`APP_IPAD_PRO_3GEN_129`) ve Mac (`APP_DESKTOP`) için birer set. App Store Connect, iPhone setini daha küçük iPhone'lar için küçültür: onların sekmelerinde görseller soluk durur ve 0 of 10 yazar; bu normaldir. Uygulamayı kullanılırken gösterin.",
    '**Copyright**: the year and the person or company that owns the app, as `2026 Example Ltd.` Apple adds the © sign.':
        '**Telif satırı**: yıl ve uygulamanın sahibi olan kişi ya da şirket, örneğin `2026 Example Ltd.` © işaretini Apple ekler.',
    'Then look at the page in App Store Connect. Change what you do not like in the files and send again: the next send replaces what you type there. The icon shows once a build is attached, which the release does.':
        "Sonra sayfaya App Store Connect'te bakın. Beğenmediğinizi dosyalarda değiştirip yeniden gönderin: sonraki gönderim, oraya yazdıklarınızın yerine geçer. Simge, sayfaya bir derleme bağlanınca görünür; bunu da yayınlama komutu yapar.",
    "Answer App Store Connect's questions": "App Store Connect'in sorularını yanıtlayın",
    'Apple takes these on its site alone. crossbind cannot see all of them, so go through the list yourself:':
        'Apple bunları yalnızca kendi sitesinde alır. crossbind hepsini göremez; bu yüzden listeyi kendiniz gözden geçirin:',
    '**Pricing and Availability**: the price, 0 for a free app, and the countries.':
        '**Pricing and Availability**: fiyat (ücretsiz uygulama için 0) ve ülkeler.',
    '**App Privacy**: each kind of data that the app, your server and the code you use collect. Then press **Publish**: answers that are only saved do not count.':
        '**App Privacy**: uygulamanın, sunucunuzun ve kullandığınız kodun topladığı her veri türü. Sonra **Publish** düğmesine basın: yalnızca kaydedilmiş yanıtlar sayılmaz.',
    "**App Information › Content Rights**: whether the app has or shows other people's content, and that you may use it.":
        '**App Information › Content Rights**: uygulamanın başkalarına ait içerik taşıyıp taşımadığı ya da gösterip göstermediği ve onu kullanma hakkınız olduğu.',
    "**Business**: the agreements Apple asks you to accept, and whether you are a trader under European Union law. A trader's address, phone and email show on the store page there.":
        "**Business**: Apple'ın kabul etmenizi istediği sözleşmeler ve Avrupa Birliği hukukuna göre ticari satıcı (trader) olup olmadığınız. Ticari satıcının adresi, telefonu ve e-postası oradaki mağaza sayfasında görünür.",
    "**App Compliance**: for China mainland, whether the app makes content with AI or needs a security assessment. An open answer holds the app back there alone ([Apple's page](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).":
        "**App Compliance**: Çin anakarası için, uygulamanın yapay zekâyla içerik üretip üretmediği ve güvenlik değerlendirmesi gerektirip gerektirmediği. Açık kalan bir yanıt uygulamayı yalnızca orada bekletir ([Apple'ın sayfası](https://developer.apple.com/help/app-store-connect/manage-compliance-information/view-china-mainland-compliance-information)).",
    "**App Store Version Release**, on the version's own page: whether an approved version goes out by itself or waits for you. By itself means that nobody asks you again.":
        '**App Store Version Release**, sürümün kendi sayfasında: onaylanan sürümün kendiliğinden mi yayınlanacağı, yoksa sizi mi bekleyeceği. Kendiliğinden yayınlanırsa size bir daha sorulmaz.',
    'Prepare App Review': "App Review'a hazırlanın",
    'A person at Apple opens the app with nothing but what you send. Apple rejects a submission that leaves something out ([its list](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Everything goes in `store/app-store/review_information/`:':
        "Apple'daki bir kişi uygulamayı, elinde yalnızca sizin gönderdiklerinizle açar. Apple eksik bırakılan gönderimleri reddeder ([Apple'ın listesi](https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review)). Hepsi `store/app-store/review_information/` klasörüne girer:",
    '**Your contact details**, in `private.json`: name, phone and email. Keep this file out of Git.':
        "**İletişim bilgileriniz**, `private.json` dosyasında: ad, telefon ve e-posta. Bu dosyayı Git'e koymayın.",
    '**A demo account**, in `private.json` too, if the app has a login. It has to work every time, on several devices, until the review ends. A code sent by email or text message never reaches the reviewer, so give this one account a fixed code, and keep nothing of value in it.':
        "**Bir deneme hesabı**, uygulamada oturum açılıyorsa, yine `private.json` dosyasında. İnceleme bitene kadar her seferinde ve birden çok cihazda çalışmalıdır. E-postayla ya da SMS'le giden bir kod inceleyen kişiye ulaşmaz; bu yüzden yalnızca bu hesaba sabit bir kod verin ve içinde değerli bir şey tutmayın.",
    '**Something to look at**: put sample content in that account, enough to reach every feature and every permission the app asks for.':
        '**Bakılacak bir şey**: bu hesaba örnek içerik koyun; her özelliğe ve uygulamanın istediği her izne ulaşmaya yetsin.',
    '**Notes**, in `notes.txt`: what the app is, how to sign in, where each permission is asked for, which services it uses and what you tested it on.':
        '**Notlar**, `notes.txt` dosyasında: uygulamanın ne olduğu, nasıl oturum açıldığı, her iznin nerede istendiği, hangi hizmetleri kullandığı ve onu nelerde denediğiniz.',
    '**A screen recording**, in `attachments/`: a minute that shows the main use and the permissions, one for iOS and one for macOS. Apple requires a video only of an app that needs other hardware, filmed with a camera. For any other app a recording helps where the main use takes more than opening it. Check it for your own location, messages and notifications.':
        '**Bir ekran kaydı**, `attachments/` klasöründe: asıl kullanımı ve izinleri gösteren bir dakika; biri iOS, biri macOS için. Apple videoyu yalnızca başka bir donanım gerektiren uygulamalar için zorunlu tutar ve onun kamerayla çekilmesini ister. Diğer uygulamalarda ekran kaydı, asıl kullanım uygulamayı açmaktan fazlasını gerektiriyorsa işe yarar. Kayıtta kendi konumunuz, mesajlarınız ve bildirimleriniz görünüyor mu, bakın.',
    '`crossbind store app-store --send` sends these too. Where the iOS and macOS apps differ, give each [its own notes and files](/reference/app/stores/#store-metadata-files).':
        '`crossbind store app-store --send` bunları da gönderir. iOS ve macOS uygulamaları farklıysa her birine [kendi notlarını ve dosyalarını](/reference/app/stores/#store-metadata-files) verin.',
    'Try the TestFlight build': 'TestFlight derlemesini deneyin',
    'The build TestFlight has is the one the reviewer gets. Install it on a real device, not a simulator, and follow your own notes line by line:':
        "İnceleyen kişi, TestFlight'taki derlemenin aynısını alır. Onu simülatöre değil, gerçek bir cihaza kurun ve kendi notlarınızı satır satır izleyin:",
    'Sign out, then sign in with the demo account.': 'Oturumu kapatın, sonra deneme hesabıyla açın.',
    'Create a new account, and delete it.': 'Yeni bir hesap oluşturun ve silin.',
    'Allow each permission, then refuse it: the app says what is missing and goes on.':
        'Her izni önce verin, sonra reddedin: uygulama neyin eksik olduğunu söyler ve çalışmaya devam eder.',
    'Open every link of the store page and of the app.': 'Mağaza sayfasındaki ve uygulamadaki her bağlantıyı açın.',
    'A fault you find here costs you an upload. The same fault costs a rejection once the reviewer finds it.':
        'Burada bulduğunuz bir hata size bir yüklemeye mal olur. Aynı hatayı inceleyen kişi bulursa uygulama reddedilir.',
    Submit: 'Gönderin',
    'This attaches the newest TestFlight build, sends the page and hands each version to App Review. Apple reviews iOS and macOS apart, so one may go out before the other. It asks nothing first: when an agent works for you, have it wait for your word before this command.':
        "Bu komut en yeni TestFlight derlemesini bağlar, sayfayı gönderir ve her sürümü App Review'a verir. Apple iOS ve macOS'u ayrı ayrı inceler; bu yüzden biri diğerinden önce yayınlanabilir. Komut önce bir şey sormaz: sizin için bir ajan çalışıyorsa, bu komuttan önce sizin sözünüzü beklemesini isteyin.",
    'While a version waits or is in review, its build and its screenshots stay as they are, and so do the name, the subtitle, the privacy policy address, the categories and the age rating, which both platforms share. Keep your server up, and leave the demo account and its content alone.':
        'Bir sürüm beklerken ya da incelenirken derlemesi ve ekran görüntüleri olduğu gibi kalır; iki platformun paylaştığı ad, alt başlık, gizlilik politikası adresi, kategoriler ve yaş derecelendirmesi de öyle. Sunucunuzu açık tutun, deneme hesabına ve içeriğine dokunmayın.',
    "To take it back, choose **App Review** in App Store Connect's sidebar, then the submission, then **Cancel Submission**. A later release starts the review over.":
        "Geri çekmek için App Store Connect'in kenar çubuğunda **App Review**'u, ardından gönderimi, sonra **Cancel Submission**'ı seçin. Sonraki bir yayınlama incelemeyi baştan başlatır.",
    "After Apple's answer": 'Apple yanıtladıktan sonra',
    '**Approved**: the version goes out by itself, or once you press **Release This Version**. Allow a day for it to show in every country. Then turn off the fixed code of the demo account, and put the store link on your site.':
        '**Onaylandı**: sürüm kendiliğinden ya da siz **Release This Version** düğmesine basınca yayınlanır. Her ülkede görünmesi için bir gün tanıyın. Sonra deneme hesabının sabit kodunu kapatın ve mağaza bağlantısını sitenize koyun.',
    '**Rejected, and the reviewer missed something**: answer with **Reply to App Review**, on the App Review page. Say where to tap, or attach a recording. This needs no new build.':
        '**Reddedildi, çünkü inceleyen kişi bir şeyi gözden kaçırdı**: App Review sayfasında **Reply to App Review** ile yanıt verin. Nereye dokunulacağını yazın ya da bir ekran kaydı ekleyin. Bunun için yeni bir derleme gerekmez.',
    '**Rejected, and the text or a picture is at fault**: cancel the submission, correct the files and run `crossbind release app-store` again.':
        '**Reddedildi, çünkü bir metin ya da görsel hatalı**: gönderimi iptal edin, dosyaları düzeltin ve `crossbind release app-store` komutunu yeniden çalıştırın.',
    '**Rejected, and the app is at fault**: correct it, cancel the submission, upload a new build, try it, and release again. The version number may stay: each upload takes the next build number.':
        '**Reddedildi, çünkü uygulama hatalı**: hatayı düzeltin, gönderimi iptal edin, yeni bir derleme yükleyin, deneyin ve yeniden yayınlayın. Sürüm numarası aynı kalabilir: her yükleme bir sonraki derleme numarasını alır.',
};
