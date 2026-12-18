// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Indonesian, keyed by its English.
export default {
    'Publishing packages': 'Menerbitkan paket',
    'A library package exports its descriptor from the package root.':
        'Paket pustaka mengekspor deskriptornya dari akar paket.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Paket pustaka mengekspor deskriptornya dari akar paket. Proyek menginstalnya untuk build dan mencantumkan ekstensinya di konfigurasinya.',
    'Choose the package layout': 'Memilih tata letak paket',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Mulailah dengan `npm create crossbind@beta -- my-lib Library Prebuilt` untuk pustaka siap pakai. Gunakan satu paket jika kode sumber dan arsitektur yang didukung muat bersama. Untuk arsip besar, letakkan deskriptor di paket dasar dan cantumkan [paket platform](/reference/extension-api/libraries/#libraries) di `library.packages`.',
    'Write the descriptor': 'Menulis deskriptor',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Deklarasikan paket yang diimpor deskriptor sebagai dependensi. Atur `type` ke `module`, ekspor `./index.js`, dan sertakan kata kunci `crossbind-extension`. Sertakan file header dan arsip dalam file yang diterbitkan. Instal alat build sebagai dependensi pengembangan.',
    'Build and try it': 'Membangun dan mencoba',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Gunakan `npm pack` untuk membuat tarball. Di proyek bersih yang menggunakan pustaka, jalankan `crossbind add ./paper-1.0.0.tgz` dan panggil salah satu fungsinya. Periksa setiap arsitektur yang ingin Anda terbitkan.',
    'Platform packages': 'Paket platform',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Paket dasar memberi tahu crossbind tempat arsip setiap platform tersedia. Bangun setiap paket platform sebelum mengemasnya. Build iOS menautkan arsip untuk SDK yang diminta melalui modul React Native.',
    'Building upstream sources': 'Membangun kode sumber upstream',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[Resep](/reference/config/crossbind-build/) dapat mengunduh, memverifikasi, dan menambal arsip kode sumber. Sematkan versi upstream dengan `nativeVersion` dan unduhannya dengan `sha256`.',
    'Native dependencies': 'Dependensi native',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Deklarasikan dependensi ekstensi dan paket npm-nya bersama-sama. Grafik dependensi yang sudah diselesaikan menentukan urutan build dan arsip mana yang ditautkan oleh proyek yang menggunakan pustaka.',
    Licenses: 'Lisensi',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Kirimkan lisensi upstream, identifikasi revisi kode sumber, dan sertakan pemberitahuan untuk kode yang dibundel. [Periksa lisensi](/reference/cli/licenses/) di build proyek yang menggunakan paket sebelum menerbitkan.',
    'Rust crates': 'Crate Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Paket yang mengirimkan crate Rust mencantumkan `rust({ crate: '.' })` di deskriptor. Sertakan kode sumbernya dan Cargo.toml agar proyek yang menggunakannya dapat menghasilkan binding.",
};
