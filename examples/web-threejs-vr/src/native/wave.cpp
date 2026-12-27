#include "wave.h"
#include <cmath>

double Wave::height(double x, double time, double source, double age) {
    constexpr double pi = 3.141592653589793;
    const double drift = 0.24 * std::sin(7 * x + time) + 0.09 * std::sin(13 * x - 1.6 * time);
    if (age < 0 || age > 8) return drift;

    // A plucked string with fixed ends, approximated by its first twelve normal modes.
    // Sample by elapsed time so a dropped frame doesn't change the wave's speed.
    double displacement = 0;
    for (int n = 1; n <= 12; ++n) {
        const double k = pi * n;
        displacement += std::sin(k * x) * std::sin(k * source) * std::cos(k * age) / (n * n);
    }
    return drift + 0.48 * displacement * std::exp(-0.85 * age);
}
