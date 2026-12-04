// The curl demo apps (src/apps/curl.jsx) in Korean, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        '요청은 보내지 않습니다. 이 탭에서 실행되는 libcurl {version} 버전의 파서입니다.',
    'A backslash before @': '@ 앞의 백슬래시',
    'A port, then a backslash': '포트 다음의 백슬래시',
    'The same trick on ftp://': 'ftp://에서 쓰는 같은 수법',
    'The allowed host as a user name': '사용자 이름으로 쓴 허용된 호스트',
    'The allowed host after #': '# 뒤의 허용된 호스트',
    'An @ after ?': '? 뒤의 @',
    'The backslash trick the other way round': '반대 방향의 백슬래시 수법',
    'A backslash inside the host': '호스트 안의 백슬래시',
    'No slashes after the scheme': '스킴 뒤에 슬래시 없음',
    'The check rejects it: this browser cannot parse it': '검사가 거부함: 이 브라우저가 파싱할 수 없음',
    'The check stops it': '검사가 막음',
    'Passes the check; libcurl refuses it: {error}': '검사를 통과하지만 libcurl이 거부함: {error}',
    'Passes the check; libcurl goes to {host} too': '검사를 통과하며, libcurl도 {host}에 연결함',
    'Passes the check, and libcurl connects to {host}': '검사를 통과하고, libcurl은 {host}에 연결함',
    'Enter two host names, such as example.com.': 'example.com 같은 호스트 이름을 두 개 입력하세요.',
    'Enter two different host names.': '서로 다른 호스트 이름 두 개를 입력하세요.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'JavaScript의 URL 파서로 URL을 검사한 다음 libcurl로 가져오는 서버는 파서 두 개를 실행합니다. 둘의 해석이 엇갈리는 곳에서는 URL이 검사를 통과하고도 libcurl을 검사가 보지 못한 호스트로 보낼 수 있습니다. 검사가 허용하는 호스트와 막아야 하는 호스트를 입력하세요. 아래의 각 URL은 libcurl {version} 버전이 curl_easy_perform이 쓰는 플래그로 파싱하며, 이 브라우저의 URL 결과와 나란히 표시됩니다.',
    'THE CHECK ALLOWS': '검사가 허용하는 호스트',
    'AND MUST KEEP OUT': '검사가 막아야 하는 호스트',
    'Run both parsers': '두 파서 실행',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        '검사는 흔히 쓰는 방식으로, new URL(input).hostname 값이 허용된 호스트와 같아야 합니다. libcurl은 CURLOPT_URL 값을 CURLU_GUESS_SCHEME, CURLU_NON_SUPPORT_SCHEME 플래그로 파싱하므로, 아래 호스트는 실제 전송이 연결할 호스트입니다.',
    '{count} of {total}': '{total}개 중 {count}개',
    'pass the check and send libcurl away from {host}': '검사를 통과하고 libcurl을 {host} 외의 호스트로 보냄',
    'stopped by the check': '검사에서 막힘',
    'pass the check, refused by libcurl': '검사를 통과하지만 libcurl이 거부함',
    'no URL': 'URL 없음',
    refused: '거부됨',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl은 처음 나오는 /, ?, # 문자에서 호스트 부분을 끝내고, 그 안의 첫 @ 앞에 오는 것을 사용자 정보로 읽으므로, 백슬래시는 그 안에 남습니다. WHATWG URL 파서는 http, https, ftp URL의 백슬래시를 슬래시로 읽으며, 이 슬래시가 호스트를 끝냅니다.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        '두 파서를 실행해 어떤 URL이 검사를 통과하는지, libcurl이 어디로 가는지 확인하세요.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl은 example.com\\ 부분을 사용자 이름으로 읽고 attacker.example에 연결합니다. WHATWG 파서는 백슬래시를 슬래시로 읽습니다.',
    'Capitals and the default port': '대문자와 기본 포트',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl은 스킴을 소문자로 바꾸지만 호스트는 쓴 그대로 두고 :443도 유지합니다. WHATWG 파서는 호스트를 소문자로 바꾸고 기본 포트를 없앱니다.',
    'A backslash in the path': '경로 안의 백슬래시',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl은 경로의 백슬래시를 유지합니다. WHATWG 파서는 이를 두 번째 슬래시로 바꿉니다.',
    'A host name in Japanese': '일본어 호스트 이름',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        '이 libcurl은 IDN 지원 없이 빌드되어 이름을 UTF-8로 유지합니다. 브라우저는 이를 퓨니코드로 변환합니다.',
    'An IPv4 address in hex shorthand': '16진수 약식 표기의 IPv4 주소',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        '두 파서 모두 0x7f.1을 루프백 주소인 127.0.0.1로 읽는데, 127.0.0.1이라는 텍스트를 거르는 필터는 이를 놓칩니다.',
    'A host of five numbers': '숫자 다섯 개로 된 호스트',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl은 1.2.3.4.5를 호스트 이름으로 받아들입니다. URL 표준은 이를 IPv4 주소로 해석하려다 실패합니다.',
    'A space in the host': '호스트 안의 공백',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl은 이를 거부하고 URL 표준도 거부하지만, Chromium은 a%20b.com으로 받아들입니다.',
    'An IPv6 address with a zone id': '영역 ID가 있는 IPv6 주소',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl은 영역 ID(eth0)를 읽습니다. WHATWG URL에는 영역 ID가 없습니다. 이 빌드는 IPv6 지원을 껐기 때문에 주소를 파싱하지만 연결할 수는 없습니다.',
    'Dot segments': '점 세그먼트',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        '두 파서 모두 이를 제거합니다. libcurl에서는 CURLOPT_PATH_AS_IS 옵션으로 유지할 수 있습니다.',
    'No scheme at all': '스킴이 아예 없음',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl은 CURLOPT_URL로 설정한 모든 URL에서처럼 호스트 이름으로 스킴을 추측합니다. ftp. 접두사가 붙은 이름에는 ftp://를, 알려진 접두사가 없는 이름에는 http://를 붙입니다. 브라우저에는 스킴이 있어야 합니다.',
    'A redirect to ..\\evil': '..\\evil 경로로 가는 리디렉션',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Location 헤더를 따라갈 때 libcurl은 경로의 백슬래시를 유지합니다. WHATWG 파서는 이를 슬래시로 읽어 디렉터리 하나를 올라갑니다.',
    'A reference from RFC 3986': 'RFC 3986의 URI 참조',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'RFC 3986 5.4.1절의 예시로, 두 파서 모두 결과가 http://a/g입니다.',
    scheme: '스킴',
    user: '사용자',
    password: '비밀번호',
    host: '호스트',
    port: '포트',
    'connects to port': '연결 포트',
    path: '경로',
    query: '쿼리',
    fragment: '프래그먼트',
    'zone id': '영역 ID',
    'refused: {error}': '거부됨: {error}',
    'no such part': '해당 부분 없음',
    none: '없음',
    PART: '부분',
    'THIS BROWSER': '이 브라우저',
    'Enter a URL.': 'URL을 입력하세요.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'URL과, 원한다면 따라갈 Location 헤더를 붙여 넣어, libcurl이 읽는 모든 부분을 이 브라우저의 URL이 읽는 결과와 나란히 확인하세요. 서로 다른 부분은 표시됩니다. 예시는 알려진 차이점인 백슬래시, 대문자와 기본 포트, 다른 문자 체계의 호스트 이름, IPv4 약식 표기, 영역 ID, 리디렉션을 보여 줍니다.',
    EXAMPLES: '예시',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': '따라갈 Location 헤더(선택 사항)',
    'Parse with libcurl': 'libcurl로 파싱하기',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl은 URL을 CURLOPT_URL에 쓰는 CURLU_GUESS_SCHEME, CURLU_NON_SUPPORT_SCHEME 플래그로 파싱하고, Location 헤더는 리디렉션을 따라갈 때 쓰는 CURLU_URLENCODE, CURLU_ALLOW_SPACE 플래그로 파싱합니다.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL의 리디렉션 대상',
    'THIS BROWSER RESOLVES IT TO': '이 브라우저의 해석 결과',
    'Only one parser accepts this URL.': '이 URL은 한 파서만 받아들입니다.',
    '{count} of {total} parts differ.': '부분 {total}개 중 {count}개가 다릅니다.',
    'Both parsers read every part the same way.': '두 파서가 모든 부분을 똑같이 읽습니다.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'URL을 파싱해 libcurl과 이 브라우저가 각 부분을 어떻게 읽는지 확인하세요.',
    'The format HTTP servers send (RFC 9110)': 'HTTP 서버가 보내는 형식(RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': '두 자리 연도를 쓰는 폐기된 RFC 850 형식',
    "C's asctime format, which has no zone: curl takes GMT": '시간대가 없는 C의 asctime 형식: curl은 GMT로 간주함',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        '서버가 쿠키를 지울 때 보내는 날짜. curl은 두 자리 연도 70을 2070년으로, RFC 6265는 1970년으로 읽음',
    'A zone written as its name: curl knows CEST, UTC+2': '이름으로 쓴 시간대: curl은 CEST를 UTC+2로 인식함',
    'An offset after GMT: curl reads the time as plain GMT': 'GMT 뒤에 붙은 오프셋: curl은 시간을 오프셋 없는 GMT로 읽음',
    'ISO 8601, which curl_getdate does not read': 'curl_getdate가 읽지 못하는 ISO 8601',
    'A day February does not have: curl rolls it over to 2 March': '2월에 없는 날짜: curl은 이를 3월 2일로 넘김',
    '{count} year': '{count}년',
    '{count} years': '{count}년',
    '{count} day': '{count}일',
    '{count} days': '{count}일',
    '{count} hour': '{count}시간',
    '{count} hours': '{count}시간',
    '{count} minute': '{count}분',
    '{count} minutes': '{count}분',
    'Neither reads it': '둘 다 읽지 못함',
    'Only this browser reads it': '이 브라우저만 읽음',
    'Only curl reads it': 'curl만 읽음',
    'Same instant': '같은 시각',
    '{gap} apart': '{gap} 차이',
    'Enter at least one date.': '날짜를 하나 이상 입력하세요.',
    'Enter at most {count} date.': '날짜는 최대 {count}개까지 입력하세요.',
    'Enter at most {count} dates.': '날짜는 최대 {count}개까지 입력하세요.',
    'not a date': '날짜가 아님',
    'an unknown zone': '알 수 없는 시간대',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate는 libcurl이 Last-Modified, Expires 헤더와 쿠키의 날짜를 읽는 방법입니다. 날짜를 한 줄에 하나씩 붙여 넣어, 이 브라우저의 Date.parse와 나란히 각 날짜를 어떻게 해석하는지 확인하세요. 둘은 시간대가 없는 날짜, 70 같은 두 자리 연도, Date.parse가 모르는 시간대 이름, ISO 8601에서 갈라집니다.',
    'DATES, ONE PER LINE': '날짜, 한 줄에 하나씩',
    'Read the dates': '날짜 읽기',
    "read differently by curl_getdate and this browser's Date.parse": 'curl_getdate와 이 브라우저의 Date.parse가 다르게 읽음',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        '두 열 모두 UTC입니다. Date.parse는 시간대가 없는 날짜를 현지 시간(여기서는 {zone})으로 읽고, curl_getdate는 GMT로 읽습니다.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        '날짜를 읽어 curl_getdate와 Date.parse가 각각 어떻게 해석하는지 확인하세요.',
};
