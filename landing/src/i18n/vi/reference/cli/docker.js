// The reference's "crossbind docker" page (src/reference/pages/cli/docker.js) in Vietnamese, keyed by its English.
export default {
    'crossbind docker-exec': 'crossbind docker-exec',
    'docker-exec': 'docker-exec',
    'Reuse a Docker container across builds in a workspace.':
        'Dùng lại một container Docker giữa các lần build trong workspace.',
    'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.':
        'Dùng lại một container Docker giữa các lần build trong workspace. Chọn runner bằng `CROSSBIND_RUNNER=docker-exec`.',
    'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.':
        'Lần build đầu tiên khởi động container và để nó sẵn sàng. Một container đã dừng có cùng tên có thể chặn lần build sau. Hãy xóa nó khi không có bản build nào đang chạy.',
    'Show the commands for reusable containers.': 'Hiển thị các lệnh cho container dùng lại được.',
    'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.':
        'Xóa các container thuộc workspace này. Việc này có thể làm gián đoạn một bản build đang chạy của dự án khác trong cùng workspace.',
};
