// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Chinese (China), keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        '请为 `CROSSBIND_REMOTE_URL` 使用 HTTPS。只有 `localhost`、`127.0.0.1` 和 `[::1]` 允许使用 HTTP。',
    'Remote builds': '远程构建',
    'Run toolchain commands on crossbind cloud or on a server you operate.': '在 crossbind cloud 或你自己运营的服务器上运行工具链命令。',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        '在 crossbind cloud 或你自己运营的服务器上运行工具链命令。crossbind cloud 每个账号每月包含 60 分钟构建时间。在环境变量或[本机设置](/reference/cli/config/)中选择运行器。',
    'Where compilation runs': '编译在哪里运行',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        '默认由 Docker 运行容器步骤。使用 Xcode 的 macOS 和 iOS 步骤仍在你的 Mac 上运行。运行器改变的是工具运行的位置，项目的输出仍在通常的文件夹中。',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        '在 CI 中用 `CROSSBIND_CLOUD_TOKEN` 提供云令牌，并把它保存在作业的 secret 设置中。',
    'Your own server': '你自己的服务器',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        '保存启动时生成的令牌。对于托管服务，[crossbind remote init](/reference/cli/runner/) 会写出部署文件。把 `CROSSBIND_REMOTE_URL` 设为服务器地址，把 `CROSSBIND_REMOTE_TOKEN` 设为它的令牌。有多台服务器时，按相同顺序提供以逗号分隔的地址和令牌。每台服务器使用各自的令牌。',
    'Reuse a local container': '复用本地容器',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) 会复用工作空间中的容器。删除它也会中断当前正在使用它的其他项目。',
    'What travels': '传输的内容',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        '远程构建会发送其各步骤读取的内容：在工作空间内，是项目及其依赖的源码、头文件、构建和输出文件夹，以及包含命令所指定的每个文件的包；在工作空间外，是链接进来的每个完整的包。JavaScript 和 TypeScript 文件、`node_modules`、`.git`，以及 `.env`、`.npmrc`、`.netrc` 等凭据文件会留在本机。请把其他私密文件放在这些文件夹之外，并使用你信任的运行器。',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        '镜像版本、并发和文件传输见[运行器的限制](/reference/cli/runner/#limits)。',
};
