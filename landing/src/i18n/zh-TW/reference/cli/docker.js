// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.': '在工作區中的多次建置之間重複使用一個 Docker 容器。',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        '在工作區中的多次建置之間重複使用一個 Docker 容器。用 `CROSSBIND_RUNNER=docker-exec` 選擇該執行器。',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        '第一次建置會啟動容器並讓它保持可用。同名的已停止容器可能會妨礙之後的建置。請在沒有建置執行時刪除它。',
    'Show the commands for reusable containers.': '顯示可重複使用容器的指令。',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        '刪除屬於這個工作區的容器。這可能會中斷同一工作區中另一個專案正在執行的建置。',
};
