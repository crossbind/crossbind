#pragma once

#include "math.hpp"

#include <span>
#include <vector>

namespace lab {

// Chips too small to matter to the physics engine: they fall, bounce off the room and stop. They never touch each other.
class Crumbs {
public:
    struct Room {
        Vec3 low, high;
    };

    Crumbs(int capacity, Room room);

    void clear();
    void setLimit(int limit);
    void emit(Vec3 from, Vec3 velocity, int count, float spread, float speed);
    // Time that has passed in the scene: 0 while it stands still.
    void advance(float time);
    // A hand moves the chips it passes through, also while time stands still.
    void push(Vec3 hand, float radius);
    // Four floats for each chip: its place, and its spin angle or -1 where there is none.
    void write(float* out) const;
    int capacity() const { return static_cast<int>(chips_.size()); }
    int alive() const { return alive_; }

private:
    struct Chip {
        Vec3 position, velocity;
        float angle = -1, spin = 0;
        bool isResting = false;
    };
    std::vector<Chip> chips_;
    Room room_;
    Random random_{77};
    int next_ = 0, alive_ = 0, limit_;
};

} // namespace lab
