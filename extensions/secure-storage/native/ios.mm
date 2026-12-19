#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBSecureStorage;

void crossbind_extension_secure_storage(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "secure-storage", {"setItem", "getItem", "removeItem"}, CBSecureStorage);
}
