// Prints when the system started an app, in milliseconds since 1970, the memory the app takes in bytes, and the processes
// that run from its bundle, the app's own first. The memory is the physical footprint Activity Monitor shows, summed over
// every process macOS holds the app responsible for: the processes of a system web view are the system's children, not
// the app's, so only this record ties them to it.
// Usage: footprint <path of the .app>
#include <libproc.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/resource.h>

pid_t responsibility_get_pid_responsible_for_pid(pid_t pid);

static int runs_from(const char *app, pid_t pid) {
    char program[PROC_PIDPATHINFO_MAXSIZE];
    const size_t length = strlen(app);
    return proc_pidpath(pid, program, sizeof(program)) > 0 && strncmp(program, app, length) == 0 && program[length] == '/';
}

int main(int argc, char **argv) {
    static pid_t pids[65536];
    char path[PATH_MAX];
    const int count = argc == 2 && realpath(argv[1], path) ? proc_listallpids(pids, sizeof(pids)) : 0;
    pid_t app = 0;
    for (int i = 0; i < count; i++) {
        if (!runs_from(path, pids[i]) || responsibility_get_pid_responsible_for_pid(pids[i]) != pids[i]) continue;
        if (app) {
            fprintf(stderr, "footprint: %s runs twice\n", path);
            return 1;
        }
        app = pids[i];
    }
    struct proc_bsdinfo info;
    if (!app || proc_pidinfo(app, PROC_PIDTBSDINFO, 0, &info, sizeof(info)) != sizeof(info)) {
        fprintf(stderr, "footprint: no such app runs\n");
        return 1;
    }
    unsigned long long bytes = 0;
    for (int i = 0; i < count; i++) {
        struct rusage_info_v4 usage;
        if (responsibility_get_pid_responsible_for_pid(pids[i]) != app) continue;
        if (proc_pid_rusage(pids[i], RUSAGE_INFO_V4, (rusage_info_t *)&usage) != 0) {
            fprintf(stderr, "footprint: %d is the app's, but its memory cannot be read\n", pids[i]);
            return 1;
        }
        bytes += usage.ri_phys_footprint;
    }
    printf("%.0f %llu %d", info.pbi_start_tvsec * 1e3 + info.pbi_start_tvusec / 1e3, bytes, app);
    for (int i = 0; i < count; i++) {
        if (pids[i] != app && runs_from(path, pids[i])) printf(" %d", pids[i]);
    }
    printf("\n");
    return 0;
}
