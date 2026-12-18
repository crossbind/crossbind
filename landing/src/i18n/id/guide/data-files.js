// The guide's "Data files" page (src/guide/pages/data-files.js) in Indonesian, keyed by its English.
export default {
    'Data files': 'File data',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Sertakan file data yang dibutuhkan pustaka native, dan arahkan pustaka tersebut ke file itu di setiap platform.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `data`, and they are copied to the right place on every platform, with matching environment variables.':
        'Banyak pustaka (library) C++ memerlukan file data: PROJ memerlukan database koordinatnya, GDAL tabel formatnya, dan OpenSSL bundel CA. Deklarasikan file tersebut sekali di `data`, dan file itu akan disalin ke tempat yang tepat di setiap platform, beserta variabel lingkungan yang sesuai.',
    'The shape': 'Bentuk konfigurasi',
    'Use `data` for the files to copy and `env` for the names your native code reads. Both can be functions of the target.':
        'Gunakan `data` untuk file yang akan disalin dan `env` untuk nama yang dibaca kode native Anda. Keduanya dapat berupa fungsi dari target.',
    'How data paths resolve': 'Cara jalur data ditentukan',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'Di `data`, **kunci** adalah lokasi file di dalam build (`share/proj`), dan **nilai** adalah tempat file tersebut ditempatkan di platform target.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Nilai yang diawali `/` adalah jalur absolut di sistem file virtual modul, seperti `/usr/share/proj` di entri browser.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Nilai tanpa garis miring di awal bersifat relatif terhadap folder data platform, yaitu folder yang menggantikan `_CROSSBIND_DATA_PATH_`.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Karena itu entri browser berbeda: di browser, semuanya berada di sistem file virtual, sedangkan Node.js dan aplikasi seluler memiliki folder data sungguhan di disk.',
    'Environment variables': 'Variabel lingkungan',
    '`env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder.':
        'Nilai `env` sampai ke modul yang sedang berjalan, dengan `_CROSSBIND_DATA_PATH_` diganti dengan folder data.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` juga menerima `env`, untuk nilai yang tidak diketahui saat build ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Aset yang dibawa paket',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `data` only for data of your own, or to change where a dependency's data goes.":
        'Paket (package) siap pakai mendeklarasikan datanya sendiri, sehingga menginstal `@crossbind/extension-proj` juga membawa database koordinat beserta pengaturan `PROJ_LIB` miliknya. Tulis `data` hanya untuk data milik Anda sendiri, atau untuk mengubah tujuan data milik dependensi.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Perintah WASI milik Anda sendiri mendapatkan folder `data/` di sampingnya: berikan sendiri `--dir` dan `--env` ke `wasmtime run` ([Program native](/guide/executables/#wasi)). Alat baris perintah siap pakai mengatur keduanya untuk Anda.',
    'Other target settings': 'Pengaturan target lainnya',
    'The same entries hold the build settings of each target:':
        'Entri yang sama juga menyimpan pengaturan build setiap target:',
    Key: 'Kunci',
    Effect: 'Efek',
    'extra compiler flags for the sources crossbind compiles itself':
        'flag kompiler tambahan untuk sumber yang dikompilasi crossbind sendiri',
    'extra flags for the linker on the selected targets': 'flag tambahan untuk linker pada target yang dipilih',
    'environment variables for the build and the running module':
        'variabel lingkungan untuk build dan modul yang sedang berjalan',
    'data files to ship, as described above': 'file data yang disertakan, seperti dijelaskan di atas',
    'leave out named extensions': 'mengecualikan ekstensi berdasarkan nama',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Selengkapnya di [Konfigurasi](/reference/config/crossbind-config/#target-specs).',
};
