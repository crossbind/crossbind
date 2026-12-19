#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBSuperwall;

void crossbind_extension_superwall(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "superwall", {"configure", "identify", "register", "reset"}, CBSuperwall);
}
