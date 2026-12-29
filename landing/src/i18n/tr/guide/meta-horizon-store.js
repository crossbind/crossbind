// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Turkish, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        "Bir Quest uygulamasını Meta Horizon Store'da yayınlayın: kuruluşunuzun doğrulanmasından ve özel bir test kanalından Meta'nın incelemesine kadar.",
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        "`crossbind upload meta-horizon-store -p android`, uygulamanın APK'sını derler ve Meta Horizon Store'un özel bir test kanalına koyar. `crossbind release meta-horizon-store -p android`, test edilen derlemeyi yeniden derlemeden mağazanın kendi kanalına kopyalar. Meta, yeni bir uygulamayı herkese çıkmadan önce inceler.",
    'What it needs': 'Neler gerekir',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'Mağazanın uzantısı: `crossbind add @crossbind/extension-meta-horizon-store` onu kurar ve listeler. Pencerede açılan bir uygulama [`quest()`](/guide/virtual-reality/#quest) uzantısını da ister.',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        "[Meta'nın panelinde](https://developers.meta.com/vr/manage/) bir uygulama. App ID'si **Development › API** altındadır.",
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        "[Meta'nın `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/) programı; derlemeyi o gönderir.",
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Bir [yayın anahtarı](/guide/google-play/#upload-key). Anahtarın ve parolasının bir kopyasını saklayın: Meta her güncellemeyi yalnızca [ilk derlemenin anahtarıyla imzalanmış](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) olarak kabul eder.',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup`, uygulamanın kimler için olduğunu söyler: `TEENS_AND_ADULTS`, `MIXED_AGES` ya da `CHILDREN`. Program `PATH` üzerinde değilse yerini belirtin:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store`, yapılacak ne kaldığını ve her kanalda şu an ne olduğunu istediğiniz zaman listeler.',
    'Verifying your organization': 'Kuruluşunuzu doğrulamak',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta, [doğrulamadığı bir kuruluşun](https://developers.meta.com/vr/resources/publish-organization-verification/) uygulamasını yayınlamaz; bu yüzden buradan başlayın. Kayıtlı bir işletmeniz yoksa panel sorduğunda **No / I'm not sure** yanıtını verin. Ardından [yönetici doğrulaması](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) kendi fotoğraflı kimliğinizi denetler:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Meta hesabınızdaki ad ve doğum tarihi kimliğinizdekiyle aynı olmalıdır. Önce bunları düzeltin: tarih, aralarında birer hafta olmak üzere toplam dört kez değiştirilebilir.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Kimliğin kendisini (pasaport, sürücü belgesi ya da kimlik kartı) ve kameralı bir telefonu hazır bulundurun.',
    'The token': 'Belirteç',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        "Meta, derlemeleri hesabınızın belirteciyle alır. Panelde **Account › Account settings › Get Oculus platform utility token** altında bir tane oluşturun. Terminaldeki ilk yükleme onu sorar, sistemin anahtar zinciri de saklar; `crossbind config delete META_HORIZON_STORE_TOKEN` onu kaldırır. Meta'nın programı belirteci komut satırından alır; program çalışırken makinenin diğer kullanıcıları onu orada görebilir.",
    'Testing on a headset': 'Gözlükte test etmek',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Bir yüklemenin derlemeyi koyduğu test kanalı: `alpha`, `beta`, `rc` ya da kendi kanallarınızdan biri.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        '`store/meta-horizon-store/release_notes.txt` içindeki metin, sürüm notları olarak derlemeyle birlikte gider. Ardından:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'Panelde **Release Channels** altında test kullanıcılarınızı e-postayla davet edin. Kendi hesabınızı da davet edip daveti kabul edin: Meta, uygulamanın sahibi olsanız bile bir kanalı yalnızca üyelerine listeler ve bir yayının o kanaldaki derlemeleri görmesi gerekir.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        "Meta'nın derlemeyi denetlemesini bekleyin. Sonuçlar, paneldeki derleme sayfasındadır.",
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Uygulamayı gözlüğe `crossbind app open` koyduysa kaldırın. O derlemenin anahtarı farklıdır, bu yüzden mağazadaki onun üzerine kurulmaz. Uygulamanın verileri de onunla birlikte silinir.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Uygulamayı davet edilen hesapla mağazadan kurun; her yerini hem kumandalarla hem ellerinizle deneyin.',
    "The app's page": 'Uygulamanın sayfası',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        "Meta sayfayı yalnızca panelinde, uygulamanın başvurusu altında alır; crossbind onun hiçbir parçasını göndermez. Ad 40, kısa açıklama 500, uzun açıklama 1500 karakter alır. Şu görselleri PNG olarak hazırlayın ([Meta'nın kuralları](https://developers.meta.com/vr/resources/asset-guidelines/)):",
    'Store image': 'Mağaza görseli',
    Pixels: 'Piksel',
    'Hero cover': 'Hero kapak',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Yatay kapak',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Kare kapak',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Dikey kapak',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Simge',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, saydam',
    'at most 9000 × 1440': 'en fazla 9000 × 1440',
    'Five screenshots': 'Beş ekran görüntüsü',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Kapaklar, uygulamanın adını kenarlardan uzakta taşır. Ekran görüntüleri uygulamanın beş farklı sahnesini, eklenmiş yazı ya da çerçeve olmadan, olduğu gibi gösterir. Başvurunun iki parçası daha vardır:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        "**Yaş derecelendirmesi**: Başka bir mağazanın derecelendirdiği bir uygulama, içeriği ve özellikleri aynıysa [aynı IARC sertifikasını kullanabilir](https://developers.meta.com/vr/policy/app-policies/). Play Console, numarasını **App content › Content rating** altında gösterir. Sertifikanız yoksa panel, IARC'ın ücretsiz anketini açar.",
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        "**Veri kullanımı**: [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/) yalnızca Meta'nın Platform SDK'sıyla kullanıcı verisi alan bir uygulamaya gerekir.",
    "Meta's review": "Meta'nın incelemesi",
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review**, Production kanalında bir derleme olana kadar kapalı kalır. Test kullanıcılarınızdaki derlemeyi oraya kopyalayın:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Yeni bir uygulamada [henüz hiçbir şey yayınlanmaz](https://developers.meta.com/vr/resources/publish-release-channels/). Önce başvurunun kalanını doldurun:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Panelin listelediği her iznin (kamera, mikrofon ya da konum gibi) uygulamaya neden gerektiği. İzni kullanan özelliğin adını verin.',
    'Whether the app shows ads.': 'Uygulamanın reklam gösterip göstermediği.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Oturum açılan bir uygulama için, içinde bakılacak bir şeyler olan bir test hesabı. İnceleme yapan kişi silebileceği için yalnızca inceleme için bir hesap açın.',
    "A contact address you read: Meta's questions go there.":
        "Okuduğunuz bir iletişim adresi: Meta'nın soruları oraya gelir.",
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Sonra uygulamanın çıkmasını istediğiniz günden [en az iki hafta önce](https://developers.meta.com/vr/resources/publish-submit/) **Submit for Review** düğmesine basın. Yayın tarihini, Meta uygulamayı onayladıktan sonra seçersiniz.',
    Updates: 'Güncellemeler',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Meta uygulamayı onayladıktan sonra `crossbind release meta-horizon-store`, test edilen en yeni derlemeyi herkese aynı anda sunar. Kullanıcıların bir bölümüyle başlamak için panelde [kademeli yayın](https://developers.meta.com/vr/resources/publish-phased-releases/) ayarlayın: komut `--rollout` almaz.',
    'From CI': "CI'dan",
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        "CI hiçbir şey sormaz, bu yüzden belirteci `CROSSBIND_META_HORIZON_STORE_TOKEN` adlı gizli değişkenden alır. Meta'nın programı orada `PATH` üzerinde olmalıdır. Yayın anahtarı, [Google Play](/guide/google-play/#ci) için olduğu gibi verilir. Meta, Linux programını deneysel olarak niteler.",
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Bu yayıncı [meta-horizon-store](/extensions/meta-horizon-store/) uzantısıdır; aynı adı taşıyan kendi uzantınız onun yerini alır ([Uzantılar](/guide/using-extensions/#replace)). Tam referans: [Mağazalar](/reference/app/stores/).',
};
