#pragma once
#include <dlfcn.h>
#include <malloc.h>
#include <optional>

// The Linux app can be built with a sysroot older than glibc 2.33. Resolve
// the wider counters only when the running libc has them. The legacy signed
// int returned by mallinfo can wrap, even on a 64-bit host.
#if !__GLIBC_PREREQ(2, 33)
struct mallinfo2 {
    size_t arena, ordblks, smblks, hblks, hblkhd, usmblks, fsmblks, uordblks, fordblks, keepcost;
};
#endif

inline std::optional<size_t> glibcInUse() {
    using Read = struct mallinfo2 (*)();
    static const auto read = reinterpret_cast<Read>(dlsym(RTLD_DEFAULT, "mallinfo2"));
    if (!read) return std::nullopt;
    return read().uordblks;
}
