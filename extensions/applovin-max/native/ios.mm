#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAppLovinMax;

void crossbind_extension_applovin_max(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "applovin-max", {"initialize", "showInterstitial"}, CBAppLovinMax);
}
