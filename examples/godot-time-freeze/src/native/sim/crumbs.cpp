#include "crumbs.hpp"

#include <algorithm>

namespace lab {
namespace {

constexpr float GRAVITY = 9.81f;
constexpr float DRAG = 0.35f;
constexpr float BOUNCE = 0.28f;
constexpr float SLIDE = 0.55f;
constexpr float REST_SPEED = 0.35f;
constexpr float TURN = 6.2831853f;

} // namespace

Crumbs::Crumbs(int capacity, Room room) : chips_(capacity), room_(room), limit_(capacity) {}

void Crumbs::clear() {
    std::fill(chips_.begin(), chips_.end(), Chip{});
    random_ = Random{77};
    next_ = alive_ = 0;
}

void Crumbs::setLimit(int limit) { limit_ = std::clamp(limit, 0, capacity()); }

void Crumbs::emit(Vec3 from, Vec3 velocity, int count, float spread, float speed) {
    for (int i = 0; i < count && limit_ > 0; ++i) {
        next_ %= limit_;
        Chip& chip = chips_[next_++];
        if (chip.angle < 0) ++alive_;
        chip = {from + random_.inBox(spread), velocity * random_.between(0.4f, 1.5f) + random_.inBox(speed), random_.between(0, TURN), random_.between(-22, 22), false};
    }
}

void Crumbs::advance(float time) {
    if (time <= 0) return;
    const float drag = 1 - std::min(1.f, DRAG * time);
    for (Chip& chip : chips_) {
        if (chip.angle < 0 || chip.isResting) continue;
        chip.velocity.y -= GRAVITY * time;
        chip.velocity = chip.velocity * drag;
        chip.position = chip.position + chip.velocity * time;
        chip.angle += chip.spin * time;
        chip.angle -= std::floor(chip.angle / TURN) * TURN;
        if (chip.position.x < room_.low.x || chip.position.x > room_.high.x) {
            chip.position.x = std::clamp(chip.position.x, room_.low.x, room_.high.x);
            chip.velocity.x *= -BOUNCE;
        }
        if (chip.position.z < room_.low.z || chip.position.z > room_.high.z) {
            chip.position.z = std::clamp(chip.position.z, room_.low.z, room_.high.z);
            chip.velocity.z *= -BOUNCE;
        }
        if (chip.position.y < room_.low.y) {
            chip.position.y = room_.low.y;
            chip.velocity = {chip.velocity.x * SLIDE, -chip.velocity.y * BOUNCE, chip.velocity.z * SLIDE};
            chip.spin *= SLIDE;
            if (length(chip.velocity) < REST_SPEED) chip.isResting = true;
        }
    }
}

void Crumbs::push(Vec3 hand, float radius) {
    for (Chip& chip : chips_) {
        const Vec3 away = chip.position - hand;
        const float distance = dot(away, away);
        if (chip.angle < 0 || distance > radius * radius) continue;
        chip.position = hand + normalized(away) * radius;
        // It leaves where the hand sent it once time runs again.
        chip.velocity = normalized(away) * length(chip.velocity) * 0.6f;
        chip.position.y = std::max(chip.position.y, room_.low.y);
    }
}

void Crumbs::write(float* out) const {
    for (const Chip& chip : chips_) {
        *out++ = chip.position.x;
        *out++ = chip.position.y;
        *out++ = chip.position.z;
        *out++ = chip.angle;
    }
}

} // namespace lab
