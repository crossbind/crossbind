// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Turkish, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        "Bir Linux uygulamasını tek komutla Snap Store'da önce test kullanıcılarına, sonra herkese yayınlayın; mağaza sayfası da dosyalarda dursun.",
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        "`crossbind upload snap-store -p linux`, Linux uygulamasının x64 ve arm64 snap'lerini derler ve bir Snap Store kanalının test kullanıcılarına sunar; başka bir kanal belirtmezseniz bu `edge` kanalıdır. Ardından `crossbind release snap-store -p linux` onları herkese yayınlar.",
    'What it needs': 'Neler gerekir',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'İki uzantı birden: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` onları kurar ve listeler.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        "Snap'in [Store'un sayfasında](https://dashboard.snapcraft.io/register-snap/) hesabınıza kaydedilmiş adı. Bu, `crossbind.config.js` içindeki `name` değeridir; küçük harfle yazılır, her alt çizgi ve nokta kısa çizgi olur.",
    'A [sign-in](#sign-in) to that account.': 'O hesapla [oturum açmak](#sign-in).',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Yükleme bunların hepsini derlemeden önce denetler; `crossbind store snap-store` ise her kanalda şu an ne olduğuyla birlikte bunları istediğiniz zaman listeler.',
    'Signing in': 'Oturum açmak',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        "Snap Store yüklemeleri bir Ubuntu One hesabından alır. Terminaldeki ilk yükleme, tarayıcınızda Ubuntu One'ın kendi sayfasında oturumunuzu açar; crossbind parolanızı hiç görmez. Tarayıcının aynı makinede çalışması gerekir. Bir yıl geçerli olan oturumu sistemin anahtar zinciri saklar; `crossbind config delete SNAP_STORE_CREDENTIALS` onu kaldırır.",
    'Channels and rollouts': 'Kanallar ve kademeli yayın',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        "Bir yüklemenin snap'leri koyduğu test kanalı: `edge`, `beta` ya da `candidate`. `1.2.3-beta.1` gibi bir ön sürüm yalnızca `edge` ve `beta` kanallarına gider.",
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        "Test kullanıcıları uygulamayı `sudo snap install <name> --edge` ile alır. Store her snap'i denetler; ilk snap'e ve yeni bir izin isteyene bir insan da bakabilir. Bu durumda yükleme bunu söyler ve snap, onaylanınca kanalına çıkar.",
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        "`crossbind release snap-store`, derleme yapmadan önce [sayfayı](#page) gönderir, sonra test kanallarındaki en yeni snap'leri `stable` kanalına koyar. `--rollout 10` onları önce cihazların bu yüzdesine verir; daha yüksek bir `--rollout` ile ya da onsuz yapılan bir yayın oranı yükseltir.",
    "The app's page": 'Uygulamanın sayfası',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'İlk snap; başlığını, özetini ve açıklamasını sayfaya taşır. Bir yayın ya da `crossbind store snap-store --send`, sayfada simge yoksa uygulamanınkini ekler. Gerisi `store/snap-store` içindedir ve tek dildedir, çünkü Snap Store bir sayfayı tek dilde gösterir:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        "`crossbind store snap-store --send`, Store'daki sayfadan farklı olanı gönderir; bir yayın da bunu yapar. Klasörün dışarıda bıraktığı şey Store'da nasılsa öyle kalır. Görseller PNG ya da JPEG'dir; Store'un reddedeceği bir görsel, hiçbir şey gitmeden komutu durdurur.",
    Permissions: 'İzinler',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        "Bir snap'in kamerasını ve mikrofonunu, [`snap()`](/extensions/snap/#permissions) sayfasında anlatıldığı gibi kullanıcı açar. Store'un inceleme ekibi, buna gerçekten ihtiyaç duyan bir uygulama için bunlardan birini baştan açabilir: [Store'un forumunda](https://forum.snapcraft.io/c/store-requests/19) isteyin.",
    'From CI': "CI'dan",
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        "CI hiçbir şey sormaz, bu yüzden oturumu `CROSSBIND_SNAP_STORE_CREDENTIALS` adlı gizli değişkenden alır. İçinde Canonical'ın snapcraft aracının şu komutla yazdırdığı şey bulunur:",
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        "Snap'ler crossbind'ın linux imajında derlenir, bu yüzden onları Docker'lı herhangi bir Linux çalıştırıcısı yükler. Bir yayın hiçbir şey derlemez ve her yerde çalışır.",
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Bu yayıncı [snap-store](/extensions/snap-store/) uzantısıdır; aynı adı taşıyan kendi uzantınız onun yerini alır ([Uzantılar](/guide/using-extensions/#replace)). Tam referans: [Mağazalar](/reference/app/stores/).',
};
