// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Japanese, keyed by its English.
export default {
    'crossbind docker': 'crossbind docker',
    docker: 'docker',
    'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.':
        'RUNNER=DOCKER_EXEC が手順を実行する、長時間動作するツールチェーンのコンテナーを管理します。',
    '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.':
        '`crossbind docker` は、`RUNNER=DOCKER_EXEC` がビルドの手順を実行するツールチェーンのコンテナーを管理します。',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'ツールチェーンのイメージとプロジェクトごとに 1 つのコンテナー。`[image]` は `web`（既定）、`android`、`android-app`、`linux`、`windows` のいずれかです。',
    Command: 'コマンド',
    Does: '内容',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        '`RUNNER=DOCKER_EXEC` が手順を実行する、長期間動くコンテナーを作成する',
    'starts it': '起動する',
    'stops it': '停止する',
    'removes it': '削除する',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'ビルドの手順と同じように、web のイメージの中でプログラムを 1 つ `.crossbind/build` で実行する',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '既定の `RUNNER=DOCKER_RUN` では、どれも必要ありません：手順ごとに、固定したイメージの新しいコンテナーを起動します。',
};
