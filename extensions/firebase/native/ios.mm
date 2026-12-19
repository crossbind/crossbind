#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBFirebase;

void crossbind_extension_firebase(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "firebase", {"initialize", "isInitialized"}, CBFirebase);
}
