// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Turkish, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        "Bir Windows uygulamasının MSIX paketlerini ve mağaza sayfasını Partner Center'ın gönderim API'si üzerinden Microsoft Store'a gönderir ve sertifikasyona sunar.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` yalnızca Partner Center\'ın yaptıklarını listeler: kimliği `app.windows.msix` içine giden uygulama adını bir "MSIX or PWA app" olarak ayırmak; API\'sinin aldığı, kiracısını (tenant) önce hesabın sahibinin ilişkilendirdiği Entra ID uygulaması; ve uygulamanın ilk gönderiminin orada hâlâ istedikleri, önce yaş derecelendirmeleri. Bir yükleme x64 ve arm64 MSIX paketlerini derler ve onları `store/microsoft-store` içindeki mağaza sayfasıyla birlikte uygulamanın henüz sunulmamış bir gönderiminde bırakır; uygulamanın ilk gönderimi de aynı şekilde yüklenir ve Partner Center\'da tamamlanır. Bir yayın, derleme yapmadan mağaza sayfasını o gönderime yeniden koyar ve sertifikasyon için onaylar; `--rollout` paketleri önce uygulamanın kullanıcılarının bir bölümüne verir. `crossbind app store microsoft-store --send`, derleme yapmadan yalnızca mağaza sayfasını Partner Center\'daki paketlerin bir gönderiminde gönderir; bir yüklemenin bıraktığı gönderimde ise yayını adlandırarak durur.',
    Platforms: 'Platformlar',
    'A Windows app.': 'Bir Windows uygulaması.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Yayıncısı (publisher) olan `microsoft-store` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['microsoft-store'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) anlatır.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        'Neye ihtiyaç duyduğu, mağaza sayfasının dosyaları ve bir yüklemenin eksik olanı nasıl sorduğu [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) içinde.',
};
