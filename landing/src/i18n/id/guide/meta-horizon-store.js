// The guide's "Meta Horizon Store" page (src/guide/pages/meta-horizon-store.js) in Indonesian, keyed by its English.
export default {
    'Meta Horizon Store': 'Meta Horizon Store',
    "Release a Quest app in the Meta Horizon Store, from your organization's verification and a private testing channel to Meta's review.":
        'Rilis aplikasi Quest di Meta Horizon Store, dari verifikasi organisasi Anda dan kanal pengujian privat hingga peninjauan Meta.',
    "`crossbind upload meta-horizon-store -p android` builds the app's APK and puts it on a private testing channel of the Meta Horizon Store. `crossbind release meta-horizon-store -p android` copies the tested build to the store's own channel, with no build. Meta reviews a new app before it goes out to everyone.":
        '`crossbind upload meta-horizon-store -p android` membangun APK aplikasi dan menaruhnya di kanal pengujian privat Meta Horizon Store. `crossbind release meta-horizon-store -p android` menyalin build yang sudah diuji ke kanal milik toko, tanpa build ulang. Meta meninjau aplikasi baru sebelum sampai ke semua orang.',
    'What it needs': 'Yang diperlukan',
    "The store's extension: `crossbind add @crossbind/extension-meta-horizon-store` installs and lists it. An app in a window also takes [`quest()`](/guide/virtual-reality/#quest).":
        'Ekstensi toko: `crossbind add @crossbind/extension-meta-horizon-store` menginstal dan mencantumkannya. Aplikasi di dalam jendela juga memerlukan [`quest()`](/guide/virtual-reality/#quest).',
    "An app in [Meta's dashboard](https://developers.meta.com/vr/manage/). Its App ID is under **Development › API**.":
        'Aplikasi di [dasbor Meta](https://developers.meta.com/vr/manage/). App ID-nya ada di **Development › API**.',
    "[Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), the program that sends the build.":
        '[`ovr-platform-util` dari Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), program yang mengirim build.',
    'A [release key](/guide/google-play/#upload-key). Keep a copy of it and its password: Meta takes each update [signed with the key of the first build](https://developers.meta.com/vr/resources/publish-mobile-app-signing/) alone.':
        'Sebuah [kunci rilis](/guide/google-play/#upload-key). Simpan salinannya beserta kata sandinya: Meta hanya menerima setiap pembaruan yang [ditandatangani dengan kunci build pertama](https://developers.meta.com/vr/resources/publish-mobile-app-signing/).',
    '`ageGroup` says who the app is for: `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`. Unless the program is on the `PATH`, say where it is:':
        '`ageGroup` menyatakan untuk siapa aplikasi ini: `TEENS_AND_ADULTS`, `MIXED_AGES`, atau `CHILDREN`. Jika program itu tidak ada di `PATH`, sebutkan lokasinya:',
    '`crossbind store meta-horizon-store` lists what is left to do at any time, with what each channel has now.':
        '`crossbind store meta-horizon-store` mencantumkan kapan saja apa yang masih harus dilakukan, beserta apa yang ada di setiap kanal saat ini.',
    'Verifying your organization': 'Memverifikasi organisasi Anda',
    "Meta publishes no app of [an organization it has not verified](https://developers.meta.com/vr/resources/publish-organization-verification/), so start with this. If you have no registered business, answer **No / I'm not sure** when the dashboard asks. [Admin verification](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) then checks your own photo ID:":
        "Meta tidak menerbitkan aplikasi dari [organisasi yang belum diverifikasinya](https://developers.meta.com/vr/resources/publish-organization-verification/), jadi mulailah dari sini. Jika Anda tidak punya usaha terdaftar, jawab **No / I'm not sure** saat dasbor bertanya. [Verifikasi admin](https://developers.meta.com/vr/resources/publish-organization-verification-admin/) kemudian memeriksa kartu identitas berfoto milik Anda sendiri:",
    'The name and the date of birth of your Meta account have to match the ID. Correct them first: the date can change four times in all, a week apart.':
        'Nama dan tanggal lahir di akun Meta Anda harus cocok dengan kartu identitas. Perbaiki dahulu: tanggalnya dapat diubah empat kali seluruhnya, dengan jeda satu minggu.',
    "Have the ID itself at hand, a passport, a driver's license or an identity card, and a phone with a camera.":
        'Siapkan kartu identitas aslinya, yaitu paspor, SIM, atau KTP, dan ponsel berkamera.',
    'The token': 'Token',
    "Meta takes builds with your account's token. Make one in the dashboard under **Account › Account settings › Get Oculus platform utility token**. The first upload in a terminal asks for it, and the system keychain keeps it; `crossbind config delete META_HORIZON_STORE_TOKEN` removes it. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Meta menerima build dengan token akun Anda. Buat token di dasbor, di **Account › Account settings › Get Oculus platform utility token**. Unggahan pertama di terminal memintanya, dan keychain sistem menyimpannya; `crossbind config delete META_HORIZON_STORE_TOKEN` menghapusnya. Program Meta menerima token di baris perintahnya, tempat pengguna lain di mesin itu dapat melihatnya selama program berjalan.',
    'Testing on a headset': 'Menguji di headset',
    'The testing channel an upload puts the build on: `alpha`, `beta`, `rc` or one of your own.':
        'Kanal pengujian tempat unggahan menaruh build: `alpha`, `beta`, `rc`, atau kanal Anda sendiri.',
    'The text of `store/meta-horizon-store/release_notes.txt` goes with the build as its release notes. Then:':
        'Teks di `store/meta-horizon-store/release_notes.txt` ikut dikirim bersama build sebagai catatan rilisnya. Setelah itu:',
    'Under **Release Channels** in the dashboard, invite your testers by email. Invite your own account too, and accept the invitation: Meta lists a channel to its members alone, even where you own the app, and a release needs to see its builds.':
        'Di **Release Channels** di dasbor, undang penguji Anda lewat email. Undang juga akun Anda sendiri dan terima undangannya: Meta hanya menampilkan kanal kepada anggotanya, sekalipun aplikasi itu milik Anda, dan rilis perlu melihat build-nya.',
    "Wait until Meta has checked the build. Its results are on the build's page in the dashboard.":
        'Tunggu sampai Meta selesai memeriksa build. Hasilnya ada di halaman build di dasbor.',
    'Remove the app from the headset if `crossbind app open` put it there. That build has another key, so the one from the store does not install over it. Its data goes with it.':
        'Hapus aplikasi dari headset jika `crossbind app open` yang menaruhnya di sana. Build itu memakai kunci lain, sehingga build dari toko tidak dapat diinstal di atasnya. Data aplikasi ikut terhapus.',
    'Install the app from the store with the invited account, and try all of it, with the controllers and with your hands.':
        'Instal aplikasi dari toko dengan akun yang diundang, lalu coba semuanya, dengan kontroler dan dengan tangan Anda.',
    "The app's page": 'Halaman aplikasi',
    "Meta takes the page in its dashboard alone, under the app's submission, so crossbind sends none of it. The name takes 40 characters, the short description 500 and the long one 1500. Prepare these pictures as PNG ([Meta's rules](https://developers.meta.com/vr/resources/asset-guidelines/)):":
        'Meta hanya menerima halaman ini di dasbornya, di pengajuan aplikasi, jadi crossbind tidak mengirim apa pun darinya. Nama menampung 40 karakter, deskripsi singkat 500, dan deskripsi panjang 1500. Siapkan gambar-gambar ini sebagai PNG ([aturan Meta](https://developers.meta.com/vr/resources/asset-guidelines/)):',
    'Store image': 'Gambar toko',
    Pixels: 'Piksel',
    'Hero cover': 'Sampul utama (hero)',
    '3000 × 900': '3000 × 900',
    'Landscape cover': 'Sampul lanskap',
    '2560 × 1440': '2560 × 1440',
    'Square cover': 'Sampul persegi',
    '1440 × 1440': '1440 × 1440',
    'Portrait cover': 'Sampul potret',
    '1008 × 1440': '1008 × 1440',
    Icon: 'Ikon',
    '512 × 512': '512 × 512',
    'Logo, transparent': 'Logo, transparan',
    'at most 9000 × 1440': 'paling besar 9000 × 1440',
    'Five screenshots': 'Lima tangkapan layar',
    "The covers carry the app's title, away from the edges. The screenshots show five different scenes of the app as it is, with no text or frame added. Two more parts of the submission:":
        'Sampul memuat judul aplikasi, jauh dari tepi. Tangkapan layar menampilkan lima adegan berbeda dari aplikasi apa adanya, tanpa tambahan teks atau bingkai. Dua bagian lain dari pengajuan:',
    "**Age rating**: An app that another store has rated can [use the same IARC certificate](https://developers.meta.com/vr/policy/app-policies/), if its content and features are the same. Play Console shows its number under **App content › Content rating**. Without one, the dashboard opens IARC's questionnaire, which is free.":
        '**Rating usia**: Aplikasi yang sudah diberi rating oleh toko lain dapat [memakai sertifikat IARC yang sama](https://developers.meta.com/vr/policy/app-policies/), jika konten dan fiturnya sama. Play Console menampilkan nomornya di **App content › Content rating**. Tanpa sertifikat, dasbor membuka kuesioner IARC, yang gratis.',
    "**Data use**: Only an app that takes user data through Meta's Platform SDK needs a [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).":
        '**Penggunaan data**: Hanya aplikasi yang mengambil data pengguna melalui Platform SDK Meta yang memerlukan [Data Use Checkup](https://developers.meta.com/vr/resources/publish-data-use/).',
    "Meta's review": 'Peninjauan Meta',
    '**Submit for Review** stays off until the Production channel has a build. Copy the one your testers have there:':
        '**Submit for Review** tetap nonaktif sampai kanal Production memiliki build. Salin ke sana build yang ada pada penguji Anda:',
    'For a new app, [nothing goes out yet](https://developers.meta.com/vr/resources/publish-release-channels/). Fill in the rest of the submission first:':
        'Untuk aplikasi baru, [belum ada yang diterbitkan](https://developers.meta.com/vr/resources/publish-release-channels/). Isi dahulu sisa pengajuannya:',
    'Why the app needs each permission the dashboard lists, such as the camera, the microphone or the location. Name the feature that uses it.':
        'Mengapa aplikasi memerlukan setiap izin yang dicantumkan dasbor, seperti kamera, mikrofon, atau lokasi. Sebutkan fitur yang memakainya.',
    'Whether the app shows ads.': 'Apakah aplikasi menampilkan iklan.',
    'For an app with a sign-in, a test account with something in it to look at. Make one for the review alone, as the reviewer may delete it.':
        'Untuk aplikasi dengan proses masuk, akun uji yang berisi sesuatu untuk dilihat. Buat akun khusus untuk peninjauan, karena peninjau mungkin menghapusnya.',
    "A contact address you read: Meta's questions go there.":
        'Alamat kontak yang Anda baca: pertanyaan Meta dikirim ke sana.',
    'Then press **Submit for Review**, [at least two weeks](https://developers.meta.com/vr/resources/publish-submit/) before the day the app is to be out. You set the release date once Meta has approved the app.':
        'Lalu tekan **Submit for Review**, [setidaknya dua minggu](https://developers.meta.com/vr/resources/publish-submit/) sebelum hari aplikasi akan terbit. Tanggal rilis Anda tetapkan setelah Meta menyetujui aplikasi.',
    Updates: 'Pembaruan',
    'Once Meta has approved the app, `crossbind release meta-horizon-store` gives the newest tested build to everyone at once. To start with a share of the users, set up a [phased release](https://developers.meta.com/vr/resources/publish-phased-releases/) in the dashboard: the command takes no `--rollout`.':
        'Setelah Meta menyetujui aplikasi, `crossbind release meta-horizon-store` langsung memberikan build teruji terbaru kepada semua orang. Untuk memulai dengan sebagian pengguna, atur [rilis bertahap](https://developers.meta.com/vr/resources/publish-phased-releases/) di dasbor: perintah ini tidak menerima `--rollout`.',
    'From CI': 'Dari CI',
    "CI asks nothing, so it takes the token from `CROSSBIND_META_HORIZON_STORE_TOKEN`, a secret. Meta's program has to be on the `PATH` there. The release key goes in as it does for [Google Play](/guide/google-play/#ci). Meta calls its Linux program experimental.":
        'CI tidak menanyakan apa pun, jadi CI mengambil token dari `CROSSBIND_META_HORIZON_STORE_TOKEN`, sebuah secret. Program Meta harus ada di `PATH` di sana. Kunci rilis diberikan seperti untuk [Google Play](/guide/google-play/#ci). Meta menyebut program Linux-nya eksperimental.',
    'The [meta-horizon-store](/extensions/meta-horizon-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Ekstensi [meta-horizon-store](/extensions/meta-horizon-store/) adalah penerbit ini; ekstensi Anda dengan nama tersebut akan menggantikannya ([Ekstensi](/guide/using-extensions/#replace)). Referensi lengkap: [Toko aplikasi](/reference/app/stores/).',
};
