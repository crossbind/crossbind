// The openssl demo apps (src/apps/openssl.jsx) in Indonesian, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, pascakuantum (FIPS 204)',
    'certificate request': 'permintaan sertifikat',
    'private key': 'kunci privat',
    'public key': 'kunci umum',
    'expires in {count} day': 'kedaluwarsa dalam {count} hari',
    'expires in {count} days': 'kedaluwarsa dalam {count} hari',
    'expired {count} day ago': 'kedaluwarsa {count} hari lalu',
    'expired {count} days ago': 'kedaluwarsa {count} hari lalu',
    'Download {file}': 'Unduh {file}',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Menjalankan OpenSSL {version}, berlisensi Apache-2.0:',
    '{bits}-bit key': 'kunci {bits}-bit',
    '{bits}-bit security': 'keamanan {bits}-bit',
    'signed with {signature}': 'ditandatangani dengan {signature}',
    invalid: 'tidak valid',
    'request signature': 'tanda tangan permintaan',
    'self-signed': 'ditandatangani sendiri',
    'issued by {issuer}': 'diterbitkan oleh {issuer}',
    'a CA certificate: it can sign others': 'sertifikat CA: dapat menandatangani sertifikat lain',
    'days must be a whole number above 0': 'jumlah hari harus bilangan bulat di atas 0',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Hasilkan kunci RSA, ECDSA, Ed25519, atau ML-DSA pascakuantum, lalu sertifikat yang ditandatangani sendiri atau permintaan penandatanganan sertifikat untuknya, dan baca kembali apa yang ditulis OpenSSL, seperti yang dicetak openssl x509 -text. Atau, tempelkan sertifikat, rantai, permintaan, atau kunci untuk memeriksanya. WebCrypto dapat membuat kunci tetapi tidak membaca sertifikat: di sini OpenSSL sendiri berjalan di tab, dan kunci privat tidak pernah dikirim ke mana pun.',
    Make: 'Buat',
    Inspect: 'Periksa',
    KEY: 'KUNCI',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'SUBJEK, SEPERTI YANG DITERIMA OPENSSL REQ -SUBJ',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'NAMA ALTERNATIF, YANG DICOCOKKAN BROWSER',
    MAKE: 'BUAT',
    'Self-signed certificate': 'Sertifikat yang ditandatangani sendiri',
    'Certificate request (CSR)': 'Permintaan sertifikat (CSR)',
    'VALID FOR, DAYS': 'BERLAKU SELAMA, HARI',
    'Generate with OpenSSL': 'Hasilkan dengan OpenSSL',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'Kunci RSA paling lama dibuat: mencari bilangan primanya adalah pekerjaan acak. ML-DSA-65 adalah tanda tangan pascakuantum dari FIPS 204; sertifikatnya untuk eksperimen.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'SERTIFIKAT, PERMINTAAN, ATAU KUNCI, DALAM PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'KUNCI PRIVAT UNTUK DICOCOKKAN (OPSIONAL)',
    'Inspect with OpenSSL': 'Periksa dengan OpenSSL',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'Sampelnya adalah sertifikat uji dari contoh penggunaan untuk shop.example.com, diikuti CA uji yang menerbitkannya.',
    'A chain of {count}: {subjects}': 'Rantai berisi {count} sertifikat: {subjects}',
    'The private key belongs to this certificate.': 'Kunci privat ini adalah pasangan sertifikat ini.',
    'The private key does not belong to this certificate.': 'Kunci privat ini bukan pasangan sertifikat ini.',
    'THE SAME ON THE COMMAND LINE': 'HAL YANG SAMA DI BARIS PERINTAH',
    'PRIVATE KEY, PKCS#8': 'KUNCI PRIVAT, PKCS#8',
    CERTIFICATE: 'SERTIFIKAT',
    'CERTIFICATE REQUEST': 'PERMINTAAN SERTIFIKAT',
    'AS OPENSSL PRINTS IT': 'SEPERTI YANG DICETAK OPENSSL',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Hasilkan kunci dan sertifikat, atau periksa rantai sampel.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, pascakuantum',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum": 'Default OpenSSL: X25519MLKEM768, pascakuantum hibrida',
    'X25519 only, classic': 'Hanya X25519, klasik',
    'ML-KEM-768 only, post-quantum': 'Hanya ML-KEM-768, pascakuantum',
    'P-256 only': 'Hanya P-256',
    CLIENT: 'KLIEN',
    SERVER: 'SERVER',
    encrypted: 'terenkripsi',
    'turns encryption on': 'mengaktifkan enkripsi',
    'for old middleboxes': 'untuk middlebox lama',
    'readable on the wire': 'terbaca di jaringan',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Klien dan server OpenSSL 4 melakukan handshake melalui buffer memori, sementara halaman ini membawa setiap byte di antara keduanya dan mencantumkan setiap pesan. Lihat pertukaran kunci pascakuantum hibrida yang dipilih OpenSSL secara default, sembunyikan nama server dengan Encrypted Client Hello, atau balik satu bit di jaringan dan lihat klien menolaknya. Halaman web tidak dapat membuka koneksi TLS sendiri, jadi kedua ujung berjalan di sini; HTTPS halaman ini sendiri menggunakan TLS milik browser, bukan milik OpenSSL.',
    'SERVER CERTIFICATE': 'SERTIFIKAT SERVER',
    'KEY EXCHANGE': 'PERTUKARAN KUNCI',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello: jaringan menampilkan public.example, server melihat secret.example',
    "Flip one bit of the server's first encrypted record":
        'Balik satu bit pada rekaman terenkripsi pertama dari server',
    'Cap the client at TLS 1.2, to compare': 'Batasi klien ke TLS 1.2, sebagai pembanding',
    'Shake hands': 'Lakukan handshake',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'Sertifikat server diterbitkan untuk secret.example dan public.example oleh CA yang dipercaya klien, semuanya dibuat di dalam modul pada eksekusi pertama setiap jenis kunci. Kunci RSA memerlukan beberapa detik.',
    'key exchange': 'pertukaran kunci',
    'certificate verified': 'sertifikat terverifikasi',
    'certificate {result}': 'sertifikat {result}',
    'No connection. Client: {client}. Server: {server}.': 'Tidak ada koneksi. Klien: {client}. Server: {server}.',
    waiting: 'menunggu',
    'Changed on the wire: {change}.': 'Diubah di jaringan: {change}.',
    'WHAT THE WIRE SHOWED': 'YANG TERLIHAT DI JARINGAN',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent} B ke server, {received} B kembali, dalam {count} rekaman',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent} B ke server, {received} B kembali, dalam {count} rekaman',
    'key shares offered: {list}': 'key share yang ditawarkan: {list}',
    'chosen: {group} {bytes} B': 'dipilih: {group} {bytes} B',
    'server name in clear text: {names}': 'nama server dalam teks biasa: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '“secret.example” muncul {count} kali dalam byte yang dikirim',
    '"secret.example" appears {count} times in the bytes sent':
        '“secret.example” muncul {count} kali dalam byte yang dikirim',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'permintaan “GET /inbox” muncul {count} kali; server membacanya dan menjawab “{answer}”',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'permintaan “GET /inbox” muncul {count} kali; server membacanya dan menjawab “{answer}”',
    'status {status}: outer name {outer}, inner name {inner}': 'status {status}: nama luar {outer}, nama dalam {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, seperti yang dipublikasikan rekaman HTTPS DNS: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms} ms di tab ini, termasuk pembuatan kunci pada eksekusi pertama',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Lakukan handshake untuk melihat setiap pesan handshake, dan apa yang akan dilihat pengamat jaringan.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Pilih file .p12 atau .pfx dan ketik kata sandinya: kunci, sertifikat, dan rantai keluar sebagai PEM, beserta cipher dan MAC yang melindungi setiap bagian, dinamai seperti openssl pkcs12 -info menamainya. File yang ditulis oleh OpenSSL 1.1.1 dan alat lama lainnya menggunakan RC2-40 dan 3DES, yang oleh OpenSSL 3 dan yang lebih baru disimpan dalam legacy provider; build ini menyertakannya dan hanya memuatnya untuk file semacam itu. File dibaca di tab ini dan tidak diunggah.',
    'Choose a .p12 or .pfx': 'Pilih .p12 atau .pfx',
    'no file chosen': 'tidak ada file yang dipilih',
    PASSWORD: 'KATA SANDI',
    'Open with OpenSSL': 'Buka dengan OpenSSL',
    'Open the sample with OpenSSL': 'Buka sampel dengan OpenSSL',
    'Try a sample file': 'Coba file sampel',
    'Try a legacy sample': 'Coba sampel lama',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'Sampel dibuat di dalam modul: kunci P-256 dan sertifikat yang ditandatangani sendiri untuk sample.example, dikemas dengan kata sandi “sample” seperti yang ditulis openssl pkcs12 -export, dengan atau tanpa -legacy.',
    'friendly name {name}': 'nama yang mudah diingat {name}',
    'the key belongs to the certificate': 'kunci adalah pasangan sertifikat',
    'the key does not match the certificate': 'kunci tidak cocok dengan sertifikat',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Dibaca dengan legacy provider. Tanpanya, OpenSSL berhenti dengan {error}, kesalahan yang ditimbulkan file semacam itu pada OpenSSL 3 dan yang lebih baru.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'YANG MELINDUNGI SETIAP BAGIAN, SEPERTI YANG DICETAK OPENSSL PKCS12 -INFO',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'KEMAS ULANG KUNCI DAN SERTIFIKAT YANG SAMA, DENGAN KATA SANDI DI ATAS',
    'Modern .p12: AES-256, SHA-256 MAC': '.p12 modern: AES-256, MAC SHA-256',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': '.p12 lama: RC2-40 dan 3DES, MAC SHA-1',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'SERTIFIKAT, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Buka file .p12 atau .pfx, atau coba sampel, untuk melihat isinya.',
};
