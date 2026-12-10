// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Japanese, keyed by its English.
export default {
    'crossbind runner': 'crossbind runner',
    runner: 'runner',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'ビルドランナーを起動、削除、またはひな形を作成します。そのバージョン、制限、プロトコル。',
    '`crossbind runner` starts a build runner in the local Docker, removes it, or writes a folder that deploys one. `RUNNER=REMOTE` sends builds to it.':
        '`crossbind runner` は、ローカルの Docker でビルドランナーを起動し、削除し、またはランナーをデプロイするフォルダーを書き出します。`RUNNER=REMOTE` はビルドをランナーに送ります。',
    Commands: 'コマンド',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'ローカルの Docker で `crossbind-local-runner-<role>` を起動し、ビルドをそこに向けるコマンドを表示します。',
    'Stops and removes that container.': 'そのコンテナーを停止して削除します。',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '`fly`、`cloudflare`、`cloudrun`、`azure` のいずれか向けのデプロイ用フォルダーを書き出し、新しいトークンとともにその手順を表示します。何も起動しません。',
    Options: 'オプション',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'ランナーが持つツールチェーン：`web`、`android`、`linux`、`windows` のいずれか。すべてのランナーのコマンドが受け付けます。',
    '`start`: the port it listens on.': '`start`：待ち受けるポート。',
    '8787 to 8790, by role': '役割に応じて 8787～8790',
    '`start`: the address it listens on.': '`start`：待ち受けるアドレス。',
    '`start`: the token builds send to it.': '`start`：ビルドが送るトークン。',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`、なければ新しいトークン',
    '`init`: the folder to write.': '`init`：書き出すフォルダー。',
    "`init` for `cloudflare` only: the container's vCPUs, 1 to 4, with the least memory Cloudflare allows them.":
        '`cloudflare` の `init` のみ：コンテナーの vCPU 数（1～4）。Cloudflare がその数に許可する最小のメモリが割り当てられます。',
    "Cloudflare's `standard-4` instance": 'Cloudflare の `standard-4` インスタンス',
    '`start` and `init`: a tool image the builds pin to leave out of the runner, as `rust`. The runner holds every other one, and both commands name the ones it holds.':
        '`start` と `init`：`rust` のように、ビルドが固定するツールイメージのうちランナーから除外するもの。ランナーはそれ以外のすべてを保持し、どちらのコマンドも保持するイメージを表示します。',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'ビルドがランナーを使う方法：[リモートビルド](/guide/remote-builds/#own-runner)。',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'ランナーは、それを起動または生成した crossbind が固定するイメージのダイジェストを提供します。crossbind が別のダイジェストを固定しているビルドは `toolchain mismatch: runner has <image>, build pins <image>` で停止します：crossbind を更新した後は、`runner delete` と `runner start` をやり直すか、`runner init` を再実行して再デプロイしてください。イメージはダイジェストで比較されるので、レジストリのミラーを通じて取得したランナーも、リリースのダイジェストを固定するビルドに対応します。',
    Limits: '制限',
    'A runner runs one step at a time; concurrent builds queue.': 'ランナーは一度に 1 つの手順しか実行せず、同時のビルドは順番待ちになります。',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        '手順の `make -jN` と `cmake --build -j N` は、ランナーのコア数と同じ数のジョブを実行します：ランナーは、クライアントが自身のマシンについて計算した数を置き換えます。Cloud Run では、コンテナーにはサービスが持つより多くのコアが見えます（4 vCPU で 9 コア）。',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'ランナーのディスクはキャッシュです。プラットフォームがコンテナーをイメージから新しく起動すると、次の手順は入力をもう一度アップロードします。Cloud Run はそのディスクをメモリ上に置くので、サービスの `--memory` に含まれます。',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'Cloudflare Workers は Free と Pro のプランで最大 100 MB のリクエスト本文を、Cloud Run は HTTP/1 のリクエストごとに 32 MiB を受け付けるので、大きなファイルは分割して送られ、接続が切れた後も再開されます。分割の仕組みができる前（プロトコル 1）にデプロイしたランナーはそのようなファイルを拒否します：ビルドはそのファイルを示して停止し、現在の crossbind でランナーを再デプロイすると解決します。結果には制限はありません。',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        '手順はすぐに応答し、ほかの手順の後ろで待っている間や出力なしで動いている間は 15 秒ごとにハートビートを送るので、プロキシは応答を開いたままにします。',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        '名前解決が一時的に失敗した場合のように、ランナーに届かなかったリクエストは、1 秒後と、その 2 秒後の最大 2 回、再送されます。接続が開いた後の失敗は、手順が開始している可能性があるので、ビルドを停止させます。',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'Cloudflare は Durable Object がアイドル状態のコンテナーを停止させ、コンテナー内の作業はアクティビティとみなされません。そのため、生成される Worker は、手順がストリーミングしている間はアラームで両方を動かし続け、最後の手順の 1 分後にコンテナーをスリープさせます。`wrangler deploy` の後の最初の起動は、イメージが行き渡るまで数分かかることがあるので、最初の手順は失敗することがあります。次の手順ではランナーが起動しています。',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'amd64 のランナー（Cloudflare、Fly、Cloud Run、Azure）でビルドした Rust のアーカイブは、arm64（Apple シリコンの Mac の Docker）でビルドしたものとバイト単位で異なります。クレートのメタデータのハッシュには、コンパイルしたマシンが含まれるからです。C と C++ の出力はバイト単位で一致します。',
    'Protocol (v2)': 'プロトコル（v2）',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        '`/v1/health` 以外のすべてのルートには `authorization: Bearer <token>` が必要です。',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        '`GET /v1/health` は `{ ok, protocol, role, image }` を返します。',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        '`POST /v1/missing` は `{ hashes }` を受け取り、ランナーにないハッシュである `{ missing }` を返します。',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        '`POST /v1/blobs` は base64 の `{ sha256, data }` の JSON Lines を受け取り、保存した数である `{ stored }` を返します。',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        '`PUT /v1/blobs/<sha256>` は 1 つのファイルのバイトを受け取るか、`content-range: bytes <start>-<end>/<total>` と `x-crossbind-upload: <id>` とともにファイルの次の部分を受け取ります（v2）。ファイルがそろった時点で、またはランナーがすでに保持するファイルであればすぐに `{ stored }` を返します。前の部分の後では `202 { received }` を、アップロードの現在位置から始まらない部分には `409 { received }` を返します。',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": '`GET /v1/blobs/<sha256>` はファイルのバイトを返します。',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        '`POST /v1/exec` は `{ role, image, rules, mounts, cwd, argv, env }` を受け取ります。各マウントは、ルート、出力のルート、マニフェスト、フォルダー、存在するストアの単位を挙げます。応答は JSON Lines で、`stdout`、`stderr`、`heartbeat`、`file`（8 MB までの出力はインライン）、そして `{ exit, outputs, removed }` です。',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'サーバーは `core/crossbind/src/runner/` で、Node.js の組み込みモジュールだけを使うので、すべての crossbind イメージに含まれる Node.js で実行できます。',
};
