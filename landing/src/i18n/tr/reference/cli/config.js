// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Turkish, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        '~/.crossbind/config.json içindeki makine ayarlarını okur ve yazar, her anahtarı listeler.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` bu makinenin `~/.crossbind/config.json` içindeki ayarlarını okur ve yazar.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '`<key>` anahtarının ve adında onu içeren her anahtarın değerini ve varsayılanını yazdırır.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '`~/.crossbind/config.json` içinde bir anahtarı belirler. Bilinmeyen bir anahtar reddedilir.',
    'Removes a key, so its default applies again.': 'Bir anahtarı kaldırır; böylece varsayılanı yeniden geçerli olur.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Makine ayarlarını yazdırır (`system`, varsayılan). `all` projenin çözümlenmiş yapılandırmasını ekler, `project` yalnızca onu yazdırır; bu yüzden ikisi de bir proje gerektirir.',
    'Lists every key with its description and default.': 'Her anahtarı açıklaması ve varsayılanıyla listeler.',
    'The keys:': 'Anahtarlar:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Araç zinciri adımlarının nerede çalıştığı: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` ya da `REMOTE`. Ortam: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` için çalıştırıcı adresleri. Ortam: `CROSSBIND_` önekli aynı adlar.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Hesap komutlarının ve cloud derlemelerinin kullandığı crossbind cloud. Ortam: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'iOS derlemelerinin imzalandığı Xcode geliştirme ekibi.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        "Bu makinenin, bir Android uygulamasının release derlemesini ve Google Play için bundle'ını imzalayan yükleme anahtarı ve keystore'daki takma adı; ikisini de `crossbind app key upload` ayarlar. Ortam: `CROSSBIND_ANDROID_KEYSTORE` ve `CROSSBIND_ANDROID_KEY_ALIAS`.",
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        "`crossbind app upload` komutunun, bu makinenin `gcloud` oturumu üzerinden Google Play'e onun adına yüklediği hizmet hesabının e-postası; böylece hesabın hiçbir anahtarı bulunmaz. Ortam: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.",
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        "`gcloud` bulunmayan yerlerde, örneğin CI'da, o hizmet hesabının JSON anahtarı. Ortam: `CROSSBIND_GOOGLE_PLAY_KEY`.",
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        "`crossbind app store --send` ve `crossbind app release` komutlarının App Store Connect'e ulaştığı, yüklemelerin Xcode'un hesabı yerine onunla gittiği ve Apple'ın bir macOS uygulamasını onunla notarize ettiği App Store Connect API anahtarının `.p8` dosyasının yolu. `crossbind config set` yolu olduğu gibi saklar, anahtarın kendi metnini hiçbir zaman saklamaz. Ortam: `CROSSBIND_APPLE_API_KEY`.",
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        "Anahtarın ID'si (dosyanın adı App Store Connect'in verdiği `AuthKey_<key id>.p8` biçimindeyse addan alınır) ve App Store Connect'in anahtarlarının üstünde gösterdiği issuer ID. Ortam: `CROSSBIND_APPLE_API_KEY_ID` ve `CROSSBIND_APPLE_API_ISSUER`.",
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '`RUNNER=LOCAL` altındaki WASI derlemeleri için 34 ya da sonraki sürümde yerel bir wasi-sdk. Ortam: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        "Sabitlenmiş imajların çekileceği bir kayıt deposu öneki; sürümün digest'i aynı kalır. Ortam: `CROSSBIND_REGISTRY_MIRROR`.",
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        "Sabitlenmiş olanın yerine kullanılacak bir imaj. Sürümün digest'i olmadan derlemeler artık yeniden üretilebilir değildir. Ortam: `CROSSBIND_IMAGE_WEB` ve benzerleri.",
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Çalıştırıcı belirteçleri bir yapılandırma anahtarı değildir: `CROSSBIND_TOKEN` ve `CROSSBIND_TOKEN_<IMAGE>` yalnızca ortamdan gelir.',
};
