// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Italian, keyed by its English.
export default {
    'Environment variables': 'Variabili d’ambiente',
    'The environment variables crossbind reads, at build time and in the app.':
        'Le variabili d’ambiente che crossbind legge, al momento della build e nell’app.',
    'The environment variables crossbind and the apps it builds read.':
        'Le variabili d’ambiente che leggono crossbind e le app che compila.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Apre questa pagina al posto di `crossbind://app/`, solo in una build di debug; il plugin di Vite la imposta sul server di sviluppo.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'In una build di debug su un iPhone o un iPad, l’indirizzo e la porta del server di sviluppo, come `192.168.1.6:5173` o `[2001:db8::5]:5173`: l’app resta in ascolto sul `localhost` del dispositivo alla porta di `CROSSBIND_APP_URL` e vi inoltra ogni connessione. La imposta `crossbind app dev -p ios -a device`, e `CROSSBIND_APP_URL` su `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Scrive la console della pagina e gli errori non gestiti nell’output dell’app; attivo durante lo sviluppo. Un’app Windows non ha una propria console, quindi scrive solo su un output reindirizzato, come quello di una sessione di sviluppo. Con essa, un’app che non può avviarsi spiega il motivo solo nel suo output, senza una finestra di messaggio.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Un’app Android le riceve come extra stringa della sua activity (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) e scrive in logcat, con il tag `Crossbind`: l’URL solo su `localhost`, e la console solo in un’app di cui è possibile il debug.',
};
