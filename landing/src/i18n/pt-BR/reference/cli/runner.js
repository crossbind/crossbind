// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Inicia, remove ou gera um executor de compilação; as versões, os limites e o protocolo dele.',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        'Execute o seu próprio serviço de compilação com o Docker ou prepare uma implantação para um provedor de hospedagem. Selecione-o com `CROSSBIND_RUNNER=remote`.',
    Commands: 'Comandos',
    'Show the build server commands.': 'Mostra os comandos do servidor de compilação.',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        'Inicia o servidor de compilação no Docker local. Guarde o token que o crossbind gera para ele.',
    'Stop and remove the local server for this platform.': 'Para e remove o servidor local desta plataforma.',
    'Write deployment files for azure, cloudflare, cloudrun or fly.':
        'Escreve os arquivos de implantação para azure, cloudflare, cloudrun ou fly.',
    Options: 'Opções',
    'Choose a platform image. Defaults to wasm.': 'Escolha uma imagem de plataforma. O padrão é wasm.',
    'Address to listen on. Defaults to 127.0.0.1.': 'Endereço em que escutar. O padrão é 127.0.0.1.',
    'Local port.': 'Porta local.',
    'Omit the named tools.': 'Omita as ferramentas indicadas.',
    'Directory to create for deployment.': 'Diretório a criar para a implantação.',
    'CPU count on Cloudflare.': 'Quantidade de CPUs na Cloudflare.',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Um executor serve o digest de imagem fixado pelo crossbind que o iniciou ou o gerou. Uma compilação cujo crossbind fixa outro digest para com `toolchain mismatch: runner has <image>, build pins <image>`: depois de atualizar o crossbind, rode `runner delete` e `runner start` de novo, ou rode `runner init` de novo e reimplante. As imagens são comparadas por digest, então um executor baixado por um espelho de registro serve compilações que fixam o digest da versão publicada.',
    Limits: 'Limites',
    'A runner runs one step at a time; concurrent builds queue.':
        'Um executor roda uma etapa por vez; compilações simultâneas entram na fila.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        'O `make -jN` e o `cmake --build -j N` de uma etapa rodam tantos jobs quantos núcleos o executor tem: o executor substitui a contagem que o cliente calculou para a própria máquina. No Cloud Run, o contêiner vê mais núcleos do que o serviço tem (9 em 4 vCPUs).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'O disco dele é um cache. Quando a plataforma inicia o contêiner do zero a partir da imagem dele, a próxima etapa envia as entradas dela de novo. O Cloud Run mantém esse disco na memória, então ele conta para o `--memory` do serviço.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Os Cloudflare Workers aceitam corpos de requisição de até 100 MB nos planos Free e Pro, e o Cloud Run, 32 MiB por requisição HTTP/1, então um arquivo grande viaja em partes, que retomam depois de uma conexão interrompida. Um executor implantado antes de as partes existirem (protocolo 1) recusa um arquivo assim: a compilação para indicando-o, e implantar o executor de novo com o crossbind atual resolve. Os resultados não têm limite.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Uma etapa responde na hora e envia um heartbeat a cada 15 segundos enquanto espera atrás de outra ou roda em silêncio, para que os proxies mantenham a resposta aberta.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Uma requisição que nunca chegou ao executor, como uma cuja resolução de nome falhou por um momento, é enviada de novo até duas vezes, um segundo e depois dois segundos mais tarde. Depois que uma conexão abriu, uma falha interrompe a compilação, já que a etapa pode ter começado.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'A Cloudflare para um contêiner cujo Durable Object está ocioso, e o trabalho dentro de um contêiner não conta como atividade. Por isso, o Worker gerado mantém os dois ativos com um alarme enquanto uma etapa transmite, e deixa o contêiner dormir um minuto depois da última. A primeira inicialização depois de `wrangler deploy` pode levar minutos enquanto a imagem se espalha, então a primeira etapa pode falhar; a seguinte encontra o executor ativo.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Bibliotecas estáticas Rust compiladas em um executor amd64 (Cloudflare, Fly, Cloud Run, Azure) diferem em bytes das compiladas em arm64 (Docker em um Mac com Apple silicon), porque o hash de metadados de um crate inclui a máquina que o compilou. As saídas de C e C++ batem byte a byte.',
    'Protocol (v2)': 'Protocolo (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Toda rota, exceto `/v1/health`, precisa de `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` responde `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` recebe `{ hashes }` e responde `{ missing }`, os hashes que faltam ao executor.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` recebe linhas JSON de `{ sha256, data }`, em base64, e responde `{ stored }`, quantos ele guardou.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` recebe os bytes de um arquivo ou, com `content-range: bytes <start>-<end>/<total>` e `x-crossbind-upload: <id>`, a próxima parte de um (v2). Ele responde `{ stored }` quando o arquivo está completo, ou na hora para um arquivo que o executor já tem; `202 { received }` depois de uma parte anterior; e `409 { received }` para uma parte que não começa onde o envio dela está.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` responde com os bytes do arquivo.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` recebe `{ role, image, rules, mounts, cwd, argv, env }`, em que cada montagem lista as raízes, as raízes de saída, o manifesto, as pastas e as unidades do armazenamento presentes. Ele responde com linhas JSON: `stdout`, `stderr`, `heartbeat`, `file` (saídas de até 8 MB embutidas), e depois `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'O servidor é `core/crossbind/src/runner/` e usa só módulos nativos do Node.js, então o Node.js que toda imagem do crossbind leva o roda.',
};
