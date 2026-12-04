// The curl demo apps (src/apps/curl.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'Nenhuma requisição é feita: estes são os parsers da libcurl {version} rodando nesta aba.',
    'A backslash before @': 'Uma barra invertida antes de @',
    'A port, then a backslash': 'Uma porta e depois uma barra invertida',
    'The same trick on ftp://': 'O mesmo truque com ftp://',
    'The allowed host as a user name': 'O host permitido como nome de usuário',
    'The allowed host after #': 'O host permitido depois de #',
    'An @ after ?': 'Um @ depois de ?',
    'The backslash trick the other way round': 'O truque da barra invertida ao contrário',
    'A backslash inside the host': 'Uma barra invertida dentro do host',
    'No slashes after the scheme': 'Nenhuma barra depois do esquema',
    'The check rejects it: this browser cannot parse it':
        'A verificação a rejeita: este navegador não consegue analisá-la',
    'The check stops it': 'A verificação a barra',
    'Passes the check; libcurl refuses it: {error}': 'Passa pela verificação; a libcurl a recusa: {error}',
    'Passes the check; libcurl goes to {host} too': 'Passa pela verificação; a libcurl também vai para {host}',
    'Passes the check, and libcurl connects to {host}': 'Passa pela verificação, e a libcurl se conecta a {host}',
    'Enter two host names, such as example.com.': 'Digite dois nomes de host, como example.com.',
    'Enter two different host names.': 'Digite dois nomes de host diferentes.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'Um servidor que verifica uma URL com o parser de URL do JavaScript e depois a busca com a libcurl roda dois parsers. Onde eles discordam, uma URL pode passar pela verificação e mandar a libcurl para um host que a verificação nunca viu. Digite o host que a sua verificação permite e um que ela precisa barrar: cada URL abaixo é analisada pela libcurl {version}, com as flags que o curl_easy_perform usa, ao lado da API URL deste navegador.',
    'THE CHECK ALLOWS': 'A VERIFICAÇÃO PERMITE',
    'AND MUST KEEP OUT': 'E PRECISA BARRAR',
    'Run both parsers': 'Rodar os dois parsers',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'A verificação é a de sempre: new URL(input).hostname precisa ser igual ao host permitido. A libcurl analisa CURLOPT_URL com CURLU_GUESS_SCHEME e CURLU_NON_SUPPORT_SCHEME, então o host abaixo é aquele ao qual uma transferência se conectaria.',
    '{count} of {total}': '{count} de {total}',
    'pass the check and send libcurl away from {host}':
        'passam pela verificação e mandam a libcurl para longe de {host}',
    'stopped by the check': 'barradas pela verificação',
    'pass the check, refused by libcurl': 'passam pela verificação e são recusadas pela libcurl',
    'no URL': 'nenhuma URL',
    refused: 'recusada',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'A libcurl termina a parte do host no primeiro /, ? ou # e lê o que vem antes do primeiro @ como informação de usuário, então uma barra invertida fica dentro dela. Os parsers de URL do WHATWG leem uma barra invertida em uma URL http, https ou ftp como uma barra, o que termina o host.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'Rode os dois parsers para ver quais URLs passam pela verificação e para onde a libcurl iria.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'A libcurl lê example.com\\ como um nome de usuário e se conecta a attacker.example. Um parser do WHATWG lê a barra invertida como uma barra.',
    'Capitals and the default port': 'Maiúsculas e a porta padrão',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'A libcurl põe o esquema em minúsculas, mas mantém o host como foi escrito e mantém o :443. Um parser do WHATWG põe o host em minúsculas e descarta uma porta padrão.',
    'A backslash in the path': 'Uma barra invertida no caminho',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'A libcurl mantém a barra invertida no caminho. Um parser do WHATWG a transforma em uma segunda barra.',
    'A host name in Japanese': 'Um nome de host em japonês',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'Esta libcurl é compilada sem suporte a IDN, então mantém o nome em UTF-8. Os navegadores o convertem para punycode.',
    'An IPv4 address in hex shorthand': 'Um endereço IPv4 em notação hexadecimal abreviada',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'Os dois parsers leem 0x7f.1 como 127.0.0.1, um endereço de loopback que um filtro pelo texto 127.0.0.1 deixaria passar.',
    'A host of five numbers': 'Um host de cinco números',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'A libcurl trata 1.2.3.4.5 como um nome de host. O padrão de URL tenta lê-lo como endereço IPv4 e falha.',
    'A space in the host': 'Um espaço no host',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'A libcurl o recusa, e o padrão de URL também; o Chromium o aceita como a%20b.com.',
    'An IPv6 address with a zone id': 'Um endereço IPv6 com zone id',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'A libcurl lê o zone id, eth0. As URLs do WHATWG não têm zone ids. Esta compilação tem o IPv6 desativado, então analisa o endereço, mas não consegue se conectar a ele.',
    'Dot segments': 'Segmentos de ponto',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'Os dois parsers os removem. O CURLOPT_PATH_AS_IS os mantém na libcurl.',
    'No scheme at all': 'Nenhum esquema',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'A libcurl adivinha um esquema a partir do nome do host, como faz com qualquer URL definida com CURLOPT_URL: um nome que começa com ftp. recebe ftp://, um sem prefixo conhecido recebe http://. Um navegador precisa de um esquema.',
    'A redirect to ..\\evil': 'Um redirecionamento para ..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'Ao seguir um cabeçalho Location, a libcurl mantém a barra invertida no caminho. Um parser do WHATWG a lê como uma barra e sobe um diretório.',
    'A reference from RFC 3986': 'Uma referência da RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'O exemplo da RFC 3986, seção 5.4.1: os dois parsers dão http://a/g.',
    scheme: 'esquema',
    user: 'usuário',
    password: 'senha',
    host: 'host',
    port: 'porta',
    'connects to port': 'conecta-se à porta',
    path: 'caminho',
    query: 'consulta',
    fragment: 'fragmento',
    'zone id': 'zone id',
    'refused: {error}': 'recusada: {error}',
    'no such part': 'essa parte não existe',
    none: 'nenhum',
    PART: 'PARTE',
    'THIS BROWSER': 'ESTE NAVEGADOR',
    'Enter a URL.': 'Digite uma URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'Cole uma URL, e um cabeçalho Location para seguir, se quiser, para ver cada parte que a libcurl lê ao lado do que a API URL deste navegador lê. As partes que diferem ficam marcadas. Os exemplos são diferenças conhecidas: barras invertidas, maiúsculas e portas padrão, nomes de host em outras escritas, IPv4 abreviado, zone ids e redirecionamentos.',
    EXAMPLES: 'EXEMPLOS',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'CABEÇALHO LOCATION A SEGUIR (OPCIONAL)',
    'Parse with libcurl': 'Analisar com a libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'A libcurl analisa a URL com as flags que usa para CURLOPT_URL, CURLU_GUESS_SCHEME e CURLU_NON_SUPPORT_SCHEME, e um cabeçalho Location com as que usa quando segue um redirecionamento, CURLU_URLENCODE e CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'A LIBCURL SEGUE O REDIRECIONAMENTO PARA',
    'THIS BROWSER RESOLVES IT TO': 'ESTE NAVEGADOR O RESOLVE PARA',
    'Only one parser accepts this URL.': 'Só um parser aceita esta URL.',
    '{count} of {total} parts differ.': '{count} de {total} partes diferem.',
    'Both parsers read every part the same way.': 'Os dois parsers leem cada parte do mesmo jeito.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'Analise uma URL para ver cada parte como a libcurl e este navegador a leem.',
    'The format HTTP servers send (RFC 9110)': 'O formato que os servidores HTTP enviam (RFC 9110)',
    'The obsolete RFC 850 format, with a two-digit year': 'O formato obsoleto da RFC 850, com ano de dois dígitos',
    "C's asctime format, which has no zone: curl takes GMT":
        'O formato asctime do C, que não tem fuso: o curl assume GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'Uma data que os servidores enviam para apagar um cookie. O curl lê um 70 de dois dígitos como 2070; a RFC 6265, como 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'Um fuso escrito pelo nome: o curl conhece CEST, UTC+2',
    'An offset after GMT: curl reads the time as plain GMT':
        'Um deslocamento depois de GMT: o curl lê a hora como GMT simples',
    'ISO 8601, which curl_getdate does not read': 'ISO 8601, que o curl_getdate não lê',
    'A day February does not have: curl rolls it over to 2 March':
        'Um dia que fevereiro não tem: o curl o passa para 2 de março',
    '{count} year': '{count} ano',
    '{count} years': '{count} anos',
    '{count} day': '{count} dia',
    '{count} days': '{count} dias',
    '{count} hour': '{count} hora',
    '{count} hours': '{count} horas',
    '{count} minute': '{count} minuto',
    '{count} minutes': '{count} minutos',
    'Neither reads it': 'Nenhum dos dois a lê',
    'Only this browser reads it': 'Só este navegador a lê',
    'Only curl reads it': 'Só o curl a lê',
    'Same instant': 'Mesmo instante',
    '{gap} apart': '{gap} de diferença',
    'Enter at least one date.': 'Digite pelo menos uma data.',
    'Enter at most {count} date.': 'Digite no máximo {count} data.',
    'Enter at most {count} dates.': 'Digite no máximo {count} datas.',
    'not a date': 'não é uma data',
    'an unknown zone': 'um fuso desconhecido',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'O curl_getdate é como a libcurl lê as datas de Last-Modified, de Expires e de cookies. Cole datas, uma por linha, para ver o que ele faz de cada uma ao lado do Date.parse deste navegador. Eles divergem em datas sem fuso, em anos de dois dígitos como 70, em nomes de fuso que o Date.parse não conhece e em ISO 8601.',
    'DATES, ONE PER LINE': 'DATAS, UMA POR LINHA',
    'Read the dates': 'Ler as datas',
    "read differently by curl_getdate and this browser's Date.parse":
        'lidas de forma diferente pelo curl_getdate e pelo Date.parse deste navegador',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'As duas colunas estão em UTC. O Date.parse lê uma data sem fuso como hora local, aqui {zone}; o curl_getdate a lê como GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'Leia as datas para ver cada uma pelo curl_getdate e pelo Date.parse.',
};
