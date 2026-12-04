// The curl demo apps (src/apps/curl.jsx) in Spanish, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'No se hace ninguna solicitud: son los analizadores de libcurl {version} ejecutándose en esta pestaña.',
    'A backslash before @': 'Una barra invertida antes de @',
    'A port, then a backslash': 'Un puerto y después una barra invertida',
    'The same trick on ftp://': 'El mismo truco con ftp://',
    'The allowed host as a user name': 'El host permitido como nombre de usuario',
    'The allowed host after #': 'El host permitido después de #',
    'An @ after ?': 'Una @ después de ?',
    'The backslash trick the other way round': 'El truco de la barra invertida al revés',
    'A backslash inside the host': 'Una barra invertida dentro del host',
    'No slashes after the scheme': 'Sin barras después del esquema',
    'The check rejects it: this browser cannot parse it':
        'La comprobación la rechaza: este navegador no puede analizarla',
    'The check stops it': 'La comprobación la detiene',
    'Passes the check; libcurl refuses it: {error}': 'Pasa la comprobación; libcurl la rechaza: {error}',
    'Passes the check; libcurl goes to {host} too': 'Pasa la comprobación; libcurl también va a {host}',
    'Passes the check, and libcurl connects to {host}': 'Pasa la comprobación, y libcurl se conecta a {host}',
    'Enter two host names, such as example.com.': 'Escribe dos nombres de host, como example.com.',
    'Enter two different host names.': 'Escribe dos nombres de host distintos.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Un servidor que comprueba una URL con el analizador de URL de JavaScript y después la descarga con libcurl ejecuta dos analizadores. Donde no coinciden, una URL puede pasar la comprobación y enviar libcurl a un host que la comprobación nunca vio. Escribe el host que permite tu comprobación y uno que debe dejar fuera: cada URL de abajo la analiza libcurl {version}, con los flags que usa curl_easy_perform, junto a URL de este navegador.',
    'THE CHECK ALLOWS': 'LA COMPROBACIÓN PERMITE',
    'AND MUST KEEP OUT': 'Y DEBE DEJAR FUERA',
    'Run both parsers': 'Ejecutar ambos analizadores',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'La comprobación es la habitual: new URL(input).hostname debe ser igual al host permitido. libcurl analiza CURLOPT_URL con CURLU_GUESS_SCHEME y CURLU_NON_SUPPORT_SCHEME, así que el host de abajo es al que se conectaría una transferencia.',
    '{count} of {total}': '{count} de {total}',
    'pass the check and send libcurl away from {host}': 'pasan la comprobación y alejan a libcurl de {host}',
    'stopped by the check': 'detenidas por la comprobación',
    'pass the check, refused by libcurl': 'pasan la comprobación, rechazadas por libcurl',
    'no URL': 'sin URL',
    refused: 'rechazada',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'libcurl termina la parte del host en la primera /, ? o # y lee lo que hay antes de su primera @ como información de usuario, así que una barra invertida se queda dentro. Los analizadores de URL de WHATWG leen una barra invertida en una URL http, https o ftp como una barra, que termina el host.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Ejecuta ambos analizadores para ver qué URL pasan la comprobación y adónde iría libcurl.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'libcurl lee example.com\\ como nombre de usuario y se conecta a attacker.example. Un analizador WHATWG lee la barra invertida como una barra.',
    'Capitals and the default port': 'Mayúsculas y el puerto predeterminado',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'libcurl pasa el esquema a minúsculas, pero conserva el host tal como se escribió y conserva :443. Un analizador WHATWG pasa el host a minúsculas y quita un puerto predeterminado.',
    'A backslash in the path': 'Una barra invertida en la ruta',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'libcurl conserva la barra invertida en la ruta. Un analizador WHATWG la convierte en una segunda barra.',
    'A host name in Japanese': 'Un nombre de host en japonés',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Este libcurl está compilado sin compatibilidad con IDN, así que conserva el nombre en UTF-8. Los navegadores lo convierten a punycode.',
    'An IPv4 address in hex shorthand': 'Una dirección IPv4 en notación hexadecimal abreviada',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Ambos analizadores leen 0x7f.1 como 127.0.0.1, una dirección de loopback que se le escaparía a un filtro sobre el texto 127.0.0.1.',
    'A host of five numbers': 'Un host de cinco números',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'libcurl toma 1.2.3.4.5 como nombre de host. El estándar URL lo intenta como dirección IPv4 y falla.',
    'A space in the host': 'Un espacio en el host',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'libcurl lo rechaza, y también el estándar URL; Chromium lo acepta como a%20b.com.',
    'An IPv6 address with a zone id': 'Una dirección IPv6 con un ID de zona',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'libcurl lee el ID de zona, eth0. Las URL de WHATWG no tienen ID de zona. Esta compilación tiene IPv6 desactivado, así que analiza la dirección pero no puede conectarse a ella.',
    'Dot segments': 'Segmentos de punto',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Ambos analizadores los eliminan. CURLOPT_PATH_AS_IS los conserva en libcurl.',
    'No scheme at all': 'Sin ningún esquema',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'libcurl adivina un esquema a partir del nombre de host, como hace con cualquier URL definida con CURLOPT_URL: un nombre que empieza por ftp. recibe ftp://, y uno sin un prefijo conocido recibe http://. Un navegador necesita un esquema.',
    'A redirect to ..\\evil': 'Una redirección a ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Al seguir un encabezado Location, libcurl conserva la barra invertida en la ruta. Un analizador WHATWG la lee como una barra y sube un directorio.',
    'A reference from RFC 3986': 'Una referencia de RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'El ejemplo de RFC 3986, sección 5.4.1: ambos analizadores dan http://a/g.',
    scheme: 'esquema',
    user: 'usuario',
    password: 'contraseña',
    host: 'host',
    port: 'puerto',
    'connects to port': 'se conecta al puerto',
    path: 'ruta',
    query: 'consulta',
    fragment: 'fragmento',
    'zone id': 'ID de zona',
    'refused: {error}': 'rechazada: {error}',
    'no such part': 'no existe esa parte',
    none: 'ninguno',
    PART: 'PARTE',
    'THIS BROWSER': 'ESTE NAVEGADOR',
    'Enter a URL.': 'Escribe una URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Pega una URL, y si quieres un encabezado Location que seguir, para ver cada parte que lee libcurl junto a lo que lee URL de este navegador. Las partes que difieren se marcan. Los ejemplos son diferencias conocidas: barras invertidas, mayúsculas y puertos predeterminados, nombres de host en otras escrituras, notación IPv4 abreviada, ID de zona y redirecciones.',
    EXAMPLES: 'EJEMPLOS',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'ENCABEZADO LOCATION QUE SEGUIR (OPCIONAL)',
    'Parse with libcurl': 'Analizar con libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'libcurl analiza la URL con los flags que usa para CURLOPT_URL, CURLU_GUESS_SCHEME y CURLU_NON_SUPPORT_SCHEME, y un encabezado Location con los que usa al seguir una redirección, CURLU_URLENCODE y CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'LIBCURL SIGUE LA REDIRECCIÓN A',
    'THIS BROWSER RESOLVES IT TO': 'ESTE NAVEGADOR LA RESUELVE A',
    'Only one parser accepts this URL.': 'Solo un analizador acepta esta URL.',
    '{count} of {total} parts differ.': '{count} de {total} partes difieren.',
    'Both parsers read every part the same way.': 'Ambos analizadores leen cada parte de la misma forma.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Analiza una URL para ver cada parte tal como la leen libcurl y este navegador.',
    'The format HTTP servers send (RFC 9110)': 'El formato que envían los servidores HTTP (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'El formato obsoleto de RFC 850, con un año de dos cifras',
    "C's asctime format, which has no zone: curl takes GMT":
        'El formato asctime de C, que no tiene zona: curl toma GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Una fecha que envían los servidores para borrar una cookie. curl lee un 70 de dos cifras como 2070; RFC 6265, como 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Una zona escrita con su nombre: curl conoce CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT':
        'Un desfase después de GMT: curl lee la hora como GMT sin más',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, que curl_getdate no lee',
    'A day February does not have: curl rolls it over to 2 March':
        'Un día que febrero no tiene: curl lo pasa al 2 de marzo',
    '{count} year': '{count} año',
    '{count} years': '{count} años',
    '{count} day': '{count} día',
    '{count} days': '{count} días',
    '{count} hour': '{count} hora',
    '{count} hours': '{count} horas',
    '{count} minute': '{count} minuto',
    '{count} minutes': '{count} minutos',
    'Neither reads it': 'Ninguno la lee',
    'Only this browser reads it': 'Solo la lee este navegador',
    'Only curl reads it': 'Solo la lee curl',
    'Same instant': 'Mismo instante',
    '{gap} apart': '{gap} de diferencia',
    'Enter at least one date.': 'Escribe al menos una fecha.',
    'Enter at most {count} date.': 'Escribe como máximo {count} fecha.',
    'Enter at most {count} dates.': 'Escribe como máximo {count} fechas.',
    'not a date': 'no es una fecha',
    'an unknown zone': 'una zona desconocida',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'curl_getdate es como libcurl lee las fechas de Last-Modified, Expires y las cookies. Pega fechas, una por línea, para ver qué saca de cada una junto al Date.parse de este navegador. Divergen en las fechas sin zona, en los años de dos cifras como 70, en los nombres de zona que Date.parse no conoce y en ISO 8601.',
    'DATES, ONE PER LINE': 'FECHAS, UNA POR LÍNEA',
    'Read the dates': 'Leer las fechas',
    "read differently by curl_getdate and this browser's Date.parse":
        'leídas de forma distinta por curl_getdate y por el Date.parse de este navegador',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'Ambas columnas están en UTC. Date.parse lee una fecha sin zona como hora local, aquí {zone}; curl_getdate la lee como GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Lee las fechas para ver cada una a través de curl_getdate y de Date.parse.',
};
