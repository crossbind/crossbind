// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Remote builds': '遠端建置',
    'Run toolchain commands on crossbind cloud or on a server you operate.': '在 crossbind cloud 或你自己營運的伺服器上執行工具鏈指令。',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        '在 crossbind cloud 或你自己營運的伺服器上執行工具鏈指令。crossbind cloud 每個帳戶每月包含 60 分鐘建置時間。在環境變數或[本機設定](/reference/cli/config/)中選擇執行器。',
    'Where compilation runs': '編譯在哪裡執行',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        '預設由 Docker 執行容器步驟。使用 Xcode 的 macOS 和 iOS 步驟仍在你的 Mac 上執行。執行器改變的是工具執行的位置，專案的輸出仍在平常的資料夾中。',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        '在 CI 中用 `CROSSBIND_CLOUD_TOKEN` 提供雲端權杖，並把它存放在作業的 secret 設定中。',
    'Your own server': '你自己的伺服器',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        '保留啟動時產生的權杖。對於託管服務，[crossbind remote init](/reference/cli/runner/) 會寫出部署檔案。把 `CROSSBIND_REMOTE_URL` 設為伺服器位址，把 `CROSSBIND_REMOTE_TOKEN` 設為它的權杖。有多台伺服器時，依相同順序提供以逗號分隔的位址和權杖。每台伺服器使用各自的權杖。',
    'Reuse a local container': '重複使用本機容器',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        '[docker-exec](/reference/cli/docker/) 會重複使用工作區中的容器。刪除它也會中斷目前正在使用它的其他專案。',
    'What travels': '傳輸的內容',
    'A remote build sends the files needed by the step, including the packages it uses. Keep private keys outside the project and use a runner you trust.':
        '遠端建置會傳送該步驟需要的檔案，包括它使用的套件。請把私密金鑰放在專案之外，並使用你信任的執行器。',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        '映像檔版本、並行和檔案傳輸請參閱[執行器的限制](/reference/cli/runner/#limits)。',
};
