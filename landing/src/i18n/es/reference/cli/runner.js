// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Spanish, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Inicia, elimina o genera un ejecutor de compilaciones; sus versiones, límites y protocolo.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` inicia un ejecutor de compilaciones en el Docker local, lo elimina, o escribe una carpeta que despliega uno. `RUNNER=REMOTE` le envía las compilaciones.',
    Commands: 'Comandos',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Inicia `crossbind-local-runner-<role>` en el Docker local e imprime los comandos que dirigen las compilaciones hacia él.',
    'Stops and removes that container.': 'Detiene y elimina ese contenedor.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Escribe una carpeta de despliegue para `fly`, `cloudflare`, `cloudrun` o `azure` e imprime sus pasos con un token nuevo. No inicia nada.',
    Options: 'Opciones',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'La cadena de herramientas que tiene el ejecutor: `web`, `android`, `linux` o `windows`. Todos los comandos de runner la admiten.',
    '`start`: the port it listens on.': '`start`: el puerto en el que escucha.',
    '8787 to 8790, by role': 'de 8787 a 8790, según el rol',
    '`start`: the address it listens on.': '`start`: la dirección en la que escucha.',
    '`start`: the token builds send to it.': '`start`: el token que le envían las compilaciones.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, o si no, uno nuevo',
    '`init`: the folder to write.': '`init`: la carpeta que escribir.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        'Solo `init` para `cloudflare`: las vCPU del contenedor, de 1 a 4, con la menor memoria que Cloudflare permite para ellas.',
    "Cloudflare's `standard-4` instance": 'la instancia `standard-4` de Cloudflare',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` e `init`: una imagen de herramienta de las que fijan las compilaciones que se deja fuera del ejecutor, como `rust`. El ejecutor contiene todas las demás, y ambos comandos nombran las que contiene.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Cómo usan las compilaciones un ejecutor: [Compilaciones remotas](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Un ejecutor sirve el digest de imagen que fijó el crossbind que lo inició o lo generó. Una compilación cuyo crossbind fija otro digest se detiene con `toolchain mismatch: runner has <image>, build pins <image>`: después de actualizar crossbind, ejecuta `runner delete` y de nuevo `runner start`, o vuelve a ejecutar `runner init` y despliega otra vez. Las imágenes se comparan por digest, así que un ejecutor descargado a través de una réplica del registro sirve a las compilaciones que fijan el digest de la versión.',
    Limits: 'Límites',
    'A runner runs one step at a time; concurrent builds queue.':
        'Un ejecutor ejecuta un paso a la vez; las compilaciones simultáneas esperan en cola.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` y `cmake --build -j N` de un paso ejecutan tantos trabajos como núcleos tiene el ejecutor: el ejecutor sustituye el número que calculó el cliente para su propio equipo. En Cloud Run, el contenedor ve más núcleos de los que tiene el servicio (9 con 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Su disco es una caché. Cuando la plataforma inicia el contenedor desde cero a partir de su imagen, el siguiente paso vuelve a subir sus entradas. Cloud Run mantiene ese disco en memoria, así que cuenta para el `--memory` del servicio.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers acepta cuerpos de solicitud de hasta 100 MB en los planes Free y Pro, y Cloud Run, 32 MiB por solicitud HTTP/1, así que un archivo grande viaja por partes, que se reanudan tras una conexión perdida. Un ejecutor desplegado antes de que existieran las partes (protocolo 1) rechaza un archivo así: la compilación se detiene nombrándolo, y volver a desplegar el ejecutor con el crossbind actual lo soluciona. Los resultados no tienen límite.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Un paso responde de inmediato y envía una señal de actividad cada 15 segundos mientras espera detrás de otro o se ejecuta sin salida, para que los proxies mantengan abierta la respuesta.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Una solicitud que nunca llegó al ejecutor, como una cuya resolución de nombre falló un momento, se envía de nuevo hasta dos veces, un segundo y luego dos segundos después. Una vez abierta una conexión, un fallo detiene la compilación, ya que el paso puede haber empezado.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare detiene un contenedor cuyo Durable Object está inactivo, y el trabajo dentro de un contenedor no cuenta como actividad. Por eso, el Worker generado mantiene ambos activos con una alarma mientras un paso transmite, y deja dormir al contenedor un minuto después del último. El primer arranque tras `wrangler deploy` puede tardar minutos mientras se distribuye la imagen, así que el primer paso puede fallar; el siguiente encuentra el ejecutor en marcha.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'Las bibliotecas estáticas de Rust compiladas en un ejecutor amd64 (Cloudflare, Fly, Cloud Run, Azure) difieren en bytes de las compiladas en arm64 (Docker en un Mac con Apple silicon), porque el hash de metadatos de un crate incluye el equipo que lo compiló. Las salidas de C y C++ coinciden byte a byte.',
    'Protocol (v2)': 'Protocolo (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Todas las rutas salvo `/v1/health` necesitan `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` responde `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` recibe `{ hashes }` y responde `{ missing }`, los hashes que le faltan al ejecutor.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` recibe líneas JSON de `{ sha256, data }`, en base64, y responde `{ stored }`, cuántos guardó.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` recibe los bytes de un archivo o, con `content-range: bytes <start>-<end>/<total>` y `x-crossbind-upload: <id>`, la siguiente parte de uno (v2). Responde `{ stored }` cuando el archivo está completo, o de inmediato para un archivo que ya tiene el ejecutor; `202 { received }` tras una parte anterior; y `409 { received }` para una parte que no empieza donde está su subida.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.":
        '`GET /v1/blobs/<sha256>` responde con los bytes del archivo.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` recibe `{ role, image, rules, mounts, cwd, argv, env }`, donde cada montaje enumera sus raíces, sus raíces de salida, su manifiesto, sus carpetas y las unidades del almacén presentes. Responde con líneas JSON: `stdout`, `stderr`, `heartbeat`, `file` (salidas de hasta 8 MB en línea), y después `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'El servidor es `core/crossbind/src/runner/` y solo usa módulos integrados de Node.js, así que lo ejecuta el Node.js que lleva cada imagen de crossbind.',
};
