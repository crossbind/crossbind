// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Indonesian, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Penerbit, pengemas, dan perintah',
    'A publisher declares the files it accepts.': 'Penerbit mendeklarasikan file yang diterimanya.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Penerbit mendeklarasikan file yang diterimanya. crossbind menemukan jalur dari setiap keluaran melalui pengemas yang dapat membuat bentuk yang diminta.',
    'What a store takes': 'Yang diterima toko aplikasi',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Gunakan nama platform untuk satu panggilan per platform, `any` untuk satu panggilan untuk semua platform, atau `project` untuk menerima proyek itu sendiri.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Minta sebuah bentuk dari satu keluaran. Jika dua keluaran memenuhi syarat, gunakan `-o` untuk memilih salah satunya. Hilangkan bentuk untuk menerima semua file yang cocok.',
    'Declare options for the upload command.': 'Deklarasikan opsi untuk perintah unggah.',
    'Validate the request before building. A returned session is available to the upload.':
        'Validasi permintaan sebelum membangun. Sesi yang dikembalikan tersedia untuk unggahan.',
    'Send the selected files or the project.': 'Kirim file yang dipilih atau proyek.',
    'A project upload': 'Unggahan proyek',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Satu panggilan mengelompokkan satu versi. crossbind menolak versi yang berbeda dan nama file yang bentrok sebelum mengirim file.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` berisi jalur, bentuk, arsitektur, dan produk setiap file. `product` di tingkat panggilan berisi fakta yang sama untuk seluruh kelompok.',
    'A packager': 'Pengemas',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Deklarasikan `packager.from` sebagai peta platform ke bentuk masukan. `makes` menyebutkan bentuk yang dihasilkan. Callback `make` menerima file, platform, arsitektur, produk, dan direktori kerja, lalu mengembalikan file yang dihasilkannya. Penginstal adalah salah satu penggunaan pengemas.',
    'Extension commands': 'Perintah ekstensi',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Ekstensi bernama `notes` menyediakan perintah tersebut sebagai `crossbind notes open todo.md --theme dark`. Argumen yang hilang, kata tambahan, dan opsi yang tidak dikenal menghentikan perintah.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Dengan `platform: true`, perintah bekerja untuk satu platform, yang disebut `-p`. `run` juga mendapat `output(name)`, build rilis dari salah satu keluaran proyek: `await output('app')` memberikan `product`-nya, yaitu fakta yang diterima penerbit, dan `page()`, yang membangun halamannya dan mengembalikan foldernya.",
    'Settings and keys': 'Pengaturan dan kunci',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Pengaturan mendeklarasikan `help` dan dapat memberikan default atau menandai jalur atau rahasia. Gunakan `keys` untuk menjelaskan cara membuat atau mengimpor kunci. Inti menyimpan pengaturan yang dideklarasikan dan menaruh rahasia di keychain sistem jika tersedia. Lihat [crossbind config](/reference/cli/config/).',
    Installers: 'Penginstal',
};
