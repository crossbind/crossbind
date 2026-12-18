// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in German, keyed by its English.
export default {
    'Environment variables': 'Umgebungsvariablen',
    'The environment variables crossbind reads, at build time and in the app.':
        'Die Umgebungsvariablen, die crossbind liest, zur Build-Zeit und in der App.',
    'The environment variables crossbind and the apps it builds read.':
        'Die Umgebungsvariablen, die crossbind und die Apps lesen, die es baut.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Öffnet diese Seite statt `crossbind://app/`, nur in einem Debug-Build; das Vite-Plugin setzt sie auf den Entwicklungsserver.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'In einem Debug-Build auf einem iPhone oder iPad Adresse und Port des Entwicklungsservers, etwa `192.168.1.6:5173` oder `[2001:db8::5]:5173`: Die App lauscht auf dem `localhost` des Geräts am Port von `CROSSBIND_APP_URL` und leitet jede Verbindung dorthin an ihn weiter. `crossbind app dev -p ios -a device` setzt sie und `CROSSBIND_APP_URL` auf `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Schreibt die Konsole der Seite und nicht abgefangene Fehler in die Ausgabe der App; während der Entwicklung aktiv. Eine Windows-App hat keine eigene Konsole, daher schreibt sie nur in eine umgeleitete Ausgabe, wie die einer Entwicklungssitzung. Damit nennt eine App, die nicht starten kann, den Grund nur in ihrer Ausgabe, ohne Meldungsfenster.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Eine Android-App nimmt sie als String-Extras ihrer Aktivität an (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) und schreibt unter dem Tag `Crossbind` in logcat: die URL nur auf `localhost` und die Konsole nur in einer debugfähigen App.',
};
