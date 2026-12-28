// The physics core as one Godot class. A frame reads what the last step left, then starts the next one on its own thread.
#include "sim/replay.hpp"
#include "sim/world.hpp"
#include "worker.hpp"

#include <crossbind/godot.hpp>
#include <godot_cpp/classes/image.hpp>
#include <godot_cpp/classes/mesh.hpp>
#include <godot_cpp/classes/ref_counted.hpp>

#include <map>
#include <string>

using namespace godot;

namespace {

constexpr int PIECES_WIDTH = 256; // two texels a piece
constexpr int CRUMBS_WIDTH = 128;
constexpr int INSTANCE_FLOATS = 16; // a MultiMesh instance with a transform and a color

lab::Vec3 of(Vector3 v) { return {float(v.x), float(v.y), float(v.z)}; }
Vector3 of(lab::Vec3 v) { return {v.x, v.y, v.z}; }
lab::Pose of(const Transform3D& t) {
    const Quaternion q = t.basis.get_rotation_quaternion();
    return {of(t.origin), {float(q.x), float(q.y), float(q.z), float(q.w)}};
}

int rows(int texels, int width) { return std::max(1, (texels + width - 1) / width); }

Ref<Image> imageOf(const PackedByteArray& bytes, int width) {
    return Image::create_from_data(width, int(bytes.size() / 16 / width), false, Image::FORMAT_RGBAF, bytes);
}

void addInstance(PackedFloat32Array& to, const lab::Pose& pose, Color color) {
    const Basis basis(Quaternion(pose.rotation.x, pose.rotation.y, pose.rotation.z, pose.rotation.w));
    const float place[3] = {pose.position.x, pose.position.y, pose.position.z};
    for (int row = 0; row < 3; ++row) {
        for (int column = 0; column < 3; ++column) to.push_back(basis[row][column]);
        to.push_back(place[row]);
    }
    for (int i = 0; i < 4; ++i) to.push_back(color[i]);
}

} // namespace

class Demolition : public RefCounted {
    GDCLASS(Demolition, RefCounted)

    lab::World world{lab::World::Config{}};
    lab::Replay replay;
    std::map<std::string, std::shared_ptr<const lab::Structure>> structures;
    PackedByteArray pieceBytes, crumbBytes, replayBytes;
    lab::Worker worker; // last: it stops before what it works on goes

    std::shared_ptr<const lab::Structure> find(const String& name) const {
        const auto found = structures.find(name.utf8().get_data());
        ERR_FAIL_COND_V_MSG(found == structures.end(), nullptr, "Demolition: no structure is called " + name);
        return found->second;
    }

