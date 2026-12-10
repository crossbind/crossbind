// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Indonesian, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'Mengelola kontainer toolchain berumur panjang tempat RUNNER=DOCKER_EXEC menjalankan langkah-langkah build.',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` mengelola kontainer toolchain tempat `RUNNER=DOCKER_EXEC` menjalankan langkah-langkah build.',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Satu kontainer per image toolchain dan proyek. `[image]` bernilai `web` (default), `android`, `android-app`, `linux`, atau `windows`.',
    Command: 'Perintah',
    Does: 'Kegunaan',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'membuat kontainer berumur panjang tempat `RUNNER=DOCKER_EXEC` menjalankan langkah build',
    'starts it': 'memulainya',
    'stops it': 'menghentikannya',
    'removes it': 'menghapusnya',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'menjalankan satu program di image web seperti yang dilakukan langkah build, di `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Nilai default, `RUNNER=DOCKER_RUN`, tidak memerlukan semua ini: nilai ini memulai kontainer baru dari image dengan versi terkunci untuk setiap langkah.',
};
