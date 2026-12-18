// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Turkish, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        "Bir workspace'teki derlemelerde aynı Docker container'ını yeniden kullanın.",
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        "Bir workspace'teki derlemelerde aynı Docker container'ını yeniden kullanın. Çalıştırıcıyı (runner) `CROSSBIND_RUNNER=docker-exec` ile seçin.",
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        "İlk derleme container'ı başlatır ve açık bırakır. Aynı adı taşıyan durdurulmuş bir container sonraki bir derlemeyi engelleyebilir. Hiçbir derleme çalışmıyorken onu kaldırın.",
    'Show the commands for reusable containers.': "Yeniden kullanılabilen container'ların komutlarını gösterir.",
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        "Bu workspace'e ait container'ları kaldırır. Bu, aynı workspace'teki başka bir projede çalışan bir derlemeyi yarıda kesebilir.",
};