    void writeFrame() {
        world.writePieces(reinterpret_cast<float*>(pieceBytes.ptrw()));
        world.crumbs().write(reinterpret_cast<float*>(crumbBytes.ptrw()));
    }

protected:
    static void _bind_methods() {
        ClassDB::bind_method(D_METHOD("load_structure", "name", "file"), &Demolition::load_structure);
        ClassDB::bind_method(D_METHOD("mesh_arrays", "name"), &Demolition::mesh_arrays);
        ClassDB::bind_method(D_METHOD("clear_level"), &Demolition::clear_level);
        ClassDB::bind_method(D_METHOD("add_box", "center", "half"), &Demolition::add_box);
        ClassDB::bind_method(D_METHOD("add_structure", "name", "place", "is_fragile"), &Demolition::add_structure);
        ClassDB::bind_method(D_METHOD("add_plate", "place", "radius"), &Demolition::add_plate);
        ClassDB::bind_method(D_METHOD("add_drum", "place", "radius", "half_height"), &Demolition::add_drum);
        ClassDB::bind_method(D_METHOD("start_level"), &Demolition::start_level);
        ClassDB::bind_method(D_METHOD("explode", "center", "radius", "speed"), &Demolition::explode);
        ClassDB::bind_method(D_METHOD("fire", "from", "direction", "speed"), &Demolition::fire);
        ClassDB::bind_method(D_METHOD("set_flow", "flow"), &Demolition::set_flow);
        ClassDB::bind_method(D_METHOD("set_hand", "side", "is_tracked", "is_grabbing", "palm", "points", "size"), &Demolition::set_hand);
        ClassDB::bind_method(D_METHOD("is_holding", "side"), &Demolition::is_holding);
        ClassDB::bind_method(D_METHOD("set_limits", "solid_pieces", "crumbs"), &Demolition::set_limits);
        ClassDB::bind_method(D_METHOD("begin", "delta"), &Demolition::begin);
        ClassDB::bind_method(D_METHOD("finish"), &Demolition::finish);
        ClassDB::bind_method(D_METHOD("is_busy"), &Demolition::is_busy);
        ClassDB::bind_method(D_METHOD("piece_image"), &Demolition::piece_image);
        ClassDB::bind_method(D_METHOD("crumb_image"), &Demolition::crumb_image);
        ClassDB::bind_method(D_METHOD("bullets"), &Demolition::bullets);
        ClassDB::bind_method(D_METHOD("paths"), &Demolition::paths);
        ClassDB::bind_method(D_METHOD("threats"), &Demolition::threats);
        ClassDB::bind_method(D_METHOD("events"), &Demolition::events);
        ClassDB::bind_method(D_METHOD("stats"), &Demolition::stats);
        ClassDB::bind_method(D_METHOD("replay_seconds"), &Demolition::replay_seconds);
        ClassDB::bind_method(D_METHOD("replay_image", "second"), &Demolition::replay_image);
        ClassDB::bind_method(D_METHOD("replay_bullets", "second"), &Demolition::replay_bullets);
    }

public:
    bool load_structure(const String& name, const PackedByteArray& file) {
        try {
            structures[name.utf8().get_data()] = lab::parseStructure({reinterpret_cast<const std::byte*>(file.ptr()), size_t(file.size())});
            return true;
        } catch (const std::exception& error) {
            ERR_FAIL_V_MSG(false, "Demolition: " + name + ": " + error.what());
        }
    }

    // UV2 holds the piece's number and whether the break uncovered the face.
    Array mesh_arrays(const String& name) const {
        const auto structure = find(name);
        if (!structure) return {};
        PackedVector3Array places, normals;
        PackedVector2Array uvs, marks;
        PackedInt32Array indices;
        for (const auto& vertex : structure->vertices) {
            places.push_back(of(vertex.position));
            normals.push_back(of(vertex.normal));
            uvs.push_back({vertex.u, vertex.v});
            marks.push_back({float(vertex.piece), vertex.inside});
        }
        // Godot's front faces are clockwise.
        for (size_t i = 0; i + 2 < structure->indices.size(); i += 3) {
            for (const int k : {0, 2, 1}) indices.push_back(int(structure->indices[i + k]));
        }
        Array arrays;
        arrays.resize(Mesh::ARRAY_MAX);
        arrays[Mesh::ARRAY_VERTEX] = places;
        arrays[Mesh::ARRAY_NORMAL] = normals;
        arrays[Mesh::ARRAY_TEX_UV] = uvs;
        arrays[Mesh::ARRAY_TEX_UV2] = marks;
        arrays[Mesh::ARRAY_INDEX] = indices;
        return arrays;
    }

    void clear_level() { finish(); world.clear(); }
    void add_box(Vector3 center, Vector3 half) { world.addBox(of(center), of(half)); }
    int add_structure(const String& name, const Transform3D& place, bool is_fragile) {
        const auto structure = find(name);
        return structure ? world.addStructure(structure, of(place), is_fragile) : -1;
    }
    int add_plate(const Transform3D& place, float radius) { return world.addPlate(of(place), radius); }
    int add_drum(const Transform3D& place, float radius, float half_height) { return world.addDrum(of(place), radius, half_height); }
    void start_level() {
        const int count = world.pieceCount();
        pieceBytes.resize(rows(count * 2, PIECES_WIDTH) * PIECES_WIDTH * 16);
        pieceBytes.fill(0);
        replayBytes = pieceBytes.duplicate();
        crumbBytes.resize(rows(world.crumbs().capacity(), CRUMBS_WIDTH) * CRUMBS_WIDTH * 16);
        crumbBytes.fill(0);
        replay.start(count);
        writeFrame();
    }

