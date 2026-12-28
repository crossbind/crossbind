#pragma once

#include "math.hpp"

#include <cstddef>
#include <memory>
#include <span>
#include <vector>

namespace lab {

enum class Material : uint32_t { Concrete, Glass, Ceramic, Metal };

// A wall, a pane or a vase, already broken into pieces that fit together. art/fracture.py writes the file.
struct Structure {
    struct Piece {
        Vec3 center;
        float volume;
        Material material;
        uint32_t anchored; // held by the room even when every neighbor is gone
        uint32_t hullStart, hullCount;
        uint32_t neighborStart, neighborCount;
    };
    struct Vertex {
        Vec3 position; // from the piece's center
        Vec3 normal;
        float u, v;
        uint32_t piece;
        float inside; // 1 on a face the break uncovered
    };

    std::vector<Piece> pieces;
    std::vector<Vec3> hull;
    std::vector<uint32_t> neighbors;
    std::vector<Vertex> vertices;
    std::vector<uint32_t> indices;
};

// Throws std::runtime_error for a file that is cut short or points outside itself.
std::shared_ptr<const Structure> parseStructure(std::span<const std::byte> file);

} // namespace lab
