# Indonesian glossary

How the site speaks Indonesian. Every Indonesian string follows it, and a new term is added here before a page uses it.

## Voice

Sources opened for these decisions, 4 Dec 2026: Microsoft's Indonesian localization style guide
(aka.ms/indonesian-styleguide, 47 pages), the Microsoft Terminology Collection's Indonesian file (INDONESIAN.tbx, the
reference glossary here: a term marked "(Microsoft)" below is its entry for the term's sense), id.react.dev's
translation guide (TRANSLATION.md) with its wiki's Glosarium and Panduan Penulisan Umum, which name EYD V (Ejaan yang
Disempurnakan, fifth edition), KBBI and the RSNI3 8527:2018 IT glossary as their references, Google Play Console Help
in Indonesian (support.google.com/googleplay/android-developer, hl=id) and Creative Commons 4.0's official Indonesian
legal code (creativecommons.org/licenses/by/4.0/legalcode.id).

- Standard Indonesian (bahasa Indonesia baku), spelled as EYD V and KBBI spell it, with the locale `id` (the same
  output as `id-ID`; Node 25.8, ICU 78.2, CLDR 48): a point between thousands and a decimal comma, 1.234 and 12.345,6,
  65% with no space, and "30 November 2026". Malay (`ms`) is another language, which the site does not serve.
- The reader is Anda, always with its capital, as id.react.dev's Glosarium ("you → Anda"), Microsoft's guide and
  Google Play Console's help write: "Dengan ekstensi, Anda dapat menghubungkan alat pihak ketiga." Chosen by the
  maintainer on 4 Dec 2026 over kamu, the familiar you of consumer apps, which developer documentation rarely writes.
  A sentence names Anda only where it needs a subject: an instruction is the bare imperative ("Tambahkan C++ dan Rust
  sesuai kebutuhan."), and a possessive follows its noun ("proyek Anda"), never -mu. Prose writes dapat ("Anda dapat
  …"), as Microsoft's examples do. Microsoft's guide (2.1.2) asks for no please (tolong, mohon, silakan), sebaiknya over
  disarankan, pembaruan and perbarui over pemutakhiran and mutakhirkan, cara over bagaimana caranya, and the short
  everyday word (perlu, butuh).
- A button, a link, a menu item and a demo's title are the imperative, as Microsoft labels its controls (Simpan,
  Batalkan, Pilih): Jalankan, Salin, Tutup, Atur ulang, Masuk, Keluar, Mulai, Coba, "Baca panduan", "Baca pengodean
  yang ditolak TextDecoder". A state is a word, not a sentence: "Tersalin", "Menjalankan…", "Memuat…". Prose names a
  control in double quotes, as Microsoft's guide (4.1.14) does ("Klik tombol “Berikutnya”"): "Tekan “Jalankan” lagi."
- Capitals as the English has them, as Microsoft's guide (4.1.5) asks, which warns that over-capitalization is
  awkward: a heading, a page's title, a button and a menu item capitalize their first word and proper names alone
  ("Mulai cepat", "Thread dan worker", "Baca panduan"), never every word.
