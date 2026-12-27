#include "../src/native/wave.h"
#include <cassert>
#include <cmath>

int main() {
    const auto delta = [](double x, double source, double age) {
        return Wave::height(x, 0, source, age) - Wave::height(x, 0, source, -1);
    };
    // Fixed ends and a symmetric response to a pluck in the centre.
    assert(std::abs(delta(0, 0.35, 0.3)) < 1e-12);
    assert(std::abs(delta(1, 0.35, 0.3)) < 1e-12);
    assert(std::abs(delta(0.2, 0.5, 0.1) - delta(0.8, 0.5, 0.1)) < 1e-12);
    assert(delta(0.5, 0.5, 0) > 0.5);
    assert(delta(0.5, 0.5, 1) < 0);
    assert(delta(0.5, 0.5, 9) == 0);
}
