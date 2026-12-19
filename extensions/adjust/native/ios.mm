#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAdjust;

void crossbind_extension_adjust(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "adjust", {"initialize", "trackEvent", "setEnabled"}, CBAdjust);
}
