#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBMeta;

void crossbind_extension_meta(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "meta", {"initialize", "logEvent", "flush"}, CBMeta);
}
