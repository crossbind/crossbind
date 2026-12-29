export default {
    "Virtual reality": "Rzeczywistość wirtualna",
    "Run a VR scene in a browser, a native app or Godot.":
        "Uruchom scenę VR w przeglądarce, aplikacji natywnej lub w Godot.",
    "Run the [Three.js example](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr) from the repository root. Select a bar to start a wave. Try `?view=react` for the JSX version.":
        "W głównym katalogu repozytorium uruchom [przykład Three.js](https://github.com/crossbind/crossbind/tree/main/examples/web-threejs-vr). Wybierz słupek, by wywołać falę. Dodaj `?view=react`, aby wypróbować wersję JSX.",
    "Check the [GitHub release]({release}) for `Crossbind-Quest-Pico-Test.zip` (two Android APKs) or `Crossbind-VR.zip` (all examples). The APKs use test keys.":
        "W [wydaniu na GitHubie]({release}) poszukaj pliku `Crossbind-Quest-Pico-Test.zip` (dwa pliki APK na Androida) lub `Crossbind-VR.zip` (wszystkie przykłady). Pliki APK podpisano kluczami testowymi.",
    "WebXR": "WebXR",
    "Serve the page over HTTPS. In a headset browser, start VR directly from a click. On a desktop without a headset, use the preview. Select the orange cube to turn it green.":
        "Udostępniaj stronę przez HTTPS. W przeglądarce gogli uruchom VR bezpośrednio po kliknięciu. Na komputerze bez gogli skorzystaj z podglądu. Wybierz pomarańczowy sześcian, aby zmienić jego kolor na zielony.",
    "Android / Windows": "Android / Windows",
    "In [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr), pull the trigger to light each cube. Set `VITE_XR_FEATURES=1` to try hand tracking and passthrough.":
        "W przykładzie [Signal lights](https://github.com/crossbind/crossbind/tree/main/examples/app-openxr) naciskaj spust, aby podświetlać kolejne sześciany. Ustaw `VITE_XR_FEATURES=1`, aby wypróbować śledzenie dłoni i podgląd otoczenia.",
    "In a [crossbind app](/guide/apps/), add the native OpenXR extension. Wait for `initNative()` before starting the [scene](/reference/js/xr/). Check head tracking, selection and exit on a headset with an active OpenXR runtime.":
        "Dodaj natywne rozszerzenie OpenXR do [aplikacji crossbind](/guide/apps/). Przed uruchomieniem [sceny](/reference/js/xr/) poczekaj na zakończenie `initNative()`. Sprawdź śledzenie ruchów głowy, wybieranie obiektów i wyjście na goglach z aktywnym środowiskiem uruchomieniowym OpenXR.",
    "An app in a window on Quest":
        "Aplikacja w oknie na Queście",
    "Quest shows an Android app in a window that its user moves and resizes. Add the extension to a [crossbind app](/guide/apps/). The same APK still runs on phones:":
        "Quest pokazuje aplikację na Androida w oknie, które użytkownik przesuwa i którego rozmiar zmienia. Dodaj rozszerzenie do [aplikacji crossbind](/guide/apps/). Ten sam plik APK nadal działa na telefonach:",
    "The window opens at 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` sets another size and the least it shrinks to. A window is 320 to 1600 dp wide and 500 to 960 dp high. Check the page at 800 × 500 dp too, the size Meta VR Glasses open the default window at.":
        "Okno otwiera się w rozmiarze 1024 × 640 dp. `quest({ window: { width: 800, height: 600, minWidth: 360, minHeight: 500 } })` ustawia inny rozmiar oraz najmniejszy, do jakiego można je zmniejszyć. Okno ma od 320 do 1600 dp szerokości i od 500 do 960 dp wysokości. Sprawdź stronę także w rozmiarze 800 × 500 dp: w takim Meta VR Glasses otwierają okno domyślne.",
    "On Quest 3, Quest 3S and Meta VR Glasses, `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` gives the page a camera that shows the room. A request that names no direction gets the front camera, which shows the user's avatar.":
        "Na Quest 3, Quest 3S i Meta VR Glasses `navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })` daje stronie kamerę, która pokazuje pokój. Żądanie bez kierunku dostaje przednią kamerę, która pokazuje awatar użytkownika.",
    "On Quest, extensions that depend on Google services, including `admob`, `firebase-messaging` and `in-app-review`, do not work. The build warns about permissions that Meta’s store prohibits.":
        "Na zestawie Quest nie działają rozszerzenia korzystające z usług Google, takie jak `admob`, `firebase-messaging` i `in-app-review`. Podczas budowania aplikacji pojawiają się ostrzeżenia o uprawnieniach zabronionych w sklepie Meta.",
    "Enter VR from a Quest window":
        "Przejście do VR z okna na zestawie Quest",
    "This Android APK opens in a 2D window. If `XR.isSupported()` succeeds, let the user click a button to call `XR.start()`. Selecting the cube calls `session.end()`. Both that action and the system Back button return to the same window.":
        "Ten plik APK na Androida otwiera aplikację w oknie 2D. Jeśli `XR.isSupported()` potwierdzi obsługę VR, włącz przycisk, który po kliknięciu wywoła `XR.start()`. Wybranie sześcianu wywołuje `session.end()`. Zarówno ta czynność, jak i systemowy przycisk Wstecz prowadzą do tego samego okna.",
    "On a supported headset with a hybrid build of crossbind Lab, try **Playground → Light grid → Enter VR** even with Projects off. To test your own page, run `npx crossbind app preview` and choose **Open with VR** in [Projects](/reference/cli/app/#lab-xr). Your page still needs to call `XR.start()`.":
        "Na obsługiwanym zestawie z hybrydową wersją crossbind Lab wypróbuj **Piaskownica → Siatka świateł → Wejdź do VR**, nawet gdy sekcja „Projekty” jest wyłączona. Aby przetestować swoją stronę, uruchom `npx crossbind app preview` i wybierz **Otwórz z VR** w sekcji [Projekty](/reference/cli/app/#lab-xr). Strona musi sama wywołać `XR.start()`.",
    'To publish the app, follow [Meta Horizon Store](/guide/meta-horizon-store/).':
        'Aby opublikować aplikację, postępuj według strony [Meta Horizon Store](/guide/meta-horizon-store/).',
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Aby uruchomić [przykład Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), zainstaluj Dockera, Godot 4.8 oraz odpowiednie szablony eksportu. Dla Quest lub Pico skonfiguruj w Godot Android SDK i JDK 17. Dla SteamVR przygotuj wersję na Windows lub Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Najpierw skompiluj GDExtension dla edytora z opcją `addonOnly`, a potem wyeksportuj grę. Naciskaj na przemian lewy i prawy spust, aby zdobywać punkty.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Informacje o śledzeniu dłoni i podglądzie otoczenia znajdziesz w [ustawieniach OpenXR](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Gdy gogle są podłączone przez USB, `godot open` instaluje i otwiera ostatnią kompilację dla Androida oraz pokazuje jej log, a na Quest także liczbę klatek na sekundę. Bez gogli Mac z układem Apple silicon uruchamia projekt w [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), który instalujesz samodzielnie. Symulator pokazuje scenę i sterowanie, a nie liczbę klatek na sekundę w goglach.",
    "While you work on the game, `godot dev` keeps it open on the headset and shows each edit as you save it. The [Godot extension](/extensions/godot/) says which edits restart the scene or the game:":
        "Gdy pracujesz nad grą, `godot dev` utrzymuje ją otwartą na goglach i pokazuje każdą zmianę zaraz po zapisaniu. [Rozszerzenie Godot](/extensions/godot/) opisuje, które zmiany uruchamiają od nowa scenę lub grę:",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session** w nagłówku symulatora zapisuje, co robiły Twoja głowa, dłonie i przyciski. Z `--replay` te same ruchy sprawdzają grę po każdej zmianie. Polecenie kończy się niepowodzeniem, jeśli gra zapisze w logu błąd, tak jak robi to `push_error()`, jeśli ulegnie awarii albo jeśli nie ma już akcji z nagrania:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Aby zbudować Pulse dla konkretnego urządzenia, zainstaluj w projekcie [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) i uruchom `pnpm run build:android` z ustawieniem `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` lub `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Dla gogli Android XR podaj `androidxr` w `devices`. Google wymaga Godot 4.6.2 i OpenXR Vendors 5.1 lub nowszych oraz zaleca renderer Mobile w Godocie. crossbind podnosi minimalne SDK eksportu do 34, tak jak wymaga Google. W Konsoli Play dodaj Android XR w sekcji Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) przyjmuje wtedy grę na osobnej ścieżce testów, a wydanie publikuje ją tylko na Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Dla Steam Frame dodaj w Godocie ustawienie wstępne eksportu dla Linuksa z architekturą `arm64`. Kompilacja dla Linuksa bez `-a arm64` pozostaje x64:",
};
