#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBMixpanel;

void crossbind_extension_mixpanel(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "mixpanel", {"initialize", "identify", "track", "reset", "flush"}, CBMixpanel);
}
