// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Polish, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'Użyj HTTPS dla `CROSSBIND_REMOTE_URL`. HTTP jest dozwolony tylko dla `localhost`, `127.0.0.1` i `[::1]`.',
    'Remote builds': 'Zdalne budowanie',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'Uruchamiaj polecenia łańcucha narzędzi w usłudze crossbind cloud lub na serwerze, którym zarządzasz.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'Uruchamiaj polecenia łańcucha narzędzi w usłudze crossbind cloud lub na serwerze, którym zarządzasz. Usługa crossbind cloud obejmuje 60 minut budowania miesięcznie na konto. Wybierz runnera w zmiennych środowiskowych lub w [ustawieniach maszyny](/reference/cli/config/).',
    'Where compilation runs': 'Gdzie odbywa się kompilacja',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'Docker domyślnie uruchamia kroki w kontenerach. Kroki dla systemów macOS i iOS, które korzystają ze środowiska Xcode, nadal działają na Twoim komputerze Mac. Runner zmienia miejsce, w którym działa narzędzie, i zostawia wyniki projektu w zwykłym folderze.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'Użyj `CROSSBIND_CLOUD_TOKEN` dla tokenu chmury w CI. Przechowuj go w ustawieniach sekretów zadania.',
    'Your own server': 'Twój własny serwer',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'Zachowaj token wygenerowany przy uruchomieniu. Dla usługi hostowanej polecenie [crossbind remote init](/reference/cli/runner/) zapisuje pliki wdrożenia. Ustaw `CROSSBIND_REMOTE_URL` na adres serwera, a `CROSSBIND_REMOTE_TOKEN` na jego token. Dla kilku serwerów podaj adresy i tokeny rozdzielone przecinkami w tej samej kolejności. Każdemu serwerowi nadaj osobny token.',
    'Reuse a local container': 'Użyj ponownie lokalnego kontenera',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) ponownie używa kontenera w obszarze roboczym. Usunięcie go przerywa też wszystkie inne projekty, które akurat z niego korzystają.',
    'What travels': 'Co jest przesyłane',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'Zdalne budowanie wysyła to, co czytają jego kroki: z obszaru roboczego foldery źródeł, plików nagłówkowych, budowania i wyników projektu oraz jego zależności, a także pakiet zawierający każdy plik wskazany w poleceniu; spoza obszaru roboczego każdy podlinkowany pakiet w całości. Pliki JavaScript i TypeScript, `node_modules`, `.git` oraz pliki z danymi uwierzytelniającymi, takie jak `.env`, `.npmrc` i `.netrc`, zostają na maszynie. Trzymaj inne prywatne pliki poza tymi folderami i używaj runnera, któremu ufasz.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'Wersje obrazów, współbieżność i przesyłanie plików opisują [limity runnera](/reference/cli/runner/#limits).',
};
