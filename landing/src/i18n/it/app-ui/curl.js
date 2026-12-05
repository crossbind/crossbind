// The curl demo apps (src/apps/curl.jsx) in Italian, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Non viene fatta alcuna richiesta: sono i parser di libcurl {version} in esecuzione in questa scheda.',
    'A backslash before @': 'Una barra rovesciata prima di @',
    'A port, then a backslash': 'Una porta, poi una barra rovesciata',
    'The same trick on ftp://': 'Lo stesso trucco su ftp://',
    'The allowed host as a user name': 'L’host consentito come nome utente',
    'The allowed host after #': 'L’host consentito dopo #',
    'An @ after ?': 'Una @ dopo ?',
    'The backslash trick the other way round': 'Il trucco della barra rovesciata al contrario',
    'A backslash inside the host': 'Una barra rovesciata dentro l’host',
    'No slashes after the scheme': 'Nessuna barra dopo lo schema',
    'The check rejects it: this browser cannot parse it':
        'Il controllo lo respinge: questo browser non riesce ad analizzarlo',
    'The check stops it': 'Il controllo lo blocca',
    'Passes the check; libcurl refuses it: {error}': 'Supera il controllo; libcurl lo rifiuta: {error}',
    'Passes the check; libcurl goes to {host} too': 'Supera il controllo; anche libcurl va a {host}',
    'Passes the check, and libcurl connects to {host}': 'Supera il controllo, e libcurl si connette a {host}',
    'Enter two host names, such as example.com.': 'Inserisci due nomi host, come example.com.',
    'Enter two different host names.': 'Inserisci due nomi host diversi.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Un server che verifica un URL con il parser URL di JavaScript e poi lo scarica con libcurl usa due parser. Dove non concordano, un URL può superare il controllo e mandare libcurl a un host che il controllo non ha mai visto. Inserisci l’host che il tuo controllo consente e uno che deve escludere: ogni URL qui sotto viene analizzato da libcurl {version}, con i flag che usa curl_easy_perform, accanto a URL di questo browser.',
    'THE CHECK ALLOWS': 'IL CONTROLLO CONSENTE',
    'AND MUST KEEP OUT': 'E DEVE ESCLUDERE',
    'Run both parsers': 'Esegui entrambi i parser',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'Il controllo è quello consueto: new URL(input).hostname deve essere uguale all’host consentito. libcurl analizza CURLOPT_URL con CURLU_GUESS_SCHEME e CURLU_NON_SUPPORT_SCHEME, quindi l’host qui sotto è quello a cui si connetterebbe un trasferimento.',
    '{count} of {total}': '{count} su {total}',
    'pass the check and send libcurl away from {host}': 'superano il controllo e mandano libcurl lontano da {host}',
    'stopped by the check': 'bloccati dal controllo',
    'pass the check, refused by libcurl': 'superano il controllo, rifiutati da libcurl',
    'no URL': 'nessun URL',
    refused: 'rifiutato',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl termina la parte dell’host al primo /, ? o # e legge ciò che precede la sua prima @ come informazioni utente, quindi una barra rovesciata resta al suo interno. I parser URL WHATWG leggono una barra rovesciata in un URL http, https o ftp come una barra, che termina l’host.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Esegui entrambi i parser per vedere quali URL superano il controllo e dove andrebbe libcurl.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl legge example.com\\ come nome utente e si connette ad attacker.example. Un parser WHATWG legge la barra rovesciata come una barra.',
    'Capitals and the default port': 'Maiuscole e porta predefinita',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl porta lo schema in minuscolo ma mantiene l’host così come è scritto e mantiene :443. Un parser WHATWG porta l’host in minuscolo ed elimina una porta predefinita.',
    'A backslash in the path': 'Una barra rovesciata nel percorso',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl mantiene la barra rovesciata nel percorso. Un parser WHATWG la trasforma in una seconda barra.',
    'A host name in Japanese': 'Un nome host in giapponese',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Questa libcurl è compilata senza supporto IDN, quindi mantiene il nome in UTF-8. I browser lo convertono in punycode.',
    'An IPv4 address in hex shorthand': 'Un indirizzo IPv4 in forma esadecimale abbreviata',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Entrambi i parser leggono 0x7f.1 come 127.0.0.1, un indirizzo di loopback che un filtro sul testo 127.0.0.1 non coglierebbe.',
    'A host of five numbers': 'Un host di cinque numeri',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl prende 1.2.3.4.5 come nome host. Lo standard URL prova a leggerlo come indirizzo IPv4 e non ci riesce.',
    'A space in the host': 'Uno spazio nell’host',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl lo rifiuta, e così lo standard URL; Chromium lo accetta come a%20b.com.',
    'An IPv6 address with a zone id': 'Un indirizzo IPv6 con un ID di zona',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl legge l’ID di zona, eth0. Gli URL WHATWG non hanno ID di zona. Questa build ha IPv6 disattivato, quindi analizza l’indirizzo ma non può connettervisi.',
    'Dot segments': 'Segmenti . e ..',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Entrambi i parser li rimuovono. In libcurl, CURLOPT_PATH_AS_IS li mantiene.',
    'No scheme at all': 'Nessuno schema',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl deduce uno schema dal nome host, come fa per qualsiasi URL impostato con CURLOPT_URL: un nome che inizia con ftp. riceve ftp://, uno senza un prefisso noto riceve http://. Un browser ha bisogno di uno schema.',
    'A redirect to ..\\evil': 'Un reindirizzamento a ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Seguendo un’intestazione Location, libcurl mantiene la barra rovesciata nel percorso. Un parser WHATWG la legge come una barra e risale di una directory.',
    'A reference from RFC 3986': 'Un riferimento della RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'L’esempio della RFC 3986, sezione 5.4.1: entrambi i parser danno http://a/g.',
    scheme: 'schema',
    user: 'utente',
    password: 'password',
    host: 'host',
    port: 'porta',
    'connects to port': 'si connette alla porta',
    path: 'percorso',
    query: 'query',
    fragment: 'frammento',
    'zone id': 'ID di zona',
    'refused: {error}': 'rifiutato: {error}',
    'no such part': 'parte assente',
    none: 'nessun valore',
    PART: 'PARTE',
    'THIS BROWSER': 'QUESTO BROWSER',
    'Enter a URL.': 'Inserisci un URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Incolla un URL, e se vuoi un’intestazione Location da seguire, per vedere ogni parte che legge libcurl accanto a ciò che legge URL di questo browser. Le parti che differiscono sono evidenziate. Gli esempi sono differenze note: barre rovesciate, maiuscole e porte predefinite, nomi host in altre scritture, forme abbreviate IPv4, ID di zona e reindirizzamenti.',
    EXAMPLES: 'ESEMPI',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'INTESTAZIONE LOCATION DA SEGUIRE (FACOLTATIVA)',
    'Parse with libcurl': 'Analizza con libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl analizza l’URL con i flag che usa per CURLOPT_URL, CURLU_GUESS_SCHEME e CURLU_NON_SUPPORT_SCHEME, e un’intestazione Location con quelli che usa quando segue un reindirizzamento, CURLU_URLENCODE e CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL SEGUE IL REINDIRIZZAMENTO VERSO',
    'THIS BROWSER RESOLVES IT TO': 'QUESTO BROWSER LO RISOLVE IN',
    'Only one parser accepts this URL.': 'Solo un parser accetta questo URL.',
    '{count} of {total} parts differ.': 'Parti diverse: {count} su {total}.',
    'Both parsers read every part the same way.': 'Entrambi i parser leggono ogni parte allo stesso modo.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Analizza un URL per vedere ogni parte come la leggono libcurl e questo browser.',
    'The format HTTP servers send (RFC 9110)': 'Il formato che inviano i server HTTP (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'L’obsoleto formato RFC 850, con l’anno a due cifre',
    "C's asctime format, which has no zone: curl takes GMT":
        'Il formato asctime del C, che non ha fuso orario: curl assume GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Una data che i server inviano per eliminare un cookie. curl legge un 70 a due cifre come 2070, la RFC 6265 come 1970',
    'A zone written as its name: curl knows CEST, UTC+2':
        'Un fuso orario scritto con il suo nome: curl conosce CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT':
        'Uno scostamento dopo GMT: curl legge l’ora come semplice GMT',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, che curl_getdate non legge',
    'A day February does not have: curl rolls it over to 2 March':
        'Un giorno che febbraio non ha: curl lo fa slittare al 2 marzo',
    '{count} year': '{count} anno',
    '{count} years': '{count} anni',
    '{count} day': '{count} giorno',
    '{count} days': '{count} giorni',
    '{count} hour': '{count} ora',
    '{count} hours': '{count} ore',
    '{count} minute': '{count} minuto',
    '{count} minutes': '{count} minuti',
    'Neither reads it': 'Nessuno dei due la legge',
    'Only this browser reads it': 'Solo questo browser la legge',
    'Only curl reads it': 'Solo curl la legge',
    'Same instant': 'Stesso istante',
    '{gap} apart': 'A {gap} di distanza',
    'Enter at least one date.': 'Inserisci almeno una data.',
    'Enter at most {count} date.': 'Inserisci al massimo {count} data.',
    'Enter at most {count} dates.': 'Inserisci al massimo {count} date.',
    'not a date': 'non è una data',
    'an unknown zone': 'un fuso orario sconosciuto',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate è il modo in cui libcurl legge Last-Modified, Expires e le date dei cookie. Incolla delle date, una per riga, per vedere come interpreta ciascuna accanto a Date.parse di questo browser. Divergono sulle date senza fuso orario, sugli anni a due cifre come 70, sui nomi di fusi orari che Date.parse non conosce e su ISO 8601.',
    'DATES, ONE PER LINE': 'DATE, UNA PER RIGA',
    'Read the dates': 'Leggi le date',
    "read differently by curl_getdate and this browser's Date.parse":
        'lette in modo diverso da curl_getdate e da Date.parse di questo browser',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Entrambe le colonne sono in UTC. Date.parse legge una data senza fuso orario come ora locale, qui {zone}; curl_getdate la legge come GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Leggi le date per vedere ciascuna attraverso curl_getdate e attraverso Date.parse.',
};
