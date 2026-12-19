#include "src/native/bench.h"
#include <algorithm>
#include <iostream>
#include <vector>

// Volatile function pointers keep the calls in the optimized executable.
// The indirect call and checksum are included in the baseline.
template<class F>
void measure(const std::string &name, int batch, F fn, unsigned int expected) {
    std::vector<double> samples;
    for (int i = -2; i < 21; ++i) {
        unsigned int checksum = 0;
        auto begin = std::chrono::steady_clock::now();
        for (int j = 0; j < batch; ++j) checksum += fn(j);
        auto end = std::chrono::steady_clock::now();
        if (checksum != expected) throw std::runtime_error(name);
        if (i >= 0) samples.push_back(std::chrono::duration<double, std::micro>(end - begin).count() / batch);
    }
    std::cout << name;
    for (double duration : samples) std::cout << ',' << duration;
    std::cout << '\n';
}

int main() {
    auto volatile noop = &benchNoop;
    auto volatile add = &benchAdd;
    auto volatile sum = &benchSum;
    const unsigned int batch = 65536;
    measure("noop", batch, [&](int) { noop(); return 0; }, 0);
    measure("add", batch, [&](int i) { return add(i, 2); }, (batch / 2) * (batch + 3));
    for (int n : {64, 16384, 1048576}) {
        const std::vector<unsigned char> bytes(n, 17);
        int repeats = std::min(65536, 16777216 / n);
        measure("sum-" + std::to_string(n), repeats, [&](int) { return sum(bytes.data(), n); }, 17 * n * repeats);
    }
}
