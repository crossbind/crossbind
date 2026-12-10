// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Indonesian, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Titik penimpaan',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Enam belas tempat untuk mengubah build, dari yang paling ringan hingga yang paling mendalam, dan nilai default yang diubahnya.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind memilih nilai default untuk setiap flag build, variabel lingkungan, jalur, dan toolchain. Inilah enam belas tempat untuk mengubahnya, dalam lima lapisan dari yang paling ringan hingga yang paling mendalam; mulailah dari yang paling ringan yang dapat menyelesaikan tugas tersebut.',
    'Layer 1: Target filter (narrow the build matrix)': 'Lapisan 1: Filter target (mempersempit matriks build)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Batasi target bawaan mana yang dibangun. Ini tidak mengubah nilai default apa pun; ini melewati target yang tidak Anda perlukan.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Kapan memakai ini **terlebih dahulu**: untuk merilis lebih cepat (jangan bangun iOS untuk alat Node internal), atau untuk membatasi build per paket (paket khusus wasm tidak punya alasan untuk mendefinisikan varian ios/android).',
    'Layer 2: Per-target declarative overrides': 'Lapisan 2: Penimpaan deklaratif per target',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Tambahkan flag kompiler ke kode sumber yang dikompilasi crossbind dengan CMakeLists miliknya sendiri (kode sumber native Anda dan binding yang dihasilkan) untuk target yang cocok. Entri dari dependensi juga ditambahkan. Flag configure CMake (`-D…`) untuk pustaka upstream ditulis di `getBuildParams` milik resepnya (#11); larik di bawah `specs.cmake` ditolak.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Tambahkan flag `-s` / `-O` ke perintah emcc. Hanya wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Variabel lingkungan modul yang sedang berjalan. Sebuah nilai dapat berupa fungsi murni dari `(state, target)`, yang dipanggil crossbind di mana pun crossbind membaca env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), dan `_CROSSBIND_DATA_PATH_` di dalam nilai menjadi folder data runtime. `crossbind.config.js` tidak memiliki `env` di tingkat teratas.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Bundel file data ke preload `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Hilangkan nama `.a` tertentu dari baris penautan. Gunakan jika pustaka upstream bentrok dengan dependensi transitif lain.',
    'Layer 3: crossbind.config.js global': 'Lapisan 3: global crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Timpa pemeriksaan default “dapatkah target ini dibangun?” (default: mengembalikan true jika biner keluaran target sudah ada). Berguna untuk melewati target berat di subset CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without, dan overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` mencantumkan apa yang dipakai proyek untuk build: pustaka, sumber paket, bahasa, dan ekstensi aplikasi, masing-masing dipanggil dengan opsinya, seperti `gdal({ features: ['jpeg2000'] })` ([Graf](/reference/extension-api/libraries/#the-graph)). Paket platform sebuah pustaka ditautkan dalam urutan yang diberikan file `package.json` paket tersebut (topologis pnpm sesuai ADR-0002), dan pustaka dalam graf dengan `target.runtime` bernilai `'mt'` otomatis menaikkan build Anda ke `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` menghilangkan pustaka atau ekstensi yang akan dibawa graf, dan `overrides: { proj: { getBuildParams } }` membangun ulang pustaka dari kode sumber dengan flag lain ([Menyesuaikan build](/guide/customizing-a-build/)). Keduanya hanya dibaca di proyek yang sedang dibangun.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Arahkan ke `CMakeLists.txt` kustom alih-alih default proyek. Jarang diperlukan: CMakeLists bawaan crossbind berfungsi untuk hampir setiap proyek.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Lapisan 4: hook crossbind.build.js (khusus penulis paket)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Ini untuk penulis keluarga pustaka di `extensions/`, yang membungkus pustaka upstream. Aplikasi pengguna tidak menulis `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Pengambilan kode sumber: CLI mengunduh tarball di URL ini dan mengekstraknya.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Mengembalikan flag yang ditambahkan ke `cmake configure` (atau `configureProgram`, default `./configure`, jika `buildType: 'configure'`). Menerima `target` saat ini, jalur dependensi target ini (`depPaths.<libName>.header`, `.lib`), ekstensi pustaka (`'so'` di Android, `'a'` di tempat lain), dan folder build target.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Mengembalikan pustaka tambahan untuk ditambahkan ke baris penautan selain yang sudah dihubungkan oleh `dependencies`.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Variabel env saat build (CFLAGS, CXXFLAGS, LDFLAGS sebagai literal string). Berbeda dengan `targetSpecs[].specs.env` (#4), yang berlaku saat runtime.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] atau sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Tambal kode sumber upstream melalui regex. Gunakan jika pustaka upstream memiliki intrinsik CPU, pointer mentah, atau assembly khusus platform yang tidak dapat dikompilasi untuk target Anda.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Contoh nyata: gdal-wasm memakainya untuk membatasi intrinsik CPU; curl-wasm memakainya untuk mengganti panggilan socket dengan `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` menambal kode sumber yang diekstrak sekali, untuk setiap target. `sourceReplaceList` berjalan per target dalam build `configure`, pada salinan kode sumber milik target tersebut.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Perbaikan upstream yang belum ada di rilis yang dikunci ditulis di `patches` sebagai gantinya, sebagai unified diff yang diterbitkan upstream: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Patch diterapkan dengan `git apply` sebelum `replaceList`, dan patch yang tidak dapat diterapkan menghentikan build ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Jalankan perintah shell sebelum cmake configure (misalnya `autoreconf -fi` untuk proyek autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` menyisipkan file ke folder build sebelum configure (petunjuk linker empty.cpp milik gdal). `copyToDist` menyertakan file tambahan di samping artefak (cacert.pem milik openssl).',
    'Layer 5: System (machine-wide)': 'Lapisan 5: Sistem (seluruh mesin)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: kunci untuk seluruh mesin',
    'Required for iOS device builds (not the simulator).': 'Diperlukan untuk build perangkat iOS (bukan simulator).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Kunci unggahan mesin ini, yang menandatangani rilis aplikasi Android beserta bundelnya; `crossbind app key upload` mengaturnya ([Kunci unggahan](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Alias kunci unggahan di `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'File `.p8` kunci API App Store Connect, yang dipakai `crossbind app store --send` dan `crossbind app release` untuk menjangkau App Store Connect, yang dipakai unggahan sebagai pengganti akun Xcode, dan yang dipakai Apple untuk menotarisasi aplikasi macOS ([Menandatangani aplikasi macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` menyimpan jalur lengkapnya dan menolak teks kunci itu sendiri. Env: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'ID kunci, yang tersirat dari nama file jika file tersebut bernama `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        '“Issuer ID” kunci, yang ditampilkan App Store Connect di atas daftar kuncinya. Env: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Tempat langkah toolchain berjalan. `'DOCKER_EXEC'` memakai ulang kontainer berumur panjang yang Anda buat sendiri. crossbind tidak pernah membuatnya; jika kontainer tidak ada atau salah, crossbind mencetak perintah `docker run` yang tepat, beserta nama dan kedua mount kontainer tersebut. `'LOCAL'` melewati Docker dan memerlukan setiap toolchain terinstal. `'REMOTE'` mengirim langkah setiap image ke runner image tersebut, tanpa menunggu lock di bawah, dan menghentikan langkah untuk image tanpa alamat ([Build jarak jauh](/guide/remote-builds/)). Di Mac, `@crossbind/bridge-tools` membuat setiap bridge kecuali milik Android di bawah runner apa pun, sehingga build macOS atau iOS, yang dikompilasi Xcode, hanya berjalan di Mac. Di bawah kedua runner Docker, build yang berjalan bersamaan dikompilasi satu per satu, karena kontainernya berbagi memori VM Docker; build yang menunggu memberitahukannya dan menyebutkan `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Di bawah `RUNNER=REMOTE`, alamat runner image tersebut. Tokennya hanya berasal dari `CROSSBIND_TOKEN_<IMAGE>` di lingkungan. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Di bawah `RUNNER=REMOTE`, runner untuk setiap image yang tidak memiliki alamat sendiri; tokennya berasal dari `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Awalan registri untuk menarik image build, seperti `registry.example.dev/crossbind`. crossbind menambahkan digest rilis, sehingga build tetap dapat direproduksi. Env: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'Image untuk build wasm dan wasi sebagai pengganti image yang dikunci. Referensi tanpa digest rilis kehilangan jaminan reproduktibilitas. Env: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Sama, untuk build android. Env: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Sama, untuk aplikasi Android, yang dibangun dan dikemas di image android-app. Env: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Hanya melalui lingkungan. Image di Docker mesin ini yang dipasang build untuk image tersebut sebagai image alat Rust, untuk mengujinya. Ini kehilangan jaminan reproduktibilitas. Memasang image memerlukan Docker Engine 28 atau yang lebih baru.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Pengaturan ini berlaku untuk setiap proyek crossbind di mesin tersebut. Gunakan seperlunya: pengaturan ini tidak ikut terbawa bersama proyek.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` menyimpan sisa apa yang dimiliki crossbind di mesin tersebut: sesi masuk crossbind cloud (`credentials.json`), kunci unggahan Android (`keys/`), kunci debug Android (`android/`), dan, di Windows, secret milik ekstensi (`secrets/`). Apa yang diunduh atau dibangun ulang crossbind (crate, paket Conan, Hermes, cache Gradle) ada di `~/.crossbind/cache/`, yang dapat dihapus kapan pun tidak ada build yang berjalan. Rilis sebelumnya menyimpan pengaturan di `~/.crossbind.json` dan cache rilis tersebut di `~/.crossbind/` itu sendiri; eksekusi pertama setelah memperbarui dari rilis tersebut memindahkan pengaturan ke `~/.crossbind/config.json` dan menghapus cache tersebut, yang kemudian diunduh ulang build ke `cache/`. Kontainer `RUNNER=DOCKER_EXEC` memasang sebagian `cache/`: buat ulang kontainer tersebut setelah pembaruan, dan setelah menghapus `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, yang hanya diatur di lingkungan, mengirim setiap kompilasi C, C++, Objective-C, dan Objective-C++ melalui [sccache](https://github.com/mozilla/sccache), yang diarahkan ke sebuah cache oleh variabel `SCCACHE_*` miliknya: folder secara default, atau S3 dan R2 dengan `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION`, dan kunci `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Build wasm dikompilasi tanpanya: sccache tidak dapat menyimpan cache kompilasi emscripten mana pun.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind menambahkan platform dan arsitektur target ke `SCCACHE_C_CUSTOM_CACHE_BUSTER`, yang dimasukkan sccache ke hash setiap kunci, karena kompiler di image Windows mengambil targetnya dari namanya sendiri.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Mac memerlukan sccache di `PATH` (`brew install sccache`). Build Docker menjalankan sccache milik image, mulai dari keluarga image 1.0.21, dan menerima pengaturan berdasarkan nama, sehingga tidak ada kunci di baris perintah; `SCCACHE_DIR` dipasang, dan di bawah `DOCKER_EXEC` folder tersebut harus berada di dalam proyek.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` menolaknya, karena runner akan memerlukan kunci cache Anda.',
    'Defaults reference': 'Referensi nilai default',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Flag Emscripten (selalu aktif, diatur oleh buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 biarkan, ✅ aman untuk ditimpa, ⚠️ ubah hanya untuk alasan yang disebutkan.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: pengoptimalan maksimum. Biarkan kecuali Anda sedang menyelidiki masalah codegen.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: tanpa pengoptimalan.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: set instruksi SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, hanya wasm64: memori 64-bit, diatur oleh `target.arch`, bukan oleh flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (dan `-sSTACK_OVERFLOW_CHECK=1` di debug), jika penautan menyertakan Rust: stack untuk kode Rust; build C++ mempertahankan 64KB milik Emscripten. Ukuran di konfigurasi lebih diutamakan (lihat `STACK_SIZE` di bawah).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** dan **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, hanya mt: pool thread berisi paling banyak 2 worker, atau 1 jika `hardwareConcurrency` tidak tersedia. `PTHREAD_POOL_SIZE` dapat disesuaikan (lihat di bawah).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, hanya mt: hentikan jika pthread yang diminta lebih banyak daripada isi pool; tanpa pertumbuhan. Turunkan ke `1` (beri peringatan dan tumbuh) atau `0` (tumbuh tanpa peringatan) hanya jika kode Anda memulai thread tanpa batas.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, selalu: pustaka binding embind. Wajib.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, hanya arsip Bridge: menjaga pendaftaran embind (inisialisasi statis) tetap hidup. `export.wholeArchive: true` di aplikasi memulihkan tata letak lama yang menautkan semua arsip secara utuh; pustaka dapat mendeklarasikan hal yang sama di konfigurasinya sendiri.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, selalu: pengecualian C++ melalui Wasm EH. Wajib agar `throw` berfungsi.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, selalu: keluaran wasm, bukan asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, selalu: pembungkus modul ES yang diandalkan pembundelan crossbind.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, selalu: tanpa `eval` atau `new Function`. Wajib di bawah Content Security Policy yang ketat.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, selalu: ukuran tabel fungsi. Naikkan jika muncul “Cannot enlarge function table”.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, selalu: heap tumbuh saat runtime. Jangan menonaktifkannya.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, selalu: selalu menyertakan sistem file, yang diandalkan adaptor fs crossbind.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser dan node: backend sistem file baru, yang diandalkan OPFS.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` dan `fdatasync` pada file host berhasil alih-alih memicu trap di backend Node milik WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, selalu: namespace JavaScript yang diandalkan pembundelan crossbind.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 mengaktifkan integrasi BigInt WebAssembly untuk setiap mesin yang didukung. Karena itu, crossbind mengandalkan default toolchain tersebut alih-alih meneruskan pengaturan `WASM_BIGINT` yang sudah usang; nilai `i64` tetap melintasi batas JavaScript sebagai `bigint`.',
    'Per-runtimeEnv flags': 'Flag per runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flag CMake (diatur oleh getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: platform, arch, runtime, dan buildType, untuk perutean.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm dan ios: pustaka statis, yang diwajibkan emcc dan framework iOS.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: pustaka bersama, yang diwajibkan pemuatan dinamis Android.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm dan ios: kebalikan dari yang di atas.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: penguncian toolchain.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: level API NDK, tetap (lihat level API Android di bawah).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: satu runtime C++. Setiap pustaka aplikasi menautkan satu-satunya `libc++_shared.so` yang disertakan aplikasi, karena Android membandingkan `type_info` berdasarkan alamat.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: versi minimum iOS, tetap (lihat target deployment iOS di bawah).',
    'System defaults': 'Default sistem',
    Variable: 'Variabel',
    Source: 'Kode sumber',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Penguncian image Docker',
    'Android API': 'Android API',
    'CMake flag': 'Flag CMake',
    'iOS deployment': 'Deployment iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'disematkan (release) / penanda (debug)',
    'iOS only': 'Hanya iOS',
    'Emscripten cache': 'Cache Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` di image web',
    'WASI flags (`-p wasi`)': 'Flag WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Kompilasi (C dan C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` untuk C++). `--target` yang eksplisit itu penting: clang milik sdk masih memakai wasip1 secara default. Fitur target `-mexception-handling` adalah yang membuka `setjmp.h` milik wasi-libc; mesin hanya menjalankan format EH standar, karena itu ada pengaturan legacy tersebut.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Penautan (setelah setiap arsip, karena urutan penting): `-lunwind -lsetjmp -lwasi-emulated-*`, ditambah `assets/wasi-runtime/stubs.c` (keluarga `dlopen` yang gagal dengan bersih, `pthread_atfork` tanpa operasi).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` mengarahkan `SEEK_END` melalui `fstat` dan `SEEK_SET` absolut. Ini menjaga penulisan berikutnya tetap di posisi yang dikembalikan dengan libc p3 milik wasi-sdk 34, termasuk offset negatif relatif terhadap akhir.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Flag tambahan per target: `targetSpecs[].specs.binary.wasiFlags`.',
};
