// The curl demo apps (src/apps/curl.jsx) in French, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Aucune requête n’est envoyée\u00a0: ce sont les analyseurs de libcurl {version} qui tournent dans cet onglet.',
    'A backslash before @': 'Un antislash avant @',
    'A port, then a backslash': 'Un port, puis un antislash',
    'The same trick on ftp://': 'La même astuce avec ftp://',
    'The allowed host as a user name': 'L’hôte autorisé comme nom d’utilisateur',
    'The allowed host after #': 'L’hôte autorisé après #',
    'An @ after ?': 'Un @ après\u202f?',
    'The backslash trick the other way round': 'L’astuce de l’antislash, dans l’autre sens',
    'A backslash inside the host': 'Un antislash dans l’hôte',
    'No slashes after the scheme': 'Aucune barre oblique après le schéma',
    'The check rejects it: this browser cannot parse it':
        'La vérification la rejette\u00a0: ce navigateur ne sait pas l’analyser',
    'The check stops it': 'La vérification l’arrête',
    'Passes the check; libcurl refuses it: {error}': 'Passe la vérification\u202f; libcurl la refuse\u00a0: {error}',
    'Passes the check; libcurl goes to {host} too': 'Passe la vérification\u202f; libcurl va aussi vers {host}',
    'Passes the check, and libcurl connects to {host}': 'Passe la vérification, et libcurl se connecte à {host}',
    'Enter two host names, such as example.com.': 'Saisissez deux noms d’hôte, comme example.com.',
    'Enter two different host names.': 'Saisissez deux noms d’hôte différents.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Un serveur qui vérifie une URL avec l’analyseur URL de JavaScript, puis la récupère avec libcurl, fait tourner deux analyseurs. Là où ils divergent, une URL peut passer la vérification et envoyer libcurl vers un hôte que la vérification n’a jamais vu. Saisissez l’hôte que votre vérification autorise et un hôte qu’elle doit bloquer\u00a0: chaque URL ci-dessous est analysée par libcurl {version}, avec les flags qu’utilise curl_easy_perform, à côté du constructeur URL de ce navigateur.',
    'THE CHECK ALLOWS': 'LA VÉRIFICATION AUTORISE',
    'AND MUST KEEP OUT': 'ET DOIT BLOQUER',
    'Run both parsers': 'Exécuter les deux analyseurs',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'La vérification est la plus courante\u00a0: new URL(input).hostname doit être égal à l’hôte autorisé. libcurl analyse CURLOPT_URL avec CURLU_GUESS_SCHEME et CURLU_NON_SUPPORT_SCHEME\u00a0: l’hôte ci-dessous est donc celui auquel un transfert se connecterait.',
    '{count} of {total}': '{count} sur {total}',
    'pass the check and send libcurl away from {host}':
        'passent la vérification et détournent libcurl de l’hôte {host}',
    'stopped by the check': 'arrêtées par la vérification',
    'pass the check, refused by libcurl': 'passent la vérification, refusées par libcurl',
    'no URL': 'pas d’URL',
    refused: 'refusée',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl termine la partie hôte au premier /,\u202f? ou # et lit ce qui précède son premier @ comme des informations d’utilisateur\u00a0: un antislash y reste donc. Les analyseurs d’URL WHATWG lisent un antislash dans une URL http, https ou ftp comme une barre oblique, qui termine l’hôte.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Exécutez les deux analyseurs pour voir quelles URL passent la vérification et où irait libcurl.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl lit example.com\\ comme un nom d’utilisateur et se connecte à attacker.example. Un analyseur WHATWG lit l’antislash comme une barre oblique.',
    'Capitals and the default port': 'Majuscules et port par défaut',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl met le schéma en minuscules mais garde l’hôte tel qu’il est écrit, ainsi que :443. Un analyseur WHATWG met l’hôte en minuscules et retire un port par défaut.',
    'A backslash in the path': 'Un antislash dans le chemin',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl garde l’antislash dans le chemin. Un analyseur WHATWG le change en une seconde barre oblique.',
    'A host name in Japanese': 'Un nom d’hôte en japonais',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Ce libcurl est compilé sans prise en charge d’IDN\u00a0: il garde donc le nom en UTF-8. Les navigateurs le convertissent en punycode.',
    'An IPv4 address in hex shorthand': 'Une adresse IPv4 en notation hexadécimale abrégée',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Les deux analyseurs lisent 0x7f.1 comme 127.0.0.1, une adresse de bouclage qu’un filtre sur le texte 127.0.0.1 laisserait passer.',
    'A host of five numbers': 'Un hôte de cinq nombres',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl prend 1.2.3.4.5 pour un nom d’hôte. Le standard URL l’essaie comme adresse IPv4 et échoue.',
    'A space in the host': 'Un espace dans l’hôte',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl la refuse, tout comme le standard URL\u202f; Chromium l’accepte sous la forme a%20b.com.',
    'An IPv6 address with a zone id': 'Une adresse IPv6 avec un identifiant de zone',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl lit l’identifiant de zone, eth0. Les URL WHATWG n’ont pas d’identifiant de zone. Ce build a IPv6 désactivé\u00a0: il analyse l’adresse mais ne peut pas s’y connecter.',
    'Dot segments': 'Segments . et ..',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Les deux analyseurs les retirent. CURLOPT_PATH_AS_IS les garde dans libcurl.',
    'No scheme at all': 'Aucun schéma',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl devine un schéma à partir du nom d’hôte, comme pour toute URL définie avec CURLOPT_URL\u00a0: un nom qui commence par ftp. reçoit ftp://, un nom sans préfixe connu reçoit http://. Un navigateur exige un schéma.',
    'A redirect to ..\\evil': 'Une redirection vers ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'En suivant un en-tête Location, libcurl garde l’antislash dans le chemin. Un analyseur WHATWG le lit comme une barre oblique et remonte d’un répertoire.',
    'A reference from RFC 3986': 'Une référence tirée de la RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'L’exemple de la RFC 3986, section 5.4.1\u00a0: les deux analyseurs donnent http://a/g.',
    scheme: 'schéma',
    user: 'utilisateur',
    password: 'mot de passe',
    host: 'hôte',
    port: 'port',
    'connects to port': 'port cible',
    path: 'chemin',
    query: 'requête',
    fragment: 'fragment',
    'zone id': 'identifiant de zone',
    'refused: {error}': 'refusée\u00a0: {error}',
    'no such part': 'partie inexistante',
    none: 'néant',
    PART: 'PARTIE',
    'THIS BROWSER': 'CE NAVIGATEUR',
    'Enter a URL.': 'Saisissez une URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Collez une URL, et si vous le voulez un en-tête Location à suivre, pour voir chaque partie que lit libcurl à côté de ce que lit le constructeur URL de ce navigateur. Les parties qui diffèrent sont signalées. Les exemples sont des différences connues\u00a0: antislashs, majuscules et ports par défaut, noms d’hôte dans d’autres écritures, notation IPv4 abrégée, identifiants de zone et redirections.',
    EXAMPLES: 'EXEMPLES',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'EN-TÊTE LOCATION À SUIVRE (FACULTATIF)',
    'Parse with libcurl': 'Analyser avec libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl analyse l’URL avec les flags qu’il utilise pour CURLOPT_URL, CURLU_GUESS_SCHEME et CURLU_NON_SUPPORT_SCHEME, et un en-tête Location avec ceux qu’il utilise pour suivre une redirection, CURLU_URLENCODE et CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL SUIT LA REDIRECTION VERS',
    'THIS BROWSER RESOLVES IT TO': 'CE NAVIGATEUR LA RÉSOUT EN',
    'Only one parser accepts this URL.': 'Un seul analyseur accepte cette URL.',
    '{count} of {total} parts differ.': 'Parties qui diffèrent\u00a0: {count} sur {total}.',
    'Both parsers read every part the same way.': 'Les deux analyseurs lisent chaque partie de la même façon.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Analysez une URL pour voir chaque partie telle que la lisent libcurl et ce navigateur.',
    'The format HTTP servers send (RFC 9110)': 'Le format qu’envoient les serveurs HTTP (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year':
        'Le format obsolète RFC 850, avec une année sur deux chiffres',
    "C's asctime format, which has no zone: curl takes GMT":
        'Le format asctime du C, sans fuseau\u00a0: curl suppose GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Une date que les serveurs envoient pour supprimer un cookie. curl lit le 70 sur deux chiffres comme 2070, la RFC 6265 comme 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Un fuseau écrit par son nom\u00a0: curl connaît CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT':
        'Un décalage après GMT\u00a0: curl lit l’heure comme du GMT simple',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, que curl_getdate ne lit pas',
    'A day February does not have: curl rolls it over to 2 March':
        'Un jour que février n’a pas\u00a0: curl le reporte au 2 mars',
    '{count} year': '{count} an',
    '{count} years': '{count} ans',
    '{count} day': '{count} jour',
    '{count} days': '{count} jours',
    '{count} hour': '{count} heure',
    '{count} hours': '{count} heures',
    '{count} minute': '{count} minute',
    '{count} minutes': '{count} minutes',
    'Neither reads it': 'Aucun des deux ne la lit',
    'Only this browser reads it': 'Seul ce navigateur la lit',
    'Only curl reads it': 'Seul curl la lit',
    'Same instant': 'Même instant',
    '{gap} apart': '{gap} d’écart',
    'Enter at least one date.': 'Saisissez au moins une date.',
    'Enter at most {count} date.': 'Saisissez au plus {count} date.',
    'Enter at most {count} dates.': 'Saisissez au plus {count} dates.',
    'not a date': 'pas une date',
    'an unknown zone': 'un fuseau inconnu',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate est la fonction avec laquelle libcurl lit les dates Last-Modified, Expires et celles des cookies. Collez des dates, une par ligne, pour voir ce qu’elle fait de chacune à côté de Date.parse de ce navigateur. Les deux divergent sur les dates sans fuseau, sur les années sur deux chiffres comme 70, sur les noms de fuseau que Date.parse ne connaît pas, et sur l’ISO 8601.',
    'DATES, ONE PER LINE': 'DATES, UNE PAR LIGNE',
    'Read the dates': 'Lire les dates',
    "read differently by curl_getdate and this browser's Date.parse":
        'lues différemment par curl_getdate et par Date.parse de ce navigateur',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Les deux colonnes sont en UTC. Date.parse lit une date sans fuseau comme une heure locale, ici {zone}\u202f; curl_getdate la lit comme du GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Lisez les dates pour voir chacune à travers curl_getdate et à travers Date.parse.',
};
