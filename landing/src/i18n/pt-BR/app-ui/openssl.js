// The openssl demo apps (src/apps/openssl.jsx) in Brazilian Portuguese, keyed by the English.
export default {
    'ML-DSA-65, post-quantum (FIPS 204)': 'ML-DSA-65, pós-quântico (FIPS 204)',
    'certificate request': 'solicitação de certificado',
    'private key': 'chave privada',
    'public key': 'chave pública',
    'expires in {count} day': 'expira em {count} dia',
    'expires in {count} days': 'expira em {count} dias',
    'expired {count} day ago': 'expirou há {count} dia',
    'expired {count} days ago': 'expirou há {count} dias',
    'Download {file}': 'Baixar {file}',
    'Runs OpenSSL {version}, which is Apache-2.0:': 'Roda o OpenSSL {version}, sob a licença Apache-2.0:',
    '{bits}-bit key': 'chave de {bits} bits',
    '{bits}-bit security': 'segurança de {bits} bits',
    'signed with {signature}': 'assinado com {signature}',
    invalid: 'inválido',
    'request signature': 'assinatura da solicitação',
    'self-signed': 'autoassinado',
    'issued by {issuer}': 'emitido por {issuer}',
    'a CA certificate: it can sign others': 'um certificado de CA: ele pode assinar outros',
    'days must be a whole number above 0': 'os dias precisam ser um número inteiro maior que 0',
    'Generate an RSA, ECDSA, Ed25519 or post-quantum ML-DSA key, then a self-signed certificate or a certificate signing request for it, and read back what OpenSSL wrote, the way openssl x509 -text prints it. Paste a certificate, a chain, a request or a key to inspect it instead. WebCrypto makes keys but reads no certificates: here OpenSSL itself runs in the tab, and the private key is never sent anywhere.':
        'Gere uma chave RSA, ECDSA, Ed25519 ou ML-DSA pós-quântica, depois um certificado autoassinado ou uma solicitação de assinatura de certificado para ela, e leia de volta o que o OpenSSL escreveu, do jeito que o openssl x509 -text imprime. Ou cole um certificado, uma cadeia, uma solicitação ou uma chave para inspecioná-los. O WebCrypto cria chaves, mas não lê certificados: aqui, o próprio OpenSSL roda na aba, e a chave privada nunca é enviada a lugar nenhum.',
    Make: 'Criar',
    Inspect: 'Inspecionar',
    KEY: 'CHAVE',
    'SUBJECT, AS OPENSSL REQ -SUBJ TAKES IT': 'TITULAR, COMO O OPENSSL REQ -SUBJ O RECEBE',
    'ALTERNATIVE NAMES, WHAT BROWSERS MATCH': 'NOMES ALTERNATIVOS, O QUE OS NAVEGADORES CONFEREM',
    MAKE: 'CRIAR',
    'Self-signed certificate': 'Certificado autoassinado',
    'Certificate request (CSR)': 'Solicitação de certificado (CSR)',
    'VALID FOR, DAYS': 'VÁLIDO POR, EM DIAS',
    'Generate with OpenSSL': 'Gerar com o OpenSSL',
    'RSA keys take longest: finding their primes is random work. ML-DSA-65 is the post-quantum signature of FIPS 204; its certificates are for experiments.':
        'As chaves RSA demoram mais: encontrar os primos delas é trabalho aleatório. O ML-DSA-65 é a assinatura pós-quântica da FIPS 204; os certificados dele são para experimentos.',
    'CERTIFICATES, A REQUEST OR A KEY, AS PEM': 'CERTIFICADOS, UMA SOLICITAÇÃO OU UMA CHAVE, EM PEM',
    'PRIVATE KEY TO MATCH (OPTIONAL)': 'CHAVE PRIVADA CORRESPONDENTE (OPCIONAL)',
    'Inspect with OpenSSL': 'Inspecionar com o OpenSSL',
    "The sample is the usage example's test certificate for shop.example.com, followed by the test CA that issued it.":
        'O exemplo é o certificado de teste do exemplo de uso para shop.example.com, seguido da CA de teste que o emitiu.',
    'A chain of {count}: {subjects}': 'Uma cadeia de {count}: {subjects}',
    'The private key belongs to this certificate.': 'A chave privada pertence a este certificado.',
    'The private key does not belong to this certificate.': 'A chave privada não pertence a este certificado.',
    'THE SAME ON THE COMMAND LINE': 'O MESMO NA LINHA DE COMANDO',
    'PRIVATE KEY, PKCS#8': 'CHAVE PRIVADA, PKCS#8',
    CERTIFICATE: 'CERTIFICADO',
    'CERTIFICATE REQUEST': 'SOLICITAÇÃO DE CERTIFICADO',
    'AS OPENSSL PRINTS IT': 'COMO O OPENSSL IMPRIME',
    'Generate a key and a certificate, or inspect the sample chain.':
        'Gere uma chave e um certificado, ou inspecione a cadeia de exemplo.',
    'ML-DSA-65, post-quantum': 'ML-DSA-65, pós-quântico',
    "OpenSSL's default: X25519MLKEM768, hybrid post-quantum":
        'O padrão do OpenSSL: X25519MLKEM768, híbrido pós-quântico',
    'X25519 only, classic': 'Só X25519, clássico',
    'ML-KEM-768 only, post-quantum': 'Só ML-KEM-768, pós-quântico',
    'P-256 only': 'Só P-256',
    CLIENT: 'CLIENTE',
    SERVER: 'SERVIDOR',
    encrypted: 'criptografado',
    'turns encryption on': 'ativa a criptografia',
    'for old middleboxes': 'para middleboxes antigos',
    'readable on the wire': 'legível na rede',
    "An OpenSSL 4 client and server shake hands over memory buffers while this page carries every byte between them and lists every message. See the hybrid post-quantum key exchange OpenSSL picks by default, hide the server's name with Encrypted Client Hello, or flip one bit on the wire and watch the client refuse it. A web page cannot open its own TLS connections, so both ends run here; this page's own HTTPS is the browser's TLS, not OpenSSL's.":
        'Um cliente e um servidor OpenSSL 4 fazem o handshake por buffers de memória enquanto esta página carrega cada byte entre eles e lista cada mensagem. Veja a troca de chaves híbrida pós-quântica que o OpenSSL escolhe por padrão, esconda o nome do servidor com o Encrypted Client Hello ou inverta um bit na rede e veja o cliente recusá-lo. Uma página web não consegue abrir as próprias conexões TLS, então as duas pontas rodam aqui; o HTTPS desta página é o TLS do navegador, não o do OpenSSL.',
    'SERVER CERTIFICATE': 'CERTIFICADO DO SERVIDOR',
    'KEY EXCHANGE': 'TROCA DE CHAVES',
    'Encrypted Client Hello: the wire shows public.example, the server sees secret.example':
        'Encrypted Client Hello: a rede mostra public.example, o servidor vê secret.example',
    "Flip one bit of the server's first encrypted record":
        'Inverter um bit do primeiro registro criptografado do servidor',
    'Cap the client at TLS 1.2, to compare': 'Limitar o cliente ao TLS 1.2, para comparar',
    'Shake hands': 'Fazer o handshake',
    "The server's certificate is issued for secret.example and public.example by a CA the client trusts, all made in the module on the first run of each key type. RSA keys take a few seconds.":
        'O certificado do servidor é emitido para secret.example e public.example por uma CA em que o cliente confia, tudo criado no módulo na primeira execução de cada tipo de chave. Chaves RSA levam alguns segundos.',
    'key exchange': 'troca de chaves',
    'certificate verified': 'certificado verificado',
    'certificate {result}': 'certificado {result}',
    'No connection. Client: {client}. Server: {server}.': 'Nenhuma conexão. Cliente: {client}. Servidor: {server}.',
    waiting: 'aguardando',
    'Changed on the wire: {change}.': 'Alterado na rede: {change}.',
    'WHAT THE WIRE SHOWED': 'O QUE A REDE MOSTROU',
    '{sent} B to the server, {received} B back, in {count} record':
        '{sent} B para o servidor, {received} B de volta, em {count} registro',
    '{sent} B to the server, {received} B back, in {count} records':
        '{sent} B para o servidor, {received} B de volta, em {count} registros',
    'key shares offered: {list}': 'key shares oferecidos: {list}',
    'chosen: {group} {bytes} B': 'escolhido: {group} {bytes} B',
    'server name in clear text: {names}': 'nome do servidor em texto claro: {names}',
    '"secret.example" appears {count} time in the bytes sent':
        '“secret.example” aparece {count} vez nos bytes enviados',
    '"secret.example" appears {count} times in the bytes sent':
        '“secret.example” aparece {count} vezes nos bytes enviados',
    'the request "GET /inbox" appears {count} time; the server read it and answered "{answer}"':
        'a requisição “GET /inbox” aparece {count} vez; o servidor a leu e respondeu “{answer}”',
    'the request "GET /inbox" appears {count} times; the server read it and answered "{answer}"':
        'a requisição “GET /inbox” aparece {count} vezes; o servidor a leu e respondeu “{answer}”',
    'status {status}: outer name {outer}, inner name {inner}':
        'status {status}: nome externo {outer}, nome interno {inner}',
    'ECHConfigList, as a DNS HTTPS record publishes it: {list}':
        'ECHConfigList, como um registro DNS HTTPS o publica: {list}',
    '{ms} ms in this tab, key making included on the first run':
        '{ms} ms nesta aba, incluindo a criação das chaves na primeira execução',
    'Shake hands to see every message of the handshake, and what an observer of the wire would see.':
        'Faça o handshake para ver cada mensagem dele e o que alguém que observa a rede veria.',
    'Choose a .p12 or .pfx file and type its password: the key, the certificate and the chain come out as PEM, with the cipher and MAC that protect each part, named as openssl pkcs12 -info names them. Files written by OpenSSL 1.1.1 and other older tools use RC2-40 and 3DES, which OpenSSL 3 and later keep in a legacy provider; this build carries it and loads it only for such files. The file is read in this tab and not uploaded.':
        'Escolha um arquivo .p12 ou .pfx e digite a senha dele: a chave, o certificado e a cadeia saem em PEM, com a cifra e o MAC que protegem cada parte, nomeados como o openssl pkcs12 -info os nomeia. Arquivos escritos pelo OpenSSL 1.1.1 e por outras ferramentas antigas usam RC2-40 e 3DES, que o OpenSSL 3 e posteriores mantêm em um provider legado; esta compilação o traz e só o carrega para esses arquivos. O arquivo é lido nesta aba e não é enviado.',
    'Choose a .p12 or .pfx': 'Escolher um .p12 ou .pfx',
    'no file chosen': 'nenhum arquivo escolhido',
    PASSWORD: 'SENHA',
    'Open with OpenSSL': 'Abrir com o OpenSSL',
    'Open the sample with OpenSSL': 'Abrir o exemplo com o OpenSSL',
    'Try a sample file': 'Testar um arquivo de exemplo',
    'Try a legacy sample': 'Testar um exemplo legado',
    'A sample is made in the module: a P-256 key and a self-signed certificate for sample.example, packed with the password "sample" as openssl pkcs12 -export writes it, with or without -legacy.':
        'Um exemplo é criado no módulo: uma chave P-256 e um certificado autoassinado para sample.example, empacotados com a senha “sample”, como o openssl pkcs12 -export os escreve, com ou sem -legacy.',
    'friendly name {name}': 'nome amigável {name}',
    'the key belongs to the certificate': 'a chave pertence ao certificado',
    'the key does not match the certificate': 'a chave não corresponde ao certificado',
    'Read with the legacy provider. Without it, OpenSSL stops with {error}, the error such files give OpenSSL 3 and later.':
        'Lido com o provider legado. Sem ele, o OpenSSL para com {error}, o erro que esses arquivos dão no OpenSSL 3 e posteriores.',
    'WHAT PROTECTS EACH PART, AS OPENSSL PKCS12 -INFO PRINTS IT':
        'O QUE PROTEGE CADA PARTE, COMO O OPENSSL PKCS12 -INFO IMPRIME',
    'PACK THE SAME KEY AND CERTIFICATES AGAIN, WITH THE PASSWORD ABOVE':
        'EMPACOTAR DE NOVO A MESMA CHAVE E OS MESMOS CERTIFICADOS, COM A SENHA ACIMA',
    'Modern .p12: AES-256, SHA-256 MAC': '.p12 moderno: AES-256, MAC SHA-256',
    'Legacy .p12: RC2-40 and 3DES, SHA-1 MAC': '.p12 legado: RC2-40 e 3DES, MAC SHA-1',
    'CERTIFICATE, OPENSSL X509 -TEXT': 'CERTIFICADO, OPENSSL X509 -TEXT',
    'Open a .p12 or .pfx file, or try a sample, to see what is inside.':
        'Abra um arquivo .p12 ou .pfx, ou teste um exemplo, para ver o que tem dentro.',
};
