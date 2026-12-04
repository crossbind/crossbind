// The next extension's page, its README (extensions/next/README.md), in Indonesian, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '`crossbind(nextConfig)` yang membungkus konfigurasi Next.js, dengan Turbopack atau webpack. Next.js 16 atau yang lebih baru.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ berjalan di browser, sehingga komponen yang memanggilnya adalah Client Component (`'use client'`) dan memanggil `initNative()` di dalam efek.",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'Pembungkus (wrapper) ini menambahkan aturan Turbopack dan aturan webpack untuk file header dan file `.rs`, serta menemukan file untuk setiap impor `cargo:` dan file header dependensi. `next build` menaruh `crossbind.js` dan `crossbind.wasm` di bawah `/_next/static/crossbind/`, dan `next dev` menyajikannya dari crossbind sesuai permintaan halaman, ditautkan ulang setelah ada perubahan. Halaman multithread mendapatkan header yang mengisolasinya di setiap rute. Turbopack membaca impor bernama saat konfigurasi dimuat, sehingga dengan Turbopack, `next dev` baru menemukan impor bernama yang baru setelah dimulai ulang.',
    Replace: 'Mengganti',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Ekstensi bernama `next` yang dicantumkan di `crossbind.config.js`, dengan integrasinya sendiri, menggantikan ekstensi ini.',
};
