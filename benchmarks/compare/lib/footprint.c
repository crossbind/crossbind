// Prints when the system started an app's process, in milliseconds since 1970, and the memory the app takes in bytes: the
// physical footprint Activity Monitor shows, summed over every process macOS holds the app responsible for. The processes
// of a system web view are the system's children, not the app's, so only this record ties them to it.
// Usage: footprint <pid>
#include <libproc.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/resource.h>

pid_t responsibility_get_pid_responsible_for_pid(pid_t pid);

static int add(pid_t pid, unsigned long long *bytes) {
    struct rusage_info_v4 usage;
    if (proc_pid_rusage(pid, RUSAGE_INFO_V4, (rusage_info_t *)&usage) != 0) return 0;
    *bytes += usage.ri_phys_footprint;
    return 1;
}

int main(int argc, char **argv) {
    const pid_t app = argc == 2 ? atoi(argv[1]) : 0;
    struct proc_bsdinfo info;
    unsigned long long bytes = 0;
    if (app <= 0 || proc_pidinfo(app, PROC_PIDTBSDINFO, 0, &info, sizeof(info)) != sizeof(info) || !add(app, &bytes)) {
        fprintf(stderr, "footprint: no such app\n");
        return 1;
    }
    static pid_t pids[65536];
    const int count = proc_listallpids(pids, sizeof(pids));
    for (int i = 0; i < count; i++) {
        if (pids[i] == app || responsibility_get_pid_responsible_for_pid(pids[i]) != app) continue;
        if (!add(pids[i], &bytes)) {
            fprintf(stderr, "footprint: %d is the app's, but its memory cannot be read\n", pids[i]);
            return 1;
        }
    }
    printf("%.0f %llu\n", info.pbi_start_tvsec * 1e3 + info.pbi_start_tvusec / 1e3, bytes);
    return 0;
}
