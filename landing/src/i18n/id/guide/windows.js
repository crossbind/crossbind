// The guide's "Windows" page (src/guide/pages/windows.js) in Indonesian, keyed by its English.
export default {
    'App windows': 'Jendela aplikasi',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Atur ukuran jendela pertama aplikasi, buka lebih banyak jendela untuk halamannya, dan gambar jendela tanpa bingkai, dari crossbind.config.js dan halaman.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Aplikasi terbuka dengan satu jendela, yang ukurannya diatur `app({ window })`. Halaman desktop membuka lebih banyak jendela, masing-masing dengan salah satu halaman milik aplikasi, melalui `windows` di `@crossbind/extension-app/page`, dan jendela tanpa bingkai menggambar bilah judulnya sendiri.',
    'The first window': 'Jendela pertama',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` adalah judul jendela, dan `app({ window })` mengatur ukurannya serta mewarnai apa yang tampil sebelum halaman dirender:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Setiap opsi ada di [Jendela](/reference/app/window/#the-window): batasan, `titleBar: 'hidden'` untuk bilah alat milik Anda sendiri di bawah bilah judul macOS, dan layar penuh, yang diminta halaman dengan `element.requestFullscreen()`, seperti di browser.",
    'More windows': 'Jendela tambahan',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Halaman desktop membuka jendela untuk halaman lain milik aplikasi dengan `windows.open`, dan mengetahui saat jendela itu ditutup melalui kejadian `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Membuka `name` yang sama lagi akan membawa jendelanya ke depan. `open()` menghasilkan `id` jendela, yang diterima `windows.set()`, `close()`, dan `focus()` untuk mengubahnya, serta `ignored`, yaitu opsi yang tidak dapat diterapkan platform. Halaman setiap jendela menjangkau satu modul milik aplikasi; halaman-halaman tersebut saling berkomunikasi seperti halaman dari satu origin. Setiap opsi dan fungsi: [Windows](/reference/app/window/#windows).',
    'A window without a frame': 'Jendela tanpa bingkai',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` membuka jendela tanpa bilah judul dan tombolnya. Halamannya menggambar sendiri bilah tersebut, dan pengguna menyeret jendela melalui elemen dengan `data-crossbind-drag`, tempat klik ganda memaksimalkan atau memulihkan jendela, seperti pada bilah judul:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Tombol, tautan, atau bidang di bilah tersebut menerima tekanannya sendiri, dan elemen dengan `data-crossbind-drag="false"` mencegah bagiannya ikut menyeret jendela.',
    'On iPad, iPhone and Android': 'Di iPad, iPhone, dan Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS sendiri yang mengatur ukuran, menempatkan, dan menutup jendela aplikasi. Halaman iPad membuka lebih banyak jendela jika `app({ ios: { multipleWindows } })` mengizinkannya ([iOS](/reference/app/ios-and-android/#ios)); iPhone menampilkan satu jendela untuk setiap aplikasi, dan aplikasi Android hanya jendela milik activity aplikasi tersebut, sehingga `windows.open()` ditolak di sana. Apa yang dilakukan setiap fungsi di iOS: [Windows](/reference/app/window/#windows).',
    Windows: 'Windows',
};
