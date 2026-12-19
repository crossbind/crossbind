// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Japanese, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.': 'ワークスペース内のビルド間で Docker コンテナーを再利用します。',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'ワークスペース内のビルド間で Docker コンテナーを再利用します。ランナーは `CROSSBIND_RUNNER=docker-exec` で選択します。',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        '最初のビルドがコンテナーを起動し、使える状態のまま残します。同じ名前の停止したコンテナーがあると、後のビルドが妨げられることがあります。ビルドが実行されていないときに削除してください。',
    'Show the commands for reusable containers.': '再利用できるコンテナー用のコマンドを表示します。',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'このワークスペースが所有するコンテナーを削除します。同じワークスペースにある別のプロジェクトの実行中のビルドが中断されることがあります。',
};
