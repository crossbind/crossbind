#include <crossbind/godot.hpp>
#include <godot_cpp/classes/ref_counted.hpp>
#include <cstdlib>
#include <fstream>

using namespace godot;

class CrossbindProbe : public RefCounted {
    GDCLASS(CrossbindProbe, RefCounted)

protected:
    static void _bind_methods() {
        ClassDB::bind_method(D_METHOD("add", "a", "b"), &CrossbindProbe::add);
        ClassDB::bind_method(D_METHOD("read_data"), &CrossbindProbe::read_data);
    }

public:
    int64_t add(int32_t a, int32_t b) const { return int64_t(a) + b; }
    int32_t read_data() const {
        const char *path = std::getenv("CROSSBIND_PROBE_DATA");
        int32_t value = 0;
        if (path) std::ifstream(path) >> value;
        return value;
    }
};

extern "C" void crossbind_initialize(ModuleInitializationLevel level) {
    if (level == MODULE_INITIALIZATION_LEVEL_SCENE) GDREGISTER_CLASS(CrossbindProbe);
}

extern "C" void crossbind_uninitialize(ModuleInitializationLevel) {}
