#pragma once

#include "openxr/openxr.h"

#include <array>
#include <string>
#include <vector>

namespace crossbind::xr {

using Vec3 = std::array<float, 3>;

struct Object {
    std::string id;
    std::string type;
    Vec3 position{};
    Vec3 rotation{}; // Three.js XYZ Euler angles, in radians
    Vec3 size{};     // text uses size[0] for its height
    std::string color;
    std::string text;
};

struct Scene {
    std::vector<Object> objects;
    std::string background = "#000000";
};

// Aim looks along local -Z. A miss has no id.
std::string pick(const Scene& scene, const XrPosef& aim);

} // namespace crossbind::xr
