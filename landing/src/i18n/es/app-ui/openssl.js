// The openssl demo apps (src/apps/openssl.jsx) in Spanish, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, poscuántico (FIPS 204)',
    'certificate request': 'solicitud de certificado',
    'private key': 'clave privada',
    'public key': 'clave pública',
    'expires in {count} day': 'caduca en {count} día',
    'expires in {count} days': 'caduca en {count} días',
    'expired {count} day ago': 'caducó hace {count} día',
    'expired {count} days ago': 'caducó hace {count} días',
    'Download {file}': 'Descargar {file}',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Ejecuta OpenSSL {version}, con licencia Apache-2.0:',
    '{bits}-bit key': 'clave de {bits} bits',
    '{bits}-bit security': 'seguridad de {bits} bits',
    'signed with {signature}': 'firmado con {signature}',
    invalid: 'no válido',
    'request signature': 'firma de la solicitud',
    'self-signed': 'autofirmado',
    'issued by {issuer}': 'emitido por {issuer}',
    'a CA certificate: it can sign others': 'un certificado de CA: puede firmar otros',
    'days must be a whole number above 0': 'los días deben ser un número entero mayor que 0',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Genera una clave RSA, ECDSA, Ed25519 o ML-DSA poscuántica, después un certificado autofirmado o una solicitud de firma de certificado para ella, y lee lo que escribió OpenSSL, tal como lo imprime openssl x509 -text. O pega un certificado, una cadena, una solicitud o una clave para inspeccionarlo. WebCrypto crea claves pero no lee certificados: aquí se ejecuta el propio OpenSSL en la pestaña, y la clave privada nunca se envía a ninguna parte.',
    Make: 'Crear',
    Inspect: 'Inspeccionar',
    KEY: 'CLAVE',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'SUJETO, TAL COMO LO RECIBE OPENSSL REQ -SUBJ',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'NOMBRES ALTERNATIVOS, LO QUE COMPARAN LOS NAVEGADORES',
    MAKE: 'CREAR',
    'Self-signed certificate': 'Certificado autofirmado',
    'Certificate request (CSR)': 'Solicitud de certificado (CSR)',
    'VALID FOR, DAYS': 'VALIDEZ, EN DÍAS',
    'Generate with OpenSSL': 'Generar con OpenSSL',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'Las claves RSA son las que más tardan: encontrar sus primos es un trabajo aleatorio. ML-DSA-65 es la firma poscuántica de FIPS 204; sus certificados son para experimentar.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'CERTIFICADOS, UNA SOLICITUD O UNA CLAVE, EN PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'CLAVE PRIVADA QUE DEBE CORRESPONDER (OPCIONAL)',
    'Inspect with OpenSSL': 'Inspeccionar con OpenSSL',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'El ejemplo es el certificado de prueba del ejemplo de uso para shop.example.com, seguido de la CA de prueba que lo emitió.',
    'A chain of {count}: {subjects}': 'Una cadena de {count}: {subjects}',
    'The private key belongs to this certificate.': 'La clave privada corresponde a este certificado.',
    'The private key does not belong to this certificate.': 'La clave privada no corresponde a este certificado.',
    'THE SAME ON THE COMMAND LINE': 'LO MISMO EN LA LÍNEA DE COMANDOS',
    'PRIVATE KEY, PKCS#8': 'CLAVE PRIVADA, PKCS#8',
    CERTIFICATE: 'CERTIFICADO',
    'CERTIFICATE REQUEST': 'SOLICITUD DE CERTIFICADO',
    'AS OPENSSL PRINTS IT': 'TAL COMO LO IMPRIME OPENSSL',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Genera una clave y un certificado, o inspecciona la cadena de ejemplo.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, poscuántico',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum":
        'Predeterminado de OpenSSL: X25519MLKEM768, híbrido poscuántico',
    'X25519 only, classic': 'Solo X25519, clásico',
    'ML-KEM-768 only, post-quantum': 'Solo ML-KEM-768, poscuántico',
    'P-256 only': 'Solo P-256',
    CLIENT: 'CLIENTE',
    SERVER: 'SERVIDOR',
    encrypted: 'cifrado',
    'turns encryption on': 'activa el cifrado',
    'for old middleboxes': 'para middleboxes antiguos',
    'readable on the wire': 'legible en la red',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Un cliente y un servidor OpenSSL 4 realizan la negociación TLS a través de búferes de memoria mientras esta página transporta cada byte entre ellos y enumera cada mensaje. Mira el intercambio de claves híbrido poscuántico que OpenSSL elige por defecto, oculta el nombre del servidor con Encrypted Client Hello, o invierte un bit en la red y mira cómo el cliente lo rechaza. Una página web no puede abrir sus propias conexiones TLS, así que ambos extremos se ejecutan aquí; el HTTPS de esta página es el TLS del navegador, no el de OpenSSL.',
    'SERVER CERTIFICATE': 'CERTIFICADO DEL SERVIDOR',
    'KEY EXCHANGE': 'INTERCAMBIO DE CLAVES',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello: la red muestra public.example, el servidor ve secret.example',
    "Flip one bit of the server's first encrypted record": 'Invertir un bit del primer registro cifrado del servidor',
    'Cap the client at TLS 1.2, to compare': 'Limitar el cliente a TLS 1.2, para comparar',
    'Shake hands': 'Negociar',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'El certificado del servidor lo emite para secret.example y public.example una CA en la que confía el cliente, todo creado en el módulo en la primera ejecución de cada tipo de clave. Las claves RSA tardan unos segundos.',
    'key exchange': 'intercambio de claves',
    'certificate verified': 'certificado verificado',
    'certificate {result}': 'certificado {result}',
    'No connection. Client: {client}. Server: {server}.': 'Sin conexión. Cliente: {client}. Servidor: {server}.',
    waiting: 'esperando',
    'Changed on the wire: {change}.': 'Cambiado en la red: {change}.',
    'WHAT THE WIRE SHOWED': 'LO QUE MOSTRÓ LA RED',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent} B al servidor, {received} B de vuelta, en {count} registro',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent} B al servidor, {received} B de vuelta, en {count} registros',
    'key shares offered: {list}': 'key shares ofrecidos: {list}',
    'chosen: {group} {bytes} B': 'elegido: {group} {bytes} B',
    'server name in clear text: {names}': 'nombre del servidor en texto claro: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '«secret.example» aparece {count} vez en los bytes enviados',
    '"secret.example" appears {count} times in the bytes sent':
        '«secret.example» aparece {count} veces en los bytes enviados',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'la solicitud «GET /inbox» aparece {count} vez; el servidor la leyó y respondió «{answer}»',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'la solicitud «GET /inbox» aparece {count} veces; el servidor la leyó y respondió «{answer}»',
    'status {status}: outer name {outer}, inner name {inner}':
        'estado {status}: nombre exterior {outer}, nombre interior {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, tal como lo publica un registro DNS HTTPS: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms} ms en esta pestaña, incluida la creación de claves en la primera ejecución',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Negocia para ver cada mensaje de la negociación y lo que vería quien observe la red.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Elige un archivo .p12 o .pfx y escribe su contraseña: la clave, el certificado y la cadena salen en PEM, con el cifrado y el MAC que protegen cada parte, nombrados como los nombra openssl pkcs12 -info. Los archivos escritos por OpenSSL 1.1.1 y otras herramientas más antiguas usan RC2-40 y 3DES, que OpenSSL 3 y posteriores mantienen en un proveedor heredado; esta compilación lo incluye y solo lo carga para esos archivos. El archivo se lee en esta pestaña y no se sube.',
    'Choose a .p12 or .pfx': 'Elegir un .p12 o .pfx',
    'no file chosen': 'ningún archivo elegido',
    PASSWORD: 'CONTRASEÑA',
    'Open with OpenSSL': 'Abrir con OpenSSL',
    'Open the sample with OpenSSL': 'Abrir el ejemplo con OpenSSL',
    'Try a sample file': 'Probar un archivo de ejemplo',
    'Try a legacy sample': 'Probar un ejemplo heredado',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'El ejemplo se crea en el módulo: una clave P-256 y un certificado autofirmado para sample.example, empaquetados con la contraseña «sample» como lo escribe openssl pkcs12 -export, con o sin -legacy.',
    'friendly name {name}': 'nombre descriptivo {name}',
    'the key belongs to the certificate': 'la clave corresponde al certificado',
    'the key does not match the certificate': 'la clave no corresponde al certificado',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Leído con el proveedor heredado. Sin él, OpenSSL se detiene con {error}, el error que dan esos archivos en OpenSSL 3 y posteriores.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'QUÉ PROTEGE CADA PARTE, TAL COMO LO IMPRIME OPENSSL PKCS12 -INFO',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'VOLVER A EMPAQUETAR LA MISMA CLAVE Y LOS MISMOS CERTIFICADOS, CON LA CONTRASEÑA DE ARRIBA',
    'Modern .p12: AES-256, SHA-256 MAC': '.p12 moderno: AES-256, MAC SHA-256',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': '.p12 heredado: RC2-40 y 3DES, MAC SHA-1',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'CERTIFICADO, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Abre un archivo .p12 o .pfx, o prueba un ejemplo, para ver lo que contiene.',
};
