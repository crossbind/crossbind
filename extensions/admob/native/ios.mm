#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAdMob;

void crossbind_extension_admob(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "admob", {"initialize", "showInterstitial"}, CBAdMob);
}
