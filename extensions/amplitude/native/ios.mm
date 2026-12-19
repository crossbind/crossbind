#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAmplitude;

void crossbind_extension_amplitude(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "amplitude", {"initialize", "identify", "track", "reset", "flush"}, CBAmplitude);
}
