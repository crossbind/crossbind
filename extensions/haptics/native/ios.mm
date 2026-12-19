#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBHaptics;

void crossbind_extension_haptics(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "haptics", {"impact"}, CBHaptics);
}
