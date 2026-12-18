// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in German, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        'Verwende einen Docker-Container in einem Workspace über Builds hinweg wieder.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'Verwende einen Docker-Container in einem Workspace über Builds hinweg wieder. Wähle den Runner mit `CROSSBIND_RUNNER=docker-exec`.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        'Der erste Build startet den Container und lässt ihn verfügbar. Ein gestoppter Container mit demselben Namen kann einen späteren Build blockieren. Entferne ihn, wenn keine Builds laufen.',
    'Show the commands for reusable containers.': 'Zeigt die Befehle für wiederverwendbare Container.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'Entfernt die Container dieses Workspace. Das kann einen laufenden Build eines anderen Projekts im selben Workspace unterbrechen.',
};
