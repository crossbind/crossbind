// The curl demo apps (src/apps/curl.jsx) in German, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Es wird keine Anfrage gesendet: Das sind die Parser von libcurl {version}, die in diesem Tab laufen.',
    'A backslash before @': 'Ein Backslash vor @',
    'A port, then a backslash': 'Ein Port, dann ein Backslash',
    'The same trick on ftp://': 'Derselbe Trick mit ftp://',
    'The allowed host as a user name': 'Der erlaubte Host als Benutzername',
    'The allowed host after #': 'Der erlaubte Host nach #',
    'An @ after ?': 'Ein @ nach ?',
    'The backslash trick the other way round': 'Der Backslash-Trick andersherum',
    'A backslash inside the host': 'Ein Backslash im Host',
    'No slashes after the scheme': 'Keine Schrägstriche nach dem Schema',
    'The check rejects it: this browser cannot parse it':
        'Die Prüfung weist sie ab: Dieser Browser kann sie nicht parsen',
    'The check stops it': 'Die Prüfung stoppt sie',
    'Passes the check; libcurl refuses it: {error}': 'Besteht die Prüfung; libcurl lehnt sie ab: {error}',
    'Passes the check; libcurl goes to {host} too': 'Besteht die Prüfung; libcurl geht ebenfalls zu {host}',
    'Passes the check, and libcurl connects to {host}': 'Besteht die Prüfung, und libcurl verbindet sich mit {host}',
    'Enter two host names, such as example.com.': 'Gib zwei Hostnamen ein, etwa example.com.',
    'Enter two different host names.': 'Gib zwei verschiedene Hostnamen ein.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Ein Server, der eine URL mit dem URL-Parser von JavaScript prüft und sie dann mit libcurl abruft, betreibt zwei Parser. Wo sie sich uneinig sind, kann eine URL die Prüfung bestehen und libcurl zu einem Host schicken, den die Prüfung nie gesehen hat. Gib den Host ein, den deine Prüfung erlaubt, und einen, den sie fernhalten muss: Jede URL unten wird von libcurl {version} mit den Flags geparst, die curl_easy_perform verwendet, neben dem URL-Parser dieses Browsers.',
    'THE CHECK ALLOWS': 'DIE PRÜFUNG ERLAUBT',
    'AND MUST KEEP OUT': 'UND MUSS FERNHALTEN',
    'Run both parsers': 'Beide Parser ausführen',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'Die Prüfung ist die übliche: new URL(input).hostname muss dem erlaubten Host entsprechen. libcurl parst CURLOPT_URL mit CURLU_GUESS_SCHEME und CURLU_NON_SUPPORT_SCHEME, daher ist der Host unten derjenige, mit dem sich eine Übertragung verbinden würde.',
    '{count} of {total}': '{count} von {total}',
    'pass the check and send libcurl away from {host}': 'bestehen die Prüfung und lenken libcurl von {host} weg',
    'stopped by the check': 'von der Prüfung gestoppt',
    'pass the check, refused by libcurl': 'bestehen die Prüfung, von libcurl abgelehnt',
    'no URL': 'keine URL',
    refused: 'abgelehnt',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl beendet den Host-Teil beim ersten /, ? oder # und liest, was vor seinem ersten @ steht, als Benutzerinformation, daher bleibt ein Backslash darin. WHATWG-URL-Parser lesen einen Backslash in einer http-, https- oder ftp-URL als Schrägstrich, der den Host beendet.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Führe beide Parser aus, um zu sehen, welche URLs die Prüfung bestehen und wohin libcurl gehen würde.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl liest example.com\\ als Benutzernamen und verbindet sich mit attacker.example. Ein WHATWG-Parser liest den Backslash als Schrägstrich.',
    'Capitals and the default port': 'Großbuchstaben und der Standardport',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl schreibt das Schema klein, lässt den Host aber, wie er geschrieben ist, und behält :443. Ein WHATWG-Parser schreibt den Host klein und lässt einen Standardport weg.',
    'A backslash in the path': 'Ein Backslash im Pfad',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl behält den Backslash im Pfad. Ein WHATWG-Parser macht daraus einen zweiten Schrägstrich.',
    'A host name in Japanese': 'Ein Hostname auf Japanisch',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Dieses libcurl ist ohne IDN-Unterstützung gebaut, daher behält es den Namen in UTF-8. Browser wandeln ihn in Punycode um.',
    'An IPv4 address in hex shorthand': 'Eine IPv4-Adresse in hexadezimaler Kurzform',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Beide Parser lesen 0x7f.1 als 127.0.0.1, eine Loopback-Adresse, die ein Filter auf den Text 127.0.0.1 übersehen würde.',
    'A host of five numbers': 'Ein Host aus fünf Zahlen',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl nimmt 1.2.3.4.5 als Hostnamen. Der URL-Standard versucht es als IPv4-Adresse und scheitert.',
    'A space in the host': 'Ein Leerzeichen im Host',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl lehnt ihn ab, ebenso der URL-Standard; Chromium akzeptiert ihn als a%20b.com.',
    'An IPv6 address with a zone id': 'Eine IPv6-Adresse mit Zonen-ID',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl liest die Zonen-ID, eth0. WHATWG-URLs haben keine Zonen-IDs. In diesem Build ist IPv6 ausgeschaltet, daher parst es die Adresse, kann sich aber nicht mit ihr verbinden.',
    'Dot segments': 'Punktsegmente',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Beide Parser entfernen sie. CURLOPT_PATH_AS_IS behält sie in libcurl.',
    'No scheme at all': 'Gar kein Schema',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl errät ein Schema aus dem Hostnamen, wie bei jeder mit CURLOPT_URL gesetzten URL: Ein Name, der mit ftp. beginnt, bekommt ftp://, einer ohne bekanntes Präfix bekommt http://. Ein Browser braucht ein Schema.',
    'A redirect to ..\\evil': 'Eine Weiterleitung zu ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Folgt libcurl einem Location-Header, behält es den Backslash im Pfad. Ein WHATWG-Parser liest ihn als Schrägstrich und steigt ein Verzeichnis nach oben.',
    'A reference from RFC 3986': 'Ein Verweis aus RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'Das Beispiel aus RFC 3986, Abschnitt 5.4.1: Beide Parser ergeben http://a/g.',
    scheme: 'Schema',
    user: 'Benutzer',
    password: 'Passwort',
    host: 'Host',
    port: 'Port',
    'connects to port': 'Zielport',
    path: 'Pfad',
    query: 'Query',
    fragment: 'Fragment',
    'zone id': 'Zonen-ID',
    'refused: {error}': 'abgelehnt: {error}',
    'no such part': 'kein solcher Teil',
    none: 'keine',
    PART: 'TEIL',
    'THIS BROWSER': 'DIESER BROWSER',
    'Enter a URL.': 'Gib eine URL ein.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Füge eine URL ein, auf Wunsch mit einem Location-Header, dem gefolgt wird, und sieh jeden Teil, den libcurl liest, neben dem, was der URL-Parser dieses Browsers liest. Abweichende Teile sind markiert. Die Beispiele sind bekannte Unterschiede: Backslashes, Großbuchstaben und Standardports, Hostnamen in anderen Schriften, IPv4-Kurzformen, Zonen-IDs und Weiterleitungen.',
    EXAMPLES: 'BEISPIELE',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'LOCATION-HEADER DER WEITERLEITUNG (OPTIONAL)',
    'Parse with libcurl': 'Mit libcurl parsen',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl parst die URL mit den Flags, die es für CURLOPT_URL verwendet, CURLU_GUESS_SCHEME und CURLU_NON_SUPPORT_SCHEME, und einen Location-Header mit denen, die es beim Folgen einer Weiterleitung verwendet, CURLU_URLENCODE und CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL FOLGT DER WEITERLEITUNG ZU',
    'THIS BROWSER RESOLVES IT TO': 'DIESER BROWSER LÖST SIE AUF ZU',
    'Only one parser accepts this URL.': 'Nur ein Parser akzeptiert diese URL.',
    '{count} of {total} parts differ.': 'Abweichende Teile: {count} von {total}.',
    'Both parsers read every part the same way.': 'Beide Parser lesen jeden Teil gleich.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Parse eine URL, um jeden Teil so zu sehen, wie libcurl und dieser Browser ihn lesen.',
    'The format HTTP servers send (RFC 9110)': 'Das Format, das HTTP-Server senden (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year':
        'Das veraltete Format aus RFC 850, mit zweistelliger Jahreszahl',
    "C's asctime format, which has no zone: curl takes GMT":
        'Das asctime-Format von C, das keine Zone hat: curl nimmt GMT an',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Ein Datum, das Server senden, um ein Cookie zu löschen. curl liest eine zweistellige 70 als 2070, RFC 6265 als 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Eine Zone, als Name geschrieben: curl kennt CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT': 'Ein Versatz nach GMT: curl liest die Zeit als reines GMT',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, das curl_getdate nicht liest',
    'A day February does not have: curl rolls it over to 2 March':
        'Ein Tag, den der Februar nicht hat: curl rechnet ihn in den 2. März um',
    '{count} year': '{count} Jahr',
    '{count} years': '{count} Jahre',
    '{count} day': '{count} Tag',
    '{count} days': '{count} Tage',
    '{count} hour': '{count} Stunde',
    '{count} hours': '{count} Stunden',
    '{count} minute': '{count} Minute',
    '{count} minutes': '{count} Minuten',
    'Neither reads it': 'Keiner der beiden liest es',
    'Only this browser reads it': 'Nur dieser Browser liest es',
    'Only curl reads it': 'Nur curl liest es',
    'Same instant': 'Gleicher Zeitpunkt',
    '{gap} apart': '{gap} auseinander',
    'Enter at least one date.': 'Gib mindestens ein Datum ein.',
    'Enter at most {count} date.': 'Gib höchstens {count} Datumsangabe ein.',
    'Enter at most {count} dates.': 'Gib höchstens {count} Datumsangaben ein.',
    'not a date': 'kein Datum',
    'an unknown zone': 'eine unbekannte Zone',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'Mit curl_getdate liest libcurl Last-Modified, Expires und die Datumsangaben von Cookies. Füge Datumsangaben ein, eine pro Zeile, um zu sehen, was es aus jeder macht, neben Date.parse dieses Browsers. Sie gehen auseinander bei Datumsangaben ohne Zone, bei zweistelligen Jahreszahlen wie 70, bei Zonennamen, die Date.parse nicht kennt, und bei ISO 8601.',
    'DATES, ONE PER LINE': 'DATUMSANGABEN, EINE PRO ZEILE',
    'Read the dates': 'Datumsangaben lesen',
    "read differently by curl_getdate and this browser's Date.parse":
        'von curl_getdate und Date.parse dieses Browsers unterschiedlich gelesen',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Beide Spalten sind in UTC. Date.parse liest ein Datum ohne Zone als Ortszeit, hier {zone}; curl_getdate liest es als GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Lies die Datumsangaben, um jede durch curl_getdate und durch Date.parse zu sehen.',
};
