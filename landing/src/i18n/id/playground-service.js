// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Indonesian, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'Kirim JSON.',
    'The body is not JSON.': 'Isi permintaan bukan JSON.',
    'The compiler is restarting; try again in a moment.': 'Kompiler sedang dimulai ulang; coba lagi sebentar lagi.',
    'The compiler is busy; try again in a moment.': 'Kompiler sedang sibuk; coba lagi sebentar lagi.',
    'The compiler failed; try again later.': 'Kompiler gagal; coba lagi nanti.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'Jatah kompilasi playground untuk hari ini sudah habis; playground dibuka lagi besok.',
    'The playground is paused; the examples on this page still run.':
        'Playground sedang dijeda; contoh di halaman ini tetap berjalan.',
    'Compiles are accepted from the playground page only.': 'Kompilasi hanya diterima dari halaman playground.',
    'This account was deleted; sign in again to make a new one.':
        'Akun ini telah dihapus; masuk lagi untuk membuat akun baru.',
    'This account or network may not compile here.': 'Akun atau jaringan ini tidak diizinkan mengompilasi di sini.',
    'This account was signed out everywhere; sign in again.':
        'Akun ini telah dikeluarkan di semua perangkat; masuk lagi.',
    'The browser check did not pass; reload the page and try again.':
        'Pemeriksaan browser tidak lolos; muat ulang halaman dan coba lagi.',
    'Sign out from the playground page.': 'Keluar melalui halaman playground.',
    'crossbind cloud answers over https alone.': 'crossbind cloud hanya merespons melalui https.',
    'Too many requests from this network; try again in a minute.':
        'Terlalu banyak permintaan dari jaringan ini; coba lagi dalam satu menit.',
    'Not found.': 'Tidak ditemukan.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'Kirim {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.',
    'Each file must be text.': 'Setiap file harus berupa teks.',
    'Send "packages" as a list of package ids.': 'Kirim "packages" sebagai daftar ID paket.',
    'Send {"files": {...}, "packages": [...]} and nothing else.': 'Kirim hanya {"files": {...}, "packages": [...]}.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'Tidak ada yang dapat disediakan di JavaScript: tambahkan file header atau file Rust di bawah native/, atau paket yang diimpor main.js.',
};
