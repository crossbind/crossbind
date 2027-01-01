// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Turkish, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage ve account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'crossbind cloud hesabınızın komutları.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        "crossbind cloud'da oturum açın, ne kullandığınızı görün, oturumu kapatın ve hesabı silin.",
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        "crossbind cloud'da oturum açar: yazdırılan kodu, orada Apple, Google ya da GitHub ile oturum açmış olarak crossbind.dev/device adresine girin, sonra sayfanın gösterdiği sayıyı yazın; bu yüzden bir terminal gerektirir. Belirteç `~/.crossbind/credentials.json` içinde tutulur.",
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Bu makinenin belirtecini unutur ve iptal eder. `--all`, hesapta oturum açmış her makinenin belirteçlerini iptal eder.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Bu ayın imaja göre cloud derleme süresi ve kalanı ile bugünkü kalan deneme alanı derlemeleri.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Hesabı siler ve her makinede oturumu kapatır. `--yes` olmadan hiçbir şey silmez.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        "Bunlar `CLOUD_URL` ile konuşur: `~/.crossbind/config.json` ya da `CROSSBIND_CLOUD_URL` başka bir adres belirtmedikçe `https://api.crossbind.dev`. Sınırlar ve cloud'un neler tuttuğu: [Uzak derlemeler](/guide/remote-builds/#cloud).",
    "List workspaces, view usage and list or create projects.":
        "Çalışma alanlarını listeleyin, kullanımı görün ve projeleri listeleyin veya oluşturun.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Playground JSON dosyasını derleyin, derlemeleri listeleyin ve günlükleri veya sonuçları okuyun. Tekrar denerken aynı anahtarı kullanın.",
    "List shared previews or upload a web build for project members.":
        "Paylaşılan önizlemeleri listeleyin veya proje üyeleri için web derlemesi yükleyin.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Çalışma alanını ve projeyi seçin. CI için `CROSSBIND_API_KEY` ayarlayın veya GitHub Actions iş akışına `id-token: write` izni verip `CROSSBIND_OIDC_GRANT` ayarlayın.",
    'Limits of an upload': 'Yükleme sınırları',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'En fazla 50 MB ve 500 dosya; kökte `index.html` bulunmalıdır.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Her yükleme 30 gün saklanır. Aynı projeye bir sonraki yüklemeniz onun yerini alır.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Bir hesap aynı anda on yükleme tutar; `crossbind app preview --cloud` ile yapılanlar da buna dahildir.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Çalışma alanının her üyesi yüklemeleri açabilir. Yalnızca görüntüleme yetkisi olan üye (viewer) yükleme yapamaz.',
};
