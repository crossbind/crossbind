// The curl demo apps (src/apps/curl.jsx) in Japanese, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'リクエストは送信されません。このタブで動いているのは libcurl {version} のパーサーです。',
    'A backslash before @': '@ の前のバックスラッシュ',
    'A port, then a backslash': 'ポートの後にバックスラッシュ',
    'The same trick on ftp://': 'ftp:// での同じ手口',
    'The allowed host as a user name': 'ユーザー名として許可されたホスト',
    'The allowed host after #': '# の後の許可されたホスト',
    'An @ after ?': '? の後の @',
    'The backslash trick the other way round': 'バックスラッシュの手口を逆向きに',
    'A backslash inside the host': 'ホスト内のバックスラッシュ',
    'No slashes after the scheme': 'スキームの後にスラッシュなし',
    'The check rejects it: this browser cannot parse it': 'チェックが拒否：このブラウザーでは解析できません',
    'The check stops it': 'チェックで止まります',
    'Passes the check; libcurl refuses it: {error}': 'チェックを通過。libcurl は拒否します：{error}',
    'Passes the check; libcurl goes to {host} too': 'チェックを通過。libcurl も {host} に接続します',
    'Passes the check, and libcurl connects to {host}': 'チェックを通過し、libcurl は {host} に接続します',
    'Enter two host names, such as example.com.': 'example.com のようなホスト名を 2 つ入力してください。',
    'Enter two different host names.': '異なるホスト名を 2 つ入力してください。',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'URL を JavaScript の URL パーサーでチェックしてから libcurl で取得するサーバーは、2 つのパーサーを使っていることになります。両者の解釈が食い違うと、URL がチェックを通過したまま、チェックが見ていないホストに libcurl を向かわせることがあります。チェックが許可するホストと、締め出すべきホストを入力してください。下の各 URL を、curl_easy_perform と同じフラグを付けた libcurl {version} と、このブラウザーの URL で解析します。',
    'THE CHECK ALLOWS': 'チェックが許可するホスト',
    'AND MUST KEEP OUT': '締め出すべきホスト',
    'Run both parsers': '両方のパーサーを実行',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'チェックは一般的なものです：new URL(input).hostname が許可されたホストと一致する必要があります。libcurl は CURLOPT_URL を CURLU_GUESS_SCHEME と CURLU_NON_SUPPORT_SCHEME を付けて解析するので、下のホストが、転送で実際に接続されるホストです。',
    '{count} of {total}': '{count} / {total}',
    'pass the check and send libcurl away from {host}': 'チェックを通過し、libcurl を {host} 以外に向かわせる',
    'stopped by the check': 'チェックで止まる',
    'pass the check, refused by libcurl': 'チェックを通過、libcurl は拒否',
    'no URL': 'URL なし',
    refused: '拒否',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl はホスト部分を最初の /、?、# で終え、その前にある最初の @ までをユーザー情報として読むので、バックスラッシュはその中に残ります。WHATWG の URL パーサーは、http、https、ftp の URL にあるバックスラッシュをスラッシュとして読み、そこでホストが終わります。',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        '両方のパーサーを実行すると、どの URL がチェックを通過し、libcurl がどこに接続するかがわかります。',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl は example.com\\ をユーザー名として読み、attacker.example に接続します。WHATWG のパーサーはバックスラッシュをスラッシュとして読みます。',
    'Capitals and the default port': '大文字と既定のポート',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl はスキームを小文字にしますが、ホストは書かれたとおりに保ち、:443 も残します。WHATWG のパーサーはホストを小文字にし、既定のポートを省きます。',
    'A backslash in the path': 'パス内のバックスラッシュ',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl はパス内のバックスラッシュを保ちます。WHATWG のパーサーはそれを 2 つ目のスラッシュに変えます。',
    'A host name in Japanese': '日本語のホスト名',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'この libcurl は IDN をサポートせずにビルドされているので、名前を UTF-8 のまま保ちます。ブラウザーは punycode に変換します。',
    'An IPv4 address in hex shorthand': '16 進数の短縮形の IPv4 アドレス',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'どちらのパーサーも 0x7f.1 を 127.0.0.1 として読みます。これはループバックアドレスで、127.0.0.1 という文字列で絞り込むフィルターでは見逃されます。',
    'A host of five numbers': '5 つの数値から成るホスト',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl は 1.2.3.4.5 をホスト名として扱います。URL Standard はそれを IPv4 アドレスとして解析しようとして失敗します。',
    'A space in the host': 'ホスト内の空白',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl は拒否し、URL Standard も拒否します。Chromium は a%20b.com として受け入れます。',
    'An IPv6 address with a zone id': 'ゾーン ID 付きの IPv6 アドレス',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl はゾーン ID の eth0 を読みます。WHATWG の URL にはゾーン ID がありません。このビルドでは IPv6 が無効なので、アドレスの解析はできますが、接続はできません。',
    'Dot segments': 'ドットセグメント',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'どちらのパーサーもそれを取り除きます。libcurl では CURLOPT_PATH_AS_IS で残せます。',
    'No scheme at all': 'スキームがまったくない場合',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl は、CURLOPT_URL で設定したすべての URL と同じく、ホスト名からスキームを推測します。ftp. で始まる名前には ftp:// を、既知の接頭辞のない名前には http:// を付けます。ブラウザーではスキームが必要です。',
    'A redirect to ..\\evil': '..\\evil へのリダイレクト',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Location ヘッダーをたどるとき、libcurl はパス内のバックスラッシュを保ちます。WHATWG のパーサーはそれをスラッシュとして読み、ディレクトリを 1 つ上がります。',
    'A reference from RFC 3986': 'RFC 3986 の参照',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'RFC 3986 の 5.4.1 節の例：どちらのパーサーも http://a/g を返します。',
    scheme: 'スキーム',
    user: 'ユーザー',
    password: 'パスワード',
    host: 'ホスト',
    port: 'ポート',
    'connects to port': '接続先のポート',
    path: 'パス',
    query: 'クエリ',
    fragment: 'フラグメント',
    'zone id': 'ゾーン ID',
    'refused: {error}': '拒否：{error}',
    'no such part': '該当する部分なし',
    none: 'なし',
    PART: '部分',
    'THIS BROWSER': 'このブラウザー',
    'Enter a URL.': 'URL を入力してください。',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'URL と、必要ならたどる Location ヘッダーを貼り付けると、libcurl が読むすべての部分を、このブラウザーの URL が読む内容と並べて表示します。異なる部分には印が付きます。例は既知の違いです：バックスラッシュ、大文字と既定のポート、他の文字体系のホスト名、IPv4 の短縮形、ゾーン ID、リダイレクト。',
    EXAMPLES: '例',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'たどる LOCATION ヘッダー（任意）',
    'Parse with libcurl': 'libcurl で解析',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl は URL を、CURLOPT_URL に使うフラグ CURLU_GUESS_SCHEME と CURLU_NON_SUPPORT_SCHEME を付けて解析し、Location ヘッダーを、リダイレクトをたどるときに使うフラグ CURLU_URLENCODE と CURLU_ALLOW_SPACE を付けて解析します。',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL のリダイレクト先',
    'THIS BROWSER RESOLVES IT TO': 'このブラウザーでの解決先',
    'Only one parser accepts this URL.': 'この URL を受け入れるのは一方のパーサーだけです。',
    '{count} of {total} parts differ.': '{total} 個の部分のうち {count} 個が異なります。',
    'Both parsers read every part the same way.': 'どちらのパーサーも、すべての部分を同じように読みます。',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'URL を解析すると、libcurl とこのブラウザーがそれぞれの部分をどう読むかがわかります。',
    'The format HTTP servers send (RFC 9110)': 'HTTP サーバーが送る形式（RFC 9110）',
    'The obsolete RFC 850 format, with a two-digit year': '2 桁の年を使う、廃止された RFC 850 の形式',
    "C's asctime format, which has no zone: curl takes GMT": 'タイムゾーンのない C の asctime 形式：curl は GMT とみなします',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'サーバーが Cookie を削除するために送る日付。2 桁の 70 を、curl は 2070 年、RFC 6265 は 1970 年と読みます',
    'A zone written as its name: curl knows CEST, UTC+2': '名前で書かれたタイムゾーン：curl は CEST（UTC+2）を知っています',
    'An offset after GMT: curl reads the time as plain GMT': 'GMT の後のオフセット：curl は時刻を単なる GMT として読みます',
    'ISO 8601, which curl_getdate does not read': 'curl_getdate が読まない ISO 8601',
    'A day February does not have: curl rolls it over to 2 March': '2 月にない日：curl は 3 月 2 日に繰り越します',
    '{count} year': '{count} 年',
    '{count} years': '{count} 年',
    '{count} day': '{count} 日',
    '{count} days': '{count} 日',
    '{count} hour': '{count} 時間',
    '{count} hours': '{count} 時間',
    '{count} minute': '{count} 分',
    '{count} minutes': '{count} 分',
    'Neither reads it': 'どちらも読めません',
    'Only this browser reads it': 'このブラウザーだけが読めます',
    'Only curl reads it': 'curl だけが読めます',
    'Same instant': '同じ時刻',
    '{gap} apart': '{gap} の差',
    'Enter at least one date.': '日付を 1 つ以上入力してください。',
    'Enter at most {count} date.': '日付は {count} 件まで入力できます。',
    'Enter at most {count} dates.': '日付は {count} 件まで入力できます。',
    'not a date': '日付ではありません',
    'an unknown zone': '不明なタイムゾーン',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate は、libcurl が Last-Modified、Expires、Cookie の日付を読む方法です。日付を 1 行に 1 つずつ貼り付けると、それぞれをどう解釈するかを、このブラウザーの Date.parse と並べて表示します。両者は、タイムゾーンのない日付、70 のような 2 桁の年、Date.parse が知らないタイムゾーン名、ISO 8601 で食い違います。',
    'DATES, ONE PER LINE': '日付（1 行に 1 つ）',
    'Read the dates': '日付を読む',
    "read differently by curl_getdate and this browser's Date.parse": 'curl_getdate とこのブラウザーの Date.parse で読み方が異なる',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'どちらの列も UTC です。Date.parse はタイムゾーンのない日付をローカル時刻（ここでは {zone}）として読み、curl_getdate は GMT として読みます。',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        '日付を読むと、curl_getdate と Date.parse がそれぞれをどう読むかがわかります。',
};
