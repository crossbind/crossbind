#pragma once

#include "scene.hpp"

namespace crossbind::xr {

struct Vertex {
    Vec3 position;
    Vec3 color;
    // Negative x for a solid face. A glyph quad carries pixel coordinates and its two packed bit masks.
    std::array<float, 4> glyph{-1, 0, 0, 0};
};

Vec3 linearColor(const std::string& hex);
std::vector<Vertex> triangulate(const Scene& scene);
void appendPointer(std::vector<Vertex>& vertices);
std::array<float, 16> viewProjection(const XrView& eye, const XrPosef& model = {{0, 0, 0, 1}, {}});

} // namespace crossbind::xr
