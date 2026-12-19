#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBRevenueCatUI;

void crossbind_extension_revenuecat_ui(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "revenuecat-ui", {"presentPaywall", "presentCustomerCenter"}, CBRevenueCatUI);
}
