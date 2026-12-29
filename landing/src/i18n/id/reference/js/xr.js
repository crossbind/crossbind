export default {
    "On Android, `quest()` opens a window and `openxr()` starts in VR. To [combine them](/guide/virtual-reality/#hybrid), use `quest({ hybrid: true })` with `openxr()`. Only the Lab host uses `openxr({ preview: true })` to allow calls from the `project-xr` role.":
        "Di Android, `quest()` membuka jendela dan `openxr()` memulai aplikasi dalam mode VR. Untuk [menggabungkan keduanya](/guide/virtual-reality/#hybrid), gunakan `quest({ hybrid: true })` bersama `openxr()`. Hanya host Lab yang menggunakan `openxr({ preview: true })` untuk mengizinkan panggilan dari peran `project-xr`.",
    "@crossbind/extension-xr": "@crossbind/extension-xr",
    "JavaScript and React scenes for WebXR and OpenXR.": "Adegan JavaScript dan React untuk WebXR dan OpenXR.",
    "XR.start()": "XR.start()",
    "The default mode is `immersive-vr`. The [examples](/guide/virtual-reality/) use WebXR in the browser and OpenXR in the app. Preview and frame callbacks are web only. Each subscription returns a function to unsubscribe.":
        "Mode default adalah `immersive-vr`. [Contoh](/guide/virtual-reality/) menggunakan WebXR di browser dan OpenXR di aplikasi. Pratinjau dan callback per frame hanya tersedia di web. Setiap langganan mengembalikan fungsi untuk berhenti berlangganan.",
    "OpenXR": "OpenXR",
    "In native apps, enable optional features at build time and request them again at startup. Both default to false. Support depends on the device and runtime. WebXR can request hand tracking only.":
        "Di aplikasi native, aktifkan fitur opsional saat build dan minta lagi saat aplikasi dimulai. Keduanya nonaktif secara default. Dukungannya bergantung pada perangkat dan runtime. WebXR hanya dapat meminta pelacakan tangan.",
    "Native `startSimulation()` follows the headset's frames, and a slow step never holds them up. `XR.start()` can fail after a successful probe. On Android, pausing ends the session. Start a new one on resume. A hybrid app keeps its session through a pause. Returning to the window ends it.":
        "Pada aplikasi native, `startSimulation()` mengikuti frame headset, dan langkah yang lambat tidak menahannya. `XR.start()` bisa gagal meski pemeriksaan berhasil. Di Android, menjeda aplikasi akan mengakhiri sesi. Mulai sesi baru saat aplikasi dilanjutkan. Aplikasi hibrida mempertahankan sesinya selama jeda. Kembali ke jendela akan mengakhirinya.",
    "Scene": "Scene",
    "Use metres and XYZ rotations in radians. Replace a vector to update it. A scene takes one sky and up to 1,024 objects with unique IDs. Keep labels on one line, up to 256 characters each. Native text takes up to 4,096 printable ASCII characters per scene.":
        "Gunakan meter dan rotasi XYZ dalam radian. Ganti vektor untuk memperbaruinya. Satu adegan dapat memuat satu langit dan hingga 1.024 objek dengan ID unik. Batasi tiap label menjadi satu baris dengan maksimal 256 karakter. Teks native dibatasi hingga 4.096 karakter ASCII yang dapat dicetak per adegan.",
    "React": "React",
    "The button starts and ends the session. Unmounting ends it too. Set `autoStart` for preview or an explicit native backend. WebXR requires a gesture.":
        "Tombol memulai dan mengakhiri sesi. Sesi juga berakhir saat komponen dilepas. Gunakan `autoStart` untuk pratinjau atau jika Anda secara eksplisit memilih backend native. WebXR memerlukan tindakan pengguna.",
    "Godot / OpenXR": "Godot / OpenXR",
    "Enable the crossbind plugin, OpenXR and XR shaders. Android uses a Gradle preset and an ARM64 APK, or an app bundle for Google Play. XR on Android requires Godot 4.6 or later. Quest and Pico can share one APK. For vendor features, install OpenXR Vendors and choose one vendor per preset.":
        "Aktifkan plugin crossbind, OpenXR, dan shader XR. Android menggunakan preset Gradle dan APK ARM64, atau app bundle untuk Google Play. XR di Android memerlukan Godot 4.6 atau yang lebih baru. Quest dan Pico dapat memakai APK yang sama. Untuk fitur khusus vendor, instal OpenXR Vendors dan pilih satu vendor per preset.",
    "`devices` takes `quest`, `pico`, `androidxr` and `steamvr`, and has all of them by default. On Android XR, `passthrough: true` needs no setting in `project.godot`: the game turns passthrough on with `environment_blend_mode`.":
        "`devices` menerima `quest`, `pico`, `androidxr`, dan `steamvr`, dan secara default berisi semuanya. Di Android XR, `passthrough: true` tidak memerlukan setelan apa pun di `project.godot`: game menyalakan passthrough dengan `environment_blend_mode`.",
    'See [Godot export options](/reference/config/crossbind-config/#godot).':
        'Lihat [opsi ekspor Godot](/reference/config/crossbind-config/#godot).',
    "The Android app targets SDK 34, the only level Meta's store takes for VR apps. With `handTracking: true`, it also declares support for Meta VR Glasses, whose controllers are sold separately.":
        "Aplikasi Android menargetkan SDK 34, satu-satunya level yang diterima toko Meta untuk aplikasi VR. Dengan `handTracking: true`, aplikasi juga menyatakan dukungan untuk Meta VR Glasses, yang kontrolernya dijual terpisah.",
    "In a Quest preset, an empty Target SDK becomes 34, the only level Meta's store takes for VR apps. A level you set stays.":
        "Dalam preset Quest, Target SDK yang kosong menjadi 34, satu-satunya level yang diterima toko Meta untuk aplikasi VR. Level yang Anda tetapkan tidak diubah.",
};
