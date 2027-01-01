// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Indonesian, keyed by its English.
export default {
    'Extension descriptors': 'Deskriptor ekstensi',
    'Import the package root in the build config and call its default export.':
        'Impor akar paket di konfigurasi build dan panggil ekspor default-nya.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Impor akar paket di konfigurasi build dan panggil ekspor default-nya. Deskriptor yang dikembalikan menyatakan apa yang disediakan ekstensi ini dan ekstensi mana yang dibutuhkannya.',
    'A native app part': 'Bagian native aplikasi',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Nama ekstensi yang stabil, digunakan dalam diagnostik, `without`, dan perintah ekstensi.',
    'Absolute package folder for the extension’s files.': 'Folder paket absolut untuk file ekstensi.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Ekstensi lain yang dibawa ekstensi ini. Deklarasikan paket yang diimpornya sebagai dependensi.',
    'Platforms where the extension works.': 'Platform tempat ekstensi berfungsi.',
    'Options received from the project.': 'Opsi yang diterima dari proyek.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Kontribusi ke saluran yang dibuka oleh ekstensi lain. Aplikasi membuka saluran `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` menyebutkan versi API ini yang menjadi acuan ekstensi. crossbind ini menerima versi `13` hingga `15`. Sebutkan versi tertua yang memiliki semua yang digunakan ekstensi, agar ekstensi dapat dibangun dengan sebanyak mungkin versi crossbind.',
    'The oldest version this crossbind takes.': 'Versi tertua yang diterima crossbind ini.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Menambahkan `usePage()` dan `nativePart()` ke [kode native](/reference/extension-api/native/), `assets`, `hybridManifests` dan `window.hybrid` ke [bagian Android](/reference/extension-api/mobile/), `inStore` ke [bagian](/reference/extension-api/descriptor/#parts), serta `output()` ke [perintah](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Menambahkan `tv` dan kelas Java `BackHolder` ke [bagian Android](/reference/extension-api/mobile/), serta `optIn: false` ke [keluaran](/reference/extension-api/api/#the-api). `install` milik [sumber paket](/reference/extension-api/libraries/#package-sources) menerima `libraries`, yaitu pustaka yang ditautkan proyek.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Pada versi lain, build berhenti dan menyebutkan apa yang perlu diperbarui: ekstensi atau crossbind. Ekstensi yang juga berfungsi dengan versi sebelum perubahan yang tidak kompatibel mencantumkan semuanya, seperti `contract: [12, 13]`. Untuk memakai fungsi yang lebih baru hanya jika host memilikinya, periksa `#if CROSSBIND_EXTENSION_CONTRACT >= 15` di C++ dan `Extension.CONTRACT` di Java. [Kontrak](/guide/using-extensions/#contract) menjelaskan perubahan mana yang menaikkan versi.',
    'Parts and roles': 'Bagian dan peran',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Atur `roles` ke peran yang diterapkan sebuah bagian. Jika sebuah bagian mengambil `tray` hanya di macOS, platform lain tetap memakai baki sistem milik host. Atur `app:part.options` ke nilai JSON atau kembalikan nilai tersebut dari fungsi dari `{ platform, app, project }`. Titik masuk native membacanya melalui `registry.options()`. Bagian yang memperbarui aplikasi menyediakan `update`. Cantumkan kode pihak ketiga di `bundled` agar `crossbind licenses` dapat menyertakannya.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Build untuk toko yang memperbarui aplikasinya sendiri mengecualikan ekstensi yang bagiannya memiliki `update`. Agar ada bagian lain di sana sebagai gantinya, berikan bagian itu sebagai `inStore` di samping `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Letakkan file bersama di bawah `sources` dan file khusus platform di bawah `macos`, `linux`, `windows`, `ios`, atau `android`. Platform dapat menambahkan `frameworks`, `libraries`, `plist`, `entitlements`, `manifest`, dan `maven` sesuai kebutuhan. Lihat [bagian seluler](/reference/extension-api/mobile/), [kode native](/reference/extension-api/native/), dan [permintaan halaman](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "Di macOS dan iOS, `localizedPlist` memberikan teks dari `plist` dalam bahasa lain aplikasi, seperti `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Build menulis teks untuk bahasa yang dicantumkan `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'Di `app:part`, gunakan `ios.swiftPackages` untuk produk Swift dengan versi tetap, `ios.xcodeSources` untuk berkas Swift yang dikompilasi dalam target aplikasi, dan `android.strings` untuk pengenal publik dalam sumber daya Android.',
    'Other contributions': 'Kontribusi lainnya',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Arsip, resep, dan sumber paket](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[File kode sumber dan binding](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Membangun dan menyajikan halaman](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Jelaskan mesin dan toolchain sebuah platform.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Kembalikan satu perintah sebagai array string untuk setiap langkah. Langkah menyediakan `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (hanya nama), `hasNetwork`, dan `isHeavy`. Untuk sumber paket, `step.sourceRoot` memberikan mount `{ host, container }` yang stabil, yang mencakup penyimpanan paket dan direktori kerja. Runner persisten dapat menggunakannya sebagai pengganti mount terpisah. Runner menentukan cara memasang alat dan apakah job berat harus bergiliran. Ekstensi aplikasi memerlukan `runner.usesDocker = true` untuk build image Docker lokalnya. Runner dapat membaca `settings` miliknya sendiri. Pengaturan ini dihilangkan saat langkah diserialisasi. Runner yang mentransfer file mengatur `runner.transfersFiles = true`, sehingga sumber paket harus mendeklarasikan folder penyimpanan yang akan dikembalikan. Runner yang menangani `step.cache` (direktori lokal dan nama variabel sccache) mengatur `runner.supportsSccache = true`. `runner.describe(settings, { exec, hasImage })` yang opsional mengembalikan baris untuk `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Membangun file untuk target yang dipilih](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Membuat file distribusi](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Mengirim file atau proyek](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Menambahkan perintah](/reference/extension-api/publishers/#commands) di bawah nama ekstensi.',
    'Declare settings the extension reads on this machine.':
        'Deklarasikan pengaturan yang dibaca ekstensi di mesin ini.',
    'Describe keys the project can manage with `crossbind key`.':
        'Jelaskan kunci yang dapat dikelola proyek dengan `crossbind key`.',
};
