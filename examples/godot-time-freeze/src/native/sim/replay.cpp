#include "replay.hpp"

#include <algorithm>

namespace lab {
namespace {

constexpr float PLACE = 0.0004f; // meters in one step of an int16
constexpr float TURN = 1 / 32767.f;
constexpr float HAND_RATE = 9; // frames a second while only the hands move

int16_t pack(float value, float step) { return static_cast<int16_t>(std::clamp(std::round(value / step), -32767.f, 32767.f)); }

} // namespace

void Replay::start(int pieces) {
    pieces_ = pieces;
    stride_ = pieces + BULLETS;
    sinceScene_ = sinceReal_ = 1;
    packed_.clear();
    bulletCounts_.clear();
}

void Replay::record(float sceneSeconds, float realSeconds, bool hasMotion, const float* pieces, const std::vector<Pose>& bullets) {
    sinceScene_ += sceneSeconds;
    sinceReal_ += realSeconds;
    const bool isDue = sinceScene_ >= 1.f / RATE || (hasMotion && sceneSeconds <= 0 && sinceReal_ >= 1 / HAND_RATE);
    if (!isDue || !stride_ || frames() >= LONGEST) return;
    sinceScene_ = sinceReal_ = 0;
    for (int i = 0; i < pieces_; ++i, pieces += 8) {
        packed_.push_back({pack(pieces[0], PLACE), pack(pieces[1], PLACE), pack(pieces[2], PLACE), pack(pieces[4], TURN), pack(pieces[5], TURN), pack(pieces[6], TURN), pack(pieces[7], TURN)});
    }
    for (int i = 0; i < BULLETS; ++i) {
        const Pose pose = i < static_cast<int>(bullets.size()) ? bullets[i] : Pose{};
        const auto& [p, q] = pose;
        packed_.push_back({pack(p.x, PLACE), pack(p.y, PLACE), pack(p.z, PLACE), pack(q.x, TURN), pack(q.y, TURN), pack(q.z, TURN), pack(q.w, TURN)});
    }
    bulletCounts_.push_back(std::min(BULLETS, static_cast<int>(bullets.size())));
}

Pose Replay::at(int slot, float second) const {
    const float frame = std::clamp(second * RATE, 0.f, static_cast<float>(frames() - 1));
    const int from = static_cast<int>(frame), to = std::min(from + 1, frames() - 1);
    const auto open = [&](int index) {
        const Packed& p = packed_[static_cast<size_t>(index) * stride_ + slot];
        return Pose{{p[0] * PLACE, p[1] * PLACE, p[2] * PLACE}, {p[3] * TURN, p[4] * TURN, p[5] * TURN, p[6] * TURN}};
    };
    return mix(open(from), open(to), frame - static_cast<float>(from));
}

void Replay::write(float second, float* out) const {
    if (!frames()) return;
    for (int i = 0; i < pieces_; ++i) {
        const Pose pose = at(i, second);
        const float values[8] = {pose.position.x, pose.position.y, pose.position.z, 0, pose.rotation.x, pose.rotation.y, pose.rotation.z, pose.rotation.w};
        out = std::copy(std::begin(values), std::end(values), out);
    }
}

std::vector<Pose> Replay::bullets(float second) const {
    std::vector<Pose> poses;
    if (!frames()) return poses;
    const int count = bulletCounts_[std::clamp(static_cast<int>(second * RATE), 0, frames() - 1)];
    for (int i = 0; i < count; ++i) poses.push_back(at(pieces_ + i, second));
    return poses;
}

} // namespace lab
