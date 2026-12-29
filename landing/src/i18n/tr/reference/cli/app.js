// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Turkish, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "crossbind Lab’de VR önizlemeleri",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "Hibrit sürümlerde **Pencerede aç** seçeneği `openxr.*` çağrılarını engeller. **VR ile aç** seçeneği bu çağrılara yalnızca doğrulanmış proje için ve önizlemesi açıkken izin verir. Proje `session.end()` sonrasında yeni bir oturum başlatabilir. VR’da Geri düğmesine bastıysanız yeniden izin vermek için projeyi Lab’den tekrar açın.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Lab’in algıladığı modu `window`, `vr` veya `hybrid` ile değiştirin.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Özel bir tarayıcı bağlantısı almak için `app preview --web --snapshot <id>` komutuna ekleyin. Alıcının `snapshots:read` izni olan kendi proje anahtarını kullanması gerekir. Tarayıcı çevrimdışı web derlemesini yalıtılmış bir alanda gösterir. Yerel simülatör için `--link` seçeneğini atlayın.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Oturum açmadan tarayıcıda native kontrolleri simüle etmek için `crossbind app preview --web` veya `crossbind app dev --web` komutunu çalıştırın. Komut web derlemesini 127.0.0.1 üzerinde sunar ve `--cloud` veya `--remove` ile kullanılamaz. Görünümü ve sistem özelliklerini `app dev` ile doğrulayın.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        '`crossbind cloud previews` listesinden güvendiğiniz bir derlemeyi `app preview --web` ile açın. Bunun için `snapshots:read` izni gerekir. Derleme çevrimdışı çalışmalı ve kök dizininde `index.html` bulunmalıdır. Komut derlemeyi bellekten, yeni bir yerel portta sunar. `--host` ve `--port` seçeneklerini kullanmayın.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        '`--snapshot` için iki kimliği de belirtin veya `CROSSBIND_WORKSPACE` ve `CROSSBIND_PROJECT` değişkenlerini ayarlayın.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        '`--stage-package` ile kaydettiğiniz dizini yeniden derlemeden yükleyin. Tek bir mağaza ve platform belirtin.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Test edilen son derlemenin numarası farklıysa `release` durur. Google Play mağaza sayfası değişikliklerini `store --send` ile ayrıca gönderin.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Bu derlemenin Google Play üretim kanalındaki veya App Store incelemesindeki durumunu `store` ile sorgulayın.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Bir uygulamayı geliştirme sırasında çalıştırın ya da bir önizleme paylaşın.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Bir uygulamayı geliştirme sırasında çalıştırın ya da bir önizleme paylaşın. [Uygulama uzantısını](/guide/apps/) kurun ve `output: 'app'` seçin. Linux, Windows ve Android derlemeleri varsayılan olarak Docker kullanır. Dağıtılabilir bir uygulamayı [crossbind build](/reference/cli/build/) ile derleyin.",
    Commands: 'Komutlar',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Sayfayı sunar, uygulamayı açar ve değişiklikleri izler. Başarısız bir yeniden derleme, çalışan son sürümü açık bırakır.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        "`crossbind build -p ios` ya da `-p android` komutunun yazdığı projeyi derler ve uygulamayı iOS Simulator'da, `-a device` ile bir iPhone ya da iPad'de veya bağlı Android cihazda, geliştirme sunucusu olmadan kendi sayfasıyla açar. Sayfanın konsolu terminalde görünür ve komut, uygulama kapanınca biter.",
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Bir önizlemeyi crossbind uygulamasında açmak için `crossbind app preview` çalıştırın. Bulut önizlemesi için `--cloud` kullanın.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Anahtar türlerini listeler. Bir anahtar üretmek için `crossbind key create <name>` kullanın.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Derler, paketler ve dosyaları seçilen mağazalara gönderir. Mağaza adlarını virgülle ayırarak listeleyin. Bir mağaza her dosya grubunu tek bir sürümle, tek bir çağrıda alır.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        "Bekleyen sürümü seçilen mağazalarda yayınlar. Mağazanın bir yayın eylemi sağlaması gerekir. `crossbind release app-store` en yeni TestFlight derlemesini App Review'a gönderir. `crossbind release microsoft-store` gönderimi sertifikasyona sunar.",
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Uygulamanın sayfası için tek bir platforma yönelik bir güncelleme derler ve imzalar. Kurulu uygulamalar onu `updater()` içindeki `pageUrl` adresinden alır.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        "`updater build` komutunun oluşturduğu güncellemeleri `updater()` içindeki `uploadTo` ile belirtilen bucket'a yükler.",
    'Prepare a store page. Use `--send` to submit it.':
        'Bir mağaza sayfası hazırlar. Göndermek için `--send` kullanın.',
    Options: 'Seçenekler',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Platformları virgülle ayırarak seçin. `host` bu makineyi seçer.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Bir ya da daha fazla çıktı seçin. Başka bir çıktı da aynı biçimi üretiyorsa uygulamayı seçmek için `-o app` kullanın.',
    'Choose architectures, such as `arm64` or `x64`.': 'Mimarileri seçin, örneğin `arm64` ya da `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Çıktı ikisini de destekliyorsa tek iş parçacıklı kod için `st`, çok iş parçacıklı kod için `mt` seçin.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        "Birden çok cihaz bağlıysa bağlı bir iPhone ya da iPad'i adıyla seçin. Fiziksel bir iOS cihazı için `-a device` kullanın.",
    'Choose the host for the development or preview server.': 'Geliştirme ya da önizleme sunucusunun adresini seçin.',
    'Choose its port.': 'Portunu seçin.',
    'Remove a preview.': 'Bir önizlemeyi kaldırın.',
    'Use crossbind cloud for a preview.': 'Önizleme için crossbind cloud kullanın.',
    'Select the Google Play track on upload, for example `internal`.':
        'Yüklemede Google Play kanalını seçin, örneğin `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        "Yüklemede test kanalını seçin: Snap Store'da `edge`, `beta` ya da `candidate`; Meta Horizon Store'da `alpha`, `beta`, `rc` ya da kendi kanallarınızdan biri.",
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Mağaza aşamalı kullanıma sunmayı destekliyorsa yayını sınırlayın. Örneğin `--rollout 10%`, yüzde onluk bir kullanıma sunma ister.',
    'Send the store page.': 'Mağaza sayfasını gönderin.',
    'Open an app that `app open` built earlier instead of building it again.':
        '`app open` komutunun daha önce derlediği bir uygulamayı yeniden derlemeden açın.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Bu uygulama kimliğini şart koşun. Uygulamanın kimliği farklıysa hiçbir şey kurulmaz ya da kaldırılmaz.',
    'Remove the app and its data before installing it.':
        'Uygulamayı kurmadan önce verileriyle birlikte kaldırın.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Uygulama açılınca uygulama kimliğini, cihazı ve uygulamanın yolunu bu dosyaya yazın.',
    'Page tool': 'Sayfa aracı',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind sayfa aracını proje kökündeki yapılandırma dosyalarına bakarak seçer. Birden fazla bulursa `page` değerini aracın adına ayarlayın, örneğin `page: 'webpack'`. Rspack ya da Rolldown'ı seçmek için onun yapılandırma dosyasını ekleyin.",
    Tool: 'Araç',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Özel bir betik için `page` değerini komuta ve argümanlarına ayarlayın; örneğin esbuild için `page: ['node', 'build.mjs']`, Bun için `page: ['bun', 'build.ts']`. Betikler, Rollup ve Rolldown için sayfayı crossbind kendisi sunar ve düzenlemelerde komutu yeniden çalıştırır.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Sayfa argümanlarını `--` sonrasında verin. Sayfa ve uygulama klasörleri çakışıyorsa crossbind.config.js içinde `outDir: 'release'` belirleyin ve sayfayı `dist` içinde tutun.",
};
