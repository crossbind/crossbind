// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Polish, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'Uruchamia, usuwa lub tworzy szkielet runnera budowania; jego wersje, limity i protokół.',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` uruchamia runner budowania w lokalnym narzędziu Docker, usuwa go albo zapisuje folder, który go wdraża. `RUNNER=REMOTE` wysyła do niego budowania.',
    Commands: 'Polecenia',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Uruchamia `crossbind-local-runner-<role>` w lokalnym środowisku Docker i wypisuje polecenia, które kierują do niego budowania.',
    'Stops and removes that container.': 'Zatrzymuje i usuwa ten kontener.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Zapisuje folder wdrożenia dla `fly`, `cloudflare`, `cloudrun` lub `azure` i wypisuje jego kroki z nowym tokenem. Niczego nie uruchamia.',
    Options: 'Opcje',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Łańcuch narzędzi runnera: `web`, `android`, `linux` lub `windows`. Przyjmuje tę opcję każde polecenie runnera.',
    '`start`: the port it listens on.': '`start`: port, na którym nasłuchuje.',
    '8787 to 8790, by role': 'od 8787 do 8790, według roli',
    '`start`: the address it listens on.': '`start`: adres, na którym nasłuchuje.',
    '`start`: the token builds send to it.': '`start`: token, który wysyłają do niego budowania.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, a w przeciwnym razie nowy',
    '`init`: the folder to write.': '`init`: folder do zapisania.',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '`init` tylko dla `cloudflare`: liczba vCPU kontenera, od 1 do 4, z najmniejszą ilością pamięci, na jaką Cloudflare dla nich pozwala.',
    "Cloudflare's `standard-4` instance": 'instancja `standard-4` platformy Cloudflare',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` i `init`: obraz narzędzia przypięty przez budowania, który ma zostać pominięty w runnerze, na przykład `rust`. Runner zawiera każdy inny, a oba polecenia wymieniają te, które zawiera.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Jak budowanie używa runnera: [Zdalne budowanie](/guide/remote-builds/#own-runner).',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'Runner obsługuje skrót obrazu przypięty przez crossbind, który go uruchomił lub wygenerował. Budowanie, którego crossbind przypina inny skrót, zatrzymuje się z błędem `toolchain mismatch: runner has <image>, build pins <image>`: po aktualizacji crossbind wykonaj `runner delete` i ponownie `runner start` albo ponownie uruchom `runner init` i wdróż od nowa. Obrazy są porównywane po skrócie, więc runner pobrany przez kopię lustrzaną rejestru obsługuje budowania, które przypinają skrót wydania.',
    Limits: 'Ograniczenia',
    'A runner runs one step at a time; concurrent builds queue.':
        'Runner wykonuje jeden krok naraz; równoczesne budowania czekają w kolejce.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '`make -jN` i `cmake --build -j N` kroku uruchamiają tyle zadań, ile rdzeni ma runner: runner zastępuje liczbę, którą klient obliczył dla własnej maszyny. W Cloud Run kontener widzi więcej rdzeni, niż ma usługa (9 przy 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'Jego dysk to pamięć podręczna. Gdy platforma uruchamia kontener od nowa z jego obrazu, następny krok ponownie przesyła swoje dane wejściowe. Cloud Run przechowuje ten dysk w pamięci, więc wlicza się on do `--memory` usługi.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers przyjmuje treść żądania do 100 MB w planach Free i Pro, a Cloud Run 32 MiB na żądanie HTTP/1, więc duży plik jest przesyłany w częściach, które wznawiają się po zerwaniu połączenia. Runner wdrożony, zanim istniały części (protokół 1), odrzuca taki plik: budowanie zatrzymuje się i go wskazuje, a ponowne wdrożenie runnera z bieżącym crossbind to naprawia. Wyniki nie są ograniczone.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'Krok odpowiada od razu i wysyła sygnał aktywności (heartbeat) co 15 sekund, gdy czeka za innym lub działa bez wypisywania danych, więc serwery proxy utrzymują odpowiedź otwartą.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'Żądanie, które nigdy nie dotarło do runnera, na przykład takie, którego wyszukiwanie nazwy na chwilę się nie powiodło, jest ponawiane najwyżej dwa razy: sekundę, a potem dwie sekundy później. Gdy połączenie zostało otwarte, błąd zatrzymuje budowanie, bo krok mógł się już rozpocząć.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare zatrzymuje kontener, którego Durable Object jest bezczynny, a praca wewnątrz kontenera nie liczy się jako aktywność. Wygenerowany Worker utrzymuje więc oba w działaniu za pomocą alarmu, gdy krok przesyła dane strumieniowo, i pozwala kontenerowi uśpić się minutę po ostatnim kroku. Pierwsze uruchomienie po `wrangler deploy` może trwać kilka minut, gdy obraz się rozprzestrzenia, więc pierwszy krok może się nie udać; następny zastaje runner już działający.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        "Archiwa Rust zbudowane na runnerze amd64 (Cloudflare, Fly, Cloud Run, Azure) różnią się bajtami od zbudowanych na arm64 (Docker na komputerze Mac z procesorem Apple), bo skrót metadanych crate'a obejmuje maszynę, która go skompilowała. Wyniki C i C++ są identyczne bajt po bajcie.",
    'Protocol (v2)': 'Protokół (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'Każda trasa poza `/v1/health` wymaga `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` odpowiada `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` przyjmuje `{ hashes }` i odpowiada `{ missing }`, czyli skrótami, których brakuje runnerowi.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` przyjmuje wiersze JSON z `{ sha256, data }` w base64 i odpowiada `{ stored }`, czyli liczbą zapisanych.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` przyjmuje bajty jednego pliku albo, z `content-range: bytes <start>-<end>/<total>` i `x-crossbind-upload: <id>`, następną część pliku (v2). Odpowiada `{ stored }`, gdy plik jest kompletny, albo od razu dla pliku, który runner już ma; `202 { received }` po wcześniejszej części; oraz `409 { received }` dla części, która nie zaczyna się tam, gdzie jest jej przesyłanie.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` odpowiada bajtami pliku.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` przyjmuje `{ role, image, rules, mounts, cwd, argv, env }`, gdzie każdy punkt montowania wymienia swoje katalogi główne, katalogi główne wyników, manifest, foldery i obecne jednostki magazynu. Odpowiada wierszami JSON: `stdout`, `stderr`, `heartbeat`, `file` (wyniki do 8 MB w treści odpowiedzi), a potem `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'Serwer to `core/crossbind/src/runner/` i używa tylko wbudowanych modułów Node.js, więc uruchamia go Node.js, który zawiera każdy obraz crossbind.',
};
