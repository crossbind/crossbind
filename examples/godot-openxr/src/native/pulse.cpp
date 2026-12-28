#include <crossbind/godot.hpp>
#include <godot_cpp/classes/ref_counted.hpp>

using namespace godot;

// A controller trigger and a bare-hand pinch play the same game.
class Pulse : public RefCounted {
    GDCLASS(Pulse, RefCounted)

    int64_t streak = 0;
    bool last_right = false;

protected:
    static void _bind_methods() {
        ClassDB::bind_method(D_METHOD("tap", "right"), &Pulse::tap);
    }

public:
    int64_t tap(bool right) {
        streak = right == last_right ? 1 : streak + 1;
        last_right = right;
        return streak;
    }
};

extern "C" void crossbind_initialize(ModuleInitializationLevel level) {
    if (level == MODULE_INITIALIZATION_LEVEL_SCENE) GDREGISTER_CLASS(Pulse);
}

extern "C" void crossbind_uninitialize(ModuleInitializationLevel) {}