- Nobody is named by gender: Indonesian has none in its pronouns (dia, mereka), and the site writes pengembang,
  pengguna, penguji and kontributor, never a word in -wan or -wati (Microsoft's guide 3.1): "orang yang menguji
  aplikasi", "para pengembang". Para marks people as many where the English's plural matters (Microsoft's guide 4.1.4).
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal. A product's own label stays as the product shows it
  in English, in double quotes, a path's steps joined by ›: “Settings” › “Accounts” › “Manage Certificates”. An
  operating system's own places, which Windows and macOS show in Indonesian, take those names, unquoted, as the French
  and German pages do: menu Mulai, Pengaturan and Pengaturan Sistem, folder Aplikasi; a button among them is quoted:
  “Hapus instalan”.
- English terms follow the Microsoft Terminology Collection, chosen by the maintainer on 4 Dec 2026 over id.react.dev's
  Glosarium: pustaka (library), paket (package), kerangka kerja (framework), file, browser, server, kesalahan (error),
  unduh (download), pengaturan (settings), masuk (sign in), pratinjau (preview), rilis (release). Microsoft's entry
  stands for its own sense alone: where its word names another thing, the English that developers write stays, as
  id.react.dev keeps it. Microsoft's alur is a flow, not a program's thread; bendera a message's flag, not a
  compiler's; bingkai a picture's or a page's frame, not zstd's; panggilan balik a telephone's callback; citra a
  picture, not a container's image. Where Microsoft has no entry, id.react.dev's Glosarium decides (hook, bundler,
  native), then developers' usage. On a page's first use the English stays in parentheses where a reader may know only
  it: "pustaka (library)". The parentheses go in the first body sentence that uses the term, never in a heading, a
  table cell or the page's description.
- No italics: id.react.dev writes an English term in italics, as EYD V asks of a foreign word (*file*), but the site's
  inline markup is code, bold and links alone (tooling/learn/src/inline.jsx), and Microsoft writes its loanwords plain
  (file, browser, server).
- An English term takes no Indonesian affix where an Indonesian verb says it: membangun (build), mengompilasi
  (compile), menautkan (link), mengimpor (import), menyebarkan (deploy), mengunggah (upload). Where one must, the affix
  takes a hyphen, as EYD V and Microsoft's guide write it ("dapat di-boot"). A name, inline code and a placeholder take
  none, -nya included: the sentence says what the value is, "pustaka {name}", "file `crossbind.config.js`", "fungsi
  `initNative`", never "{name}-nya".
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- A count's noun is the same after every number, as Indonesian grammar has it and as CLDR's one category for `id`
  (other) says: "0 file", "1 file", "1,5 jam", "3 file". It is never doubled after a number or a word of quantity
  ("beberapa file", never "beberapa file-file"). The catalog's singular entry reads as its plural.
- Numbers and units: the `id` locale's (1.234, 12.345,6, 65%). A version keeps its points (2.0.0-beta.85), as
  Microsoft's guide (5.2) keeps them, and a year, a port or an EPSG code is not grouped. A size or a time is in the
  units the demos print, after a space: "19,6 KB", "1,2 s", "12 ms". A coordinate pair is "{x}; {y}", as each number
  takes a decimal comma. A size in pixels is written as the English writes it: 1024 × 768, 4032×3024.
- Punctuation is English's, as Microsoft's guide (4.1.14) says: a colon right after its word; a comma before the dan
  or atau that closes a list of three or more, as EYD V and `Intl.ListFormat('id')` write it ("Web, Android, dan
  iOS"); quotation marks “ ” with ‘ ’ inside them; an em dash becomes a comma, a colon or parentheses, and a range keeps
  the en dash, unspaced (2024–2026). Where the code joins what it shows, Indonesian writes as English does: ", "
  between a list's items and a description's parts, "; " where English puts a semicolon, ": " between a label and its
  value, ". " after a sentence and a space between words (`separatorsOf` in src/i18n/index.js).
- The headline reads "Rangkaian alat lintas platform\nuntuk JavaScript".
- The three claims are "Tetap pakai stack Anda", "C++ dan Rust tanpa binding" and "Rilis ke toko aplikasi".
- Upper case goes through the page's language (`toLocaleUpperCase('id')`); Indonesian has no letter of its own to
  case: "SUMBER ANDA", "YANG ANDA RILIS".
- A link to a guide page names the page as its Indonesian title does: "[Thread dan worker](/guide/threads/)".
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, and a reason to pick a tool is a
  sentence about the reader: "Anda juga ingin aplikasi yang sama di ponsel."
- The prompt a reader pastes into their agent is the reader's own words to it, in the imperative, which takes no
  pronoun, and in the formal tone Microsoft's guide (5.3) asks of Copilot prompts: "Baca dan ikuti petunjuk di {url}
  untuk menambahkan crossbind ke proyek ini."
- Place names in sample data take their Indonesian names where they have one (Kairo, Moskwa, Jenewa, Wina, Praha),
  every other as written (Beijing, Tokyo, Mumbai, Istanbul).
- Privacy, Terms and License are translated for information: each says "Terjemahan ini hanya untuk informasi; yang
  mengikat adalah [teks bahasa Inggris]({href})." (DocumentPage, from the page's `bindingInEnglish`), and its dates and
  periods are translated as written. A licence's words are Creative Commons 4.0's official Indonesian legal code's:
  "apa adanya" (as is), jaminan (warranty), "kecocokan untuk tujuan tertentu", "tidak adanya pelanggaran" (no
  infringement), bertanggung jawab (liable). The MIT License has no official Indonesian translation; its copyright line
  keeps the notice and the names as written and says the rest as the footer does: Copyright (c) 2026 Buğra Sarı dan
  kontributor crossbind.

## Terms

Every term Turkish decided, with its Indonesian, and the words the Indonesian pages use most. A term marked
(Microsoft) is the Microsoft Terminology Collection's entry; the English in parentheses goes in a page's first body
sentence that uses the term.

| English | Indonesian |
|---|---|
| abort (a program's) | membatalkan program (abort), menghentikan paksa |
| abuse | penyalahgunaan |
| accelerator, separator (a menu's) | pintasan, pemisah |
| access key (a storage's) | kunci akses |
| action sheet (Apple) | lembar tindakan |
| adapter | adapter |
| addon (Node-API) | addon, the name Node.js gives it: "addon Node-API" |
| age rating | peringkat usia (Microsoft's rating, peringkat) |
| agent (coding) | agen AI; agen coding where the English names the kind: "Copilot, atau agen coding lainnya" |
| allowlist | daftar izin |
| amplification (XML entities) | amplifikasi: batas amplifikasi |
| app | aplikasi (Microsoft), never apl |
| App Group | App Group, as Apple names it |
| App Review, TestFlight | as Apple names them: "setelah App Review", "melalui TestFlight" |
| app store | toko aplikasi; a store by its name: App Store, Google Play, Microsoft Store |
| archive (Xcode) | mengarsipkan |
| area of use (a CRS's) | area penggunaan |
| array | larik (Microsoft); (array) on a page's first use; a JavaScript typed array stays typed array |
| as is (a license's) | apa adanya, as Creative Commons 4.0's Indonesian legal code writes it: "DISEDIAKAN “APA ADANYA”" |
| associated data, ciphertext, test vector | data terkait, cipherteks, vektor uji |
| async function | fungsi asinkron: "Fungsi Rust asinkron" |
| attack names (billion laughs, quadratic blowup) | as written: "serangan billion laughs" |
| attribute (Rust; a GIS feature's; XML) | atribut (Microsoft); for Rust, "atribut (attribute)" on first use |
| axis | sumbu |
| Back (Android's) | tombol Kembali (Microsoft's Kembali): "tombol Kembali Android"; a page takes it: menangani: "halaman menangani tombol Kembali" |
| backoff | jeda yang makin panjang (backoff) |
| backslash | garis miring terbalik |
| balloon (a tray icon's notification) | balon |
| band (a raster's) | band, as Indonesian remote sensing writes it: "band 1" |
| binary | biner (Microsoft) |
| bind, bound (a C++ or Rust name) | tersedia di JavaScript; to make it so: menyediakan di JavaScript: "Anggota public tersedia di JavaScript" |
| binder, scaffolder | generator binding, generator proyek |
| binding | binding: "binding dan tipe TypeScript". Microsoft's pengikatan names the act of linking, not the layer crossbind generates |
| blob | blob |
| bounding box | kotak pembatas |
| branch, default branch (Git) | cabang, cabang default (Microsoft); a commit stays commit |
| bridge (generated) | bridge (Microsoft): "bridge yang dihasilkan" |
| browser | browser (Microsoft); never peramban |
| browser engine, web engine | mesin browser, mesin web |
| bucket (R2's) | bucket |
| budget (an error budget) | margin kesalahan |
| buffer (memory) | buffer (Microsoft); in a title, memori: "Pointer dan memori" |
| bug | bug |
| build (noun) | build (Microsoft): "build produksi", "build gagal" |
| build (verb) | membangun (Microsoft's bangun): "membangun aplikasi"; mengompilasi where the English says compile |
| bundle (a bundler's output), bundle id (Apple) | bundel (Microsoft): "langkah bundel"; Bundle ID as Apple writes it |
| bundler | bundler, as id.react.dev keeps it |
| by default | secara default (Microsoft) |
| by hand | secara manual |
| by value, in place | berdasarkan nilai, langsung di tempatnya |
| cache | cache (Microsoft) |
| call site | tempat pemanggilan |
| callback | callback, as id.react.dev keeps it (Microsoft's panggilan balik is a telephone's); a log callback: callback log |
| Cancel (a dialog's button) | “Batal”, as iOS and Android label it; OK stays OK |
| caret range, minor bump | rentang caret, kenaikan versi minor |
| cast | konversi eksplisit (cast) (Microsoft) for a value; a TypeScript cast, which converts nothing, stays cast |
| certificate chain | rantai sertifikat |
| certificate, certificate signing request (CSR) | sertifikat (Microsoft), permintaan penandatanganan sertifikat (CSR) |
| Changelog | Log perubahan (Microsoft), the page's name too |
| channel (an extension's: `app:part`, opened by the app) | saluran (Microsoft): "saluran `app:part`" |
| channel, pipe | saluran, pipa (pipe) |
| character set | tataan karakter (Microsoft) |
| chart | bagan |
| cheat sheet, pitfalls | referensi cepat, jebakan: "Jebakan umum" |
| check (one `crossbind doctor` runs); it passes | pemeriksaan; berhasil (Android Developers) |
| checklist | daftar periksa (Microsoft) |
| checksum | checksum (Microsoft) |
| chroma subsampling | subsampling kroma; (chroma subsampling) on first use |
| client | klien |
| client component (React) | Client Component, as React names it |
| clipboard | clipboard (Microsoft) |
| codebase | basis kode: "satu basis kode" |
| codec | codec, as the demos print it |
| collaborator | kolaborator |
| command, command line | perintah, baris perintah (Microsoft) |
| command-line tool | alat baris perintah |
| commit (a database's) | menerapkan (commit) |
| common name (a certificate's) | common name, the X.509 field's name |
| compass points (N, S, E, W) | LU, LS, BT, BB |
| compile (noun), compiler | kompilasi (Microsoft), kompiler: "kompilasi di server playground" |
| Compress (a button) | Kompresi, as Microsoft labels it, like Konversi |
| compress, compression | mengompresi, kompresi (Microsoft's compress) |
| config (a tool's) | konfigurasi (Microsoft): "konfigurasi alat tersebut" |
| conformal, equal-area (projections) | konformal, sama luas: "proyeksi konformal", "proyeksi sama luas" |
| conformance kit | perangkat uji kesesuaian |
| console | konsol |
| constructor | konstruktor (Microsoft) |
| consumer (a project that uses a library) | proyek yang menggunakan pustaka |
| container | kontainer (Microsoft) |
| content-addressed | dengan alamat berbasis konten |
| contour lines | garis kontur |
| contract (an extension's) | kontrak |
| contribution (to a channel) | kontribusi |
| contributor | kontributor (Microsoft): "dan kontributor crossbind" |
| convex hull, concave hull | selubung cembung, selubung cekung |
| coordinate sequence, offset curve | urutan koordinat, garis sejajar |
| copy, paste | salin, tempel (Microsoft): "Salin", "Tempelkan ini ke …" |
| copyright notice, permission notice | pemberitahuan hak cipta (Microsoft), pemberitahuan izin |
| coverage (GEOS, polygons that share borders) | cakupan (Microsoft); (coverage) on first use |
| CPU intrinsics, symbol clash | intrinsik CPU, bentrokan simbol |
| crash, crash report | crash, laporan crash |
| crate | crate |
| credentials | kredensial |
| cross, crossing (between JavaScript and C++) | melintas, perlintasan |
| daemon | daemon |
| dash (a command line's) | tanda hubung |
| data files (assets) | file data |
| database | database (Microsoft): "database SQLite", "file database" |
| dataset | himpunan data (Microsoft) |
| debug | debug (Microsoft): "build debug" |
| debug symbols, stripped | simbol debug, tanpa simbol (stripped) |
| decompress | mendekompresi, dekompresi: "kompresi lalu dekompresi" |
| deep copy | salinan penuh; deep-copied: disalin penuh |
| dependency | dependensi (Microsoft) |
| deploy | menyebarkan (Microsoft's sebarkan): "menyebarkan situs" |
| deprecated | tidak digunakan lagi (Microsoft) |
| dereference | dereferensi |
| derived class, base class, extend (a class) | kelas turunan, kelas dasar, mewarisi; inheritance: pewarisan |
| descriptor | deskriptor |
| destroy, release (a native object) | menghancurkan, melepaskan; take ownership: mengambil alih kepemilikan |
| destructor | destruktor |
| dev dependency, optional peer | dependensi pengembangan (dev dependency), dependensi peer opsional |
| dev server | server pengembangan |
| Developer Mode (iOS) | Mode Pengembang, in Pengaturan › Privasi & Keamanan, as iOS names it |
| developer, user | pengembang, pengguna (Microsoft) |
| device flow (OAuth), scope | alur otorisasi perangkat (device flow), cakupan (Microsoft) |
| DevTools tabs | as Chrome names them, in “ ”: “Performance”, “Memory”, “Network”, “Sources” |
| dictionary (compression) | kamus (Microsoft) |
| digest (a hash function's output) | digest (Microsoft); the function by its name: algoritma digest |
| direct runtime | runtime langsung |
| disk image | image disk, as a container's image is image |
| Docs | Dokumentasi |
| document picker | pemilih dokumen |
| download | unduh, unduhan (Microsoft): "Unduh", "unduhan pertama" |
| draft | draf |
| drop (files dropped on a page) | peletakan file; to drop: meletakkan |
| Ecosystem, Integrations, Examples, Support | Ekosistem, Integrasi, Contoh, Dukungan |
| effect (React) | efek (Microsoft): "efek React" |
| element (XML) | elemen (Microsoft) |
| elevation model, georeferencing, ellipsoid | model elevasi, georeferensi, elipsoid |
| emit | memancarkan |
| encoding (text), code page | pengodean (Microsoft), halaman kode (Microsoft) |
| encrypt, encryption | mengenkripsi, enkripsi (Microsoft) |
| endpoint | titik akhir |
| entitlement | entitlement, as Apple names it |
| entity (XML) | entitas (Microsoft): entitas eksternal, entitas parameter |
| enum | enum: "enum `GEOSBufCapStyles`" |
| error | kesalahan (Microsoft): "Terjadi kesalahan"; an Error object in code stays as it is |
| escape hatch | jalan keluar |
| event | kejadian (Microsoft, as in handler kejadian) |
| exception | pengecualian (Microsoft); (exception) on first use |
| executable | program: "program native"; the file: file program |
| execution alias | alias eksekusi |
| exit code | kode keluar (Microsoft Learn); "keluar dengan kode 1" |
| export compliance, privacy manifest | kepatuhan ekspor, manifes privasi |
| express, implied (a license's) | secara tegas, secara tersirat; "including without limitation": termasuk, tanpa terbatas pada; merchantability: jual beli; tort: perbuatan melawan hukum; damages: ganti rugi; deal in: memperlakukan |
| extended attributes | atribut tambahan (extended attributes) |
| extension | ekstensi (Microsoft) |
| extension page headings | Menginstal, Penggunaan, Opsi, Platform, Mengganti atau mengecualikan, Yang dilakukannya |
| fail closed | berhenti dengan gagal (fail closed) |
| fall back | beralih ke |
| feature (a GIS vector record) | fitur (Microsoft) |
| feature graphic (Google Play) | grafis fitur |
| field (a struct's, a config's, package.json's) | bidang (Microsoft); (field) on a page's first use: "bidang (field) `license`" |
| file extension | ekstensi file |
| file manager | manajer file |
| file system | sistem file: Microsoft writes sistem berkas, with the berkas the site does not write |
| file, folder, directory, path | file, folder, direktori, jalur (Microsoft) |
| fingerprint, issuer (a certificate's) | sidik jari, pengeluar sertifikat |
| first-party | resmi |
| fixture, nightly, sysroot, dist-tag, lockfile | as written |
| flag (compiler) | flag: "flag kompiler" (Microsoft's bendera marks a message) |
| flat binding ABI | ABI binding datar |
| floating point | titik mengambang |
| footprint (a raster's) | batas area |
| form factor | bentuk dan ukuran (Microsoft) |
| frame (zstd) | frame: "frame zstd" (Microsoft's bingkai is a picture's or a page's) |
| framework | kerangka kerja (Microsoft); (framework) on first use |
| free (a license's: "free under the MIT license") | gratis dan bebas, both, as the MIT license grants both: "dapat digunakan secara gratis dan bebas di bawah lisensi MIT"; beside open source, gratis alone: "Gratis dan sumber terbuka" |
| free (a price: a Free plan, a free Personal Team) | gratis |
| free (memory) | membebaskan: "membebaskan memori" |
| free function | fungsi bebas (free function) |
| friendly name (a certificate's) | nama yang mudah diingat |
| full trust | kepercayaan penuh (full trust) (Microsoft) |
| full-text index, stemming | indeks teks lengkap, pengakaran |
| garbage collector | pengumpul sampah (Microsoft's garbage collection, pengumpulan sampah); (garbage collector) on first use |
| generate | menghasilkan: "file yang dihasilkan" |
| geodesic, rhumb line | geodesik, loksodrom |
| geospatial, imaging | geospasial, pencitraan |
| global scope, top-level await | cakupan global, `await` tingkat atas |
| global shortcut (a desktop app's) | pintasan global |
| glue code | kode perekat; (glue code) on first use |
| graticule | jaring koordinat; (graticule) on first use |
| greyscale | skala abu-abu |
| ground control point, satellite scene | titik kontrol tanah, citra satelit |
| guard page, stack overflow | halaman penjaga (guard page), luapan stack (stack overflow) |
| guard, lifecycle | pelindung, siklus hidup |
| Guide | Panduan (Microsoft) |
| handle (a native object's) | handel (Microsoft, a program's token for an object) |
| handler (a parser's callback) | handler (Microsoft's event handler, handler kejadian): handler awal |
| handshake (TLS) | handshake: "handshake TLS" |
| hard-coded | ditulis langsung di kode |
| hardened runtime | hardened runtime, as Apple names it |
| hash | hash (Microsoft) |
| header (a file format's: JPEG, gzip, a blob's) | header (Microsoft): "header JPEG" |
| header (C, C++) | file header, always with file: "file header C++" |
| header (HTTP) | header HTTP; a named one: header COOP/COEP |
| heading (a task's) | the me- verb: "Mengimpor file .rs", "Membangun untuk produksi"; a call to act is the imperative: "Laporkan bug" |
| heap (memory) | heap; the stack is stack |
| helper | fungsi bantu (a function), alat bantu (a tool) |
| hillshade | bayangan bukit; (hillshade) on first use |
| hold, held (an event) | menahan, kejadian yang ditahan |
| Home Screen | Layar Utama |
| hook | hook, as id.react.dev keeps it |
| host (a server that serves the site) | server |
| host (the app's native side) | host (Microsoft) |
| hosted runner | runner yang di-host |
| hot reload | hot reload, as the tools name it |
| hour, minute (a run's time) | jam, mnt |
| HTTP request, response, body, query | permintaan, respons, isi, kueri; a range request: permintaan rentang |
| idempotent | idempoten |
| identifier | pengidentifikasi (Microsoft) |
| idle | diam (Microsoft) |
| image (a container's) | image: "image toolchain" (Microsoft's citra reads as a picture) |
| image family (toolchain) | keluarga image |
| immutable, mutable | tidak dapat diubah (immutable), dapat diubah |
| import (verb) | mengimpor (Microsoft's impor) |
| include (C++), include path | menyertakan, jalur include |
| installation | penginstalan (Microsoft) |
| installer | penginstal, as Microsoft names Windows Installer (Penginstal Windows; alat penginstal too); setup program: program penyiapan |
| instance, instantiation | instans (Microsoft), instansiasi |
| integer | bilangan bulat; 64-bit integer: bilangan bulat 64-bit |
| intersection, union, difference (GEOS) | irisan, gabungan, selisih |
| isolate (V8), state, world (WIT), slash command, pipeline, thread pool | as written |
| issue (GitHub) | issue, as GitHub names it: "buka issue" |
| key pair, keystore | pasangan kunci, penyimpanan kunci (keystore) |
| keychain | keychain; Apple's app by its English name, “Keychain Access” |
| keyword | kata kunci (Microsoft) |
| launch, launch screen | peluncuran, layar peluncuran |
| launcher (a program that starts another) | peluncur |
| layer (GIS) | lapisan (Microsoft) |
| layout | tata letak (Microsoft) |
| leave out (an extension) | mengecualikan |
| legacy | lama |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it |
| lesson, step (the tutorial's) | pelajaran, langkah (Microsoft) |
| liability, liable | tanggung jawab, bertanggung jawab, as Creative Commons 4.0's Indonesian legal code writes them |
| library | pustaka (Microsoft); (library) on first use |
| link (native code), linker | menautkan (Microsoft's tautkan), linker: "kode ditautkan" |
| listener (an event's) | pendengar |
| listing (a store's) | listingan, as Google Play Console's help writes it: "listingan Google Play Store" |
| loader (JavaScript) | pemuat: "pemuat JavaScript"; (loader) on first use |
| locale, localization | lokal, pelokalan |
| lock file | file kunci (lock file) |
| log (what a program writes) | log (Microsoft); a log callback: callback log |
| longitude, latitude | bujur, lintang |
| loop | perulangan |
| macro | makro (Microsoft) |
| main export (a package's) | ekspor utama |
| main process (a desktop app's) | proses utama |
| maintainer (a Debian package's) | pengelola |
| major version | versi utama |
| manifest | manifes; a multi-arch index: indeks multi-arsitektur |
| market (Partner Center) | market (Microsoft) |
| mask, noise | masker (Microsoft), derau: "masker validitas" |
| matrix (GitHub Actions) | matriks |
| memory | memori (Microsoft) |
| memory leak | kebocoran memori |
| menu bar, tray, notification area | bilah menu, baki, area notifikasi; a system tray icon: ikon baki sistem |
| metadata | metadata (Microsoft) |
| method, accessor method | metode (Microsoft), metode pengakses |
| mirror | mirror |
| mobile, desktop, web | seluler (Microsoft), desktop (Microsoft), web: "web, seluler, dan desktop" |
| mount | memasang (id.react.dev's pasang): "memasang direktori" |
| multi handle (curl) | handel multi |
| multithreaded, single-threaded | multithread, single-thread: "build multithread" |
| mutex | mutex |
| namespace (XML) | namespace |
| native | native, as id.react.dev keeps it: "kode native", "aplikasi native" |
| native view | tampilan native |
| network share | folder bersama jaringan |
| networking | jaringan |
| notarize (Apple) | menotarisasi, notarisasi |
| notice (a license's), `--notices` | pemberitahuan |
| NULL-terminated | diakhiri NULL |
| number (a type) | angka; the lesson's title: Angka |
| offline | offline, as developers write it, not luring |
| offset, strip, northing, geotransform, driver, reentrant, chunk, interlaced, symlink, hardlink, lossless, lossy, near-lossless | as written |
| opaque | tertutup |
| open options (GDAL) | opsi pembukaan |
| open source | sumber terbuka (Microsoft) |
| optimization | optimalisasi |
| optional (`std::optional`) | nilai opsional (Microsoft's opsional); in a sample's title, optional: "Kesalahan & optional", the Samples menu's 21 characters leaving no room for dan |
| origin, cross-origin | origin, lintas origin; cross-origin isolation: isolasi lintas origin (cross-origin isolation) |
| OS places | as the Indonesian system names them, unquoted: menu Mulai, Pengaturan, “Hapus instalan” (Microsoft); Pengaturan Sistem, folder Aplikasi (macOS); folder unduhan, its name following the locale |
| out-parameter | parameter keluaran |
| output (a run's, a build's) | keluaran: "keluaran program", "folder keluaran" |
| overlay (GEOS: intersection, union, difference) | overlay (Microsoft) |
| overload | overload: "overload fungsi" |
| override | menimpa (a C++ method); penimpaan (override) (npm's) |
| overview (a raster's) | overview: "overview raster" |
| package | paket (Microsoft); (package) on first use |
| package manager | pengelola paket; (package manager) on first use |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | pengemas (Microsoft) |
| page thread | thread halaman |
| page update, update of the page | pembaruan halaman |
| panic | panic |
| parse, parser | mengurai (Microsoft's urai), parser (Microsoft) |
| part (an app's, `app:part`) | bagian: "bagian native aplikasi" |
| password manager | pengelola kata sandi |
| password, permission, notification, shortcut | kata sandi, izin, pemberitahuan, pintasan (Microsoft) |
| patch (security) | patch keamanan, ditambal |
| performance, benchmark | performa, tolok ukur (Microsoft) |
| persist, persistent | menyimpan secara permanen, penyimpanan permanen |
| pin, pinned (a version, a digest, an image) | mengunci, dikunci, versi terkunci; Microsoft's sematkan pins to a screen or embeds: "bitcode yang disematkan" |
| placeholder | tempat penampung |
| plain Rust | Rust biasa |
| plan (Cloudflare's) | paket langganan, as paket is a package |
| playbook (docs/playbooks) | playbook |
| playground | playground, with its capital where the English has one: "Coba di Playground", "server playground"; its address stays /id/playground/ |
| plugin | plugin (Microsoft) |
| pointer | pointer (Microsoft); a Git LFS pointer file: file pointer Git LFS |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): pustaka, "pustaka crossbind" where it must be told from another's. The guide page "Prebuilt libraries" is "Pustaka siap pakai". |
| post-quantum | pascakuantum |
| prebuilt | siap pakai: "pustaka siap pakai" |
| predicate | predikat |
| predictor (compression) | prediktor |
| prefix | prefiks |
| preopen (WASI) | buka terlebih dahulu (preopen) |
| prepared statement | pernyataan yang disiapkan; a SQL statement: pernyataan |
| prerelease | prarilis |
| preview | pratinjau (Microsoft) |
| private key, public key | kunci privat, kunci umum (Microsoft) |
| production | produksi: lingkungan produksi, build produksi |
| profile (performance) | membuat profil performa |
| progressive, baseline (JPEG) | progresif, baseline |
| projection, projected CRS | proyeksi, CRS terproyeksi |
| promise | promise |
| prompt (the line a reader pastes into their agent) | the reader's own words to the agent, in the imperative: "Baca dan ikuti petunjuk di {url} …"; the word itself: prompt |
| provenance | provenance, as npm names it; a build's record: catatan asal-usul (provenance) |
| proxy | proxy |
| public (a package's headers or API) | publik; public and private stay as C++ keywords for members |
| publish (to an app store) | menerbitkan (Microsoft's terbitkan): "Menerbitkan ke toko aplikasi" |
| publisher, publication | penerbit, penerbitan, as publish is menerbitkan |
| pull request | permintaan pull (pull request) (Microsoft) |
| query plan, trigger (SQL) | rencana kueri, pemicu; VIEW as written |
| quick action | tindakan cepat |
| race condition | race condition; to race: berebut (race) |
| read-only | baca-saja (Microsoft) |
| recipe | resep |
| reclaim (a garbage collector's) | mengambil kembali |
| record | rekaman (a data row, a TLS or DNS record); an App Store Connect record: catatan |
| redirect | pengalihan |
| registry (npm, crates.io, container images) | registri (Microsoft) |
| regular expression | regex (Microsoft) |
| release (a version) | rilis (Microsoft): "rilis 2.0.0" |
| release (putting one out), GitHub release | rilis, merilis; GitHub Release, as GitHub names it |
| release build | build rilis |
| release candidate | kandidat rilis |
| release train | kereta rilis; (release train) on first use |
| relief, shaded relief | relief, relief berbayang |
| relink | menautkan ulang |
| render | merender |
| replacement extension | ekstensi pengganti |
| repository | repositori (Microsoft) |
| reproducer | reproduksi terkecil |
| reproject, reprojection | memproyeksikan ulang, proyeksi ulang |
| required reason API | required reason API, as Apple names it |
| reset | atur ulang (Microsoft) |
| resolve (an import, a dependency) | resolusi, melakukan resolusi, hasil resolusi (Microsoft's atasi resolves a problem) |
| resource | sumber daya |
| return value | nilai kembalian |
| review (Apple's) | peninjauan, meninjau; App Review as Apple names it |
| revocation, signer | pencabutan, penanda tangan |
| ring, shell, hole (a polygon's) | cincin, cincin luar, lubang |
| role | peran |
| rollout, staged rollout | peluncuran, peluncuran bertahap (Microsoft, and Google Play Console's help) |
| root | akar: folder akar, direktori akar, akar situs |
| round trip (to the worker) | perjalanan bolak-balik |
| route (an extension's URLs) | rute |
| run (verb) | menjalankan; the button: Jalankan (Microsoft) |
| runner | runner, as GitHub Actions names it |
| runtime (the layer, run time) | runtime; at run time: saat runtime |
| runtime (where code runs: a browser, Node.js) | runtime: "runtime JavaScript" |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | sampel (Microsoft); the Samples menu reads Sampel |
| sandbox | sandbox (Microsoft); App Sandbox as Apple names it |
| sandboxed | dalam sandbox |
| save panel, save picker, export sheet | panel simpan, pemilih penyimpanan, lembar ekspor |
| SBOM | SBOM |
| scan | pemindaian; a scan exception: pengecualian pemindaian |
| scheme (a URL's) | skema |
| scoped enum | enum berlingkup |
| screenshot | cuplikan layar (Microsoft) |
| second (a run's time) | s, the SI symbol: "Durasi 1,2 s" |
| secret (an extension's) | rahasia (Microsoft); a CI secret stays secret |
| secret (CI) | secret, as GitHub names it |
| secure context | konteks aman (secure context) |
| self-signed | ditandatangani sendiri |
| serial port | porta serial |
| serve (an origin, a page, a URL) | menyajikan; a served origin: origin yang disajikan |
| server | server (Microsoft); never peladen |
| service account | akun layanan (Microsoft) |
| settings | pengaturan (Microsoft) |
| shadow | membayangi |
| share extension | ekstensi berbagi |
| shared library, standard library | pustaka bersama, pustaka standar |
| sheet (UI) | lembar (sheet) |
| ship | merilis; for files a package carries, menyertakan |
| sidebar | bilah sisi |
| sign in, sign out, sign up | masuk, keluar, daftar (Microsoft): "Masuk dengan GitHub" |
| sign-in (a way to sign in: GitHub, Apple) | metode masuk |
| sign-in (stored) | sesi masuk: "keychain sistem menyimpan sesi masuk tersebut"; signing in: proses masuk |
| signature | tanda tangan (code signing); a function's signature: signature |
| silent push | push senyap |
| skill | skill, as the agents name it: "skill crossbind" |
| sleep, wake | tidur, bangun |
| slice (Rust) | slice |
| sliver (a thin gap or overlap) | sliver: "poligon sliver"; on first use, celah atau tumpang tindih yang sangat tipis (sliver) |
| slope, aspect, roughness | kemiringan (lereng), aspek, kekasaran; terrain: medan; landscape: bentang alam |
| slot (a pointer's, a module's) | slot (Microsoft): slot pointer |
| smart pointer, raw pointer | smart pointer, pointer mentah |
| snapshot (a preview's web build) | snapshot (Microsoft) |
| snippet | cuplikan kode |
| socket | soket |
| source stamp | penanda sumber |
| spatial index, spatial filter | indeks spasial (Microsoft), filter spasial |
| spec (a Nitro Module's) | spec: "spec TypeScript" |
| specifier (an import's) | jalur impor |
| square degrees | derajat persegi |
| stack (memory) | stack |
| stack trace | stack trace |
| stage, staging | staging (Microsoft) |
| staple (a notarization ticket) | melekatkan (staple); menempelkan reads as paste |
| start at login (a desktop app's) | terbuka otomatis saat masuk ke sistem |
| static | statis, as KBBI spells it (Microsoft writes statik) |
| static export (Next.js) | ekspor statis |
| static initializer | penginisialisasi statis |
| status tray (a Linux desktop's) | baki status |
| store review | peninjauan toko |
| stream (data) | aliran (Microsoft, a sequence of bytes): "aliran data"; as an adverb, secara streaming |
| streaming compile (wasm) | kompilasi streaming |
| string | string (Microsoft) |
| struct (C, C++) | struct: "struct C"; a class is kelas |
| stub | stub |
| subcommand | subperintah |
| sublicense | memberikan sublisensi |
| submission (a store's) | pengiriman, mengirimkan: "pengiriman pertama aplikasi" |
| switch (a setting) | sakelar |
| syntax error | kesalahan sintaksis |
| tarball | tarball |
| target | target (Microsoft) |
| template (C++) | templat (Microsoft); (template) on first use |
| template (create-crossbind) | templat: "Mulai dari templat" |
| tenant | penyewa (tenant) |
| tester | penguji, as Google Play Console's help names them |
| testing track (internal, closed, open) | pengujian internal, pengujian tertutup, pengujian terbuka, as Google Play Console's help writes them |
| third-party | pihak ketiga |
| thread, main thread | thread, thread utama (Microsoft's alur reads as a flow) |
| throw | melempar (kesalahan) |
| thumbnail | gambar mini (Microsoft) |
| tiepoint (GeoTIFF) | titik ikat; (tiepoint) on first use |
| tile (an image's, a map's) | petak (Microsoft): "petak peta"; (tile) on first use |
| timer, overhead | as written; a measured timing: catatan waktu |
| timestamp | stempel waktu |
| title bar, toolbar, context menu | bilah judul, toolbar, menu konteks (Microsoft) |
| token | token (Microsoft) |
| tool (a project's: Vite, Rsbuild, webpack…) | alat (Microsoft): "alat proyek" |
| toolchain | toolchain |
| tooltip | tipsalat (tooltip) (Microsoft) |
| track (Google Play) | jalur, as Google Play Console's help writes it: jalur pengujian, jalur produksi |
| track (GPS, GPX) | trek (Microsoft); a route is rute, a waypoint titik jalan |
| transliterate | mentransliterasi |
| trash | keranjang sampah (Microsoft) |
| Try it (the tutorial's) | Coba (Microsoft) |
| Tutorial | Tutorial |
| tutorial parts | Memulai, C++, Rust, Pustaka, Runtime; a lesson's title is a bare noun: Fungsi, Kelas, File Rust, Pustaka |
| umbrella package, meta package | paket payung, paket meta |
| uninstall, uninstaller | hapus instalan, program penghapus instalan |
| union (C) | union: "union `PJ_COORD`" |
| unit (of measure), area (a measure) | satuan, luas |
| universal purchase | pembelian universal |
| update, upgrade | pembaruan, memperbarui (Microsoft); to a newer version: meningkatkan versi |
| updater | pembaru; (updater) on first use |
| upload, upload key | mengunggah, unggahan, kunci unggahan (Microsoft's unggah) |
| upstream | upstream |
| user activity | aktivitas pengguna |
| user gesture | tindakan pengguna |
| variadic | variadik |
| variant (a library's) | varian |
| vector (C++ and a binding's) | vector, as the tutorial writes it; a GIS vector stays vektor |
| vendor, vendored | menyimpan salinan sendiri (vendoring), salinan yang disertakan (vendored) |
| version requirement | persyaratan versi |
| vertex | verteks, as KBBI writes it (Microsoft's puncak is a peak) |
| viewer | penampil |
| viewshed | area pandang; (viewshed) on first use |
| virtual table | tabel virtual |
| vulnerability | kerentanan |
| warning; problem (what a check finds) | peringatan; masalah (Android Developers) |
| warranty | jaminan, as Creative Commons 4.0's Indonesian legal code writes it: "TANPA JAMINAN APA PUN" |
| watch (a bundler's) | mode watch |
| WebP buttons Zoom, Fit, Sweep, Stream | Perbesar, Paskan, Pindai, Alirkan |
| webview (the system's) | webview: "webview sistem" |
| well-formed (XML) | well-formed: "XML yang well-formed" |
| window (zstd's) | jendela |
| within (a budget) | dalam batas: "dalam batas {budget}" |
| workaround | solusi sementara |
| worker, worker mode | worker, mode worker |
| workflow, job (GitHub Actions) | workflow, job, as GitHub names them |
| workload | beban kerja |
| workspace (npm, pnpm) | workspace (Microsoft) |
| workspace root | akar workspace |
| wrapper | pembungkus |
| write access | akses tulis |

## Page titles

A page's title, which its sidebar entry, its links and its search result show, and the guide sidebar's groups.

| English | Indonesian |
|---|---|
| Introduction, Quick start, Agent setup | Pengantar, Mulai cepat (Microsoft), Penyiapan dengan agen |
| C++, Rust, Prebuilt libraries, crates.io, ConanCenter | C++, Rust, Pustaka siap pakai, crates.io, ConanCenter |
| Browser, Node.js, Edge, Electron, React Native, Executables | Browser, Node.js, Edge, Electron, React Native, Program native |
| Apps, Extensions | Aplikasi, Ekstensi |
| Installers and signing, Updates, App Store, Google Play | Penginstal dan penandatanganan, Pembaruan, App Store, Google Play |
| GitHub Releases, winget and Microsoft Store, Publishing packages | GitHub Releases, winget dan Microsoft Store, Menerbitkan paket |
| Files, Data files, Threads and workers | File, File data, Thread dan worker |
| How it works, Bundler plugins, Performance and size, Remote builds | Cara kerja, Plugin bundler, Performa dan ukuran, Build jarak jauh |
| Configuration, Runtime API, CLI, Troubleshooting, Migrating from cpp.js 1.x | Konfigurasi, Runtime API, CLI, Pemecahan masalah (Microsoft), Migrasi dari cpp.js 1.x |
| Guide groups: Get started, Native code, Platforms, Apps, Distribute, Runtime, Build, Reference | Memulai, Kode native, Platform, Aplikasi, Distribusi, Runtime, Build, Referensi |
| Docs, Guide, Tutorial, Examples, Libraries, Integrations, Extensions, Changelog | Dokumentasi, Panduan, Tutorial, Contoh, Pustaka, Integrasi, Ekstensi, Log perubahan |
| Support, Privacy, Terms, License | Dukungan, Privasi, Ketentuan, Lisensi |

## Release notes

A translated note, releases/crossbind/id/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Indonesian |
|---|---|
| Highlights | Sorotan |
| Breaking changes | Perubahan yang tidak kompatibel |
| Migration notes | Catatan migrasi |
| Fixes | Perbaikan |
| Known limitations | Batasan yang diketahui |
| None. / None known. | Tidak ada. / Tidak ada yang diketahui. |
| What is in it, Upgrading (entries before the notes) | Isi rilis, Meningkatkan versi |
| Patch changes, Note on versions | Perubahan patch, Catatan tentang versi |
| Reference: (a note's closing line) | Referensi: |

A section of the English docs that a note names keeps its English name, in double quotes: “Publishing” in
`docs/api/app.md`. Code blocks, their comments included, are copied as they are.
