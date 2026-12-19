// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in French, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        'Réutilisez un conteneur Docker d’un build à l’autre dans un espace de travail.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'Réutilisez un conteneur Docker d’un build à l’autre dans un espace de travail. Sélectionnez le runner avec `CROSSBIND_RUNNER=docker-exec`.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        'Le premier build démarre le conteneur et le laisse disponible. Un conteneur arrêté portant le même nom peut bloquer un build ultérieur. Supprimez-le quand aucun build n’est en cours.',
    'Show the commands for reusable containers.': 'Affiche les commandes des conteneurs réutilisables.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'Supprime les conteneurs de cet espace de travail. Cela peut interrompre un build en cours d’un autre projet du même espace de travail.',
};
