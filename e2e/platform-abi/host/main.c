#include "probe.h"
#include <dlfcn.h>
#include <stdio.h>
#include <string.h>

// Keep the checks active in a release executable.
#define CHECK(expr) do { if (!(expr)) { fprintf(stderr, "Failed: %s\n", #expr); return 1; } } while (0)

int main(int argc, char **argv) {
    CHECK(argc == 2);
    void *library = dlopen(argv[1], RTLD_NOW | RTLD_LOCAL);
    if (!library) {
        fprintf(stderr, "%s\n", dlerror());
        return 1;
    }
    __typeof__(&probe_add) add = dlsym(library, "probe_add");
    __typeof__(&probe_copy) copy = dlsym(library, "probe_copy");
    __typeof__(&probe_free) release = dlsym(library, "probe_free");
    CHECK(add && copy && release);
    CHECK(add(-5, 47) == 42);
    CHECK(add(INT32_MAX, 1) == INT64_C(2147483648));

    Buffer slot = {0};
    const uint8_t expected[] = "İzmir\0🌊";
    const size_t len = sizeof(expected) - 1;
    CHECK(copy(expected, len, NULL) == INVALID);
    CHECK(copy(NULL, len, &slot) == INVALID);
    CHECK(copy(expected, SIZE_MAX, &slot) == INVALID);
    CHECK(copy(NULL, 0, &slot) == OK);
    CHECK(!slot.data && !slot.len);
    for (int i = 0; i < 2; ++i) {
        uint8_t input[sizeof(expected)];
        memcpy(input, expected, len);
        CHECK(copy(input, len, &slot) == OK);
        memset(input, 0, len);
        CHECK(copy(expected, len, &slot) == INVALID);
        CHECK(slot.data && slot.len == len && memcmp(slot.data, expected, len) == 0);
        Buffer second = {0};
        CHECK(copy(slot.data, slot.len, &second) == OK);
        CHECK(second.data && second.data != slot.data && second.len == len);
        release(&slot);
        CHECK(!slot.data && !slot.len);
        release(&slot);
        CHECK(memcmp(second.data, expected, len) == 0);
        release(&second);
    }
    release(NULL);
    CHECK(dlclose(library) == 0);
    return 0;
}
