#include "probe.h"
#include <cstdio>
#include <stdexcept>

#if !defined(__FreeBSD__) || !defined(__x86_64__)
#error "Build this fixture only for FreeBSD x64"
#endif

int twice(int value) {
    if (value < 0 || value > 1000) throw std::out_of_range("expected 0 to 1000");
    return value * 2;
}

int main() {
    std::printf("FreeBSD x64: %d\n", twice(21));
}
