// The openssl demo apps (src/apps/openssl.jsx) in French, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, post-quantique (FIPS 204)',
    'certificate request': 'demande de certificat',
    'private key': 'clé privée',
    'public key': 'clé publique',
    'expires in {count} day': 'expire dans {count} jour',
    'expires in {count} days': 'expire dans {count} jours',
    'expired {count} day ago': 'expiré il y a {count} jour',
    'expired {count} days ago': 'expiré il y a {count} jours',
    'Download {file}': 'Télécharger {file}',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Exécute OpenSSL {version}, sous licence Apache-2.0\u00a0:',
    '{bits}-bit key': 'clé à {bits} bits',
    '{bits}-bit security': 'sécurité à {bits} bits',
    'signed with {signature}': 'signature {signature}',
    invalid: 'invalide',
    'request signature': 'signature de la demande',
    'self-signed': 'autosigné',
    'issued by {issuer}': 'émis par {issuer}',
    'a CA certificate: it can sign others':
        'un certificat d’autorité de certification\u00a0: il peut en signer d’autres',
    'days must be a whole number above 0': 'le nombre de jours doit être un entier supérieur à 0',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Générez une clé RSA, ECDSA, Ed25519 ou ML-DSA post-quantique, puis un certificat autosigné ou une demande de signature de certificat pour cette clé, et relisez ce qu’OpenSSL a écrit, comme l’affiche openssl x509 -text. Ou collez un certificat, une chaîne, une demande ou une clé pour l’inspecter. WebCrypto crée des clés mais ne lit aucun certificat\u00a0: ici, c’est OpenSSL lui-même qui s’exécute dans l’onglet, et la clé privée n’est envoyée nulle part.',
    Make: 'Créer',
    Inspect: 'Inspecter',
    KEY: 'CLÉ',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'SUJET, AU FORMAT D’OPENSSL REQ -SUBJ',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'NOMS ALTERNATIFS, CEUX QUE VÉRIFIENT LES NAVIGATEURS',
    MAKE: 'CRÉER',
    'Self-signed certificate': 'Certificat autosigné',
    'Certificate request (CSR)': 'Demande de certificat (CSR)',
    'VALID FOR, DAYS': 'VALIDITÉ, EN JOURS',
    'Generate with OpenSSL': 'Générer avec OpenSSL',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'Les clés RSA prennent le plus de temps\u00a0: trouver leurs nombres premiers est un travail aléatoire. ML-DSA-65 est la signature post-quantique de la norme FIPS 204\u202f; ses certificats servent aux expériences.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'CERTIFICATS, UNE DEMANDE OU UNE CLÉ, EN PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'CLÉ PRIVÉE CORRESPONDANTE (FACULTATIVE)',
    'Inspect with OpenSSL': 'Inspecter avec OpenSSL',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'L’exemple est le certificat de test pour shop.example.com tiré de l’exemple d’utilisation, suivi de l’autorité de certification de test qui l’a émis.',
    'A chain of {count}: {subjects}': 'Une chaîne de {count}\u00a0: {subjects}',
    'The private key belongs to this certificate.': 'La clé privée correspond à ce certificat.',
    'The private key does not belong to this certificate.': 'La clé privée ne correspond pas à ce certificat.',
    'THE SAME ON THE COMMAND LINE': 'LA MÊME CHOSE EN LIGNE DE COMMANDE',
    'PRIVATE KEY, PKCS#8': 'CLÉ PRIVÉE, PKCS#8',
    CERTIFICATE: 'CERTIFICAT',
    'CERTIFICATE REQUEST': 'DEMANDE DE CERTIFICAT',
    'AS OPENSSL PRINTS IT': 'TEL QU’OPENSSL L’AFFICHE',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Générez une clé et un certificat, ou inspectez la chaîne d’exemple.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, post-quantique',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum":
        'Choix par défaut d’OpenSSL\u00a0: X25519MLKEM768, hybride post-quantique',
    'X25519 only, classic': 'X25519 seul, classique',
    'ML-KEM-768 only, post-quantum': 'ML-KEM-768 seul, post-quantique',
    'P-256 only': 'P-256 seul',
    CLIENT: 'CLIENT',
    SERVER: 'SERVEUR',
    encrypted: 'chiffré',
    'turns encryption on': 'active le chiffrement',
    'for old middleboxes': 'pour les anciens middleboxes',
    'readable on the wire': 'lisible sur le réseau',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Un client et un serveur OpenSSL 4 effectuent la négociation TLS (handshake) à travers des tampons en mémoire, pendant que cette page transporte chaque octet de l’un à l’autre et liste chaque message. Observez l’échange de clés hybride post-quantique qu’OpenSSL choisit par défaut, masquez le nom du serveur avec Encrypted Client Hello, ou inversez un bit sur le réseau et voyez le client le refuser. Une page web ne peut pas ouvrir ses propres connexions TLS, les deux extrémités s’exécutent donc ici\u202f; le HTTPS de cette page est le TLS du navigateur, pas celui d’OpenSSL.',
    'SERVER CERTIFICATE': 'CERTIFICAT DU SERVEUR',
    'KEY EXCHANGE': 'ÉCHANGE DE CLÉS',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello\u00a0: le réseau montre public.example, le serveur voit secret.example',
    "Flip one bit of the server's first encrypted record":
        'Inverser un bit du premier enregistrement chiffré du serveur',
    'Cap the client at TLS 1.2, to compare': 'Limiter le client à TLS 1.2, pour comparer',
    'Shake hands': 'Lancer la négociation',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'Le certificat du serveur est émis pour secret.example et public.example par une autorité de certification à laquelle le client fait confiance, le tout créé dans le module à la première exécution de chaque type de clé. Les clés RSA prennent quelques secondes.',
    'key exchange': 'échange de clés',
    'certificate verified': 'certificat vérifié',
    'certificate {result}': 'certificat {result}',
    'No connection. Client: {client}. Server: {server}.':
        'Pas de connexion. Client\u00a0: {client}. Serveur\u00a0: {server}.',
    waiting: 'en attente',
    'Changed on the wire: {change}.': 'Modifié sur le réseau\u00a0: {change}.',
    'WHAT THE WIRE SHOWED': 'CE QUE LE RÉSEAU A MONTRÉ',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent}\u00a0B vers le serveur, {received}\u00a0B en retour, en {count} enregistrement',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent}\u00a0B vers le serveur, {received}\u00a0B en retour, en {count} enregistrements',
    'key shares offered: {list}': 'parts de clé proposées\u00a0: {list}',
    'chosen: {group} {bytes} B': 'retenue\u00a0: {group} {bytes}\u00a0B',
    'server name in clear text: {names}': 'nom du serveur en clair\u00a0: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '«\u00a0secret.example\u00a0» apparaît {count} fois dans les octets envoyés',
    '"secret.example" appears {count} times in the bytes sent':
        '«\u00a0secret.example\u00a0» apparaît {count} fois dans les octets envoyés',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'la requête «\u00a0GET /inbox\u00a0» apparaît {count} fois\u202f; le serveur l’a lue et a répondu «\u00a0{answer}\u00a0»',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'la requête «\u00a0GET /inbox\u00a0» apparaît {count} fois\u202f; le serveur l’a lue et a répondu «\u00a0{answer}\u00a0»',
    'status {status}: outer name {outer}, inner name {inner}':
        'statut {status}\u00a0: nom externe {outer}, nom interne {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, comme la publie un enregistrement DNS HTTPS\u00a0: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms}\u00a0ms dans cet onglet, création des clés comprise à la première exécution',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Lancez la négociation pour en voir chaque message, et ce que verrait quiconque observe le réseau.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Choisissez un fichier .p12 ou .pfx et tapez son mot de passe\u00a0: la clé, le certificat et la chaîne en sortent au format PEM, avec l’algorithme de chiffrement et le MAC qui protègent chaque partie, nommés comme les nomme openssl pkcs12 -info. Les fichiers écrits par OpenSSL 1.1.1 et d’autres outils plus anciens utilisent RC2-40 et 3DES, qu’OpenSSL 3 et les versions suivantes rangent dans un legacy provider\u202f; ce build l’inclut et ne le charge que pour ces fichiers. Le fichier est lu dans cet onglet et n’est pas envoyé.',
    'Choose a .p12 or .pfx': 'Choisir un .p12 ou .pfx',
    'no file chosen': 'aucun fichier choisi',
    PASSWORD: 'MOT DE PASSE',
    'Open with OpenSSL': 'Ouvrir avec OpenSSL',
    'Open the sample with OpenSSL': 'Ouvrir l’exemple avec OpenSSL',
    'Try a sample file': 'Essayer un fichier d’exemple',
    'Try a legacy sample': 'Essayer un exemple legacy',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'L’exemple est créé dans le module\u00a0: une clé P-256 et un certificat autosigné pour sample.example, empaquetés avec le mot de passe «\u00a0sample\u00a0» comme l’écrit openssl pkcs12 -export, avec ou sans -legacy.',
    'friendly name {name}': 'nom convivial {name}',
    'the key belongs to the certificate': 'la clé correspond au certificat',
    'the key does not match the certificate': 'la clé ne correspond pas au certificat',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Lu avec le legacy provider. Sans lui, OpenSSL s’arrête sur {error}, l’erreur que ces fichiers provoquent dans OpenSSL 3 et les versions suivantes.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'CE QUI PROTÈGE CHAQUE PARTIE, TEL QU’OPENSSL PKCS12 -INFO L’AFFICHE',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'EMPAQUETER À NOUVEAU LA MÊME CLÉ ET LES MÊMES CERTIFICATS, AVEC LE MOT DE PASSE CI-DESSUS',
    'Modern .p12: AES-256, SHA-256 MAC': '.p12 moderne\u00a0: AES-256, MAC SHA-256',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': '.p12 legacy\u00a0: RC2-40 et 3DES, MAC SHA-1',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'CERTIFICAT, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Ouvrez un fichier .p12 ou .pfx, ou essayez un exemple, pour voir ce qu’il contient.',
};
