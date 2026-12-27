// The snap extension's page, its README (extensions/snap/README.md), in Polish, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Snap aplikacji dla systemu Linux, ściśle odizolowany, do sklepu Snap Store.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    Use: 'Użycie',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Budowanie dla systemu Linux zapisuje wtedy obok folderu aplikacji plik `.snap` nazwany od aplikacji i jej architektury. Zawiera on tylko aplikację: WebKitGTK i GTK pochodzą ze snapa środowiska uruchomieniowego GNOME, który snapd instaluje razem z nim.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Wypróbuj go na komputerze z systemem Linux poleceniem `sudo snap install --dangerous ./my-app-linux-x64.snap`, a potem wyślij go do Snap Store za pomocą [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Aplikację aktualizuje sklep. Wersję przedpremierową, taką jak `1.2.3-beta.1`, przyjmuje tylko w kanałach `edge` i `beta`.',
    Permissions: 'Uprawnienia',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Snap sięga tylko do tego, co wymieniają jego wtyczki (plugs). Okna, dźwięk, sieć, logowanie i pliki użytkownika aplikacja dostaje bez pytania. `plugs` dodaje inne pod [ich nazwami w snapd](https://snapcraft.io/docs/supported-interfaces), takie jak `camera` i `audio-record`. Te dwie użytkownik włącza w ustawieniach systemu lub poleceniem `sudo snap connect my-app:camera`, po czym otwiera aplikację ponownie.',
    Platforms: 'Platformy',
    'Linux, x64 and arm64.': 'Linux, x64 i arm64.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Rozszerzenie o nazwie `snap` z instalatorem zajmuje jego miejsce, a `without: ['snap']` w `crossbind.config.js` je pomija. [Dokumentacja referencyjna](/reference/extension-api/publishers/#installers) opisuje, co takie rozszerzenie dostarcza.",
};
