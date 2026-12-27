// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in Indonesian, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Rilis aplikasi Linux di Snap Store dengan satu perintah, kepada pengujinya terlebih dahulu lalu kepada semua orang, dengan halamannya disimpan dalam file.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` membangun snap aplikasi Linux, x64 dan arm64, dan merilisnya kepada penguji di sebuah kanal Snap Store, `edge` kecuali Anda menyebutkan kanal lain; `crossbind release snap-store -p linux` lalu merilisnya kepada semua orang.',
    'What it needs': 'Yang diperlukan',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Kedua ekstensi: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` menginstal dan mencantumkannya.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Nama snap, terdaftar untuk akun Anda di [halaman Store](https://dashboard.snapcraft.io/register-snap/). Nama ini adalah `name` di `crossbind.config.js`, dalam huruf kecil dengan tanda hubung sebagai pengganti setiap garis bawah dan titik.',
    'A [sign-in](#sign-in) to that account.': '[Sesi masuk](#sign-in) ke akun tersebut.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Unggahan memeriksa semuanya sebelum build, dan `crossbind store snap-store` mencantumkannya kapan saja, beserta apa yang ada di setiap kanal saat ini.',
    'Signing in': 'Proses masuk',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Snap Store menerima unggahan dari akun Ubuntu One. Unggahan pertama di terminal membuat Anda masuk ke akun itu di browser, di halaman Ubuntu One sendiri, sehingga crossbind tidak pernah melihat kata sandi Anda. Browser harus berjalan di mesin yang sama. Keychain sistem menyimpan sesi masuk, yang berlaku selama satu tahun; `crossbind config delete SNAP_STORE_CREDENTIALS` menghapusnya.',
    'Channels and rollouts': 'Kanal dan peluncuran bertahap',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Kanal pengujian tempat unggahan menaruh snap: `edge`, `beta`, atau `candidate`. Versi prarilis, seperti `1.2.3-beta.1`, hanya masuk ke `edge` dan `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Penguji mendapatkan aplikasi dengan `sudo snap install <name> --edge`. Store memeriksa setiap snap, dan seseorang mungkin meninjau snap pertama serta snap dengan izin baru: unggahan akan memberitahukannya, dan snap dirilis ke kanalnya setelah disetujui.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` mengirim [halaman](#page) terlebih dahulu, lalu menaruh snap terbaru dari kanal pengujian di `stable`, tanpa build. `--rollout 10` memberikannya kepada persentase perangkat tersebut terlebih dahulu, dan rilis dengan `--rollout` yang lebih tinggi, atau tanpanya, menaikkannya.',
    "The app's page": 'Halaman aplikasi',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Snap pertama membawa judul, ringkasan, dan deskripsinya ke halaman. Rilis atau `crossbind store snap-store --send` menambahkan ikon aplikasi jika halaman belum memilikinya. `store/snap-store` berisi sisanya, dalam satu bahasa, karena Snap Store menampilkan halaman dalam satu bahasa:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` mengirim apa yang berbeda dari halaman di Store, dan rilis juga mengirimnya. Apa yang tidak ada di folder tetap seperti yang ada di Store. Gambar berformat PNG atau JPEG, dan gambar yang akan ditolak Store menghentikan perintah sebelum ada yang dikirim.',
    Permissions: 'Izin',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'Pengguna mengaktifkan kamera dan mikrofon snap, seperti dijelaskan di [`snap()`](/extensions/snap/#permissions). Peninjau Store dapat mengaktifkan salah satunya sejak awal untuk aplikasi yang memerlukannya: ajukan di [forum Store](https://forum.snapcraft.io/c/store-requests/19).',
    'From CI': 'Dari CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'CI tidak menanyakan apa pun, jadi CI mengambil sesi masuk dari `CROSSBIND_SNAP_STORE_CREDENTIALS`, secret yang berisi hasil cetakan perintah snapcraft dari Canonical ini:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Snap dibangun di image linux crossbind, sehingga runner Linux mana pun yang memiliki Docker dapat mengunggahnya. Rilis tidak membangun apa pun dan berjalan di mana saja.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Ekstensi [snap-store](/extensions/snap-store/) adalah penerbit ini; ekstensi Anda dengan nama tersebut akan menggantikannya ([Ekstensi](/guide/using-extensions/#replace)). Referensi lengkap: [Toko aplikasi](/reference/app/stores/).',
};
