// The openssl demo apps (src/apps/openssl.jsx) in Italian, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, post-quantistico (FIPS 204)',
    'certificate request': 'richiesta di certificato',
    'private key': 'chiave privata',
    'public key': 'chiave pubblica',
    'expires in {count} day': 'scade tra {count} giorno',
    'expires in {count} days': 'scade tra {count} giorni',
    'expired {count} day ago': 'scaduto {count} giorno fa',
    'expired {count} days ago': 'scaduto {count} giorni fa',
    'Download {file}': 'Scarica {file}',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Esegue OpenSSL {version}, che è Apache-2.0:',
    '{bits}-bit key': 'chiave a {bits} bit',
    '{bits}-bit security': 'sicurezza a {bits} bit',
    'signed with {signature}': 'firmato con {signature}',
    invalid: 'non valida',
    'request signature': 'firma della richiesta',
    'self-signed': 'autofirmato',
    'issued by {issuer}': 'emesso da {issuer}',
    'a CA certificate: it can sign others': 'un certificato di CA: può firmarne altri',
    'days must be a whole number above 0': 'i giorni devono essere un numero intero maggiore di 0',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Genera una chiave RSA, ECDSA, Ed25519 o ML-DSA post-quantistica, poi un certificato autofirmato o una richiesta di firma del certificato (CSR) per essa, e rileggi ciò che OpenSSL ha scritto, come lo stampa openssl x509 -text. Oppure incolla un certificato, una catena, una richiesta o una chiave per esaminarli. WebCrypto crea chiavi ma non legge certificati: qui gira nella scheda proprio OpenSSL, e la chiave privata non viene mai inviata da nessuna parte.',
    Make: 'Crea',
    Inspect: 'Esamina',
    KEY: 'CHIAVE',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'SOGGETTO, COME LO ACCETTA OPENSSL REQ -SUBJ',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'NOMI ALTERNATIVI, QUELLI CHE I BROWSER CONFRONTANO',
    MAKE: 'CREA',
    'Self-signed certificate': 'Certificato autofirmato',
    'Certificate request (CSR)': 'Richiesta di certificato (CSR)',
    'VALID FOR, DAYS': 'VALIDITÀ, IN GIORNI',
    'Generate with OpenSSL': 'Genera con OpenSSL',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'Le chiavi RSA richiedono più tempo: trovarne i numeri primi è un lavoro casuale. ML-DSA-65 è la firma post-quantistica di FIPS 204; i suoi certificati sono per esperimenti.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'CERTIFICATI, UNA RICHIESTA O UNA CHIAVE, IN PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'CHIAVE PRIVATA CORRISPONDENTE (FACOLTATIVA)',
    'Inspect with OpenSSL': 'Esamina con OpenSSL',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'L’esempio è il certificato di test dell’esempio d’uso per shop.example.com, seguito dalla CA di test che lo ha emesso.',
    'A chain of {count}: {subjects}': 'Una catena di {count}: {subjects}',
    'The private key belongs to this certificate.': 'La chiave privata appartiene a questo certificato.',
    'The private key does not belong to this certificate.': 'La chiave privata non appartiene a questo certificato.',
    'THE SAME ON THE COMMAND LINE': 'LO STESSO DALLA RIGA DI COMANDO',
    'PRIVATE KEY, PKCS#8': 'CHIAVE PRIVATA, PKCS#8',
    CERTIFICATE: 'CERTIFICATO',
    'CERTIFICATE REQUEST': 'RICHIESTA DI CERTIFICATO',
    'AS OPENSSL PRINTS IT': 'COME LO STAMPA OPENSSL',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Genera una chiave e un certificato, o esamina la catena di esempio.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, post-quantistico',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum":
        'Predefinito di OpenSSL: X25519MLKEM768, ibrido post-quantistico',
    'X25519 only, classic': 'Solo X25519, classico',
    'ML-KEM-768 only, post-quantum': 'Solo ML-KEM-768, post-quantistico',
    'P-256 only': 'Solo P-256',
    CLIENT: 'CLIENT',
    SERVER: 'SERVER',
    encrypted: 'cifrato',
    'turns encryption on': 'attiva la cifratura',
    'for old middleboxes': 'per i vecchi middlebox',
    'readable on the wire': 'leggibile in rete',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Un client e un server OpenSSL 4 eseguono l’handshake TLS attraverso buffer in memoria mentre questa pagina trasporta ogni byte tra loro ed elenca ogni messaggio. Guarda lo scambio di chiavi ibrido post-quantistico che OpenSSL sceglie per impostazione predefinita, nascondi il nome del server con Encrypted Client Hello, o inverti un bit in transito e guarda il client rifiutarlo. Una pagina web non può aprire connessioni TLS proprie, quindi entrambe le estremità girano qui; l’HTTPS di questa pagina è il TLS del browser, non quello di OpenSSL.',
    'SERVER CERTIFICATE': 'CERTIFICATO DEL SERVER',
    'KEY EXCHANGE': 'SCAMBIO DI CHIAVI',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello: in rete si vede public.example, il server vede secret.example',
    "Flip one bit of the server's first encrypted record": 'Inverti un bit del primo record cifrato del server',
    'Cap the client at TLS 1.2, to compare': 'Limita il client a TLS 1.2, per confronto',
    'Shake hands': 'Esegui l’handshake',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'Il certificato del server è emesso per secret.example e public.example da una CA di cui il client si fida, tutto creato nel modulo alla prima esecuzione di ogni tipo di chiave. Le chiavi RSA richiedono qualche secondo.',
    'key exchange': 'scambio di chiavi',
    'certificate verified': 'certificato verificato',
    'certificate {result}': 'certificato {result}',
    'No connection. Client: {client}. Server: {server}.': 'Nessuna connessione. Client: {client}. Server: {server}.',
    waiting: 'in attesa',
    'Changed on the wire: {change}.': 'Modificato in transito: {change}.',
    'WHAT THE WIRE SHOWED': 'COSA SI È VISTO IN RETE',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent} B al server, {received} B di ritorno, in {count} record',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent} B al server, {received} B di ritorno, in {count} record',
    'key shares offered: {list}': 'key share offerti: {list}',
    'chosen: {group} {bytes} B': 'scelto: {group} {bytes} B',
    'server name in clear text: {names}': 'nome del server in chiaro: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '«secret.example» compare {count} volta nei byte inviati',
    '"secret.example" appears {count} times in the bytes sent':
        '«secret.example» compare {count} volte nei byte inviati',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'la richiesta «GET /inbox» compare {count} volta; il server l’ha letta e ha risposto «{answer}»',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'la richiesta «GET /inbox» compare {count} volte; il server l’ha letta e ha risposto «{answer}»',
    'status {status}: outer name {outer}, inner name {inner}':
        'stato {status}: nome esterno {outer}, nome interno {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, come la pubblica un record DNS HTTPS: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms} ms in questa scheda, creazione delle chiavi inclusa alla prima esecuzione',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Esegui l’handshake per vederne ogni messaggio, e ciò che vedrebbe chi osserva la rete.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Scegli un file .p12 o .pfx e digita la sua password: la chiave, il certificato e la catena escono in PEM, con il cifrario e il MAC che proteggono ogni parte, nominati come li nomina openssl pkcs12 -info. I file scritti da OpenSSL 1.1.1 e da altri strumenti più vecchi usano RC2-40 e 3DES, che OpenSSL 3 e versioni successive tengono in un legacy provider; questa build lo include e lo carica solo per tali file. Il file viene letto in questa scheda e non viene caricato.',
    'Choose a .p12 or .pfx': 'Scegli un .p12 o .pfx',
    'no file chosen': 'nessun file scelto',
    PASSWORD: 'PASSWORD',
    'Open with OpenSSL': 'Apri con OpenSSL',
    'Open the sample with OpenSSL': 'Apri l’esempio con OpenSSL',
    'Try a sample file': 'Prova un file di esempio',
    'Try a legacy sample': 'Prova un esempio legacy',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'Un esempio viene creato nel modulo: una chiave P-256 e un certificato autofirmato per sample.example, impacchettati con la password «sample» come li scrive openssl pkcs12 -export, con o senza -legacy.',
    'friendly name {name}': 'nome descrittivo {name}',
    'the key belongs to the certificate': 'la chiave appartiene al certificato',
    'the key does not match the certificate': 'la chiave non corrisponde al certificato',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Letto con il legacy provider. Senza di esso, OpenSSL si ferma con {error}, l’errore che tali file danno a OpenSSL 3 e versioni successive.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'COSA PROTEGGE OGNI PARTE, COME LO STAMPA OPENSSL PKCS12 -INFO',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'IMPACCHETTA DI NUOVO LA STESSA CHIAVE E GLI STESSI CERTIFICATI, CON LA PASSWORD QUI SOPRA',
    'Modern .p12: AES-256, SHA-256 MAC': '.p12 moderno: AES-256, MAC SHA-256',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': '.p12 legacy: RC2-40 e 3DES, MAC SHA-1',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'CERTIFICATO, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Apri un file .p12 o .pfx, o prova un esempio, per vedere cosa contiene.',
};
