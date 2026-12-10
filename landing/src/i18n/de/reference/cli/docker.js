// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in German, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Verwaltet die langlebigen Toolchain-Container, in denen RUNNER=DOCKER_EXEC Schritte ausführt.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` verwaltet die Toolchain-Container, in denen `RUNNER=DOCKER_EXEC` Build-Schritte ausführt.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Ein Container je Toolchain-Image und Projekt. `[image]` ist `web` (der Standard), `android`, `android-app`, `linux` oder `windows`.',
    Command: 'Befehl',
    Does: 'Funktion',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'erstellt den langlebigen Container, in dem `RUNNER=DOCKER_EXEC` Schritte ausführt',
    'starts it': 'startet ihn',
    'stops it': 'stoppt ihn',
    'removes it': 'entfernt ihn',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'führt ein Programm im Web-Image so aus, wie es ein Build-Schritt täte, in `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Der Standard, `RUNNER=DOCKER_RUN`, braucht nichts davon: Er startet für jeden Schritt einen neuen Container des festgelegten Images.',
};
