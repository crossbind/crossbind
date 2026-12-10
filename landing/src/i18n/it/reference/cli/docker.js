// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Italian, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Gestisce i container di lunga durata della toolchain in cui RUNNER=DOCKER_EXEC esegue i passaggi.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` gestisce i container della toolchain in cui `RUNNER=DOCKER_EXEC` esegue i passaggi della build.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Un container per immagine della toolchain e per progetto. `[image]` è `web` (il valore predefinito), `android`, `android-app`, `linux` o `windows`.',
    Command: 'Comando',
    Does: 'Cosa fa',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'crea il container di lunga durata in cui `RUNNER=DOCKER_EXEC` esegue i passaggi',
    'starts it': 'lo avvia',
    'stops it': 'lo ferma',
    'removes it': 'lo rimuove',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'esegue un programma nell’immagine web come farebbe un passaggio di build, in `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Il valore predefinito, `RUNNER=DOCKER_RUN`, non ha bisogno di nessuno di questi: avvia un nuovo container dell’immagine fissata per ogni passaggio.',
};
