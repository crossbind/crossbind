export default {
    "Virtual reality": "Realitas virtual",
    "Run a VR scene in a browser, a native app or Godot.":
        "Jalankan adegan VR di browser, aplikasi native, atau Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "Jalankan [contoh Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) dari direktori utama repositori. Pilih satu batang untuk memulai gelombang. Coba `?view=react` untuk versi JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "Cari `Crossbind-Quest-Pico-Test.zip` (dua APK Android) atau `Crossbind-VR.zip` (semua contoh) di [rilis GitHub]({release}). APK ditandatangani dengan kunci pengujian.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Sajikan halaman melalui HTTPS. Di browser headset, mulai VR langsung saat pengguna mengeklik tombol. Di desktop tanpa headset, gunakan pratinjau. Pilih kubus oranye untuk mengubah warnanya menjadi hijau.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "Di [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), tekan pelatuk untuk menyalakan setiap kubus. Atur `VITE_XR_FEATURES=1` untuk mencoba pelacakan tangan dan passthrough.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Tambahkan ekstensi OpenXR native ke [aplikasi crossbind](/guide/apps/). Tunggu hingga `initNative()` selesai sebelum memulai [adegan](/reference/js/xr/). Uji pelacakan kepala, pemilihan, dan cara keluar di headset dengan runtime OpenXR aktif.",
    "An app in a window on Quest":
        "Aplikasi di dalam jendela di Quest",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest menampilkan aplikasi Android di dalam jendela yang dapat dipindahkan dan diubah ukurannya oleh pengguna. Tambahkan ekstensi ini ke [aplikasi crossbind](/guide/apps/). APK yang sama tetap berjalan di ponsel:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "Jendela terbuka pada 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` menetapkan ukuran lain dan ukuran terkecilnya. Lebar jendela 320 hingga 1600 dp dan tingginya 500 hingga 960 dp. Periksa juga halaman pada 800 × 500 dp, ukuran saat Meta VR Glasses membuka jendela bawaan.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Di Quest 3, Quest 3S, dan Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` memberi halaman kamera yang memperlihatkan ruangan. Permintaan tanpa arah mendapat kamera depan, yang memperlihatkan avatar pengguna.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Ekstensi yang bergantung pada layanan Google, seperti `admob`, `firebase-messaging`, dan `in-app-review`, tidak berfungsi di Quest. Proses build memperingatkan Anda tentang izin yang dilarang oleh toko Meta.",
    "Enter VR from a Quest window":
        "Masuk ke VR dari jendela Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "APK Android ini terbuka di jendela 2D. Jika `XR.isSupported()` berhasil, aktifkan tombol yang memanggil `XR.start()` saat diklik. Memilih kubus akan memanggil `session.end()`. Tindakan ini dan tombol Kembali di sistem membawa pengguna ke jendela yang sama.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "Pada headset yang didukung dengan build hibrida crossbind Lab, coba **Playground → Kisi cahaya → Masuk ke VR** meski “Proyek” dinonaktifkan. Untuk menguji halaman Anda, jalankan `npx crossbind app preview` dan pilih **Buka dengan VR** di [Proyek](/reference/cli/app/#lab-xr). Halaman Anda tetap harus memanggil `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Untuk menerbitkan aplikasi, ikuti halaman [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Untuk [contoh Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), instal Docker, Godot 4.8, dan templat ekspor yang sesuai. Untuk Quest atau Pico, siapkan Android SDK dan JDK 17 di Godot. Untuk SteamVR, buat build Windows atau Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Buat GDExtension untuk editor terlebih dahulu dengan `addonOnly`, lalu ekspor game. Tekan pemicu kiri dan kanan secara bergantian untuk menambah skor.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Lihat [pengaturan OpenXR](/reference/js/xr/#godot) untuk pelacakan tangan dan passthrough.",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Dengan headset yang terhubung lewat USB, `godot open` memasang dan membuka build Android terakhir serta menampilkan log-nya, beserta laju frame pada Quest. Tanpa headset, Mac dengan Apple silicon menjalankan proyek di [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), yang Anda pasang sendiri. Simulator ini menampilkan adegan dan kontrol, bukan laju frame pada headset.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Saat Anda mengerjakan game, `godot dev` menjaganya tetap terbuka di headset dan menampilkan setiap perubahan begitu Anda menyimpannya. [Ekstensi Godot](/extensions/godot/) menjelaskan perubahan mana yang memulai ulang scene atau game:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session** di bagian atas simulator menyimpan apa yang dilakukan kepala, tangan, dan tombol Anda. Dengan `--replay`, gerakan yang sama menguji game setelah setiap perubahan. Perintah ini gagal jika game mencatat error, seperti yang dilakukan `push_error()`, jika game mogok, atau jika game tidak lagi memiliki aksi yang ada di rekaman:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Untuk membangun Pulse khusus perangkat tertentu, pasang [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) di proyek dan jalankan `pnpm run build:android` dengan `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico`, atau `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Untuk headset Android XR, sebutkan `androidxr` di `devices`. Google meminta Godot 4.6.2 dan OpenXR Vendors 5.1 atau yang lebih baru, serta menyarankan renderer Mobile milik Godot. crossbind menaikkan SDK minimum ekspor ke 34, seperti yang diminta Google. Di Play Console, tambahkan Android XR di Test and release > Advanced settings > Form factors. Setelah itu [Google Play](/guide/google-play/) menerima game di jalur pengujiannya sendiri, dan sebuah rilis menerbitkannya hanya di Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Untuk Steam Frame, tambahkan preset ekspor Linux dengan arsitektur `arm64` di Godot. Build Linux tanpa `-a arm64` tetap x64:",
    'Share a Godot game': 'Membagikan game Godot',
    '`godot preview` writes the game as a preview that opens in VR in crossbind Lab. The players install no APK of the game. They need a build of Lab [with Godot in it](https://github.com/crossbind/crossbind/tree/main/app#with-godot), which the stores do not have yet. See [what a preview takes](/reference/cli/godot/#preview) first.':
        '`godot preview` menulis game sebagai pratinjau yang terbuka dalam VR di crossbind Lab. Pemain tidak memasang APK game. Mereka memerlukan build Lab [yang berisi Godot](https://github.com/crossbind/crossbind/tree/main/app#with-godot), yang belum tersedia di toko aplikasi. Lihat dulu [yang diperlukan pratinjau](/reference/cli/godot/#preview).',
    'Create an organization in [crossbind cloud](https://cloud.crossbind.dev/) and invite the players. `cloud workspaces` lists its ID, and `cloud create` prints the ID of the project:':
        'Buat organisasi di [crossbind cloud](https://cloud.crossbind.dev/) dan undang para pemain. `cloud workspaces` menampilkan ID-nya, dan `cloud create` mencetak ID proyek:',
    'In Lab, each player signs in, chooses the organization in **Projects** and opens the game with **Open with VR**. To send a new version, run the last two commands again.':
        'Di Lab, setiap pemain masuk, memilih organisasi di **Proyek**, lalu membuka game dengan **Buka dengan VR**. Untuk mengirim versi baru, jalankan lagi dua perintah terakhir.',
    "A game's scripts run with Lab's own permissions, so open only the games of people you trust. See the [limits of an upload](/reference/cli/account/#uploads).":
        'Skrip game berjalan dengan izin milik Lab, jadi buka hanya game dari orang yang Anda percayai. Lihat juga [batas unggahan](/reference/cli/account/#uploads).',
};
