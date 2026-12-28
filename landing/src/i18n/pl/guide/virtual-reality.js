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
    "Godot": "Godot",
    "For the [Godot example](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), install Docker, Godot 4.8 and matching export templates. For Quest or Pico, configure the Android SDK and JDK 17 in Godot. For SteamVR, build for Windows or Linux.":
        "Aby uruchomić [przykład Godot](https://github.com/crossbind/crossbind/tree/main/examples/godot-openxr), zainstaluj Dockera, Godot 4.8 oraz odpowiednie szablony eksportu. Dla Quest lub Pico skonfiguruj w Godot Android SDK i JDK 17. Dla SteamVR przygotuj wersję na Windows lub Linux.",
    "Build the editor’s GDExtension first with `addonOnly`, then export the game. Alternate the left and right triggers to increase the score.":
        "Najpierw skompiluj GDExtension dla edytora z opcją `addonOnly`, a potem wyeksportuj grę. Naciskaj na przemian lewy i prawy spust, aby zdobywać punkty.",
    "See the [OpenXR settings](/reference/js/xr/#godot) for hand tracking and passthrough.":
        "Informacje o śledzeniu dłoni i podglądzie otoczenia znajdziesz w [ustawieniach OpenXR](/reference/js/xr/#godot).",
    "With a headset connected over USB, `godot open` installs and opens the last Android build and shows its log, with the frame rate on a Quest. Without one, a Mac with Apple silicon runs the project in [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), which you install yourself. It shows the scene and the controls, not the frame rate of a headset.":
        "Gdy gogle są podłączone przez USB, `godot open` instaluje i otwiera ostatnią kompilację dla Androida oraz pokazuje jej log, a na Quest także liczbę klatek na sekundę. Bez gogli Mac z układem Apple silicon uruchamia projekt w [Meta XR Simulator](https://developers.meta.com/vr/downloads/package/meta-xr-simulator-mac-arm/), który instalujesz samodzielnie. Symulator pokazuje scenę i sterowanie, a nie liczbę klatek na sekundę w goglach.",
    "**Record session** in the simulator's header saves what your head, hands and buttons did. With `--replay`, the same moves test the game after each change. The command fails if the game logs an error, as `push_error()` does, if it crashes, or if it no longer has an action of the recording:":
        "**Record session** w nagłówku symulatora zapisuje, co robiły Twoja głowa, dłonie i przyciski. Z `--replay` te same ruchy sprawdzają grę po każdej zmianie. Polecenie kończy się niepowodzeniem, jeśli gra zapisze w logu błąd, tak jak robi to `push_error()`, jeśli ulegnie awarii albo jeśli nie ma już akcji z nagrania:",
    "For a device-specific Pulse build, install [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) in the project and run `pnpm run build:android` with `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` or `PULSE_DEVICE=androidxr`.":
        "Aby zbudować Pulse dla konkretnego urządzenia, zainstaluj w projekcie [Godot OpenXR Vendors 5.2.1](https://github.com/GodotVR/godot_openxr_vendors/releases/tag/5.2.1-stable) i uruchom `pnpm run build:android` z ustawieniem `PULSE_DEVICE=quest`, `PULSE_DEVICE=pico` lub `PULSE_DEVICE=androidxr`.",
    "For Android XR headsets, name `androidxr` in `devices`. Google asks for Godot 4.6.2 and OpenXR Vendors 5.1 or later, and recommends Godot's Mobile renderer. crossbind raises the export's minimum SDK to 34, as Google asks. In Play Console, add Android XR under Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) then takes the game on a testing track of its own, and a release puts it out on Android XR alone:":
        "Dla gogli Android XR podaj `androidxr` w `devices`. Google wymaga Godot 4.6.2 i OpenXR Vendors 5.1 lub nowszych oraz zaleca renderer Mobile w Godocie. crossbind podnosi minimalne SDK eksportu do 34, tak jak wymaga Google. W Konsoli Play dodaj Android XR w sekcji Test and release > Advanced settings > Form factors. [Google Play](/guide/google-play/) przyjmuje wtedy grę na osobnej ścieżce testów, a wydanie publikuje ją tylko na Android XR:",
    "For Steam Frame, add a Linux export preset with the architecture `arm64` in Godot. A Linux build without `-a arm64` stays x64:":
        "Dla Steam Frame dodaj w Godocie ustawienie wstępne eksportu dla Linuksa z architekturą `arm64`. Kompilacja dla Linuksa bez `-a arm64` pozostaje x64:",
};
