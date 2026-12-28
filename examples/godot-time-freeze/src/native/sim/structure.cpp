#include "structure.hpp"

#include <array>
#include <cstring>
#include <stdexcept>

namespace lab {
namespace {

constexpr uint32_t MAGIC = 0x31534654; // TFS1
constexpr uint32_t MAX_COUNT = 4'000'000;

template <class T> std::vector<T> take(std::span<const std::byte>& from, uint32_t count) {
    if (count > MAX_COUNT || from.size() < count * sizeof(T)) throw std::runtime_error("structure: the file is cut short");
    std::vector<T> values(count);
    if (count) std::memcpy(values.data(), from.data(), count * sizeof(T));
    from = from.subspan(count * sizeof(T));
    return values;
}

bool isWithin(uint32_t start, uint32_t count, size_t size) { return start <= size && count <= size - start; }

void check(const Structure& structure) {
    const auto pieces = structure.pieces.size();
    for (const auto& piece : structure.pieces) {
        if (piece.hullCount < 4 || !isWithin(piece.hullStart, piece.hullCount, structure.hull.size())
            || !isWithin(piece.neighborStart, piece.neighborCount, structure.neighbors.size()) || piece.material > Material::Metal) {
            throw std::runtime_error("structure: a piece points outside the file");
        }
    }
    for (const auto neighbor : structure.neighbors) if (neighbor >= pieces) throw std::runtime_error("structure: unknown neighbor");
    for (const auto& vertex : structure.vertices) if (vertex.piece >= pieces) throw std::runtime_error("structure: unknown piece");
    for (const auto index : structure.indices) if (index >= structure.vertices.size()) throw std::runtime_error("structure: unknown vertex");
}

} // namespace

std::shared_ptr<const Structure> parseStructure(std::span<const std::byte> file) {
    static_assert(sizeof(Structure::Piece) == 40 && sizeof(Structure::Vertex) == 40);
    const auto header = take<uint32_t>(file, 6);
    if (header[0] != MAGIC) throw std::runtime_error("structure: not a TFS1 file");
    auto structure = std::make_shared<Structure>();
    structure->pieces = take<Structure::Piece>(file, header[1]);
    structure->hull = take<Vec3>(file, header[2]);
    structure->neighbors = take<uint32_t>(file, header[3]);
    structure->vertices = take<Structure::Vertex>(file, header[4]);
    structure->indices = take<uint32_t>(file, header[5]);
    check(*structure);
    return structure;
}

} // namespace lab
