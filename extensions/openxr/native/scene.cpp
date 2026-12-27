#include "mesh.hpp"

#include <algorithm>
#include <charconv>
#include <cmath>
#include <cstdint>
#include <limits>
#include <numbers>

namespace crossbind::xr {
namespace {

float dot(Vec3 a, Vec3 b) {
    return a[0]*b[0] + a[1]*b[1] + a[2]*b[2];
}

Vec3 scaled(Vec3 v, float scale) {
    return {v[0]*scale, v[1]*scale, v[2]*scale};
}

Vec3 operator+(Vec3 a, Vec3 b) {
    return {a[0]+b[0], a[1]+b[1], a[2]+b[2]};
}

Vec3 position(const XrPosef& pose) {
    return {pose.position.x, pose.position.y, pose.position.z};
}

// Columns of the local-to-world rotation. Their transpose maps world rays into the object's space.
using Axes = std::array<Vec3, 3>;

Axes orientation(XrQuaternionf q) {
    const auto [x, y, z, w] = q;
    return {{
        {1-2*(y*y+z*z), 2*(x*y+w*z), 2*(x*z-w*y)},
        {2*(x*y-w*z), 1-2*(x*x+z*z), 2*(y*z+w*x)},
        {2*(x*z+w*y), 2*(y*z-w*x), 1-2*(x*x+y*y)},
    }};
}

Axes axes(const Object& obj) {
    const auto [x, y, z] = obj.rotation;
    const float a = std::cos(x), b = std::sin(x), c = std::cos(y), d = std::sin(y);
    const float e = std::cos(z), f = std::sin(z);
    return {{{c*e, a*f+b*d*e, b*f-a*d*e}, {-c*f, a*e-b*d*f, b*e+a*d*f}, {d, -b*c, a*c}}};
}

constexpr float advance = 0.6f;
constexpr float nearPlane = 0.05f, farPlane = 1000;

// A text label is picked on the same centered plane as its glyphs, including whitespace.
Vec3 halfSize(const Object& obj) {
    if (obj.type == "text") return {0.5f * advance * obj.size[0] * obj.text.size(), 0.5f * obj.size[0], 0};
    return scaled(obj.size, 0.5f);
}

float intersect(const Object& obj, Vec3 origin, Vec3 direction) {
    const auto relative = origin + scaled(obj.position, -1);
    const auto half = halfSize(obj);
    const auto basis = axes(obj);
    float nearT = 0, farT = std::numeric_limits<float>::infinity();
    for (int axis = 0; axis < 3; ++axis) {
        const float start = dot(relative, basis[axis]), speed = dot(direction, basis[axis]);
        if (std::abs(speed) < 1e-7f) {
            if (std::abs(start) > half[axis] || half[axis] == 0) return -1;
            continue;
        }
        float t0 = (-half[axis] - start) / speed, t1 = (half[axis] - start) / speed;
        if (t0 > t1) std::swap(t0, t1);
        nearT = std::max(nearT, t0);
        farT = std::min(farT, t1);
        if (nearT > farT) return -1;
    }
    return nearT;
}

// Original five-column pixel alphabet. Each byte is a row, top first, with bit 4 at the left.
constexpr std::uint64_t glyphs[] = {
    0x00000000000000, 0x04040404040004, 0x0a0a0a00000000, 0x0a0a1f0a1f0a0a, // space ! " #
    0x040f140e051e04, 0x19190204081313, 0x0c12140c15120d, 0x04040800000000, // $ % & '
    0x02040808080402, 0x08040202020408, 0x000a041f040a00, 0x0004041f040400, // ( ) * +
    0x00000000040408, 0x0000001f000000, 0x00000000000c0c, 0x01020204080810, // , - . /
    0x0e11131519110e, 0x040c040404040e, 0x0e11010204081f, 0x1e01010601110e, // 0 1 2 3
    0x02060a121f0202, 0x1f101e0101110e, 0x0608101e11110e, 0x1f010204040808, // 4 5 6 7
    0x0e11110e11110e, 0x0e11110f01020c, 0x000c0c000c0c00, 0x000c0c00040408, // 8 9 : ;
    0x01020408040201, 0x00001f001f0000, 0x10080402040810, 0x0e110102040004, // < = > ?
    0x0e11171517100e, 0x0e11111f111111, 0x1e11111e11111e, 0x0f10101010100f, // @ A B C
    0x1c12111111121c, 0x1f10101e10101f, 0x1f10101e101010, 0x0f10101311110f, // D E F G
    0x1111111f111111, 0x0e04040404040e, 0x0702020202120c, 0x11121418141211, // H I J K
    0x1010101010101f, 0x111b1515111111, 0x11191513111111, 0x0e11111111110e, // L M N O
    0x1e11111e101010, 0x0e11111115120d, 0x1e11111e141211, 0x0f10100e01011e, // P Q R S
    0x1f040404040404, 0x1111111111110e, 0x111111110a0a04, 0x11111115151b11, // T U V W
    0x11110a040a1111, 0x11110a04040404, 0x1f01020408101f, 0x0e08080808080e, // X Y Z [
    0x10080804020201, 0x0e02020202020e, 0x040a1100000000, 0x0000000000001f, // backslash ] ^ _
    0x08040000000000, 0x00000e010f110f, 0x10101e1111111e, 0x00000f1010100f, // grave a b c
    0x01010f1111110f, 0x00000e111f100e, 0x0609081c080808, 0x00000f110f010e, // d e f g
    0x10101e11111111, 0x04000c0404040e, 0x0200060202120c, 0x10101214181412, // h i j k
    0x0c04040404040e, 0x00001a15151515, 0x00001e11111111, 0x00000e1111110e, // l m n o
    0x00001e111e1010, 0x00000f110f0101, 0x00001619101010, 0x00000f100e011e, // p q r s
    0x08081c08080906, 0x0000111111110f, 0x00001111110a04, 0x0000111115150a, // t u v w
    0x0000110a040a11, 0x000011110f010e, 0x00001f0204081f, 0x06040408040406, // x y z {
    0x04040404040404, 0x0c04040204040c, 0x00000915020000,                   // | } ~
};
static_assert(std::size(glyphs) == 95);

void label(std::vector<Vertex>& vertices, const Object& obj, const Axes& basis, Vec3 color) {
    const float width = obj.size[0] * advance;
    const auto up = scaled(basis[1], obj.size[0] * 0.5f);
    const auto right = scaled(basis[0], width);
    float offset = -0.5f * obj.text.size();
    for (unsigned char c : obj.text) {
        const auto rows = glyphs[(c >= ' ' && c <= '~' ? c : '?') - ' '];
        const Vec3 center = obj.position + scaled(right, offset++);
        if (!rows) continue;
        // Two exact floats carry 20 and 15 bits, respectively. No font texture or per-pixel geometry.
        unsigned mask[2]{};
        for (int y = 0; y < 7; ++y) mask[y/4] |= ((rows >> (8*(6-y))) & 31u) << (5*(y%4));
        auto corner = [&](float x, float y) {
            return Vertex{center + scaled(right, x) + scaled(up, 1-2*y), color,
                {6*x - 0.5f, 7*y, static_cast<float>(mask[0]), static_cast<float>(mask[1])}};
        };
        const auto a = corner(0, 0), b = corner(1, 0), c0 = corner(1, 1), d = corner(0, 1);
        vertices.insert(vertices.end(), {a, d, c0, c0, b, a});
    }
}

void box(std::vector<Vertex>& vertices, const Object& obj, const Axes& basis, Vec3 color) {
    const auto half = halfSize(obj);
    const Vec3 light = scaled({3, 5, 4}, 1/std::sqrt(50.0f));
    for (int i = 0; i < 3; ++i) {
        const int j = (i+1)%3, k = (i+2)%3;
        for (float sign : {-1.0f, 1.0f}) {
            const Vec3 normal = scaled(basis[i], sign);
            const Vec3 center = obj.position + scaled(normal, half[i]);
            const Vec3 right = scaled(basis[j], sign * half[j]), up = scaled(basis[k], half[k]);
            const float lambert = (1.4f + 2.2f * std::max(0.0f, dot(normal, light))) / std::numbers::pi_v<float>;
            auto corner = [&](float x, float y) {
                return Vertex{center + scaled(right, x) + scaled(up, y), scaled(color, lambert)};
            };
            const auto a = corner(-1, -1), b = corner(1, -1), c = corner(1, 1), d = corner(-1, 1);
            vertices.insert(vertices.end(), {a, b, c, c, d, a});
        }
    }
}

} // namespace

std::string pick(const Scene& scene, const XrPosef& aim) {
    const Vec3 origin = position(aim), direction = scaled(orientation(aim.orientation)[2], -1);
    float best = std::numeric_limits<float>::infinity();
    const Object* hit = nullptr;
    for (const auto& obj : scene.objects) {
        if (obj.type == "text" && obj.text.empty()) continue;
        const float distance = intersect(obj, origin, direction);
        if (distance >= nearPlane && distance <= farPlane && distance < best) {
            hit = &obj;
            best = distance;
        }
    }
    return hit ? hit->id : std::string{};
}

Vec3 linearColor(const std::string& hex) {
    Vec3 color{};
    if (hex.size() != 7 || hex[0] != '#') return color;
    for (int i = 0; i < 3; ++i) {
        const auto* start = hex.data() + 1 + 2*i;
        unsigned byte = 0;
        if (std::from_chars(start, start + 2, byte, 16).ptr != start + 2) return {};
        const float channel = byte / 255.0f;
        color[i] = channel <= 0.04045f ? channel/12.92f : std::pow((channel+0.055f)/1.055f, 2.4f);
    }
    return color;
}

std::vector<Vertex> triangulate(const Scene& scene) {
    std::vector<Vertex> vertices;
    std::size_t count = 0;
    for (const auto& obj : scene.objects) count += obj.type == "text" ? obj.text.size()*6 : 36;
    // Leave room for the controller box so its addition never copies the entire world.
    vertices.reserve(count + 36);
    for (const auto& obj : scene.objects) {
        if (obj.type == "text") label(vertices, obj, axes(obj), linearColor(obj.color));
        else box(vertices, obj, axes(obj), linearColor(obj.color));
    }
    return vertices;
}

void appendPointer(std::vector<Vertex>& vertices) {
    // A controller's local -Z axis. Reuse this geometry for both hands, across both views.
    const Object pointer{"", "box", {0, 0, -1}, {}, {0.003f, 0.003f, 2}, "#90e0ff", {}};
    box(vertices, pointer, axes(pointer), linearColor(pointer.color));
}

std::array<float, 16> viewProjection(const XrView& eye, const XrPosef& model) {
    // OpenXR provides a distinct, generally off-axis frustum and pose for each eye.
    const auto basis = orientation(eye.pose.orientation);
    const auto local = orientation(model.orientation);
    const auto offset = position(model) + scaled(position(eye.pose), -1);
    const float left = std::tan(eye.fov.angleLeft), right = std::tan(eye.fov.angleRight);
    const float down = std::tan(eye.fov.angleDown), up = std::tan(eye.fov.angleUp);
    std::array<float, 16> matrix;
    for (int i = 0; i < 4; ++i) {
        auto view = [&](int row) { return dot(basis[row], i < 3 ? local[i] : offset); };
        matrix[4*i] = (2*view(0) + (right+left)*view(2)) / (right-left);
        matrix[4*i+1] = (2*view(1) + (up+down)*view(2)) / (up-down);
        matrix[4*i+2] = (-(farPlane+nearPlane)*view(2) - (i == 3 ? 2*farPlane*nearPlane : 0)) / (farPlane-nearPlane);
        matrix[4*i+3] = -view(2);
    }
    return matrix;
}

} // namespace crossbind::xr
