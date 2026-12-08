// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Polish, keyed by its English.
export default {
    'Remote builds': 'Zdalne budowanie',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'Uruchamiaj kroki łańcucha narzędzi w usłudze crossbind cloud albo na własnym runnerze zamiast w lokalnym kontenerze Docker.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'Każdy krok łańcucha narzędzi w budowaniu (kompilacja, linkowanie, bindingi, cargo, Conan) zwykle działa w przypiętym obrazie Docker na Twojej maszynie. Z `RUNNER=REMOTE` te kroki działają zamiast tego na runnerze, w usłudze crossbind cloud albo na Twoim własnym, a Twoja maszyna nie potrzebuje narzędzia Docker.',
    'When it helps': 'Kiedy to pomaga',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**Maszyna bez narzędzia Docker.** Budowanie przebiega jak zwykle; tylko jego kroki łańcucha narzędzi działają gdzie indziej.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**Jedna maszyna budująca dla kilku osób.** `crossbind runner start --host 0.0.0.0` obsługuje inne maszyny w zaufanej sieci.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** Zmienne środowiskowe wybierają runner dla każdego zadania, bez zapisywania czegokolwiek w `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'Kompilacje dla systemów iOS i macOS nadal kompilują się przy użyciu środowiska Xcode na komputerze Mac z każdym runnerem; do runnera web trafiają tylko ich kroki mostów. Twój kod JavaScript nigdy nie opuszcza maszyny.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'Wyjątkiem są aplikacje dla systemów Android, Linux i Windows: `crossbind app` buduje je tylko w lokalnym kontenerze Docker, z `RUNNER=DOCKER_RUN` lub `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'Zaloguj się za pomocą konta Apple, Google lub GitHub, a każdy obraz łańcucha narzędzi (web, android, linux i windows) będzie budowany w usłudze crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        '`crossbind login` pokazuje kod do wpisania na stronie urządzeń usługi crossbind cloud, [crossbind.dev/device](https://crossbind.dev/device/), gdzie logujesz się za pomocą konta Apple, Google lub GitHub. Gdy zatwierdzisz kod, strona pokaże liczbę do wpisania w terminalu, a na jej wpisanie masz jedną próbę, więc `crossbind login` wymaga terminala. Logowanie nie żąda od żadnego z nich uprawnień, a konto GitHub młodsze niż 30 dni loguje się jako nowe konto, bez minut budowania, dopóki nie będzie miało 30 dni. Token jest przechowywany w `~/.crossbind/credentials.json`, czytelnym tylko dla Ciebie, i przestaje działać po 90 dniach nieużywania. Chmura jest używana tylko wtedy, gdy nie ustawiono adresu runnera: ustawienie go dla dowolnego obrazu wyłącza chmurę dla wszystkich obrazów.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**Czas.** 60 minut budowania miesięcznie na konto, liczonych od pierwszego kroku budowania do minuty po jego ostatnim kroku. Limit odnawia się 1. dnia miesiąca (UTC); `crossbind usage` pokazuje minuty według obrazów. Konto utworzone przez zalogowanie się przez Apple lub Google dostaje je 30 dni po utworzeniu albo gdy tylko połączy konto GitHub na swojej stronie.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**Wspólne limity.** Łączny czas budowania wszystkich użytkowników ma limit dzienny i miesięczny. Gdy skończą się Twoje minuty lub limit, kroki zatrzymują się z komunikatem; `CROSSBIND_RUNNER=DOCKER_RUN` buduje zamiast tego w lokalnym kontenerze Docker.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**Izolacja.** Każde konto dostaje własną mikromaszynę wirtualną (microVM) dla każdego obrazu, zatrzymywaną i czyszczoną minutę po jej ostatnim kroku.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**Sieć.** Runner w chmurze pobiera dane z rejestrów crates.io i ConanCenter oraz z serwisu GitHub i nie łączy się z niczym innym, więc przepis Conan, którego źródła są na innym hoście, albo krok, który coś przesyła, kończy się tam błędem.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**Wersje.** Chmura uruchamia obrazy łańcucha narzędzi bieżącego wydania crossbind; wersja crossbind, która przypina inne obrazy, zatrzymuje się z błędem `toolchain mismatch`, dopóki jej nie zaktualizujesz.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'Chmura przechowuje Twój identyfikator i nazwę z serwisu GitHub albo identyfikator z Apple lub Google, czas logowania, skróty Twoich tokenów i czas działania Twoich runnerów: bez adresu e-mail i bez żadnych Twoich źródeł po zatrzymaniu runnera. `crossbind logout` unieważnia token tej maszyny (`--all` tokeny wszystkich maszyn), a `crossbind account delete --yes` usuwa konto; zobacz [Prywatność](/privacy/).',
    'A runner of your own': 'Własny runner',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'Runner to obraz łańcucha narzędzi przypięty przez Twoją wersję crossbind oraz mały serwer dostarczany w CLI. Uruchom go w lokalnym kontenerze Docker, aby go wypróbować albo budować dla innych maszyn:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        '`runner start` wypisuje trzy kolejne polecenia wraz ze swoim tokenem. Nasłuchuje na `127.0.0.1`; `--host 0.0.0.0` otwiera go dla innych maszyn przez zwykły HTTP, więc trzymaj go w zaufanej sieci albo postaw przed nim TLS. `--role android`, `linux` lub `windows` uruchamia pozostałe obrazy, na portach od 8788 do 8790; `runner delete` usuwa runner.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'Aby uruchomić runner gdzie indziej, `crossbind runner init <platform>` zapisuje folder wdrożenia i wypisuje jego kroki z nowym tokenem:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'Zapisuje `Dockerfile` i `fly.toml`. Jedna maszyna `performance-4x` z 16 GB, zatrzymywana, gdy jest bezczynna.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'Zapisuje `Dockerfile`, `wrangler.jsonc` i `src/worker.js`. Kontener `standard-4` albo od 1 do 4 vCPU z `--vcpu`; usypia minutę po ostatnim kroku.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'Zapisuje `env.yaml`. 4 vCPU i 8 GiB, jedna instancja, skalowana do zera, gdy jest bezczynna.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'Zapisuje `containerapp.yaml`. 4 vCPU i 8 GiB, jedna replika, skalowana do zera około pięciu minut po ostatnim żądaniu; budzi się wolniej niż pozostałe.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'Tylko wdrożenie Cloudflare wymaga lokalnego narzędzia Docker: `wrangler deploy` buduje tam obraz. Fly, Cloud Run i Azure uruchamiają maszynę dla każdego żądania, nawet bez tokenu, więc zachowaj adres w tajemnicy; Worker Cloudflare odrzuca takie żądanie, zanim kontener się obudzi.',
    'How a build picks its runner': 'Jak budowanie wybiera runner',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        '`RUNNER` w `~/.crossbind/config.json` decyduje, gdzie działa każdy krok łańcucha narzędzi, a zmienna środowiskowa `CROSSBIND_RUNNER` nadpisuje go dla jednej powłoki lub jednego zadania CI. `crossbind.config.js` nie ma ustawienia runnera; projekt, który ma zawsze budować zdalnie, ustawia zmienne w skrypcie uruchamiającym budowanie.',
    'The default: a fresh container of the pinned image for each step.':
        'Domyślnie: nowy kontener przypiętego obrazu dla każdego kroku.',
    'In the long-lived container `crossbind docker create` made.':
        'W długo działającym kontenerze utworzonym przez `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'Z łańcuchem narzędzi zainstalowanym na maszynie.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'Na runnerze: pod własnym adresem obrazu, a w przeciwnym razie pod wspólnym; gdy nie ustawiono żadnego adresu, w usłudze crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'Z `REMOTE` każdy obraz łańcucha narzędzi ma własny adres: klucz w `~/.crossbind/config.json`, nadpisywany przez zmienną środowiskową o tej samej nazwie z prefiksem `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). Tokeny są sekretami i nigdy nie trafiają do pliku: każdy pochodzi tylko ze zmiennej powiązanej z jego adresem, więc token jednego obrazu nigdy nie trafia do runnera innego obrazu.',
    Address: 'Adres',
    Token: 'Token',
    'Steps it takes': 'Kroki, które przyjmuje',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'kompilacje wasm i wasi oraz kroki mostów każdej platformy oprócz android',
    'android builds and their bridge steps': 'kompilacje android i ich kroki mostów',
    'linux and linuxmusl builds': 'kompilacje linux i linuxmusl',
    'win32 builds': 'kompilacje win32',
    'every image without an address of its own': 'każdy obraz bez własnego adresu',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'Krok, którego obraz nie ma adresu, zatrzymuje się, zanim cokolwiek zostanie wysłane; nigdy nie przechodzi na lokalny kontener Docker ani na chmurę.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'Kompilacja desktopowa bierze mosty z obrazu web, więc `-p linux` wymaga runnera web i runnera linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'Raz dla każdego obrazu budowanie wypisuje, do którego runnera trafiają jego kroki i które ustawienia go wybrały.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'Dla pojedynczego budowania środowisko robi to samo bez zmieniania `~/.crossbind/config.json`:',
    'What travels': 'Co jest przesyłane',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'Każdy krok to osobne żądanie, wysyłane tylko wtedy, gdy budowanie wykonuje ten krok; krok pominięty, bo nic się nie zmieniło, niczego nie wysyła.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**Wysyłane:** foldery, które krok czyta w `paths.base`: źródła natywne i pliki nagłówkowe, pamięć podręczna `.crossbind`, folder wynikowy, foldery gotowych bibliotek i plików nagłówkowych zależności, zasoby crossbind i każdy plik wskazany w wierszu poleceń. Pliki JavaScript i TypeScript, `.env` i `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` i `.git` nigdy nie opuszczają maszyny.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**Jednorazowo:** runner przechowuje pliki według skrótu i prosi tylko o te, których mu brakuje, więc niezmieniony plik nigdy nie jest przesyłany dwa razy, a przerwane przesyłanie zostaje wznowione.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**Odbierane:** to, co krok utworzył lub zmienił w folderach pamięci podręcznej i wynikowym, sprawdzane według skrótu; usunięte przez niego pliki są też usuwane lokalnie. Foldery `target` Cargo zostają na runnerze; wracają tylko statyczne biblioteki release.',
    'Versions, security and limits': 'Wersje, bezpieczeństwo i ograniczenia',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'Runner obsługuje łańcuch narzędzi tej wersji crossbind, która go uruchomiła lub wygenerowała. Po aktualizacji crossbind uruchom ponownie `runner delete` i `runner start` albo ponownie wykonaj `runner init` i wdróż ponownie; do tego czasu budowania zatrzymują się z błędem `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'Runner wykonuje każde polecenie wysłane przez posiadacza tokenu, z dostępem do internetu, i zachowuje to, co zostawiły wcześniejsze budowania: traktuj token jak klucz wdrożeniowy i uruchom runner ponownie po zbudowaniu czegoś, czemu nie ufasz.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'Token runnera ma co najmniej 16 znaków. Klient nie podąża za przekierowaniami i ostrzega, gdy adres to zwykły http do innej maszyny.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'Runner wykonuje jeden krok naraz, więc równoczesne budowania czekają w kolejce. Jego dysk to pamięć podręczna: nowo uruchomiony kontener ponownie pobiera dane wejściowe.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        "Wyniki C i C++ są identyczne bajt po bajcie z budowaniem lokalnym. Archiwa Rust zbudowane na runnerze amd64 różnią się od zbudowanych na arm64: skrót metadanych crate'a obejmuje maszynę, która go skompilowała.",
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'Pełna dokumentacja wraz z protokołem: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
