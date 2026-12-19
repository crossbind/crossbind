// c++ -std=c++20 -pthread frame_spare.test.cpp -o /tmp/frame-spare && /tmp/frame-spare
#include "../../../../extensions/app/cpp/src/android/frame_spare.h"

#include <cassert>
#include <thread>

int main() {
    using namespace std::chrono;
    using crossbind::app::FrameSpare;
    using Bytes = std::vector<std::uint8_t>;
    FrameSpare frames;
    constexpr auto size = FrameSpare::maximum;
    constexpr auto budget = 4 * size;
    // Keep the test independent of elapsed wall time while the threads start.
    const auto start = steady_clock::now() + minutes(1);
    const auto next = start + milliseconds(1);
    const auto expiry = start + FrameSpare::lifetime;
    Bytes input(size, 0xab);
    auto *original = input.data();
    assert(!frames.observe(FrameSpare::minimum - 1, start));
    assert(!frames.observe(size + 1, start));
    assert(frames.observe(size, start));
    frames.offer(input, budget);
    assert(input.data() == original);
    frames.observe(size, next);
    frames.offer(input, budget - 1);
    assert(input.data() == original);
    Bytes oversized(size + 1, 0);
    oversized.resize(size);
    frames.offer(oversized, budget * 2);
    assert(oversized.size() == size);
    frames.offer(input, budget);
    assert(input.empty());
    Bytes another(size, 0xcd);
    frames.offer(another, budget);
    assert(another.size() == size);
    assert(frames.take(size - 1, next).empty());
    frames.expire(expiry);

    Bytes a, b;
    std::thread first([&] { a = frames.take(size, expiry); });
    std::thread second([&] { b = frames.take(size, expiry); });
    first.join();
    second.join();
    assert(a.empty() != b.empty());
    auto &taken = a.empty() ? b : a;
    assert(taken.data() == original && taken.size() == size);
    assert(std::all_of(taken.begin(), taken.end(), [](auto byte) { return byte == 0; }));

    frames.offer(taken, budget);
    assert(frames.take(size, next + FrameSpare::lifetime).empty());
    frames.expire(next + FrameSpare::lifetime);
    assert(frames.take(size, next).empty());
    frames.observe(size, start);
    frames.observe(size, next);
    frames.offer(another, budget);
    assert(another.empty());
    frames.clear();
    assert(frames.take(size, next).empty());

    frames.observe(size, start);
    frames.observe(FrameSpare::minimum, next);
    Bytes small(FrameSpare::minimum, 1);
    frames.offer(small, budget);
    assert(!small.empty());
}
