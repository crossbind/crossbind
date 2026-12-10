// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Turkish, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        "RUNNER=DOCKER_EXEC'in adımları içinde çalıştırdığı uzun ömürlü araç zinciri container'larını yönetir.",
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        "`crossbind docker`, `RUNNER=DOCKER_EXEC` ayarının derleme adımlarını içinde çalıştırdığı araç zinciri container'larını yönetir.",
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Her araç zinciri imajı ve proje için bir container. `[image]` değeri `web` (varsayılan), `android`, `android-app`, `linux` ya da `windows` olur.',
    Command: 'Komut',
    Does: 'Ne yapar',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        "`RUNNER=DOCKER_EXEC` ayarının adımları içinde çalıştırdığı uzun ömürlü container'ı oluşturur",
    'starts it': 'onu başlatır',
    'stops it': 'onu durdurur',
    'removes it': 'onu kaldırır',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'web imajında bir programı, bir derleme adımının yapacağı gibi `.crossbind/build` içinde çalıştırır',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Varsayılan olan `RUNNER=DOCKER_RUN` bunların hiçbirine ihtiyaç duymaz: her adım için sabitlenmiş imajdan yeni bir container başlatır.',
};
