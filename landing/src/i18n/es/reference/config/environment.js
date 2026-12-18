// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Spanish, keyed by its English.
export default {
    'Environment variables': 'Variables de entorno',
    'The environment variables crossbind reads, at build time and in the app.':
        'Las variables de entorno que lee crossbind, en tiempo de compilación y en la app.',
    'The environment variables crossbind and the apps it builds read.':
        'Las variables de entorno que leen crossbind y las apps que compila.',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'Abre esta página en lugar de `crossbind://app/`, solo en una compilación de depuración; el plugin de Vite le asigna el servidor de desarrollo.',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'En una compilación de depuración en un iPhone o iPad, la dirección y el puerto del servidor de desarrollo, como `192.168.1.6:5173` o `[2001:db8::5]:5173`: la app escucha en el `localhost` del dispositivo, en el puerto de `CROSSBIND_APP_URL`, y reenvía a esa dirección cada conexión que recibe allí. `crossbind app dev -p ios -a device` la define, y `CROSSBIND_APP_URL`, como `http://localhost:<port>/`.',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'Escribe la consola de la página y los errores no capturados en la salida de la app; activo durante el desarrollo. Una app de Windows no tiene consola propia, así que solo escribe en una salida redirigida, como lo es la de una sesión de desarrollo. Con ella, una app que no puede arrancar explica el motivo solo en su salida, sin un cuadro de mensaje.',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Una app de Android las recibe como extras de string de su actividad (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) y escribe en logcat, con la etiqueta `Crossbind`: la URL solo en `localhost`, y la consola solo en una app depurable.',
};
