#pragma once

#include "math.hpp"

#include <array>
#include <cstdint>
#include <vector>

namespace lab {

// The level as it happened, for the model on the table: every piece and bullet, 36 times a second.
class Replay {
public:
    static constexpr int BULLETS = 16;

    void start(int pieces);
    // sceneSeconds stands still with time; realSeconds keeps the player's own moves in frozen time, sped up.
    void record(float sceneSeconds, float realSeconds, bool hasMotion, const float* pieces, const std::vector<Pose>& bullets);
    float seconds() const { return static_cast<float>(frames()) / RATE; }
    // As World::writePieces() writes them.
    void write(float second, float* out) const;
    std::vector<Pose> bullets(float second) const;

private:
    static constexpr int RATE = 36;
    static constexpr int LONGEST = RATE * 24;
    using Packed = std::array<int16_t, 7>;

    int frames() const { return stride_ ? static_cast<int>(packed_.size()) / stride_ : 0; }
    Pose at(int slot, float second) const;

    int pieces_ = 0, stride_ = 0;
    float sinceScene_ = 0, sinceReal_ = 0;
    std::vector<Packed> packed_;
    std::vector<int> bulletCounts_;
};

} // namespace lab
