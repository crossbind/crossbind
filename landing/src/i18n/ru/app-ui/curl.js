// The curl demo apps (src/apps/curl.jsx) in Russian, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Запросы не выполняются: это парсеры libcurl {version}, работающие в этой вкладке.',
    'A backslash before @': 'Обратная косая черта перед @',
    'A port, then a backslash': 'Порт, затем обратная косая черта',
    'The same trick on ftp://': 'Тот же приём с ftp://',
    'The allowed host as a user name': 'Разрешённый хост как имя пользователя',
    'The allowed host after #': 'Разрешённый хост после #',
    'An @ after ?': '@ после ?',
    'The backslash trick the other way round': 'Приём с обратной косой чертой наоборот',
    'A backslash inside the host': 'Обратная косая черта внутри хоста',
    'No slashes after the scheme': 'Без косых черт после схемы',
    'The check rejects it: this browser cannot parse it': 'Проверка отклоняет его: этот браузер не может его разобрать',
    'The check stops it': 'Проверка его останавливает',
    'Passes the check; libcurl refuses it: {error}': 'Проходит проверку; libcurl его отклоняет: {error}',
    'Passes the check; libcurl goes to {host} too': 'Проходит проверку; libcurl тоже идёт на {host}',
    'Passes the check, and libcurl connects to {host}': 'Проходит проверку, и libcurl подключается к {host}',
    'Enter two host names, such as example.com.': 'Введите два имени хоста, например example.com.',
    'Enter two different host names.': 'Введите два разных имени хоста.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Сервер, который проверяет URL парсером URL из JavaScript, а затем загружает его через libcurl, использует два парсера. Там, где они расходятся, URL может пройти проверку и отправить libcurl на хост, которого проверка не видела. Введите хост, который разрешает ваша проверка, и хост, который она должна не пропустить: каждый URL ниже разбирается libcurl {version} с флагами, которые использует curl_easy_perform, рядом с URL этого браузера.',
    'THE CHECK ALLOWS': 'ПРОВЕРКА РАЗРЕШАЕТ',
    'AND MUST KEEP OUT': 'И ДОЛЖНА НЕ ПРОПУСТИТЬ',
    'Run both parsers': 'Запустить оба парсера',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'Проверка обычная: new URL(input).hostname должен совпадать с разрешённым хостом. libcurl разбирает CURLOPT_URL с CURLU_GUESS_SCHEME и CURLU_NON_SUPPORT_SCHEME, поэтому хост ниже\u00a0— тот, к которому подключилась бы передача.',
    '{count} of {total}': '{count} из {total}',
    'pass the check and send libcurl away from {host}': 'проходят проверку и уводят libcurl от {host}',
    'stopped by the check': 'остановлены проверкой',
    'pass the check, refused by libcurl': 'проходят проверку, отклонены libcurl',
    'no URL': 'нет URL',
    refused: 'отклонён',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl заканчивает часть хоста на первом /, ? или # и читает то, что стоит перед первым @, как данные пользователя, поэтому обратная косая черта остаётся внутри них. Парсеры URL по WHATWG читают обратную косую черту в URL http, https или ftp как косую черту, которая завершает хост.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Запустите оба парсера, чтобы увидеть, какие URL проходят проверку и куда пошла бы libcurl.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl читает example.com\\ как имя пользователя и подключается к attacker.example. Парсер WHATWG читает обратную косую черту как косую.',
    'Capitals and the default port': 'Заглавные буквы и порт по умолчанию',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl переводит схему в нижний регистр, но оставляет хост как написан и сохраняет :443. Парсер WHATWG переводит хост в нижний регистр и отбрасывает порт по умолчанию.',
    'A backslash in the path': 'Обратная косая черта в пути',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl оставляет обратную косую черту в пути. Парсер WHATWG превращает её во вторую косую черту.',
    'A host name in Japanese': 'Имя хоста на японском',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Эта libcurl собрана без поддержки IDN, поэтому оставляет имя в UTF-8. Браузеры переводят его в punycode.',
    'An IPv4 address in hex shorthand': 'Адрес IPv4 в шестнадцатеричной сокращённой записи',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Оба парсера читают 0x7f.1 как 127.0.0.1\u00a0— адрес loopback, который фильтр по тексту 127.0.0.1 пропустил бы.',
    'A host of five numbers': 'Хост из пяти чисел',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl принимает 1.2.3.4.5 как имя хоста. Стандарт URL пробует его как адрес IPv4 и терпит неудачу.',
    'A space in the host': 'Пробел в хосте',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl его отклоняет, как и стандарт URL; Chromium принимает его как a%20b.com.',
    'An IPv6 address with a zone id': 'Адрес IPv6 с идентификатором зоны',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl читает идентификатор зоны, eth0. В URL по WHATWG идентификаторов зоны нет. В этой сборке IPv6 выключен, поэтому адрес разбирается, но подключиться к нему нельзя.',
    'Dot segments': 'Сегменты с точками',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Оба парсера их удаляют. CURLOPT_PATH_AS_IS сохраняет их в libcurl.',
    'No scheme at all': 'Совсем без схемы',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl угадывает схему по имени хоста, как для любого URL, заданного через CURLOPT_URL: имя, начинающееся с ftp., получает ftp://, имя без известного префикса\u00a0— http://. Браузеру схема нужна.',
    'A redirect to ..\\evil': 'Перенаправление на ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Следуя заголовку Location, libcurl оставляет обратную косую черту в пути. Парсер WHATWG читает её как косую черту и поднимается на каталог выше.',
    'A reference from RFC 3986': 'Ссылка из RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'Пример из RFC 3986, раздел 5.4.1: оба парсера дают http://a/g.',
    scheme: 'схема',
    user: 'пользователь',
    password: 'пароль',
    host: 'хост',
    port: 'порт',
    'connects to port': 'подключается к порту',
    path: 'путь',
    query: 'запрос',
    fragment: 'фрагмент',
    'zone id': 'идентификатор зоны',
    'refused: {error}': 'отклонён: {error}',
    'no such part': 'такой части нет',
    none: 'нет',
    PART: 'ЧАСТЬ',
    'THIS BROWSER': 'ЭТОТ БРАУЗЕР',
    'Enter a URL.': 'Введите URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Вставьте URL и, если хотите, заголовок Location, по которому нужно перейти, чтобы увидеть каждую часть, которую читает libcurl, рядом с тем, что читает URL этого браузера. Различающиеся части отмечены. Примеры\u00a0— известные различия: обратные косые черты, заглавные буквы и порты по умолчанию, имена хостов в других письменностях, сокращённая запись IPv4, идентификаторы зоны и перенаправления.',
    EXAMPLES: 'ПРИМЕРЫ',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'ЗАГОЛОВОК LOCATION ДЛЯ ПЕРЕХОДА (НЕОБЯЗАТЕЛЬНО)',
    'Parse with libcurl': 'Разобрать с libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl разбирает URL с флагами, которые использует для CURLOPT_URL,\u00a0— CURLU_GUESS_SCHEME и CURLU_NON_SUPPORT_SCHEME,\u00a0— а заголовок Location\u00a0— с теми, что использует при переходе по перенаправлению, CURLU_URLENCODE и CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL ПЕРЕХОДИТ ПО ПЕРЕНАПРАВЛЕНИЮ НА',
    'THIS BROWSER RESOLVES IT TO': 'ЭТОТ БРАУЗЕР РАЗРЕШАЕТ ЕГО В',
    'Only one parser accepts this URL.': 'Этот URL принимает только один парсер.',
    '{count} of {total} parts differ.': 'Различаются части: {count} из {total}.',
    'Both parsers read every part the same way.': 'Оба парсера читают каждую часть одинаково.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Разберите URL, чтобы увидеть каждую часть так, как её читают libcurl и этот браузер.',
    'The format HTTP servers send (RFC 9110)': 'Формат, который отправляют серверы HTTP (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'Устаревший формат RFC 850 с двузначным годом',
    "C's asctime format, which has no zone: curl takes GMT": 'Формат asctime из C, в котором нет пояса: curl берёт GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Дата, которую серверы отправляют, чтобы удалить cookie. curl читает двузначное 70 как 2070, RFC 6265\u00a0— как 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Пояс, записанный названием: curl знает CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT': 'Смещение после GMT: curl читает время как обычное GMT',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, который curl_getdate не читает',
    'A day February does not have: curl rolls it over to 2 March':
        'День, которого нет в феврале: curl переносит его на 2 марта',
    '{count} years': {
        one: '{count} год',
        few: '{count} года',
        many: '{count} лет',
        other: '{count} года',
    },
    '{count} days': {
        one: '{count} день',
        few: '{count} дня',
        many: '{count} дней',
        other: '{count} дня',
    },
    '{count} hours': {
        one: '{count} час',
        few: '{count} часа',
        many: '{count} часов',
        other: '{count} часа',
    },
    '{count} minutes': {
        one: '{count} минута',
        few: '{count} минуты',
        many: '{count} минут',
        other: '{count} минуты',
    },
    'Neither reads it': 'Не читает никто',
    'Only this browser reads it': 'Читает только этот браузер',
    'Only curl reads it': 'Читает только curl',
    'Same instant': 'Один и тот же момент',
    '{gap} apart': 'разница {gap}',
    'Enter at least one date.': 'Введите хотя бы одну дату.',
    'Enter at most {count} dates.': {
        one: 'Введите не более {count} даты.',
        few: 'Введите не более {count} дат.',
        many: 'Введите не более {count} дат.',
        other: 'Введите не более {count} даты.',
    },
    'not a date': 'не дата',
    'an unknown zone': 'неизвестный пояс',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate\u00a0— то, как libcurl читает даты Last-Modified, Expires и cookie. Вставьте даты, по одной на строку, чтобы увидеть, что из каждой получается, рядом с Date.parse этого браузера. Они расходятся на датах без пояса, на двузначных годах вроде 70, на названиях поясов, которых не знает Date.parse, и на ISO 8601.',
    'DATES, ONE PER LINE': 'ДАТЫ, ПО ОДНОЙ НА СТРОКУ',
    'Read the dates': 'Прочитать даты',
    "read differently by curl_getdate and this browser's Date.parse":
        'curl_getdate и Date.parse этого браузера читают по-разному',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Оба столбца\u00a0— в UTC. Date.parse читает дату без пояса как местное время, здесь {zone}; curl_getdate читает её как GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Прочитайте даты, чтобы увидеть каждую через curl_getdate и через Date.parse.',
};
