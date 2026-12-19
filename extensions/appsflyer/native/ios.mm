#include <crossbind/mobile.h>

extern "C" crossbind::mobile::Entry CBAppsFlyer;

void crossbind_extension_appsflyer(crossbind::Registry &registry) {
    crossbind::mobile::bind(registry, "appsflyer", {"start", "logEvent", "setCustomerUserId"}, CBAppsFlyer);
}
