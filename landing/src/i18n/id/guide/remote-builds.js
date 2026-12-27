// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Indonesian, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Gunakan HTTPS untuk `CROSSBIND_REMOTE_URL`. HTTP hanya diizinkan di `localhost`, `127.0.0.1`, dan `[::1]`.',
    'Remote builds': 'Build jarak jauh',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Jalankan perintah toolchain di crossbind cloud atau di server yang Anda kelola.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Jalankan perintah toolchain di crossbind cloud atau di server yang Anda kelola. Crossbind cloud mencakup 60 menit build per bulan untuk setiap akun. Pilih runner di variabel lingkungan atau di [pengaturan mesin](/reference/cli/config/).',
    'Where compilation runs': 'Tempat kompilasi berjalan',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker menjalankan langkah kontainer secara default. Langkah macOS dan iOS yang menggunakan Xcode tetap berjalan di Mac Anda. Runner mengubah tempat alat berjalan dan membiarkan keluaran proyek di folder biasanya.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Gunakan `CROSSBIND_CLOUD_TOKEN` untuk token cloud di CI. Simpan token tersebut di pengaturan secret job.',
    'Your own server': 'Server Anda sendiri',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Simpan token yang dibuat saat startup. Untuk layanan yang di-host, [crossbind remote init](/reference/cli/runner/) menulis file penyebaran. Atur `CROSSBIND_REMOTE_URL` ke alamat server dan `CROSSBIND_REMOTE_TOKEN` ke tokennya. Untuk beberapa server, berikan alamat dan token yang dipisahkan koma dalam urutan yang sama. Beri setiap server token sendiri.',
    'Reuse a local container': 'Menggunakan kembali kontainer lokal',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) menggunakan kembali kontainer di workspace. Menghapusnya juga menghentikan proyek lain yang sedang menggunakannya.',
    'What travels': 'Apa yang dikirim',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Build jarak jauh mengirim apa yang dibaca langkah-langkahnya: dari workspace, folder sumber, header, build, dan keluaran milik proyek dan dependensinya, serta paket yang berisi setiap file yang disebut sebuah perintah; dari luar workspace, setiap paket yang ditautkan, secara utuh. File JavaScript dan TypeScript, `node_modules`, `.git`, dan file kredensial seperti `.env`, `.npmrc`, dan `.netrc` tetap berada di mesin. Simpan file privat lain di luar folder-folder tersebut, dan gunakan runner yang Anda percayai.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Lihat [batasan runner](/reference/cli/runner/#limits) untuk versi image, konkurensi, dan transfer file.',
};
