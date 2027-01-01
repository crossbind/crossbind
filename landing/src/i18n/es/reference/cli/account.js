// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Spanish, keyed by its English.
export default {
    'login, logout, usage and account': 'login, logout, usage y account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'Los comandos de tu cuenta de la nube de crossbind.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'Inicia sesión en la nube de crossbind, consulta lo que usaste, cierra la sesión y elimina la cuenta.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Inicia sesión en crossbind cloud: introduce el código impreso en crossbind.dev/device, con la sesión iniciada allí con Apple, Google o GitHub, y luego escribe el número que muestra la página, así que necesita una terminal. El token se guarda en `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Olvida y revoca el token de este equipo. `--all` revoca los tokens de todos los equipos con la sesión iniciada en la cuenta.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'El tiempo de compilación en la nube de este mes por imagen y lo que queda, y las compilaciones del playground que quedan hoy.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Elimina la cuenta y cierra la sesión en todos los equipos. Sin `--yes` no elimina nada.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Se comunican con `CLOUD_URL`: `https://api.crossbind.dev`, a menos que `~/.crossbind/config.json` o `CROSSBIND_CLOUD_URL` indiquen otra. Los límites, y lo que guarda la nube: [Compilaciones remotas](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "Consulta espacios de trabajo y uso, y enumera o crea proyectos.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "Compila un JSON de Playground, enumera compilaciones y lee registros o resultados. Reutiliza la clave al reintentar.",
    "List shared previews or upload a web build for project members.":
        "Enumera vistas previas compartidas o sube una compilación web para el proyecto.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "Selecciona espacio y proyecto. Para CI define `CROSSBIND_API_KEY` o concede `id-token: write` al flujo de GitHub Actions y define `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'Límites de una subida',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        'Como máximo 50 MB y 500 archivos, con `index.html` en la raíz.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'Cada subida se conserva 30 días. Tu siguiente subida al mismo proyecto la reemplaza.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'Una cuenta conserva diez subidas a la vez, incluidas las de `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'Todos los miembros del espacio de trabajo pueden abrirlas. Quien solo tiene permiso de lectura (viewer) no puede subir nada.',
};
