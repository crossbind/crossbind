// The curl demo apps (src/apps/curl.jsx) in Vietnamese, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Không có request nào được gửi: đây là các parser của libcurl {version} chạy trong tab này.',
    'A backslash before @': 'Một dấu gạch chéo ngược trước @',
    'A port, then a backslash': 'Một cổng, rồi một dấu gạch chéo ngược',
    'The same trick on ftp://': 'Cùng mẹo đó trên ftp://',
    'The allowed host as a user name': 'Host được phép làm tên người dùng',
    'The allowed host after #': 'Host được phép sau #',
    'An @ after ?': 'Một dấu @ sau ?',
    'The backslash trick the other way round': 'Mẹo gạch chéo ngược theo chiều ngược lại',
    'A backslash inside the host': 'Một dấu gạch chéo ngược bên trong host',
    'No slashes after the scheme': 'Không có dấu gạch chéo sau scheme',
    'The check rejects it: this browser cannot parse it':
        'Bộ kiểm tra từ chối nó: trình duyệt này không phân tích được',
    'The check stops it': 'Bộ kiểm tra chặn nó',
    'Passes the check; libcurl refuses it: {error}': 'Qua được bộ kiểm tra; libcurl từ chối nó: {error}',
    'Passes the check; libcurl goes to {host} too': 'Qua được bộ kiểm tra; libcurl cũng đi tới {host}',
    'Passes the check, and libcurl connects to {host}': 'Qua được bộ kiểm tra, và libcurl kết nối tới {host}',
    'Enter two host names, such as example.com.': 'Nhập hai tên host, như example.com.',
    'Enter two different host names.': 'Nhập hai tên host khác nhau.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Một máy chủ kiểm tra URL bằng parser URL của JavaScript rồi tải nó bằng libcurl là đang chạy hai parser. Ở chỗ chúng bất đồng, một URL có thể qua được bộ kiểm tra và đưa libcurl tới một host mà bộ kiểm tra chưa từng thấy. Hãy nhập host mà bộ kiểm tra của bạn cho phép và một host nó phải chặn: mỗi URL bên dưới được libcurl {version} phân tích, với các flag mà curl_easy_perform dùng, bên cạnh URL của trình duyệt này.',
    'THE CHECK ALLOWS': 'BỘ KIỂM TRA CHO PHÉP',
    'AND MUST KEEP OUT': 'VÀ PHẢI CHẶN',
    'Run both parsers': 'Chạy cả hai parser',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'Bộ kiểm tra là loại thông thường: new URL(input).hostname phải bằng host được phép. libcurl phân tích CURLOPT_URL với CURLU_GUESS_SCHEME và CURLU_NON_SUPPORT_SCHEME, nên host bên dưới là host mà một lần truyền dữ liệu sẽ kết nối tới.',
    '{count} of {total}': '{count} / {total}',
    'pass the check and send libcurl away from {host}': 'qua được bộ kiểm tra và đưa libcurl đi khỏi {host}',
    'stopped by the check': 'bị bộ kiểm tra chặn',
    'pass the check, refused by libcurl': 'qua được bộ kiểm tra, bị libcurl từ chối',
    'no URL': 'không có URL',
    refused: 'bị từ chối',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl kết thúc phần host ở dấu /, ? hoặc # đầu tiên và đọc phần đứng trước dấu @ đầu tiên của nó là thông tin người dùng, nên một dấu gạch chéo ngược vẫn nằm bên trong đó. Các parser URL WHATWG đọc dấu gạch chéo ngược trong URL http, https hoặc ftp như một dấu gạch chéo, thứ kết thúc phần host.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Hãy chạy cả hai parser để xem URL nào qua được bộ kiểm tra và libcurl sẽ đi đâu.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl đọc example.com\\ là tên người dùng và kết nối tới attacker.example. Một parser WHATWG đọc dấu gạch chéo ngược là dấu gạch chéo.',
    'Capitals and the default port': 'Chữ hoa và cổng mặc định',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl chuyển scheme thành chữ thường nhưng giữ host như khi viết và giữ :443. Một parser WHATWG chuyển host thành chữ thường và bỏ cổng mặc định.',
    'A backslash in the path': 'Một dấu gạch chéo ngược trong path',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl giữ dấu gạch chéo ngược trong path. Một parser WHATWG biến nó thành dấu gạch chéo thứ hai.',
    'A host name in Japanese': 'Một tên host bằng tiếng Nhật',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'libcurl này được build không có hỗ trợ IDN, nên nó giữ tên ở dạng UTF-8. Trình duyệt chuyển nó sang punycode.',
    'An IPv4 address in hex shorthand': 'Một địa chỉ IPv4 viết tắt dạng hex',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Cả hai parser đều đọc 0x7f.1 là 127.0.0.1, một địa chỉ loopback mà bộ lọc theo chuỗi 127.0.0.1 sẽ bỏ sót.',
    'A host of five numbers': 'Một host gồm năm số',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl coi 1.2.3.4.5 là tên host. Chuẩn URL thử đọc nó như một địa chỉ IPv4 và thất bại.',
    'A space in the host': 'Một dấu cách trong host',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl từ chối nó, và chuẩn URL cũng vậy; Chromium chấp nhận nó thành a%20b.com.',
    'An IPv6 address with a zone id': 'Một địa chỉ IPv6 có zone id',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl đọc zone id, eth0. URL WHATWG không có zone id. Bản build này tắt IPv6, nên nó phân tích được địa chỉ nhưng không kết nối được tới đó.',
    'Dot segments': 'Các đoạn dấu chấm',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Cả hai parser đều xóa chúng. CURLOPT_PATH_AS_IS giữ chúng lại trong libcurl.',
    'No scheme at all': 'Hoàn toàn không có scheme',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl đoán scheme từ tên host, như nó làm với mọi URL được đặt bằng CURLOPT_URL: một tên bắt đầu bằng ftp. nhận ftp://, một tên không có tiền tố quen thuộc nhận http://. Trình duyệt cần có scheme.',
    'A redirect to ..\\evil': 'Một chuyển hướng tới ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Khi theo một header Location, libcurl giữ dấu gạch chéo ngược trong path. Một parser WHATWG đọc nó là dấu gạch chéo và đi lên một thư mục.',
    'A reference from RFC 3986': 'Một tham chiếu từ RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'Ví dụ từ RFC 3986, mục 5.4.1: cả hai parser đều cho ra http://a/g.',
    scheme: 'scheme',
    user: 'người dùng',
    password: 'mật khẩu',
    host: 'host',
    port: 'cổng',
    'connects to port': 'kết nối tới cổng',
    path: 'path',
    query: 'query',
    fragment: 'fragment',
    'zone id': 'zone id',
    'refused: {error}': 'bị từ chối: {error}',
    'no such part': 'không có phần này',
    none: 'không có',
    PART: 'PHẦN',
    'THIS BROWSER': 'TRÌNH DUYỆT NÀY',
    'Enter a URL.': 'Nhập một URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Dán một URL, và một header Location để theo nếu bạn muốn, để xem mọi phần mà libcurl đọc bên cạnh những gì URL của trình duyệt này đọc. Các phần khác nhau được đánh dấu. Các ví dụ là những khác biệt đã biết: dấu gạch chéo ngược, chữ hoa và cổng mặc định, tên host bằng chữ viết khác, IPv4 viết tắt, zone id và chuyển hướng.',
    EXAMPLES: 'VÍ DỤ',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'HEADER LOCATION ĐỂ THEO (TÙY CHỌN)',
    'Parse with libcurl': 'Phân tích bằng libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl phân tích URL với các flag nó dùng cho CURLOPT_URL, CURLU_GUESS_SCHEME và CURLU_NON_SUPPORT_SCHEME, và một header Location với các flag nó dùng khi theo một chuyển hướng, CURLU_URLENCODE và CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL THEO CHUYỂN HƯỚNG TỚI',
    'THIS BROWSER RESOLVES IT TO': 'TRÌNH DUYỆT NÀY PHÂN GIẢI THÀNH',
    'Only one parser accepts this URL.': 'Chỉ một parser chấp nhận URL này.',
    '{count} of {total} parts differ.': '{count} / {total} phần khác nhau.',
    'Both parsers read every part the same way.': 'Cả hai parser đọc mọi phần giống nhau.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Phân tích một URL để xem từng phần theo cách libcurl và trình duyệt này đọc.',
    'The format HTTP servers send (RFC 9110)': 'Định dạng mà máy chủ HTTP gửi (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'Định dạng RFC 850 đã lỗi thời, với năm hai chữ số',
    "C's asctime format, which has no zone: curl takes GMT":
        'Định dạng asctime của C, không có múi giờ: curl coi là GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Một ngày mà máy chủ gửi để xóa cookie. curl đọc 70 hai chữ số là 2070, RFC 6265 đọc là 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Múi giờ viết bằng tên: curl biết CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT': 'Độ lệch sau GMT: curl đọc thời gian như GMT thuần',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, thứ curl_getdate không đọc',
    'A day February does not have: curl rolls it over to 2 March':
        'Một ngày mà tháng Hai không có: curl chuyển nó sang ngày 2 tháng 3',
    '{count} year': '{count} năm',
    '{count} years': '{count} năm',
    '{count} day': '{count} ngày',
    '{count} days': '{count} ngày',
    '{count} hour': '{count} giờ',
    '{count} hours': '{count} giờ',
    '{count} minute': '{count} phút',
    '{count} minutes': '{count} phút',
    'Neither reads it': 'Không bên nào đọc được',
    'Only this browser reads it': 'Chỉ trình duyệt này đọc được',
    'Only curl reads it': 'Chỉ curl đọc được',
    'Same instant': 'Cùng thời điểm',
    '{gap} apart': 'Cách nhau {gap}',
    'Enter at least one date.': 'Nhập ít nhất một ngày.',
    'Enter at most {count} date.': 'Nhập tối đa {count} ngày.',
    'Enter at most {count} dates.': 'Nhập tối đa {count} ngày.',
    'not a date': 'không phải ngày',
    'an unknown zone': 'múi giờ không xác định',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate là cách libcurl đọc ngày của Last-Modified, Expires và cookie. Dán các ngày, mỗi dòng một ngày, để xem nó hiểu từng ngày thế nào bên cạnh Date.parse của trình duyệt này. Chúng khác nhau ở ngày không có múi giờ, năm hai chữ số như 70, tên múi giờ mà Date.parse không biết và ISO 8601.',
    'DATES, ONE PER LINE': 'NGÀY, MỖI DÒNG MỘT NGÀY',
    'Read the dates': 'Đọc các ngày',
    "read differently by curl_getdate and this browser's Date.parse":
        'được curl_getdate và Date.parse của trình duyệt này đọc khác nhau',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Cả hai cột đều là UTC. Date.parse đọc một ngày không có múi giờ theo giờ địa phương, ở đây là {zone}; curl_getdate đọc nó là GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Đọc các ngày để xem từng ngày qua curl_getdate và qua Date.parse.',
};
