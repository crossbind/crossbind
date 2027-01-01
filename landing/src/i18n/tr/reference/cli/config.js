// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Turkish, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Bu projedeki uzantıların bildirdiği makine ayarlarını görüntüleyin.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Bu projedeki uzantıların bildirdiği makine ayarlarını görüntüleyin. Bir projenin dışında yalnızca yerleşik ayarlar kullanılabilir.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        "Sıradan değerler için `crossbind config set NAME value` kullanın. Bir secret için değeri komutta yazmayın, sorulduğunda girin. Komut, bir secret'ın nerede saklandığını gösterir ve değerini listenin dışında tutar. Dosya ayarları bir yol alır.",
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        "Bir ayarı yalnızca bu işlemde geçersiz kılmak isterseniz `CROSSBIND_` ve ardından ayarın adını taşıyan ortam değişkenini belirleyin. Örneğin `CROSSBIND_RUNNER=cloud crossbind build` bulut çalıştırıcısını kullanır. Sıradan ayarlar `~/.crossbind/config.json` içinde durur. Secret'lar sistemin anahtar zincirini kullanır.",
    'Settings in an app with the store extensions': 'Mağaza uzantıları olan bir uygulamadaki ayarlar',
    'Where commands run (crossbind).': 'Komutların nerede çalıştığı (crossbind).',
    'The origin of the cloud service (cloud).': 'Bulut hizmetinin kaynağı (cloud).',
    'The cloud token for a CI build (cloud).': 'CI derlemesi için bulut belirteci (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'App Store Connect API anahtarı, bir .p8 dosyası (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        "Dosyasının adı AuthKey_<key id>.p8 değilse anahtarın ID'si (macos, app-store).",
    "Its issuer's ID (macos, app-store).": "Anahtarın Issuer ID'si (macos, app-store).",
    'The Apple team that signs an app whose config names none (macos).':
        'Yapılandırması hiçbir ekip belirtmeyen bir uygulamayı imzalayan Apple ekibi (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Bir macOS uygulamasının App Store dışında imzalandığı Developer ID (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Derleme sunucularınızın virgülle ayrılmış adresleri (remote).',
    'One token per address, in the same order (remote).': 'Her adres için bir belirteç, aynı sırayla (remote).',
    'The local WASI SDK folder (wasi).': 'Yerel WASI SDK klasörü (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        "Bir Windows uygulamasını imzalayan anahtarın türü, jsign'ın adlandırdığı biçimde (windows, msix, nsis).",
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Anahtarın dosyası ya da bulutun anahtar hizmetindeki adı (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Dosyadaki anahtarın adı (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Dosyanın parolası (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Anahtarın kendi parolası (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Anahtar sertifikaları olmadan geliyorsa sertifikaları (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Bir programın ne zaman imzalandığını bildiren sunucu (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        "package.json'dakinden farklıysa, yayınların gittiği depo, owner/name biçiminde (github).",
    "What writes to the repository's contents (github).": 'Deponun içeriğine yazan belirteç (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Yüklemeyi yapan hizmet hesabı, e-posta adresiyle; belirtecini sizin gcloud oturumunuz alır (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'gcloud oturumu açık değilse hizmet hesabının JSON anahtarı (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        "Hizmet hesabının, bir CI'ın ürettiği türden bir erişim belirteci (google-play).",
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Google hesabınızın oturumu; terminaldeki bir yükleme bu oturumu açar (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        "Partner Center'ın tanıdığı Entra ID uygulamasının kiracısı (microsoft-store).",
    'Its client id (microsoft-store).': 'Uygulamanın istemci kimliği (microsoft-store).',
    'Its key (microsoft-store).': 'Uygulamanın anahtarı (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        "Snap'in kayıtlı olduğu Ubuntu One hesabının oturumu; terminaldeki bir yükleme oluşturur (snap-store).",
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        "Meta hesabınızın belirteci; Meta'nın paneli oluşturur, terminaldeki bir yükleme sorar (meta-horizon-store).",
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        "Meta'nın ovr-platform-util programı, yoluyla ya da PATH üzerindeki adıyla (meta-horizon-store).",
    "The key that signs an app's updates (updater).": 'Bir uygulamanın güncellemelerini imzalayan anahtar (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        "Sayfa güncellemelerinin yüklendiği bucket'ın erişim anahtarı kimliği (updater).",
    'The secret of that access key (updater).':
        'O erişim anahtarının gizli değeri (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Bir Android uygulamasını mağaza için imzalayan anahtarın keystore dosyası (android-key).',
    "The key's name in it (android-key).": 'Dosyadaki anahtarın adı (android-key).',
    'Its password (android-key).': 'Dosyanın parolası (android-key).',
    "The key's own password, where it has one (android-key).": 'Varsa anahtarın kendi parolası (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        "Godot'nun editör programı, örneğin `/Applications/Godot.app/Contents/MacOS/Godot` (godot).",
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, örneğin `/Applications/MetaXRSimulator.app` (openxr).',
};
