// The openssl demo apps (src/apps/openssl.jsx) in Vietnamese, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, hậu lượng tử (FIPS 204)',
    'certificate request': 'yêu cầu ký chứng chỉ',
    'private key': 'khóa riêng tư',
    'public key': 'khóa công khai',
    'expires in {count} day': 'hết hạn sau {count} ngày',
    'expires in {count} days': 'hết hạn sau {count} ngày',
    'expired {count} day ago': 'đã hết hạn {count} ngày trước',
    'expired {count} days ago': 'đã hết hạn {count} ngày trước',
    'Download {file}': 'Tải {file} về',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Chạy OpenSSL {version}, dùng giấy phép Apache-2.0:',
    '{bits}-bit key': 'khóa {bits} bit',
    '{bits}-bit security': 'bảo mật {bits} bit',
    'signed with {signature}': 'ký bằng {signature}',
    invalid: 'không hợp lệ',
    'request signature': 'chữ ký của yêu cầu',
    'self-signed': 'tự ký',
    'issued by {issuer}': 'do {issuer} cấp',
    'a CA certificate: it can sign others': 'một chứng chỉ CA: nó có thể ký các chứng chỉ khác',
    'days must be a whole number above 0': 'số ngày phải là số nguyên lớn hơn 0',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Tạo một khóa RSA, ECDSA, Ed25519 hoặc ML-DSA hậu lượng tử, rồi một chứng chỉ tự ký hoặc một yêu cầu ký chứng chỉ cho khóa đó, và đọc lại những gì OpenSSL đã ghi, theo cách openssl x509 -text in ra. Hoặc dán một chứng chỉ, một chuỗi chứng chỉ, một yêu cầu hay một khóa để kiểm tra. WebCrypto tạo được khóa nhưng không đọc chứng chỉ: ở đây chính OpenSSL chạy trong tab, và khóa riêng tư không bao giờ được gửi đi đâu.',
    Make: 'Tạo',
    Inspect: 'Kiểm tra',
    KEY: 'KHÓA',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'SUBJECT, THEO CÁCH OPENSSL REQ -SUBJ NHẬN',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'TÊN THAY THẾ, THỨ TRÌNH DUYỆT ĐỐI CHIẾU',
    MAKE: 'TẠO',
    'Self-signed certificate': 'Chứng chỉ tự ký',
    'Certificate request (CSR)': 'Yêu cầu ký chứng chỉ (CSR)',
    'VALID FOR, DAYS': 'HIỆU LỰC, SỐ NGÀY',
    'Generate with OpenSSL': 'Tạo bằng OpenSSL',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'Khóa RSA mất nhiều thời gian nhất: việc tìm các số nguyên tố của chúng là công việc ngẫu nhiên. ML-DSA-65 là chữ ký hậu lượng tử của FIPS 204; chứng chỉ của nó dành cho thử nghiệm.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'CHỨNG CHỈ, YÊU CẦU HOẶC KHÓA, DẠNG PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'KHÓA RIÊNG TƯ ĐỂ ĐỐI CHIẾU (TÙY CHỌN)',
    'Inspect with OpenSSL': 'Kiểm tra bằng OpenSSL',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'Mẫu là chứng chỉ thử nghiệm cho shop.example.com của ví dụ sử dụng, theo sau là CA thử nghiệm đã cấp nó.',
    'A chain of {count}: {subjects}': 'Một chuỗi {count} chứng chỉ: {subjects}',
    'The private key belongs to this certificate.': 'Khóa riêng tư thuộc về chứng chỉ này.',
    'The private key does not belong to this certificate.': 'Khóa riêng tư không thuộc về chứng chỉ này.',
    'THE SAME ON THE COMMAND LINE': 'CŨNG VIỆC ĐÓ TRÊN DÒNG LỆNH',
    'PRIVATE KEY, PKCS#8': 'KHÓA RIÊNG TƯ, PKCS#8',
    CERTIFICATE: 'CHỨNG CHỈ',
    'CERTIFICATE REQUEST': 'YÊU CẦU KÝ CHỨNG CHỈ',
    'AS OPENSSL PRINTS IT': 'THEO CÁCH OPENSSL IN RA',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Tạo một khóa và một chứng chỉ, hoặc kiểm tra chuỗi chứng chỉ mẫu.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, hậu lượng tử',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum": 'Mặc định của OpenSSL: X25519MLKEM768, lai hậu lượng tử',
    'X25519 only, classic': 'Chỉ X25519, cổ điển',
    'ML-KEM-768 only, post-quantum': 'Chỉ ML-KEM-768, hậu lượng tử',
    'P-256 only': 'Chỉ P-256',
    CLIENT: 'MÁY KHÁCH',
    SERVER: 'MÁY CHỦ',
    encrypted: 'đã mã hóa',
    'turns encryption on': 'bật mã hóa',
    'for old middleboxes': 'cho các middlebox cũ',
    'readable on the wire': 'đọc được trên đường truyền',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Một máy khách và một máy chủ OpenSSL 4 thực hiện handshake qua các buffer bộ nhớ trong khi trang này chuyển mọi byte giữa chúng và liệt kê mọi thông điệp. Hãy xem cơ chế trao đổi khóa lai hậu lượng tử mà OpenSSL chọn mặc định, giấu tên máy chủ bằng Encrypted Client Hello, hoặc lật một bit trên đường truyền và xem máy khách từ chối nó. Một trang web không tự mở được kết nối TLS, nên cả hai đầu đều chạy ở đây; HTTPS của chính trang này là TLS của trình duyệt, không phải của OpenSSL.',
    'SERVER CERTIFICATE': 'CHỨNG CHỈ MÁY CHỦ',
    'KEY EXCHANGE': 'TRAO ĐỔI KHÓA',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello: đường truyền hiển thị public.example, máy chủ thấy secret.example',
    "Flip one bit of the server's first encrypted record": 'Lật một bit trong bản ghi mã hóa đầu tiên của máy chủ',
    'Cap the client at TLS 1.2, to compare': 'Giới hạn máy khách ở TLS 1.2, để so sánh',
    'Shake hands': 'Thực hiện handshake',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'Chứng chỉ của máy chủ được cấp cho secret.example và public.example bởi một CA mà máy khách tin tưởng, tất cả được tạo trong module ở lần chạy đầu tiên của mỗi loại khóa. Khóa RSA mất vài giây.',
    'key exchange': 'trao đổi khóa',
    'certificate verified': 'chứng chỉ đã xác minh',
    'certificate {result}': 'chứng chỉ {result}',
    'No connection. Client: {client}. Server: {server}.': 'Không có kết nối. Máy khách: {client}. Máy chủ: {server}.',
    waiting: 'đang chờ',
    'Changed on the wire: {change}.': 'Bị thay đổi trên đường truyền: {change}.',
    'WHAT THE WIRE SHOWED': 'NHỮNG GÌ ĐƯỜNG TRUYỀN CHO THẤY',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent} B tới máy chủ, {received} B trả về, trong {count} bản ghi',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent} B tới máy chủ, {received} B trả về, trong {count} bản ghi',
    'key shares offered: {list}': 'key share được đề xuất: {list}',
    'chosen: {group} {bytes} B': 'được chọn: {group} {bytes} B',
    'server name in clear text: {names}': 'tên máy chủ ở dạng văn bản rõ: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '"secret.example" xuất hiện {count} lần trong các byte đã gửi',
    '"secret.example" appears {count} times in the bytes sent':
        '"secret.example" xuất hiện {count} lần trong các byte đã gửi',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'request "GET /inbox" xuất hiện {count} lần; máy chủ đã đọc nó và trả lời "{answer}"',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'request "GET /inbox" xuất hiện {count} lần; máy chủ đã đọc nó và trả lời "{answer}"',
    'status {status}: outer name {outer}, inner name {inner}':
        'trạng thái {status}: tên bên ngoài {outer}, tên bên trong {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, như một bản ghi DNS HTTPS công bố: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms} ms trong tab này, tính cả việc tạo khóa ở lần chạy đầu tiên',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Thực hiện handshake để xem mọi thông điệp của nó và những gì một người quan sát đường truyền sẽ thấy.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Chọn một file .p12 hoặc .pfx và gõ mật khẩu của nó: khóa, chứng chỉ và chuỗi chứng chỉ được xuất ra dạng PEM, cùng thuật toán mã hóa và MAC bảo vệ từng phần, được gọi tên như openssl pkcs12 -info gọi. Các file do OpenSSL 1.1.1 và các công cụ cũ hơn ghi dùng RC2-40 và 3DES, những thứ mà OpenSSL 3 trở lên giữ trong một legacy provider; bản build này mang theo nó và chỉ nạp nó cho những file như vậy. File được đọc trong tab này và không được tải lên.',
    'Choose a .p12 or .pfx': 'Chọn một file .p12 hoặc .pfx',
    'no file chosen': 'chưa chọn file nào',
    PASSWORD: 'MẬT KHẨU',
    'Open with OpenSSL': 'Mở bằng OpenSSL',
    'Open the sample with OpenSSL': 'Mở file mẫu bằng OpenSSL',
    'Try a sample file': 'Thử một file mẫu',
    'Try a legacy sample': 'Thử một file mẫu kiểu cũ',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'Một file mẫu được tạo trong module: một khóa P-256 và một chứng chỉ tự ký cho sample.example, được đóng gói với mật khẩu "sample" theo cách openssl pkcs12 -export ghi, có hoặc không có -legacy.',
    'friendly name {name}': 'tên thân thiện {name}',
    'the key belongs to the certificate': 'khóa thuộc về chứng chỉ',
    'the key does not match the certificate': 'khóa không khớp với chứng chỉ',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Đọc bằng legacy provider. Không có nó, OpenSSL dừng với {error}, lỗi mà những file như vậy gây ra cho OpenSSL 3 trở lên.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'THỨ BẢO VỆ TỪNG PHẦN, THEO CÁCH OPENSSL PKCS12 -INFO IN RA',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'ĐÓNG GÓI LẠI CÙNG KHÓA VÀ CHỨNG CHỈ, VỚI MẬT KHẨU Ở TRÊN',
    'Modern .p12: AES-256, SHA-256 MAC': '.p12 hiện đại: AES-256, MAC SHA-256',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': '.p12 kiểu cũ: RC2-40 và 3DES, MAC SHA-1',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'CHỨNG CHỈ, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Mở một file .p12 hoặc .pfx, hoặc thử một file mẫu, để xem bên trong có gì.',
};
