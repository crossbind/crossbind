// The /agent/ page (src/pages/agent.js) in Indonesian, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'Siapkan agen coding dengan satu baris, atau instal skill crossbind sendiri dan verifikasi, atau gunakan aturan tanpa penginstalan jika klien tidak dapat menginstal skill.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'crossbind merilis satu skill portabel untuk agen coding. Skill ini mengajari agen untuk menilai apakah crossbind cocok, memeriksa proyek, memilih integrasi atau referensi API yang tepat, mengemas pustaka (library) native, dan memvalidasi build, dengan akses sistem file dan terminal yang biasa dimiliki agen.',
    'Install the skill': 'Menginstal skill',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Tempelkan baris ini ke agen: agen akan menginstal skill, menambahkan crossbind ke proyek, dan memeriksa satu panggilan dari JavaScript, dengan mengikuti [petunjuk ini](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'Atau instal skill sendiri dengan Skills CLI:',
    'Drop `--global` to install it into the current project only:':
        'Hapus `--global` untuk menginstalnya hanya ke proyek saat ini:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'Penginstalan ini tidak berisi server latar belakang, plugin khusus klien, lapisan slash command, atau protokol alat. Agen membaca file, mengedit proyek, dan menjalankan perintah pengelola paket (package manager) dan `crossbind` biasa dalam batas izin yang sudah dimilikinya.',
    'What the skill does': 'Yang dilakukan skill',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'Menentukan apakah crossbind cocok, alih-alih merekomendasikannya tanpa syarat; skill menyebutkan alternatif yang lebih sederhana untuk addon khusus Node, modul browser kecil yang hanya berisi Rust, dan masalah yang tidak sepadan dengan toolchain native.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'Memeriksa pengelola paket, kerangka kerja (framework), runtime target, kode sumber native, dan konfigurasi crossbind yang sudah ada dengan alat pemeriksa baca-saja.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'Memeriksa katalog pustaka yang dihasilkan sebelum mengusulkan pembungkus baru, dengan data yang sama seperti [Pustaka](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'Memuat persis playbook integrasi atau referensi API yang dibutuhkan pertanyaan tersebut.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'Menerapkan perubahan idempoten dan memvalidasinya dengan perintah build dan pengujian yang biasa dipakai proyek saat Anda meminta implementasi.',
    'Verify the installation': 'Memverifikasi penginstalan',
    'List installed skills and confirm `crossbind` appears:':
        'Tampilkan daftar skill yang terinstal dan pastikan `crossbind` muncul:',
    'Then ask a read-only question:': 'Lalu ajukan pertanyaan yang tidak mengubah apa pun:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'Periksa proyek ini dan jelaskan cara menambahkan GDAL dengan crossbind. Jangan ubah apa pun untuk saat ini.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'Agen memeriksa proyek dan mengidentifikasi kerangka kerja, pengelola paket, runtime target, dan kode sumber native, dengan menyebutkan bukti alih-alih menebak.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'Agen menemukan `@crossbind/extension-gdal` di katalog dan memuat referensi integrasi yang sesuai.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'Agen menyebutkan header COOP/COEP produksi hanya jika build multithread untuk browser relevan.',
    'No dependency, config or source file changes.':
        'Tidak ada perubahan pada dependensi, konfigurasi, atau file sumber.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'Tiga pertanyaan, masing-masing dalam sesi baru, menunjukkan bahwa agen menjangkau referensi yang tepat:',
    'You ask': 'Pertanyaan Anda',
    'It reaches': 'Yang dijangkau agen',
    'Add GDAL to my Vite application.': 'Tambahkan GDAL ke aplikasi Vite saya.',
    'The Vite integration and `@crossbind/extension-gdal`': 'Integrasi Vite dan `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'Bagaimana cara kerja penyimpanan permanen OPFS?',
    'The files reference and `useWorker: true`': 'Referensi file dan `useWorker: true`',
    'I only need a Node native addon.': 'Saya hanya memerlukan addon native Node.',
    'crossbind weighed against a plain Node-API addon': 'crossbind dibandingkan dengan addon Node-API biasa',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'Jika `npx skills list` tidak menampilkan `crossbind`, instal lagi tanpa `--global`, agar ada salinan di proyek, lalu mulai ulang agen. Jika skill tidak memiliki referensinya, perbarui skill tersebut: jangan pernah menulis referensinya secara manual.',
    'Without skill installation': 'Tanpa penginstalan skill',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'Untuk klien yang tidak dapat menginstal skill portabel, tambahkan aturan ini ke `AGENTS.md`, `GEMINI.md`, petunjuk Copilot, atau file serupa milik proyek. Aturan ini memberikan pengenalan dan batasan pokok; skill yang dapat diinstal juga membawa referensi offline, katalog pustaka, dan alat pemeriksa.',
    'What it runs': 'Perintah yang dijalankan',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` dan `crossbind licenses`: lihat [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` untuk aplikasi dan pustaka mandiri.',
    "The project's own install, build and test commands.":
        'Perintah penginstalan, build, dan pengujian milik proyek itu sendiri.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'Di dalam repositori crossbind, `pnpm scaffold:port`, `pnpm doctor`, dan `pnpm check:native`.',
    Sources: 'Sumber',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): aturan routing, kecocokan produk, dan keamanan; titik masuk skill.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): tata letak skill dan cara bundel referensi dihasilkan.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): model eksekusi dan sumber kebenaran.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): aturan tanpa penginstalan di atas.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[Mulai cepat](/guide/quick-start/): penyiapan yang sama, dilakukan secara manual.',
    'Agent setup': 'Penyiapan dengan agen',
};
