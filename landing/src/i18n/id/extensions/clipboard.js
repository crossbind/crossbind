// The clipboard extension's page, its README (extensions/clipboard/README.md), in Indonesian, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Teks di clipboard sistem, dibaca dan ditulis dari halaman aplikasi di macOS, iOS, Android, Windows, dan Linux. Halaman juga memiliki `navigator.clipboard` dari web, yang hanya dapat membaca saat ada gerak isyarat pengguna; ekstensi ini membaca dan menulis kapan pun sistem mengizinkan aplikasi.',
    npm: 'npm',
    Source: 'Kode sumber',
    Install: 'Menginstal',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Perintah itu menginstalnya dengan pengelola paket (package manager) milik aplikasi dan mencantumkannya di `crossbind.config.js` aplikasi, sehingga host aplikasi ikut membangun kode native ekstensi ini:',
    Use: 'Penggunaan',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Halaman dengan peran `project`, dari origin yang dilayani sebuah ekstensi, dapat menulis ke clipboard di setiap platform, dan hanya dapat membacanya di iOS dan Android, yang memberi tahu penggunanya setiap kali clipboard dibaca: di platform lain, host menolak pembacaan tersebut, sebagaimana host menolak setiap fungsi yang tidak menyebutkan peran halaman itu (lihat [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Platform',
    'iOS asks its user before an app reads what another app copied.':
        'iOS bertanya kepada penggunanya sebelum aplikasi membaca apa yang disalin aplikasi lain.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android hanya mengizinkan aplikasi yang berada di depan untuk membaca clipboard, dan sejak Android 13 memberi tahu penggunanya saat ada aplikasi yang melakukannya.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows menunggu sebentar jika clipboard sedang dipegang aplikasi lain, lalu menolak panggilan.',
};
