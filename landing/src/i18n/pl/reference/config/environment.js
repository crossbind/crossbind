// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Polish, keyed by its English.
export default {
    'Environment variables': 'Zmienne środowiskowe',
    'The environment variables crossbind reads, at build time and in the app.':
        'Zmienne środowiskowe, które odczytuje crossbind, w czasie budowania i w aplikacji.',
    'The environment variables crossbind and the apps it builds read.':
        'Zmienne środowiskowe, które odczytują crossbind i budowane przez niego aplikacje.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Otwiera tę stronę zamiast `crossbind://app/`, tylko w kompilacji debug; wtyczka Vite ustawia ją na serwer deweloperski.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'W kompilacji debug na urządzeniu iPhone lub iPad adres i port serwera deweloperskiego, na przykład `192.168.1.6:5173` lub `[2001:db8::5]:5173`: aplikacja nasłuchuje na `localhost` urządzenia na porcie z `CROSSBIND_APP_URL` i przekazuje każde połączenie z tego portu do serwera. `crossbind app dev -p ios -a device` ustawia tę zmienną, a `CROSSBIND_APP_URL` na `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Zapisuje konsolę strony i nieprzechwycone błędy do danych wyjściowych aplikacji; włączone podczas programowania. Aplikacja dla systemu Windows nie ma własnej konsoli, więc zapisuje tylko do przekierowanych danych wyjściowych, takich jak w sesji deweloperskiej. Z tą zmienną aplikacja, która nie może się uruchomić, podaje przyczynę tylko w danych wyjściowych, bez okna komunikatu.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Aplikacja Android przyjmuje je jako tekstowe dodatkowe dane (extras) swojej aktywności (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) i zapisuje do logcat pod tagiem `Crossbind`: adres URL tylko na `localhost`, a konsolę tylko w aplikacji z możliwością debugowania.',
};
