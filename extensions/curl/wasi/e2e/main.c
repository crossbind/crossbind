/* Fetch CURL_E2E_URL (a local server the runner starts) and assert the body marker, the protocols the other
 * platforms have, and that curl_multi_wakeup ends a waiting curl_multi_poll. */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>

#include <curl/curl.h>

#define POLL_TIMEOUT_MS 10000
#define WOKEN_WITHIN_MS 2000

static char body[4096];
static size_t bodyLen = 0;

static const char *const otherPlatformProtocols[] = {
    "dict", "file", "ftp", "ftps", "gopher", "imap", "mqtt", "pop3", "rtsp", "smtp", "telnet", "tftp", "ws", "wss",
};

static int has_protocol(const char *name) {
    for (const char *const *p = curl_version_info(CURLVERSION_NOW)->protocols; *p; p += 1) {
        if (strcmp(*p, name) == 0) {
            return 1;
        }
    }
    return 0;
}

static long elapsed_ms(const struct timespec *from) {
    struct timespec now;
    clock_gettime(CLOCK_MONOTONIC, &now);
    return (now.tv_sec - from->tv_sec) * 1000 + (now.tv_nsec - from->tv_nsec) / 1000000;
}

/* A wakeup sent before the poll must end it at once instead of after its timeout. */
static int wakeup_ends_poll(void) {
    CURLM *m = curl_multi_init();
    struct timespec start;
    int ok = m != NULL && curl_multi_wakeup(m) == CURLM_OK;

    clock_gettime(CLOCK_MONOTONIC, &start);
    ok = ok && curl_multi_poll(m, NULL, 0, POLL_TIMEOUT_MS, NULL) == CURLM_OK && elapsed_ms(&start) < WOKEN_WITHIN_MS;
    curl_multi_cleanup(m);
    return ok;
}

static size_t sink(char *data, size_t size, size_t nmemb, void *userdata) {
    (void)userdata;
    size_t n = size * nmemb;
    size_t room = sizeof body - bodyLen - 1;
    if (n > room) {
        n = room;
    }
    memcpy(body + bodyLen, data, n);
    bodyLen += n;
    body[bodyLen] = '\0';
    return size * nmemb;
}

int main(void) {
    const char *url = getenv("CURL_E2E_URL");
    if (!url) {
        fprintf(stderr, "FAIL: CURL_E2E_URL not set\n");
        return 1;
    }
    if (curl_global_init(CURL_GLOBAL_DEFAULT) != CURLE_OK) {
        fprintf(stderr, "FAIL: curl_global_init errored\n");
        return 1;
    }
    CURL *h = curl_easy_init();
    if (!h) {
        fprintf(stderr, "FAIL: curl_easy_init errored\n");
        return 1;
    }
    curl_easy_setopt(h, CURLOPT_URL, url);
    curl_easy_setopt(h, CURLOPT_WRITEFUNCTION, sink);
    CURLcode rc = curl_easy_perform(h);
    if (rc != CURLE_OK) {
        fprintf(stderr, "FAIL: perform: %s\n", curl_easy_strerror(rc));
        return 1;
    }
    curl_easy_cleanup(h);

    if (!strstr(body, "crossbind-curl-wasi-e2e-ok")) {
        fprintf(stderr, "FAIL: body marker missing (%s)\n", body);
        return 1;
    }
    for (size_t i = 0; i < sizeof otherPlatformProtocols / sizeof *otherPlatformProtocols; i += 1) {
        if (!has_protocol(otherPlatformProtocols[i])) {
            fprintf(stderr, "FAIL: no %s, which the other platforms have\n", otherPlatformProtocols[i]);
            return 1;
        }
    }
    if (!wakeup_ends_poll()) {
        fprintf(stderr, "FAIL: curl_multi_wakeup does not end curl_multi_poll\n");
        return 1;
    }
    curl_global_cleanup();

    printf("libcurl %s: PASS (fetched %zu B over http; dict to wss as elsewhere; multi wakeup)\n",
           curl_version_info(CURLVERSION_NOW)->version, bodyLen);
    return 0;
}

/* wasmtime (46/47) traps in mid-connect getsockname/getpeername; zeroed shadows keep transfers alive - drop when the runtime catches up. */
#include <netinet/in.h>
#include <sys/socket.h>

static int zeroed_inet(struct sockaddr *addr, socklen_t *len) {
    struct sockaddr_in a;
    memset(&a, 0, sizeof a);
    a.sin_family = AF_INET;
    socklen_t n = *len < (socklen_t)sizeof a ? *len : (socklen_t)sizeof a;
    memcpy(addr, &a, n);
    *len = (socklen_t)sizeof a;
    return 0;
}

int getsockname(int fd, struct sockaddr *addr, socklen_t *len) {
    (void)fd;
    return zeroed_inet(addr, len);
}

int getpeername(int fd, struct sockaddr *addr, socklen_t *len) {
    (void)fd;
    return zeroed_inet(addr, len);
}