    void explode(Vector3 center, float radius, float speed) { world.explode(of(center), radius, speed); }
    void fire(Vector3 from, Vector3 direction, float speed) { world.fire(of(from), of(direction), speed); }
    void set_flow(float flow) { world.setFlow(flow); }
    void set_hand(int side, bool is_tracked, bool is_grabbing, const Transform3D& palm, const PackedVector3Array& points, float size) {
        lab::Hand hand;
        hand.isTracked = is_tracked && points.size() == lab::Hand::POINTS;
        hand.isGrabbing = is_grabbing;
        hand.palm = of(palm);
        hand.size = size;
        for (int i = 0; hand.isTracked && i < lab::Hand::POINTS; ++i) hand.points[i] = of(points[i]);
        world.setHand(side, hand);
    }
    bool is_holding(int side) const { return world.isHolding(side); }
    void set_limits(int solid_pieces, int crumbs) {
        world.setSolidLimit(solid_pieces);
        world.crumbs().setLimit(crumbs);
    }

    void begin(float delta) {
        worker.start([this, delta] {
            world.advance(delta);
            writeFrame();
            const auto stats = world.stats();
            std::vector<lab::Pose> flying;
            for (const auto& bullet : world.bullets()) flying.push_back(bullet.pose);
            replay.record(stats.isFrozen ? 0 : delta * stats.flow, delta, stats.awake > 0, reinterpret_cast<const float*>(pieceBytes.ptr()), flying);
        });
    }
    void finish() { worker.finish(); }
    bool is_busy() { return worker.isBusy(); }

    Ref<Image> piece_image() const { return imageOf(pieceBytes, PIECES_WIDTH); }
    Ref<Image> crumb_image() const { return imageOf(crumbBytes, CRUMBS_WIDTH); }

    // MultiMesh instances. The color says what a bullet does: the number of its target from 1 or 0, held, spent, its speed.
    PackedFloat32Array bullets() const {
        PackedFloat32Array out;
        for (const auto& bullet : world.bullets()) addInstance(out, bullet.pose, Color(bullet.plate + 1, bullet.isHeld, bullet.isSpent, bullet.speed));
        return out;
    }
    PackedFloat32Array paths() const {
        std::vector<float> dots;
        world.writePaths(dots);
        PackedFloat32Array out;
        out.resize(int64_t(dots.size()) / 4 * INSTANCE_FLOATS);
        float* to = out.ptrw();
        for (size_t i = 0; i < dots.size(); i += 4) {
            const float values[INSTANCE_FLOATS] = {1, 0, 0, dots[i], 0, 1, 0, dots[i + 1], 0, 0, 1, dots[i + 2], dots[i + 3], 0, 0, 1};
            to = std::copy(std::begin(values), std::end(values), to);
        }
        return out;
    }
    // Where the pieces are that will hit a goal.
    PackedVector3Array threats() const {
        PackedVector3Array out;
        const auto* piece = reinterpret_cast<const float*>(pieceBytes.ptr());
        for (int i = 0; i < world.pieceCount(); ++i, piece += 8) if (piece[3] > 0.5f) out.push_back({piece[0], piece[1], piece[2]});
        return out;
    }
    Array events() {
        Array out;
        for (const auto& event : world.takeEvents()) out.push_back(Array::make(int(event.kind), of(event.position), event.strength, event.index));
        return out;
    }
    Dictionary stats() const {
        const auto stats = world.stats();
        Dictionary out;
        out["pieces"] = stats.pieces;
        out["loose"] = stats.loose;
        out["awake"] = stats.awake;
        out["crumbs"] = stats.crumbs;
        out["threats"] = stats.threats;
        out["step_ms"] = stats.stepMs;
        out["flow"] = stats.flow;
        out["is_frozen"] = stats.isFrozen;
        return out;
    }

    float replay_seconds() const { return replay.seconds(); }
    Ref<Image> replay_image(float second) {
        replay.write(second, reinterpret_cast<float*>(replayBytes.ptrw()));
        return imageOf(replayBytes, PIECES_WIDTH);
    }
    PackedFloat32Array replay_bullets(float second) const {
        PackedFloat32Array out;
        for (const auto& pose : replay.bullets(second)) addInstance(out, pose, Color(0, 0, 0, 0));
        return out;
    }
};

extern "C" void crossbind_initialize(ModuleInitializationLevel level) {
    if (level == MODULE_INITIALIZATION_LEVEL_SCENE) GDREGISTER_CLASS(Demolition);
}

extern "C" void crossbind_uninitialize(ModuleInitializationLevel) {}
