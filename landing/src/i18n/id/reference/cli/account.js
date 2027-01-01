// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Indonesian, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage, dan account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Perintah untuk akun crossbind cloud Anda.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Masuk ke crossbind cloud, lihat penggunaan Anda, keluar, dan hapus akun.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Masuk ke crossbind cloud: masukkan kode yang dicetak di crossbind.dev/device, setelah masuk di sana dengan Apple, Google, atau GitHub, lalu ketik angka yang ditampilkan halaman tersebut; karena itu perintah ini memerlukan terminal. Token disimpan di `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Melupakan dan mencabut token mesin ini. `--all` mencabut token setiap mesin yang masuk ke akun tersebut.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Waktu build cloud bulan ini per image beserta sisanya, dan sisa kompilasi playground hari ini.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Menghapus akun dan mengeluarkan setiap mesin dari akun. Tanpa `--yes`, perintah ini tidak menghapus apa pun.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Perintah-perintah ini berkomunikasi dengan `CLOUD_URL`: `https://api.crossbind.dev`, kecuali `~/.crossbind/config.json` atau `CROSSBIND_CLOUD_URL` menyebutkan alamat lain. Batasan, dan apa yang disimpan cloud: [Build jarak jauh](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Lihat ruang kerja, penggunaan dan daftar proyek atau buat proyek.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Kompilasi JSON Playground, lihat daftar build dan baca log atau hasil. Gunakan kunci yang sama saat mencoba lagi.",
    "List shared previews or upload a web build for project members.":
        "Lihat pratinjau bersama atau unggah build web untuk anggota proyek.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Pilih ruang kerja dan proyek. Untuk CI, setel `CROSSBIND_API_KEY` atau beri alur GitHub Actions izin `id-token: write` dan setel `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Batas unggahan',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Paling banyak 50 MB dan 500 file, dengan `index.html` di akar.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Setiap unggahan disimpan selama 30 hari. Unggahan Anda berikutnya ke proyek yang sama menggantikannya.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Satu akun menyimpan sepuluh unggahan sekaligus, termasuk yang dari `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Setiap anggota ruang kerja dapat membukanya. Anggota yang hanya dapat melihat (viewer) tidak dapat mengunggah.',
};
