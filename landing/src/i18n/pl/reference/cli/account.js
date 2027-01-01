// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Polish, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage i account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Polecenia Twojego konta w usłudze crossbind cloud.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Zaloguj się do usługi crossbind cloud, sprawdź swoje zużycie, wyloguj się i usuń konto.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Loguje do usługi crossbind cloud: wpisz wypisany kod na stronie crossbind.dev/device, po zalogowaniu się tam kontem Apple, Google lub GitHub, a potem wpisz liczbę pokazaną przez stronę, więc polecenie wymaga terminala. Token jest przechowywany w `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Zapomina i unieważnia token tej maszyny. `--all` unieważnia tokeny wszystkich maszyn zalogowanych na to konto.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Czas budowania w chmurze w tym miesiącu według obrazów i to, ile zostało, oraz liczba kompilacji w Piaskownicy pozostała na dziś.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Usuwa konto i wylogowuje wszystkie maszyny. Bez `--yes` niczego nie usuwa.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Komunikują się z `CLOUD_URL`: `https://api.crossbind.dev`, chyba że `~/.crossbind/config.json` lub `CROSSBIND_CLOUD_URL` wskazuje inny adres. Limity i to, co przechowuje chmura: [Zdalne budowanie](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Wyświetl obszary robocze, zużycie i listę projektów lub utwórz projekt.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Skompiluj plik JSON z Playground, wyświetl kompilacje i odczytaj logi lub wyniki. Przy ponowieniu użyj tego samego klucza.",
    "List shared previews or upload a web build for project members.":
        "Wyświetl udostępnione podglądy lub prześlij kompilację webową członkom projektu.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Wybierz obszar i projekt. Dla CI ustaw `CROSSBIND_API_KEY` lub przyznaj przepływowi GitHub Actions `id-token: write` i ustaw `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Limity przesyłania',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Najwyżej 50 MB i 500 plików, z `index.html` w katalogu głównym.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Każda przesłana kompilacja jest przechowywana przez 30 dni. Zastępuje ją następna, którą prześlesz do tego samego projektu.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Konto przechowuje jednocześnie dziesięć przesłanych kompilacji, łącznie z tymi z `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Może je otworzyć każdy członek obszaru roboczego. Osoba z samym prawem odczytu (viewer) nie może niczego przesłać.',
};
