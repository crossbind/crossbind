// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in French, keyed by its English.
export default {
    'Environment variables': 'Variables d’environnement',
    'The environment variables crossbind reads, at build time and in the app.':
        'Les variables d’environnement que lit crossbind, au moment du build et dans l’app.',
    'The environment variables crossbind and the apps it builds read.':
        'Les variables d’environnement que lisent crossbind et les apps qu’il compile.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Ouvre cette page au lieu de `crossbind://app/`, dans un build de débogage uniquement\u202f; le plugin Vite y met l’adresse du serveur de développement.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'Dans un build de débogage sur iPhone ou iPad, l’adresse et le port du serveur de développement, comme `192.168.1.6:5173` ou `[2001:db8::5]:5173`\u00a0: l’app écoute sur le `localhost` de l’appareil, au port de `CROSSBIND_APP_URL`, et achemine chaque connexion reçue vers ce serveur. `crossbind app dev -p ios -a device` la définit, et donne à `CROSSBIND_APP_URL` la valeur `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Écrit la console de la page et les erreurs non interceptées dans la sortie de l’app\u202f; activé pendant le développement. Une app Windows n’a pas de console propre\u00a0: elle n’écrit donc que dans une sortie redirigée, comme celle d’une session de développement. Avec cette variable, une app qui ne peut pas démarrer en donne la raison dans sa seule sortie, sans boîte de message.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Une app Android les reçoit comme extras de type chaîne de son activité (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) et écrit dans logcat, sous le tag `Crossbind`\u00a0: l’URL uniquement sur `localhost`, et la console uniquement dans une app débogable.',
};
