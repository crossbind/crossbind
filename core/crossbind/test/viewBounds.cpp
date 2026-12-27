#include <crossbind/view_bounds.h>
#include <cassert>
#include <cstring>

using namespace crossbind;

template<class Operation>
void rejects(Operation op) {
    try { op(); } catch (const std::range_error&) { return; }
    assert(false);
}

int main() {
    uint8_t buffer[16] = {};
    const double input = 42.0;
    double output = 0.0;
    const size_t offset = viewSize(8.0);
    const size_t bytes = viewBytes(1, sizeof(double));
    checkViewRange(sizeof(buffer), offset, bytes, bytes);
    std::memcpy(buffer + offset, &input, bytes);
    std::memcpy(&output, buffer + offset, bytes);
    assert(output == input);
    checkViewRange(0, 0, 0, 0);
    checkViewRange(16, 16, 0, 0);
    checkViewRange(16, 0, 16, 16);
    rejects([] { checkViewRange(16, 17, 0, 0); });
    rejects([] { checkViewRange(16, 8, 9, 8); });
    rejects([] { checkViewRange(16, 8, 4, 8); });
    rejects([] { checkViewRange(16, SIZE_MAX, 1, 1); });
    rejects([] { viewBytes(SIZE_MAX / sizeof(double) + 1, sizeof(double)); });
    rejects([] { viewSize(-1); });
    rejects([] { viewSize(0.5); });
    rejects([] { viewSize(NAN); });
    rejects([] { viewSize(INFINITY); });
    rejects([] { viewSize(0x1p64); });
}
