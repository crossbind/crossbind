#pragma once

#include <algorithm>
#include <chrono>
#include <cstdint>
#include <mutex>
#include <vector>

namespace crossbind::app {

// One cleared job input may become the next Android port frame in a burst.
// Only the last owner can return it. JNI always overwrites the entire range.
class FrameSpare {
    using Bytes = std::vector<std::uint8_t>;
    using Clock = std::chrono::steady_clock;
    std::mutex mutex_;
    Bytes spare_;
    std::size_t previous_ = 0;
    bool repeated_ = false;
    Clock::time_point until_{};

public:
    static constexpr std::size_t minimum = 4 * 1024 * 1024;
    static constexpr std::size_t maximum = 8 * 1024 * 1024;
    static constexpr auto lifetime = std::chrono::milliseconds(100);

    // Only a second frame of the same size within the window enables retention.
    bool observe(std::size_t size, Clock::time_point now = Clock::now()) {
        if (size < minimum || size > maximum) return false;
        std::lock_guard lock(mutex_);
        repeated_ = previous_ == size && now < until_;
        if (!repeated_) Bytes().swap(spare_);
        previous_ = size;
        until_ = now + lifetime;
        return true;
    }

    Bytes take(std::size_t size, Clock::time_point now = Clock::now()) {
        Bytes bytes;
        if (size < minimum || size > maximum) return bytes;
        std::lock_guard lock(mutex_);
        if (size == spare_.size() && now < until_) bytes.swap(spare_);
        return bytes;
    }

    void offer(Bytes &bytes, std::size_t budget) {
        if (bytes.size() < minimum || bytes.capacity() > maximum || bytes.capacity() > budget / 4) return;
        std::unique_lock lock(mutex_, std::try_to_lock);
        if (!lock || !repeated_ || !spare_.empty() || bytes.size() != previous_ || Clock::now() >= until_) return;
        std::fill(bytes.begin(), bytes.end(), 0);
        spare_.swap(bytes);
    }

    void clear() { expire(Clock::time_point::max()); }

    // Old timers must not discard a more recent burst. Pressure drops it immediately.
    void expire(Clock::time_point now = Clock::now()) {
        std::lock_guard lock(mutex_);
        if (now < until_) return;
        previous_ = 0;
        repeated_ = false;
        Bytes().swap(spare_);
    }
};

inline FrameSpare frameSpare;

}  // namespace crossbind::app
