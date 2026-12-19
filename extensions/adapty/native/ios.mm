#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAdapty;

void crossbind_extension_adapty(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "adapty", {"configure", "getProducts", "purchase", "getProfile", "restorePurchases"}, CBAdapty);
}
