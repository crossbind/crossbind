export default {
    "Virtual reality": "Sanal gerçeklik",
    "Run a VR scene in a browser, a native app or Godot.":
        "Bir VR sahnesini tarayıcıda, native uygulamada veya Godot'ta çalıştırın.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Depo kökünden [Three.js örneğini](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) çalıştırın. Dalga başlatmak için bir çubuk seçin. JSX sürümü için `?view=react` ekleyin.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "[GitHub sürümünde]({release}) `Crossbind-Quest-Pico-Test.zip` (iki Android APK’sı) veya `Crossbind-VR.zip` (tüm örnekler) dosyasını arayın. APK’lar test anahtarlarıyla imzalanmıştır.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Sayfayı HTTPS üzerinden sunun. VR gözlüğünün tarayıcısında VR'ı doğrudan tıklama olayında başlatın. Masaüstünde gözlük yoksa önizlemeyi kullanın. Turuncu küpü seçtiğinizde küp yeşile döner.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "[Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) örneğinde her küpü aydınlatmak için tetiğe basın. El takibini ve dış ortam görüntüsünü denemek için `VITE_XR_FEATURES=1` ayarını kullanın.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "[crossbind uygulamasına](/guide/apps/) native OpenXR uzantısını ekleyin. [Sahneyi](/reference/js/xr/) başlatmadan önce `initNative()` çağrısının tamamlanmasını bekleyin. OpenXR çalışma ortamı etkin olan bir gözlükle baş takibini, seçimi ve çıkışı sınayın.",
    "An app in a window on Quest":
        "Quest'te pencerede uygulama",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest, bir Android uygulamasını kullanıcının taşıyıp boyutlandırabildiği bir pencerede gösterir. Uzantıyı bir [crossbind uygulamasına](/guide/apps/) ekleyin. Aynı APK telefonlarda da çalışır:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "Pencere 1024 × 640 dp açılır. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` başka bir boyut ve pencerenin küçülebileceği en küçük boyutu belirler. Bir pencere 320–1600 dp genişliğinde ve 500–960 dp yüksekliğinde olabilir. Sayfayı 800 × 500 dp'de de deneyin: Meta VR Glasses varsayılan pencereyi bu boyutta açar.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Quest 3, Quest 3S ve Meta VR Glasses'ta `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })`, sayfaya odayı gösteren bir kamera verir. Yön belirtmeyen bir istek, kullanıcının avatarını gösteren ön kamerayı alır.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Quest’te `admob`, `firebase-messaging` ve `in-app-review` gibi Google hizmetlerine bağlı uzantılar çalışmaz. Derleme, Meta mağazasının yasakladığı izinler için uyarı verir.",
    "Enter VR from a Quest window":
        "Quest penceresinden VR’a geçiş",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Bu Android APK’sı 2B bir pencerede açılır. `XR.isSupported()` başarılı olursa kullanıcının düğmeye tıklayarak `XR.start()` çağrısını başlatmasını sağlayın. Küpü seçmek `session.end()` çağrısını yapar. Hem bu işlem hem de sistemin Geri düğmesi aynı pencereye döndürür.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "Desteklenen bir başlıkta crossbind Lab’in hibrit sürümünü kullanıyorsanız Projeler kapalıyken bile **Deneme alanı → Işık ızgarası → VR’a gir** yoluyla demoyu deneyebilirsiniz. Kendi sayfanızı test etmek için `npx crossbind app preview` komutunu çalıştırıp [Projeler](/reference/cli/app/#lab-xr) bölümünde **VR ile aç** seçeneğini belirleyin. Oturumu yine sayfanızın `XR.start()` çağrısıyla başlatmanız gerekir.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Uygulamayı yayınlamak için [Meta Horizon Store](/guide/meta-horizon-store/) sayfasını izleyin.',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "[Godot örneği](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr) için Docker, Godot 4.8 ve bu sürümün dışa aktarma şablonlarını kurun. Quest veya Pico için Godot'ta Android SDK ve JDK 17'yi yapılandırın. SteamVR için Windows veya Linux'u hedefleyin.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Önce `addonOnly` ile editörün GDExtension kitaplığını derleyin, ardından oyunu dışa aktarın. Puanı artırmak için sol ve sağ tetiğe sırayla basın.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "El takibi ve dış ortam görüntüsü için [OpenXR ayarlarına](/reference/js/xr/#godot) bakın.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "USB ile bağlı bir gözlükte `godot open` son Android derlemesini kurar, açar ve günlüğünü, Quest'te kare hızıyla birlikte gösterir. Gözlük yoksa Apple silicon işlemcili bir Mac, projeyi sizin kurduğunuz [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/) içinde çalıştırır. Simülatör sahneyi ve kontrolleri gösterir, gözlükteki kare hızını göstermez.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Oyun üzerinde çalışırken `godot dev` onu gözlükte açık tutar ve her değişikliği kaydettiğiniz anda gösterir. Hangi değişikliklerin sahneyi veya oyunu baştan başlattığını [Godot uzantısı](/extensions/godot/) anlatır:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "Simülatörün üst çubuğundaki **Record session**, başınızın, ellerinizin ve düğmelerin yaptıklarını kaydeder. `--replay` ile aynı hareketler oyunu her değişiklikten sonra sınar. Oyun `push_error()` gibi bir hata yazarsa, çökerse ya da kayıttaki bir eylem artık oyunda yoksa komut başarısız olur:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Pulse’ı belirli bir gözlük için derlemek üzere projeye [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) eklentisini kurun ve `pnpm run build:android` komutunu `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` veya `PULSE_DEVICE=androidxr` ile çalıştırın.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Android XR gözlükleri için `devices` içinde `androidxr` adını verin. Google, Godot 4.6.2 ve OpenXR Vendors 5.1 ya da sonrasını ister, Godot'nun Mobile renderer'ını önerir. crossbind, dışa aktarmanın en düşük SDK sürümünü Google'ın istediği gibi 34'e yükseltir. Play Console'da Test and release > Advanced settings > Form factors altında Android XR'ı ekleyin. Ardından [Google Play](/guide/google-play/) oyunu kendine ait bir test kanalına alır ve bir yayın onu yalnızca Android XR'da yayınlar:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Steam Frame için Godot'da mimarisi `arm64` olan bir Linux dışa aktarma ön ayarı ekleyin. `-a arm64` verilmeyen Linux derlemesi x64 kalır:",
    'Share a Godot game': 'Bir Godot oyununu paylaşma',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        "`godot preview`, oyunu crossbind Lab'de VR ile açılan bir önizleme olarak yazar. Oyuncular oyunun APK'sını kurmaz. Onlara [içinde Godot olan](https://github.com/crossbind/crossbind/tree/main/app#with-godot) bir Lab derlemesi gerekir; mağazalarda henüz böyle bir sürüm yok. Önce [önizleme için gerekenlere](/reference/cli/godot/#preview) bakın.",
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        '[crossbind cloud](https://cloud.crossbind.dev/) üzerinde bir kuruluş oluşturun ve oyuncuları davet edin. Kuruluşun kimliğini `cloud workspaces`, projenin kimliğini `cloud create` gösterir:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        "Her oyuncu Lab'de oturum açar, **Projeler** bölümünde kuruluşu seçer ve oyunu **VR ile aç** düğmesiyle açar. Yeni bir sürüm göndermek için son iki komutu yeniden çalıştırın.",
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        "Bir oyunun script'leri Lab'in kendi izinleriyle çalışır; bu yüzden yalnızca güvendiğiniz kişilerin oyunlarını açın. [Yükleme sınırlarına](/reference/cli/account/#uploads) da bakın.",
};
