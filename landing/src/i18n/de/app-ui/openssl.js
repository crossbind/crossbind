// The openssl demo apps (src/apps/openssl.jsx) in German, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, Post-Quanten (FIPS 204)',
    'certificate request': 'Zertifikatsanforderung',
    'private key': 'privater Schlüssel',
    'public key': 'öffentlicher Schlüssel',
    'expires in {count} day': 'läuft in {count} Tag ab',
    'expires in {count} days': 'läuft in {count} Tagen ab',
    'expired {count} day ago': 'vor {count} Tag abgelaufen',
    'expired {count} days ago': 'vor {count} Tagen abgelaufen',
    'Download {file}': '{file} herunterladen',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Führt OpenSSL {version} aus, das unter Apache-2.0 steht:',
    '{bits}-bit key': '{bits}-Bit-Schlüssel',
    '{bits}-bit security': '{bits}-Bit-Sicherheit',
    'signed with {signature}': 'signiert mit {signature}',
    invalid: 'ungültig',
    'request signature': 'Signatur der Anforderung',
    'self-signed': 'selbstsigniert',
    'issued by {issuer}': 'ausgestellt von {issuer}',
    'a CA certificate: it can sign others': 'ein CA-Zertifikat: Es kann andere signieren',
    'days must be a whole number above 0': 'Tage müssen eine ganze Zahl über 0 sein',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Erzeuge einen RSA-, ECDSA-, Ed25519- oder Post-Quanten-Schlüssel mit ML-DSA, dann dafür ein selbstsigniertes Zertifikat oder eine Zertifikatsignierungsanforderung, und lies zurück, was OpenSSL geschrieben hat, so wie openssl x509 -text es ausgibt. Füge stattdessen ein Zertifikat, eine Kette, eine Anforderung oder einen Schlüssel zur Untersuchung ein. WebCrypto erzeugt Schlüssel, liest aber keine Zertifikate: Hier läuft OpenSSL selbst im Tab, und der private Schlüssel wird nirgendwohin gesendet.',
    Make: 'Erzeugen',
    Inspect: 'Untersuchen',
    KEY: 'SCHLÜSSEL',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'INHABER, WIE OPENSSL REQ -SUBJ IHN NIMMT',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'ALTERNATIVE NAMEN, DIE BROWSER ABGLEICHEN',
    MAKE: 'ERZEUGEN',
    'Self-signed certificate': 'Selbstsigniertes Zertifikat',
    'Certificate request (CSR)': 'Zertifikatsanforderung (CSR)',
    'VALID FOR, DAYS': 'GÜLTIG FÜR, TAGE',
    'Generate with OpenSSL': 'Mit OpenSSL erzeugen',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'RSA-Schlüssel dauern am längsten: Ihre Primzahlen zu finden ist Zufallsarbeit. ML-DSA-65 ist die Post-Quanten-Signatur aus FIPS 204; ihre Zertifikate sind für Experimente gedacht.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'ZERTIFIKATE, EINE ANFORDERUNG ODER EIN SCHLÜSSEL, ALS PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'PASSENDER PRIVATER SCHLÜSSEL (OPTIONAL)',
    'Inspect with OpenSSL': 'Mit OpenSSL untersuchen',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'Das Beispiel ist das Testzertifikat aus dem Anwendungsbeispiel für shop.example.com, gefolgt von der Test-CA, die es ausgestellt hat.',
    'A chain of {count}: {subjects}': 'Eine Kette aus {count}: {subjects}',
    'The private key belongs to this certificate.': 'Der private Schlüssel gehört zu diesem Zertifikat.',
    'The private key does not belong to this certificate.': 'Der private Schlüssel gehört nicht zu diesem Zertifikat.',
    'THE SAME ON THE COMMAND LINE': 'DASSELBE AUF DER KOMMANDOZEILE',
    'PRIVATE KEY, PKCS#8': 'PRIVATER SCHLÜSSEL, PKCS#8',
    CERTIFICATE: 'ZERTIFIKAT',
    'CERTIFICATE REQUEST': 'ZERTIFIKATSANFORDERUNG',
    'AS OPENSSL PRINTS IT': 'WIE OPENSSL ES AUSGIBT',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Erzeuge einen Schlüssel und ein Zertifikat oder untersuche die Beispielkette.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, Post-Quanten',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum":
        'Standard von OpenSSL: X25519MLKEM768, hybrid, Post-Quanten',
    'X25519 only, classic': 'Nur X25519, klassisch',
    'ML-KEM-768 only, post-quantum': 'Nur ML-KEM-768, Post-Quanten',
    'P-256 only': 'Nur P-256',
    CLIENT: 'CLIENT',
    SERVER: 'SERVER',
    encrypted: 'verschlüsselt',
    'turns encryption on': 'schaltet die Verschlüsselung ein',
    'for old middleboxes': 'für alte Middleboxes',
    'readable on the wire': 'auf der Leitung lesbar',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Ein Client und ein Server von OpenSSL 4 führen über Speicherpuffer einen Handshake aus, während diese Seite jedes Byte zwischen ihnen überträgt und jede Nachricht auflistet. Sieh dir den hybriden Post-Quanten-Schlüsselaustausch an, den OpenSSL standardmäßig wählt, verberge den Namen des Servers mit Encrypted Client Hello oder kippe ein Bit auf der Leitung und sieh zu, wie der Client es ablehnt. Eine Webseite kann keine eigenen TLS-Verbindungen öffnen, daher laufen beide Enden hier; das eigene HTTPS dieser Seite ist das TLS des Browsers, nicht das von OpenSSL.',
    'SERVER CERTIFICATE': 'SERVERZERTIFIKAT',
    'KEY EXCHANGE': 'SCHLÜSSELAUSTAUSCH',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello: Die Leitung zeigt public.example, der Server sieht secret.example',
    "Flip one bit of the server's first encrypted record":
        'Ein Bit im ersten verschlüsselten Record des Servers kippen',
    'Cap the client at TLS 1.2, to compare': 'Den Client zum Vergleich auf TLS 1.2 begrenzen',
    'Shake hands': 'Handshake ausführen',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'Das Zertifikat des Servers ist für secret.example und public.example von einer CA ausgestellt, der der Client vertraut, alles im Modul beim ersten Lauf jedes Schlüsseltyps erzeugt. RSA-Schlüssel dauern ein paar Sekunden.',
    'key exchange': 'Schlüsselaustausch',
    'certificate verified': 'Zertifikat verifiziert',
    'certificate {result}': 'Zertifikat: {result}',
    'No connection. Client: {client}. Server: {server}.': 'Keine Verbindung. Client: {client}. Server: {server}.',
    waiting: 'wartet',
    'Changed on the wire: {change}.': 'Auf der Leitung geändert: {change}.',
    'WHAT THE WIRE SHOWED': 'WAS DIE LEITUNG ZEIGTE',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent} B an den Server, {received} B zurück, in {count} Record',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent} B an den Server, {received} B zurück, in {count} Records',
    'key shares offered: {list}': 'angebotene Key Shares: {list}',
    'chosen: {group} {bytes} B': 'gewählt: {group} {bytes} B',
    'server name in clear text: {names}': 'Servername im Klartext: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '„secret.example“ kommt {count}-mal in den gesendeten Bytes vor',
    '"secret.example" appears {count} times in the bytes sent':
        '„secret.example“ kommt {count}-mal in den gesendeten Bytes vor',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'die Anfrage „GET /inbox“ kommt {count}-mal vor; der Server hat sie gelesen und mit „{answer}“ geantwortet',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'die Anfrage „GET /inbox“ kommt {count}-mal vor; der Server hat sie gelesen und mit „{answer}“ geantwortet',
    'status {status}: outer name {outer}, inner name {inner}':
        'Status {status}: äußerer Name {outer}, innerer Name {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, wie ein DNS-HTTPS-Eintrag sie veröffentlicht: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms} ms in diesem Tab, beim ersten Lauf samt Schlüsselerzeugung',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Führe den Handshake aus, um jede seiner Nachrichten zu sehen und was jemand sehen würde, der die Leitung beobachtet.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Wähle eine .p12- oder .pfx-Datei und gib ihr Passwort ein: Schlüssel, Zertifikat und Kette kommen als PEM heraus, mit der Chiffre und dem MAC, die jeden Teil schützen, so benannt, wie openssl pkcs12 -info sie benennt. Dateien, die OpenSSL 1.1.1 und andere ältere Tools geschrieben haben, nutzen RC2-40 und 3DES, die OpenSSL 3 und neuer in einem Legacy-Provider führen; dieser Build bringt ihn mit und lädt ihn nur für solche Dateien. Die Datei wird in diesem Tab gelesen und nicht hochgeladen.',
    'Choose a .p12 or .pfx': '.p12 oder .pfx auswählen',
    'no file chosen': 'keine Datei ausgewählt',
    PASSWORD: 'PASSWORT',
    'Open with OpenSSL': 'Mit OpenSSL öffnen',
    'Open the sample with OpenSSL': 'Beispiel mit OpenSSL öffnen',
    'Try a sample file': 'Beispieldatei ausprobieren',
    'Try a legacy sample': 'Legacy-Beispiel ausprobieren',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'Ein Beispiel wird im Modul erzeugt: ein P-256-Schlüssel und ein selbstsigniertes Zertifikat für sample.example, mit dem Passwort „sample“ verpackt, so wie openssl pkcs12 -export es schreibt, mit oder ohne -legacy.',
    'friendly name {name}': 'Anzeigename {name}',
    'the key belongs to the certificate': 'der Schlüssel gehört zum Zertifikat',
    'the key does not match the certificate': 'der Schlüssel passt nicht zum Zertifikat',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Mit dem Legacy-Provider gelesen. Ohne ihn stoppt OpenSSL mit {error}, dem Fehler, den solche Dateien OpenSSL 3 und neuer bescheren.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'WAS JEDEN TEIL SCHÜTZT, WIE OPENSSL PKCS12 -INFO ES AUSGIBT',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'DENSELBEN SCHLÜSSEL UND DIE ZERTIFIKATE ERNEUT VERPACKEN, MIT DEM PASSWORT OBEN',
    'Modern .p12: AES-256, SHA-256 MAC': 'Modernes .p12: AES-256, SHA-256-MAC',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': 'Legacy-.p12: RC2-40 und 3DES, SHA-1-MAC',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'ZERTIFIKAT, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Öffne eine .p12- oder .pfx-Datei oder probiere ein Beispiel aus, um zu sehen, was darin steckt.',
};
