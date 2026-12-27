// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Indonesian, keyed by its English.
export default {
    'Threads and workers': 'Thread dan worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st versus mt, useWorker, dan header COOP/COEP yang diperlukan di produksi.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Dua sakelar yang saling independen: `threading: 'st' | 'mt'` adalah pilihan saat build tentang thread di dalam modul wasm, dan `useWorker` adalah pilihan saat runtime tentang thread JavaScript tempat modul berjalan. Gunakan salah satunya, keduanya, atau tidak sama sekali.",
    'The two axes': 'Dua sumbu',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, default di browser',
    'wasm in one Web Worker, main thread stays free': 'wasm di satu Web Worker, thread utama tetap bebas',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm di sebuah worker, pthread dimulai dari sana: memerlukan COOP/COEP; OPFS aktif secara default',
    'wasm on the main thread, synchronous calls': 'wasm di thread utama, panggilan sinkron',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthread melalui `SharedArrayBuffer` di thread utama: memerlukan COOP/COEP',
    'You want': 'Anda ingin',
    Pick: 'Pilih',
    'The quickest path to C++ in the browser': 'Cara tercepat menjalankan C++ di browser',
    '`st`, the defaults': '`st`, dengan nilai default',
    'Synchronous calls from the page': 'Panggilan sinkron dari halaman',
    'Persistent storage in the browser (OPFS)': 'Penyimpanan permanen di browser (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`, atau `st` dengan [`-sJSPI`](/reference/bindings/cpp/#jspi), di worker default',
    'CPU-bound parallelism (image, geo, crypto)':
        'Paralelisme untuk pekerjaan berat di CPU (gambar, geospasial, kriptografi)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'hanya `st`, tanpa worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'selalu `mt`; tidak perlu konfigurasi server',
    'Turning on multithreading': 'Mengaktifkan multithread',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Jika ada dependensi yang `mt`, proyek Anda juga menjadi `mt`: pustaka (library) multithread tidak dapat digunakan secara single-thread.',
    'The COOP/COEP requirement': 'Persyaratan COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Wasm multithread memerlukan `SharedArrayBuffer`, yang hanya diaktifkan browser dengan isolasi lintas origin (cross-origin isolation). Server Anda harus mengirim dua header respons:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Tanpa header tersebut, `SharedArrayBuffer` tidak terdefinisi dan inisialisasi gagal tanpa pesan kesalahan. Periksa dari konsol di halaman yang sudah disebarkan:',
    Host: 'Server',
    'Where the headers go': 'Tempat header diatur',
    'Vite dev server and preview': 'Server pengembangan dan pratinjau Vite',
    'sent by `crossbind()`': 'dikirim oleh `crossbind()`',
    'Webpack and Rspack dev servers': 'Server pengembangan Webpack dan Rspack',
    'Rsbuild dev server and preview': 'Server pengembangan dan pratinjau Rsbuild',
    '`next dev` and `next start`': '`next dev` dan `next start`',
    'sent by `crossbind(nextConfig)`': 'dikirim oleh `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'larik `headers` di `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'file `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` dan baris serupa untuk COEP',
    'Express or your own server': 'Express atau server Anda sendiri',
    'middleware that sets both on every response': 'middleware yang mengatur keduanya di setiap respons',
    '`serve`, for a static page': '`serve`, untuk halaman statis',
    'a `serve.json` in the folder it starts in': '`serve.json` di folder tempat perintah itu dimulai',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'kebijakan header respons (response headers policy)',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'tidak ada: GitHub Pages tidak mengirim header Anda, sehingga build `mt` tidak dapat berjalan di sana',
    'require-corp blocks third-party assets': 'require-corp memblokir aset pihak ketiga',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Gambar, font, dan skrip lintas origin berhenti dimuat kecuali mengirim `Cross-Origin-Resource-Policy: cross-origin`. Muat aset tersebut dengan atribut `crossorigin` dari server yang menjawab CORS, beralihlah ke `Cross-Origin-Embedder-Policy: credentialless`, atau sajikan aset tersebut melalui proxy di origin Anda sendiri.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Header tersebut berlaku untuk seluruh halaman, dan `Cross-Origin-Opener-Policy: same-origin` juga memutus hubungan antara halaman dan popup dari origin lain yang dibukanya, yang dipakai oleh proses masuk melalui popup.',
    'What changes with useWorker': 'Apa yang berubah dengan useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'Modul berjalan di Web Worker miliknya sendiri, dan halaman berkomunikasi dengannya melalui proxy: API tetap sama, tetapi setiap panggilan mengembalikan promise. Opsi ini aktif secara default di semua browser; berikan `useWorker: false` agar modul tetap di thread halaman. [Mode worker](/reference/js/init-native/#worker) mencantumkan semua yang berubah.',
    'Where it does not apply': 'Tempat aturan ini tidak berlaku',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Runtime edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) tidak memiliki konstruktor Worker dan tidak memiliki `SharedArrayBuffer`: hanya `st`, dengan `m.FS` di memori.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React Native** selalu memakai build `mt`, dengan thread milik perangkat itu sendiri: tidak memerlukan header, dan `useWorker` tidak berlaku. Build web aplikasi Expo adalah build browser: `mt` di sana memerlukan header tersebut.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js** menjalankan `mt` tanpa konfigurasi server apa pun.',
    Pitfalls: 'Jebakan',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Berjalan saat pengembangan, gagal di produksi.** Build `mt` memerlukan header yang dikirim server pengembangan, tetapi mungkin tidak dikirim server Anda. Periksa `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Build campuran.** Mencampur build `mt` dan `st` dalam satu bundel akan gagal dengan kesalahan kompilasi streaming. Bangun ulang dari awal setelah beralih.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Modul multithread yang macet saat dimulai, tanpa kesalahan.** Curigai backend penyimpanan yang terblokir terlebih dahulu: OPFS yang tersedia belum tentu berfungsi, seperti di WebKit yang dibundel Playwright. Runtime mencobanya sebelum memasang dan beralih ke `/memfs/` dengan kesalahan yang dicatat di log.',
};
