#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBShare;

void crossbind_extension_share(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "share", {"share"}, CBShare);
}
